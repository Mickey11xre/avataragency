// SERVER-ONLY: short-lived signed page tokens for Lady Belle's book endpoint (Deming QC 12-05, MAJOR-A1: the book was gated
// only by request headers, which a script can fake). A token is minted together with each live session's Napster token
// (the token endpoints, which already enforce the origin check, the per-IP limit and the free-demo guard) and is required
// by /api/ladybelle-book and /book/pages/* on talesofladybelle.com. No token, a bad signature or an expired token -> 403.
//
// Token = base64url(JSON {v:2, exp, iss, n, iat, u0, cs[, fb]}) + "." + base64url(HMAC-SHA256). No visitor data in it.
// 12-05 evening (Deming residual MAJOR: one scripted mint pulled all 23 pages): the token is now PACED. It carries the time
// it was minted (iat), how many free seconds the visitor had already used (u0, from the server-side demo guard) and how many
// seconds this session may run (cs). The book endpoint lets a token fetch only pages 1..budget, where
//   budget = 1 + CREDIT + floor((u0 + min(now - iat, cs)) / PACE)      (CREDIT = 2 pages of look-ahead, PACE = 20 s per page)
// so a token cannot run ahead of the time the reader has really spent in the demo, however many requests are sent in
// parallel (no KV state, so there is no race to win). A 5-minute demo reaches page 18 at most, never the whole book.
// fb:1 would disable pacing (legacy only; the portfolio endpoint now mints paced tokens with cs = that page's session length). Old v1 tokens are refused.
// Key: HMAC-SHA256(secret, "ladybelle-book-token-v1"), so the secret itself is never used directly or sent anywhere.
// Secret: env.BOOK_TOKEN_SECRET if set, otherwise the EXISTING env.NAPSTER_API_KEY secret binding. Tokens minted by the
// AvatarAgency site are accepted by talesofladybelle only if both projects hold the same secret value (same Napster key,
// or the same BOOK_TOKEN_SECRET on both). Without any secret: no token is minted and the book stays closed (fail closed).
// The same file lives in talesofladybelle server/ and avataragency functions/_lib/ (keep them identical).
export const BOOK_TOKEN_MAX_TTL = 1800;   // never longer than 30 minutes
export const BOOK_PAGES = 23;
export function paceSettings(env) {
  // N3: clamp to sane bounds so a typo (e.g. BOOK_CREDIT_PAGES=30) cannot disable pacing.
  // Pace 1..120 s (default 20); credit 0..5 pages (default 2). Leave both unset in production.
  let pace = parseInt((env && env.BOOK_PACE_S) || '20', 10); if (!Number.isFinite(pace)) pace = 20;
  let credit = parseInt((env && env.BOOK_CREDIT_PAGES) || '2', 10); if (!Number.isFinite(credit)) credit = 2;
  return { pace: Math.min(120, Math.max(1, pace)), credit: Math.min(5, Math.max(0, credit)) };
}
const enc = new TextEncoder();
const keys = new Map();
async function hmacKey(env) {
  const secret = (env && (env.BOOK_TOKEN_SECRET || env.NAPSTER_API_KEY)) || '';
  if (!secret) return null;
  if (!keys.has(secret)) {
    keys.set(secret, (async () => {
      const k0 = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
      const raw = await crypto.subtle.sign('HMAC', k0, enc.encode('ladybelle-book-token-v1'));
      return crypto.subtle.importKey('raw', raw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
    })());
  }
  return keys.get(secret);
}
function b64u(bytes) {
  let s = ''; const a = new Uint8Array(bytes); for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unb64u(str) {
  const s = atob(str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4));
  const a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a;
}
// opts: { u0: free seconds already used before this session, cs: seconds this session may run, fb: true = no pacing }.
// -> { token, exp, iat } or null (no secret configured).
export async function mintBookToken(env, ttlSeconds, iss, now = Date.now(), opts = {}) {
  const k = await hmacKey(env);
  if (!k) return null;
  const ttl = Math.max(30, Math.min(BOOK_TOKEN_MAX_TTL, Math.floor(ttlSeconds) || 0));
  const exp = Math.floor(now / 1000) + ttl;
  const n = b64u(crypto.getRandomValues(new Uint8Array(9)));
  const iat = Math.floor(now / 1000);
  const claims = { v: 2, exp, iss: String(iss || ''), n, iat, u0: Math.max(0, Math.floor(opts.u0 || 0)), cs: Math.max(0, Math.floor(opts.cs == null ? ttl : opts.cs)) };
  if (opts.fb) claims.fb = 1;
  const body = b64u(enc.encode(JSON.stringify(claims)));
  const sig = b64u(await crypto.subtle.sign('HMAC', k, enc.encode(body)));
  return { token: body + '.' + sig, exp, iat };
}
// -> the claims object only for a well-formed, correctly signed, unexpired v2 token, else null
// (crypto.subtle.verify compares in constant time).
export async function verifyBookToken(env, token, now = Date.now()) {
  if (!token || typeof token !== 'string' || token.length > 500) return null;
  const dot = token.indexOf('.');
  if (dot < 1 || dot !== token.lastIndexOf('.')) return null;
  const k = await hmacKey(env);
  if (!k) return null;
  const body = token.slice(0, dot);
  let ok = false, claims = null;
  try {
    ok = await crypto.subtle.verify('HMAC', k, unb64u(token.slice(dot + 1)), enc.encode(body));
    claims = JSON.parse(new TextDecoder().decode(unb64u(body)));
  } catch (e) { return null; }
  if (!ok || !claims || claims.v !== 2 || typeof claims.exp !== 'number' || typeof claims.iat !== 'number') return null;
  const t = Math.floor(now / 1000);
  return claims.exp > t && claims.exp <= t + BOOK_TOKEN_MAX_TTL + 60 ? claims : null;
}
// The highest reader page (1..BOOK_PAGES) this token may fetch right now, and when the next one opens.
// -> { budget, retryAfter } (retryAfter = seconds until page budget+1 opens, or null if it never will for this token).
export function pageBudget(env, claims, now = Date.now()) {
  if (claims.fb) return { budget: BOOK_PAGES, retryAfter: null };   // legacy: we no longer mint fb tokens (S1)
  const { pace, credit } = paceSettings(env);
  const t = now / 1000;
  const spent = (claims.u0 || 0) + Math.max(0, Math.min(t - claims.iat, claims.cs || 0));
  const budget = Math.min(BOOK_PAGES, 1 + credit + Math.floor(spent / pace));
  const horizon = (claims.u0 || 0) + (claims.cs || 0);            // most the token can ever "spend"
  const nextAt = (budget - credit) * pace;                         // spent-seconds at which budget+1 opens
  const retryAfter = budget >= BOOK_PAGES || nextAt > horizon ? null : Math.max(1, Math.ceil(nextAt - spent));
  return { budget, retryAfter };
}
