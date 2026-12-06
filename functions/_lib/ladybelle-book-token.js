// SERVER-ONLY: short-lived signed page tokens for Lady Belle's book endpoint (Deming QC 12-05, MAJOR-A1: the book was gated
// only by request headers, which a script can fake). A token is minted together with each live session's Napster token
// (the token endpoints, which already enforce the origin check, the per-IP limit and the free-demo guard) and is required
// by /api/ladybelle-book and /book/pages/* on talesofladybelle.com. No token, a bad signature or an expired token -> 403.
//
// Token = base64url(JSON {v:1, exp, iss, n}) + "." + base64url(HMAC-SHA256). No visitor data in it.
// Key: HMAC-SHA256(secret, "ladybelle-book-token-v1"), so the secret itself is never used directly or sent anywhere.
// Secret: env.BOOK_TOKEN_SECRET if set, otherwise the EXISTING env.NAPSTER_API_KEY secret binding. Tokens minted by the
// AvatarAgency site are accepted by talesofladybelle only if both projects hold the same secret value (same Napster key,
// or the same BOOK_TOKEN_SECRET on both). Without any secret: no token is minted and the book stays closed (fail closed).
// The same file lives in talesofladybelle server/ and avataragency functions/_lib/ (keep them identical).
export const BOOK_TOKEN_MAX_TTL = 1800;   // never longer than 30 minutes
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
// -> { token, exp } or null (no secret configured).
export async function mintBookToken(env, ttlSeconds, iss, now = Date.now()) {
  const k = await hmacKey(env);
  if (!k) return null;
  const ttl = Math.max(30, Math.min(BOOK_TOKEN_MAX_TTL, Math.floor(ttlSeconds) || 0));
  const exp = Math.floor(now / 1000) + ttl;
  const n = b64u(crypto.getRandomValues(new Uint8Array(9)));
  const body = b64u(enc.encode(JSON.stringify({ v: 1, exp, iss: String(iss || ''), n })));
  const sig = b64u(await crypto.subtle.sign('HMAC', k, enc.encode(body)));
  return { token: body + '.' + sig, exp };
}
// -> true only for a well-formed, correctly signed, unexpired token (crypto.subtle.verify compares in constant time).
export async function verifyBookToken(env, token, now = Date.now()) {
  if (!token || typeof token !== 'string' || token.length > 400) return false;
  const dot = token.indexOf('.');
  if (dot < 1 || dot !== token.lastIndexOf('.')) return false;
  const k = await hmacKey(env);
  if (!k) return false;
  const body = token.slice(0, dot);
  let ok = false, claims = null;
  try {
    ok = await crypto.subtle.verify('HMAC', k, unb64u(token.slice(dot + 1)), enc.encode(body));
    claims = JSON.parse(new TextDecoder().decode(unb64u(body)));
  } catch (e) { return false; }
  if (!ok || !claims || claims.v !== 1 || typeof claims.exp !== 'number') return false;
  const t = Math.floor(now / 1000);
  return claims.exp > t && claims.exp <= t + BOOK_TOKEN_MAX_TTL + 60;
}
