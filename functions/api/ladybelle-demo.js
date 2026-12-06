// Cloudflare Pages Function: the 5-minute free demo status for Lady Belle on Adele's portal pages
// (functions/_lib/ladybelle-demo.js has the rules). 2026-12-05, Ada, STAGED, not deployed.
//   GET  /api/ladybelle-demo?v=a|b                    -> { total_s, remaining_s, over, guard }
//   POST /api/ladybelle-demo?v=a|b {"action":"end"}   (keepalive fetch on hang-up / timer end / page close)
// v=a: Version A (/clients/aharrison/lady-belle/, cookie aa_belle_vid). v=b: Version B (lady-belle-adele, aa_belle_adele_vid).
// Same origin only. Reads the existing visitor cookie (Path=/api); sets nothing; stores nothing else.
import { DEMO_VERSIONS, demoStatus, demoEnd, visitorFrom, originOk } from '../_lib/ladybelle-demo.js';
import { publicHealth } from '../_lib/ladybelle-guard.js';

const ALLOWED_ORIGINS = ['https://avataragency.ai', 'https://www.avataragency.ai'];

export async function onRequest({ request, env }) {
  if (request.method !== 'GET' && request.method !== 'POST') return json({ error: 'GET or POST only' }, 405);
  const ver = DEMO_VERSIONS[new URL(request.url).searchParams.get('v') || 'a'];
  if (!ver) return json({ error: 'Unknown version' }, 400);
  if (request.method === 'POST' && !originOk(request, env, ALLOWED_ORIGINS)) return json({ error: 'Forbidden' }, 403);
  const vid = visitorFrom(request, ver);
  // GET also tells the page whether the human check (Turnstile) is on + its PUBLIC site key, and ready:false when a required
  // secret/binding is missing (the NAMES go to the function log, not to the page).
  if (request.method === 'GET') return json({ ...(await demoStatus(env, ver, vid)), ...publicHealth(env, request, { kv: ['AISO_KV'] }) });
  let action = '';
  try { action = String((await request.json()).action || ''); } catch (e) {}
  if (action !== 'end') return json({ error: 'Unknown action' }, 400);
  return json(await demoEnd(env, ver, vid));
}
function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
