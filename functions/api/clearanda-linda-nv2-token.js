// Cloudflare Pages Function - token endpoint for CLEARANDA's Linda, on avataragency.ai/clearanda (unlisted).
// A separate copy of homehaul-linda-nv2-token.js (Michael, 2026-12-22): own agent, limits and cookies. Anyone with the link can talk to her, so it is ORIGIN-CHECKED and
// RATE-LIMITED per IP and per day. Required env var: NAPSTER_API_KEY. Optional binding: AISO_KV.
// Her opening line is FIRST_VISIT below: change the text and deploy; no video render is needed.
// Empty AGENT_ID = 503 -> clearanda/linda-stage.js says she can't talk live yet, and the tap-to-answer questions still work.
// Runbook: C:\Dev\livebrand-ops\clearanda-linda-nv2 (BUILD.ps1).

const AGENT_ID = 'a6c65636-cd93-4de9-ac68-30b01cd3e8a1'; // livebrand-ops/clearanda-linda-nv2/.agent-id, once BUILD.ps1 has run
const ALLOWED_ORIGINS = ['https://avataragency.ai', 'https://www.avataragency.ai'];
const PER_IP_PER_HOUR = 15;   // was 8; hovering Talk now makes a token early (at most one per 30 s)
const PER_DAY = 80;
const VISITOR_COOKIE = 'aa_clearanda_vid';
const VISITOR_MAX_AGE = 60 * 60 * 24 * 365;
const COOKIE_PATH = '/api';   // the visitor cookies must reach this endpoint

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') return json({ error: 'POST only' }, 405);

  const origin = request.headers.get('Origin') || '';
  if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'Forbidden' }, 403);

  if (!AGENT_ID) return json({ error: 'Clearanda Linda is not configured yet' }, 503);

  // The page asks once, on load, whether she is live ({"probe":true}). Makes no session and uses no limit.
  let ask = {};
  try { ask = (await request.json()) || {}; } catch {}
  if (ask.probe) return json({ live: true });

  const API_KEY = env.NAPSTER_API_KEY;
  if (!API_KEY) return json({ error: 'Server misconfigured' }, 500);

  if (env.AISO_KV) {
    const now = new Date().toISOString(), ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    for (const [key, max, ttl] of [['rl:clearanda-nv2:' + ip + ':' + now.slice(0, 13), PER_IP_PER_HOUR, 3700], ['rl:clearanda-nv2:day:' + now.slice(0, 10), PER_DAY, 90000]]) {
      const n = parseInt((await env.AISO_KV.get(key)) || '0', 10);
      if (n >= max) return json({ error: 'Too many sessions' }, 429);
      await env.AISO_KV.put(key, String(n + 1), { expirationTtl: ttl });
    }
  }

  const cookies = request.headers.get('Cookie') || '';
  const known = cookies.match(new RegExp('(?:^|;\\s*)' + VISITOR_COOKIE + '=([a-f0-9]{32})(?:;|$)'));
  const visitorId = known ? known[1] : crypto.randomUUID().replace(/-/g, '');
  // linda-stage.js sets aa_clearanda_seen once a live conversation has really started in this browser.
  const seen = /(?:^|;\s*)aa_clearanda_seen=1(?:;|$)/.test(cookies);
  const returning = Boolean(known && seen);
  // warm = linda-stage.js connects her quietly before the visitor taps (PRESTART). She stays silent; on the tap the page
  // sends `greet` as a page turn, so she says the same opening line then.
  const warm = Boolean(ask.warm);
  const connection = { channelType: 'webrtc', externalClientId: visitorId, initialSpeech: warm ? SILENT_START : ask.asked ? ASKED_FIRST : returning ? WELCOME_BACK : FIRST_VISIT };

  try {
    const r = await fetch(`https://companion-api.napster.com/public/agents/${AGENT_ID}/connections`, {
      method: 'POST',
      headers: { 'X-Api-Key': API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(connection),
    });
    if (!r.ok) {
      console.error('Napster token error (Clearanda Linda):', r.status);
      return json({ error: 'Could not create session' }, r.status === 429 ? 429 : 502);
    }
    const data = await r.json();
    const setCookie = `${VISITOR_COOKIE}=${visitorId}; Path=${COOKIE_PATH}; Max-Age=${VISITOR_MAX_AGE}; Secure; HttpOnly; SameSite=Lax`;
    const body = { token: data.token };
    if (warm) body.greet = returning ? GREET_BACK : GREET_FIRST;
    return json(body, 200, { 'Set-Cookie': setCookie });
  } catch (err) {
    console.error('Clearanda Linda token function error:', err && err.name);
    return json({ error: 'Internal error' }, 500);
  }
}

// Same wording as the OPENING in her instructions (livebrand-ops/clearanda-linda-nv2/instructions.src.md).
const FIRST_VISIT = "Speak first, immediately, before the visitor says anything, in English, warm and calm. Say exactly these " +
  "words and nothing else, then wait for the answer: Hi, I'm Linda, Clearanda's AI agent. I help people clear any space, from a single room to a whole building, quickly and kindly. I can answer your questions and help you get a price. So, what kind of space are you clearing?";

// The visitor typed a question before she was connected: the page sends it a few seconds after this hello.
const ASKED_FIRST = "Speak first, immediately, in English, warm and calm. Say exactly these words and nothing else: Hi, I'm Linda, " +
  "Clearanda's AI agent. Then stop and wait: the visitor's question comes next, in a message from the page.";

// Michael 12-30: she held on to the last conversation when he had a different property.
const NEW_TODAY = "They may be calling about a different place today. If they say so, forget the old space, ZIP code and address, and ask for the new ones. " +
  "Never use details from last time unless they say it is the same place.";
const WELCOME_BACK = "Speak first, immediately, before the visitor says anything, in English. This visitor has talked with you " +
  "before. Welcome them back warmly in one short sentence - do not repeat your introduction. If you remember what you talked " +
  "about last time, mention it in a few words; otherwise ask how things are going with their space. Under ten seconds. " + NEW_TODAY;

// PRESTART: connected early, silent until the page says the visitor pressed Talk.
const SILENT_START = "Do not speak. Stay completely silent and wait. A message from the page will tell you when the visitor is here.";
const GREET_FIRST = "The visitor just pressed Talk to Linda. Speak now, in English, warm and calm. Say exactly these words and nothing " +
  "else, then wait for the answer: Hi, I'm Linda, Clearanda's AI agent. I help people clear any space, from a single room to a whole building, quickly and kindly. I can answer your questions and help you get a price. So, what kind of space are you clearing?";
const GREET_BACK = "The visitor just pressed Talk to Linda. This visitor has talked with you before. Speak now, in English: welcome them " +
  "back warmly in one short sentence - do not repeat your introduction. If you remember what you talked about last time, mention " +
  "it in a few words; otherwise ask how things are going with their space. Under ten seconds. " + NEW_TODAY;

function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...extraHeaders },
  });
}
