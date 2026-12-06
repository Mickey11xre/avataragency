// SERVER-ONLY: the "is this a person?" gate (Cloudflare Turnstile) and the secret/health signal for Lady Belle's
// live session + book endpoints. Added 12-05 evening to close Deming's residual MAJOR (one scripted mint, whole book).
// The same file lives in talesofladybelle server/ and avataragency functions/_lib/ (keep them identical).
//
// Human check: before a Napster session or a book page token is minted, the page must send a Turnstile response token
// (body field "cf_turnstile"). It is verified SERVER-SIDE against Cloudflare's siteverify with TURNSTILE_SECRET_KEY, and the
// reply's hostname and action are checked. Tokens are single-use (Cloudflare refuses a replay). Settings (Pages env vars):
//   TURNSTILE_SITE_KEY    public key the page needs to draw the widget (sent to the page by /api/ladybelle-demo)
//   TURNSTILE_SECRET_KEY  secret (encrypted Pages secret): never sent anywhere except to Cloudflare's siteverify
// FAIL CLOSED: if either is missing on a real host, no session or book token is minted (503 human_check_unavailable) and the
// missing NAMES are logged. Test-only switches, honored ONLY when the request host is localhost / 127.0.0.1:
//   TURNSTILE_TEST_BYPASS=1   skips the check (local tests that do not exercise Turnstile)
//   TURNSTILE_VERIFY_URL      points siteverify at a local mock
export const HUMAN_ACTION = 'ladybelle_session';
export const DEFAULT_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export function isLocalRequest(request) {
  const h = new URL(request.url).hostname;
  return h === 'localhost' || h === '127.0.0.1';
}
// Which required settings are missing (NAMES only; never values). bookSecretAlt: NAPSTER_API_KEY also signs page tokens.
export function missingSettings(env, request, { kv = ['LB_KV', 'AISO_KV'], needNapster = true } = {}) {
  const local = request ? isLocalRequest(request) : false;
  const stub = local && env.NAPSTER_STUB === '1';
  const bypass = local && env.TURNSTILE_TEST_BYPASS === '1';
  const miss = [];
  if (needNapster && !env.NAPSTER_API_KEY && !stub) miss.push('NAPSTER_API_KEY');
  if (!env.BOOK_TOKEN_SECRET && !env.NAPSTER_API_KEY) miss.push('BOOK_TOKEN_SECRET');
  if (!bypass) {
    if (!env.TURNSTILE_SITE_KEY) miss.push('TURNSTILE_SITE_KEY');
    if (!env.TURNSTILE_SECRET_KEY) miss.push('TURNSTILE_SECRET_KEY');
  }
  if (!kv.some(k => env[k])) miss.push('KV binding (' + kv.join(' or ') + ')');
  return miss;
}
const logged = new Set();
// One log line per distinct missing-set per isolate (Cloudflare logs / `wrangler pages deployment tail`). Names only.
export function logMissing(where, miss) {
  if (!miss.length) return;
  const k = where + '|' + miss.join(',');
  if (logged.has(k)) return;
  logged.add(k);
  console.error('ladybelle: ' + where + ' - missing required setting(s): ' + miss.join(', ') + ' (names only; set them in the Pages project)');
}
// What the PUBLIC status endpoint says: whether Turnstile is required (and the public site key), and a ready flag. No names.
export function publicHealth(env, request, opts) {
  const miss = missingSettings(env, request, opts);
  logMissing('status', miss);
  const bypass = isLocalRequest(request) && env.TURNSTILE_TEST_BYPASS === '1';
  const human = bypass ? { required: false } : (env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY ? { required: true, site_key: env.TURNSTILE_SITE_KEY, action: HUMAN_ACTION } : { required: true, site_key: '', unavailable: true });
  return { ready: miss.length === 0, human };
}

// -> { ok: true } or { ok: false, status, error }. `body` is the parsed JSON request body (may be {}).
export async function humanCheck(request, env, body) {
  const local = isLocalRequest(request);
  if (local && env.TURNSTILE_TEST_BYPASS === '1') return { ok: true, bypass: true };
  const secret = env.TURNSTILE_SECRET_KEY;
  if (!secret || !env.TURNSTILE_SITE_KEY) {
    logMissing('token endpoint', missingSettings(env, request));
    return { ok: false, status: 503, error: 'human_check_unavailable' };
  }
  const token = body && typeof body.cf_turnstile === 'string' ? body.cf_turnstile : '';
  if (!token || token.length > 2048) return { ok: false, status: 403, error: 'human_check' };
  const url = local && env.TURNSTILE_VERIFY_URL ? env.TURNSTILE_VERIFY_URL : DEFAULT_VERIFY_URL;
  const form = new URLSearchParams({ secret, response: token });
  const ip = request.headers.get('CF-Connecting-IP'); if (ip) form.set('remoteip', ip);
  let r;
  const ac = new AbortController(); const to = setTimeout(() => ac.abort(), 6000);
  try {
    const res = await fetch(url, { method: 'POST', body: form, signal: ac.signal });
    r = await res.json();
  } catch (e) {
    console.error('ladybelle: Turnstile siteverify unreachable (' + (e && e.name) + ')');
    return { ok: false, status: 503, error: 'human_check_unavailable' };
  } finally { clearTimeout(to); }
  if (!r || r.success !== true) return { ok: false, status: 403, error: 'human_check' };
  // N2: an empty or missing action is refused (a widget with no action must not pass this check).
  if (r.action !== HUMAN_ACTION) return { ok: false, status: 403, error: 'human_check' };
  const host = new URL(request.url).hostname, h = String(r.hostname || '');
  const hostOk = h === host || h === 'www.' + host || 'www.' + h === host || (local && h === 'localhost');
  if (!hostOk) return { ok: false, status: 403, error: 'human_check' };
  return { ok: true };
}
