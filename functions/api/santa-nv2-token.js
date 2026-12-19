// Cloudflare Pages Function - PUBLIC token endpoint for SANTA NV2, the AvatarAgency holiday greeting (/santa/).
// Built from seger-nv2-token.js (Michael, 2026-12-13). Anyone with the link can talk to him, so it is ORIGIN-CHECKED and
// RATE-LIMITED per IP, with its own budget. Required env var: NAPSTER_API_KEY. Optional binding: AISO_KV.
// His opening line is FIRST_VISIT below: change the text and deploy; no video render is needed.
// Empty AGENT_ID = 503 -> santa-stage.js replays his recorded greeting, so the page never dead-ends.

const AGENT_ID = '9ee63614-d4e3-4109-92e4-353b648b47fd'; // livebrand-ops/santa-nv2/.agent-id
const ALLOWED_ORIGINS = ['https://avataragency.ai', 'https://www.avataragency.ai'];
const PER_IP_PER_HOUR = 15;   // was 8; hovering Talk now makes a token early (at most one per 30 s)
const VISITOR_COOKIE = 'aa_santa_vid';
const VISITOR_MAX_AGE = 60 * 60 * 24 * 365;
const COOKIE_PATH = '/api';   // the visitor cookies must reach this endpoint

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') return json({ error: 'POST only' }, 405);

  const origin = request.headers.get('Origin') || '';
  if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'Forbidden' }, 403);

  if (!AGENT_ID) return json({ error: 'Santa NV2 is not configured yet' }, 503);

  const API_KEY = env.NAPSTER_API_KEY;
  if (!API_KEY) return json({ error: 'Server misconfigured' }, 500);

  if (env.AISO_KV) {
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const key = 'rl:santa-nv2-public:' + ip + ':' + new Date().toISOString().slice(0, 13);
    const n = parseInt((await env.AISO_KV.get(key)) || '0', 10);
    if (n >= PER_IP_PER_HOUR) return json({ error: 'Too many sessions' }, 429);
    await env.AISO_KV.put(key, String(n + 1), { expirationTtl: 3700 });
  }

  const cookies = request.headers.get('Cookie') || '';
  const known = cookies.match(new RegExp('(?:^|;\\s*)' + VISITOR_COOKIE + '=([a-f0-9]{32})(?:;|$)'));
  const visitorId = known ? known[1] : crypto.randomUUID().replace(/-/g, '');
  // santa-stage.js sets aa_santa_seen once a live conversation has really started in this browser.
  const seen = /(?:^|;\s*)aa_santa_seen=1(?:;|$)/.test(cookies);
  const returning = Boolean(known && seen);
  const connection = { channelType: 'webrtc', externalClientId: visitorId, initialSpeech: returning ? WELCOME_BACK : FIRST_VISIT };

  try {
    const r = await fetch(`https://companion-api.napster.com/public/agents/${AGENT_ID}/connections`, {
      method: 'POST',
      headers: { 'X-Api-Key': API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(connection),
    });
    if (!r.ok) {
      const detail = await r.text();
      console.error('Napster token error (Santa NV2):', r.status, detail);
      return json({ error: 'Could not create session' }, r.status === 429 ? 429 : 502);
    }
    const data = await r.json();
    const setCookie = `${VISITOR_COOKIE}=${visitorId}; Path=${COOKIE_PATH}; Max-Age=${VISITOR_MAX_AGE}; Secure; HttpOnly; SameSite=Lax`;
    return json({ token: data.token }, 200, { 'Set-Cookie': setCookie });
  } catch (err) {
    console.error('Santa NV2 token function error:', err);
    return json({ error: 'Internal error' }, 500);
  }
}

// Same wording as the OPENING in his instructions (livebrand-ops/santa-nv2/instructions.src.md).
const FIRST_VISIT = "Speak first, immediately, before the visitor says anything, in English, warm and jolly. Say exactly these " +
  "words and nothing else, then wait for the answer: Ho, ho, ho, there you are. Merry Christmas. I'm minding the workshop today " +
  "as a favor to my friends at Avatar Agency. So tell me, what are you hoping for this Christmas?";

const WELCOME_BACK = "Speak first, immediately, before the visitor says anything, in English. This visitor has talked with you " +
  "before. Welcome them back like an old friend and wish them a Merry Christmas - do not repeat your introduction. If you " +
  "remember what you talked about last time, mention it in a few words; otherwise ask how their holidays are going. Under " +
  "ten seconds, warm and jolly.";

function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...extraHeaders },
  });
}
