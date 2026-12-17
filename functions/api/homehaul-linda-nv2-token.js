// Cloudflare Pages Function - token endpoint for LINDA NV2, HomeHaul's AI agent on avataragency.ai/homehaul (unlisted).
// Built from santa-nv2-token.js (Michael, 2026-12-16). Anyone with the link can talk to her, so it is ORIGIN-CHECKED and
// RATE-LIMITED per IP and per day. Required env var: NAPSTER_API_KEY. Optional binding: AISO_KV.
// Her opening line is FIRST_VISIT below: change the text and deploy; no video render is needed.
// Empty AGENT_ID = 503 -> linda-stage.js replays her recorded intro, so the page never dead-ends.
// Runbook: C:\Dev\livebrand-ops\homehaul-linda-nv2 (build-linda-twin.ps1, build-linda-agent.ps1).

const AGENT_ID = ''; // livebrand-ops/homehaul-linda-nv2/.agent-id, once -Mode agent has run
const ALLOWED_ORIGINS = ['https://avataragency.ai', 'https://www.avataragency.ai'];
const PER_IP_PER_HOUR = 8;
const PER_DAY = 80;
const VISITOR_COOKIE = 'aa_linda_vid';
const VISITOR_MAX_AGE = 60 * 60 * 24 * 365;
const COOKIE_PATH = '/api';   // the visitor cookies must reach this endpoint

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') return json({ error: 'POST only' }, 405);

  const origin = request.headers.get('Origin') || '';
  if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'Forbidden' }, 403);

  if (!AGENT_ID) return json({ error: 'Linda NV2 is not configured yet' }, 503);

  const API_KEY = env.NAPSTER_API_KEY;
  if (!API_KEY) return json({ error: 'Server misconfigured' }, 500);

  if (env.AISO_KV) {
    const now = new Date().toISOString(), ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    for (const [key, max, ttl] of [['rl:linda-nv2:' + ip + ':' + now.slice(0, 13), PER_IP_PER_HOUR, 3700], ['rl:linda-nv2:day:' + now.slice(0, 10), PER_DAY, 90000]]) {
      const n = parseInt((await env.AISO_KV.get(key)) || '0', 10);
      if (n >= max) return json({ error: 'Too many sessions' }, 429);
      await env.AISO_KV.put(key, String(n + 1), { expirationTtl: ttl });
    }
  }

  const cookies = request.headers.get('Cookie') || '';
  const known = cookies.match(new RegExp('(?:^|;\\s*)' + VISITOR_COOKIE + '=([a-f0-9]{32})(?:;|$)'));
  const visitorId = known ? known[1] : crypto.randomUUID().replace(/-/g, '');
  // linda-stage.js sets aa_linda_seen once a live conversation has really started in this browser.
  const seen = /(?:^|;\s*)aa_linda_seen=1(?:;|$)/.test(cookies);
  const returning = Boolean(known && seen);
  const connection = { channelType: 'webrtc', externalClientId: visitorId, initialSpeech: returning ? WELCOME_BACK : FIRST_VISIT };

  try {
    const r = await fetch(`https://companion-api.napster.com/public/agents/${AGENT_ID}/connections`, {
      method: 'POST',
      headers: { 'X-Api-Key': API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(connection),
    });
    if (!r.ok) {
      console.error('Napster token error (Linda NV2):', r.status);
      return json({ error: 'Could not create session' }, r.status === 429 ? 429 : 502);
    }
    const data = await r.json();
    const setCookie = `${VISITOR_COOKIE}=${visitorId}; Path=${COOKIE_PATH}; Max-Age=${VISITOR_MAX_AGE}; Secure; HttpOnly; SameSite=Lax`;
    return json({ token: data.token }, 200, { 'Set-Cookie': setCookie });
  } catch (err) {
    console.error('Linda NV2 token function error:', err && err.name);
    return json({ error: 'Internal error' }, 500);
  }
}

// Same wording as the OPENING in her instructions (livebrand-ops/homehaul-linda-nv2/instructions.src.md).
const FIRST_VISIT = "Speak first, immediately, before the visitor says anything, in English, warm and calm. Say exactly these " +
  "words and nothing else, then wait for the answer: Hi, I'm Linda, HomeHaul's AI agent. Tell me a little about the home you're working on.";

const WELCOME_BACK = "Speak first, immediately, before the visitor says anything, in English. This visitor has talked with you " +
  "before. Welcome them back warmly in one short sentence - do not repeat your introduction. If you remember what you talked " +
  "about last time, mention it in a few words; otherwise ask how things are going with the home. Under ten seconds.";

function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...extraHeaders },
  });
}
