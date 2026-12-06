// SERVER-ONLY: the 5-minute FREE DEMO guard for Lady Belle's live conversation on Adele Harrison's portal pages
// (Michael, 2026-12-05: free demo only, no subscription, no payments). Ported from talesofladybelle
// server/ladybelle-demo.js (Ada, STAGED, not deployed). Used by functions/api/ladybelle-nv2-token.js (Version A),
// functions/api/ladybelle-adele-token.js (Version B) and functions/api/ladybelle-demo.js.
// NOT used by the gated /avatarstages/api/ladybelle-token (/work, /avatarstages): the portfolio keeps its 10-minute cap.
//
// One record per visitor, keyed by that version's EXISTING random visitor cookie (HttpOnly, Path=/api). Minimal data: no
// name, no IP, no email, nothing about the child. Record = { used: seconds already charged, open: ms when the open
// session was minted (0 = none), cap: seconds that session may use }.
//   · Minting a session first CHARGES any session still open (time since it was minted, up to its cap), so a browser
//     that never reports its end can never get more than the free total.
//   · An honest hang-up / timer end reports "end" and is charged only the time it really used.
//   · When nothing is left, the token endpoint refuses to mint (403 demo_over) and the page shows the sleep overlay.
// Storage: the EXISTING AISO_KV binding (already used for the per-IP limits). No new namespace. If no KV is bound, the
// guard is skipped (client timer only) and the response says so (guard:"off").
// Settings (Pages env vars, all optional): DEMO_SECONDS (default 300), DEMO_RESET_HOURS (default 8760 = one year).
export const DEMO_VERSIONS = {
  a: { cookie: 'aa_belle_vid', prefix: 'demo:ladybelle:' },          // Version A (approved British voice)
  b: { cookie: 'aa_belle_adele_vid', prefix: 'demo:ladybelle-adele:' }, // Version B (Adele's own voice, test twin)
};

export function demoSettings(env) {
  const total = Math.max(1, parseInt(env.DEMO_SECONDS || '300', 10) || 300);
  const resetH = Math.max(1, parseInt(env.DEMO_RESET_HOURS || '8760', 10) || 8760);
  return { total, ttl: resetH * 3600 };
}
export function visitorFrom(request, ver) {
  const m = (request.headers.get('Cookie') || '').match(new RegExp('(?:^|;\\s*)' + ver.cookie + '=([a-f0-9]{32})(?:;|$)'));
  return m ? m[1] : null;
}
function kv(env) { return env.AISO_KV || null; }
async function read(env, ver, vid) {
  const raw = await kv(env).get(ver.prefix + vid);
  try { const r = JSON.parse(raw || 'null'); if (r && typeof r.used === 'number') return r; } catch (e) {}
  return { used: 0, open: 0, cap: 0 };
}
async function write(env, ver, vid, rec, ttl) { await kv(env).put(ver.prefix + vid, JSON.stringify(rec), { expirationTtl: ttl }); }
function settle(rec, now) {
  if (!rec.open) return rec;
  const s = Math.max(0, Math.min(rec.cap, Math.ceil((now - rec.open) / 1000)));
  return { used: rec.used + s, open: 0, cap: 0 };
}
export async function demoStatus(env, ver, vid, now = Date.now()) {
  const { total } = demoSettings(env);
  if (!kv(env)) return { guard: 'off', total_s: total, remaining_s: total, over: false };
  if (!vid) return { guard: 'on', total_s: total, remaining_s: total, over: false };
  const r = settle(await read(env, ver, vid), now);
  const remaining = Math.max(0, total - r.used);
  return { guard: 'on', total_s: total, remaining_s: remaining, over: remaining <= 0 };
}
export async function demoOpen(env, ver, vid, now = Date.now()) {
  const { total, ttl } = demoSettings(env);
  if (!kv(env)) return { ok: true, guard: 'off', total_s: total, remaining_s: total };
  const r = settle(await read(env, ver, vid), now);
  const remaining = Math.max(0, total - r.used);
  if (remaining < 3) { await write(env, ver, vid, r, ttl); return { ok: false, guard: 'on', total_s: total, remaining_s: 0 }; }
  await write(env, ver, vid, { used: r.used, open: now, cap: remaining }, ttl);
  return { ok: true, guard: 'on', total_s: total, remaining_s: remaining };
}
export async function demoCancel(env, ver, vid) {
  if (!kv(env) || !vid) return;
  const { ttl } = demoSettings(env);
  const r = await read(env, ver, vid);
  if (r.open) await write(env, ver, vid, { used: r.used, open: 0, cap: 0 }, ttl);
}
export async function demoEnd(env, ver, vid, now = Date.now()) {
  if (!kv(env) || !vid) return demoStatus(env, ver, vid, now);
  const { ttl } = demoSettings(env);
  const r = await read(env, ver, vid);
  if (r.open) await write(env, ver, vid, settle(r, now), ttl);
  return demoStatus(env, ver, vid, now);
}
// Origin check shared by the token and demo endpoints. EXTRA_ALLOWED_ORIGINS (comma list) is for local testing only.
export function originOk(request, env, base) {
  const extra = String(env.EXTRA_ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
  return base.concat(extra).includes(request.headers.get('Origin') || '');
}
