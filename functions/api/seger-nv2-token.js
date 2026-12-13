// Cloudflare Pages Function — PUBLIC token endpoint for SEGER NV2, the Office Therapist dog on the Armond Dalton concept
// demo (/clients/armonddalton/our-team.html#seger). Built from ethica-nv2-token.js (Michael, 2026-12-06).
// Anyone with the demo link can talk to him, so it is ORIGIN-CHECKED and RATE-LIMITED per IP, with its own budget.
//
// Required env var: NAPSTER_API_KEY. Optional binding: AISO_KV (per-IP rate limit).
// Fleet standard: #2 memory = externalClientId from an anonymous visitor cookie; #8 speaks first = initialSpeech
// (first visit vs welcome back). Demo scope (Michael 12-06): no booking, no lead form.
//
// Agent: livebrand-ops/seger-nv2/.agent-id once created. Empty AGENT_ID = 503 -> seger-stage.js falls back to his
// scripted lines, so the page never dead-ends.

const AGENT_ID = '298293f3-5bb7-406a-b263-74b41acac079'; // NV2 Seger (livebrand-ops/seger-nv2/.agent-id), twin 1ecf67e6 v2 + persona repair 2026-12-09
const ALLOWED_ORIGINS = ['https://avataragency.ai', 'https://www.avataragency.ai'];
const PER_IP_PER_HOUR = 8;
const VISITOR_COOKIE = 'aa_seger_vid';
const VISITOR_MAX_AGE = 60 * 60 * 24 * 365;
const COOKIE_PATH = '/api';   // the visitor cookies must reach this endpoint

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') return json({ error: 'POST only' }, 405);

  const origin = request.headers.get('Origin') || '';
  if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'Forbidden' }, 403);

  if (!AGENT_ID) return json({ error: 'Seger NV2 is not configured yet' }, 503);

  const API_KEY = env.NAPSTER_API_KEY;
  if (!API_KEY) return json({ error: 'Server misconfigured' }, 500);

  if (env.AISO_KV) {
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const key = 'rl:seger-nv2-public:' + ip + ':' + new Date().toISOString().slice(0, 13);
    const n = parseInt((await env.AISO_KV.get(key)) || '0', 10);
    if (n >= PER_IP_PER_HOUR) return json({ error: 'Too many sessions' }, 429);
    await env.AISO_KV.put(key, String(n + 1), { expirationTtl: 3700 });
  }

  const cookies = request.headers.get('Cookie') || '';
  const known = cookies.match(new RegExp('(?:^|;\\s*)' + VISITOR_COOKIE + '=([a-f0-9]{32})(?:;|$)'));
  const visitorId = known ? known[1] : crypto.randomUUID().replace(/-/g, '');
  // seger-stage.js sets aa_seger_seen once a live conversation has really started in this browser.
  const seen = /(?:^|;\s*)aa_seger_seen=1(?:;|$)/.test(cookies);
  const returning = Boolean(known && seen);
  // The Christmas greeting page (/clients/armonddalton/xmas) asks for its own opening. Any other value is ignored.
  const holiday = new URL(request.url).searchParams.get('page') === 'xmas';
  const connection = { channelType: 'webrtc', externalClientId: visitorId, initialSpeech: holiday ? HOLIDAY : returning ? WELCOME_BACK : FIRST_VISIT };

  try {
    const r = await fetch(`https://companion-api.napster.com/public/agents/${AGENT_ID}/connections`, {
      method: 'POST',
      headers: { 'X-Api-Key': API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(connection),
    });
    if (!r.ok) {
      const detail = await r.text();
      console.error('Napster token error (Seger NV2):', r.status, detail);
      return json({ error: 'Could not create session' }, r.status === 429 ? 429 : 502);
    }
    const data = await r.json();
    const setCookie = `${VISITOR_COOKIE}=${visitorId}; Path=${COOKIE_PATH}; Max-Age=${VISITOR_MAX_AGE}; Secure; HttpOnly; SameSite=Lax`;
    return json({ token: data.token }, 200, { 'Set-Cookie': setCookie });
  } catch (err) {
    console.error('Seger NV2 token function error:', err);
    return json({ error: 'Internal error' }, 500);
  }
}

// Guidance, not a script — the model paraphrases initialSpeech. Matches the OPENING in his instructions.
const FIRST_VISIT = "Speak first, immediately, before the visitor says anything, in English. Calm, warm and deadpan: " +
  "you're Seeger Leverett, the Office Therapist at Armond Dalton. Invite them to have a seat and ask, gently, what is " +
  "weighing on them today: an audit due, balances that won't tie, or a pep talk. Under ten seconds. Never wink at the joke.";

const WELCOME_BACK = "Speak first, immediately, before the visitor says anything, in English. This visitor has had a " +
  "session with you before. Welcome them back calmly, like a therapist greeting a regular - do not repeat your " +
  "introduction. If you remember what you talked about last time, mention it in a few words and ask how that is going; " +
  "otherwise ask what brings them back today. Under ten seconds, warm and deadpan.";

// Christmas greeting page only. Wording approved by Michael 2026-12-12; unlike the two above, say it as written.
const HOLIDAY = "Speak first, immediately, before the visitor says anything, in English, warm and deadpan. Say exactly these " +
  "words and nothing else, then wait for the answer: Merry Christmas to the Armond Dalton Team. I'm Seeger, your Office " +
  "Therapist. I checked the nice list twice, and it ties out. So, how are your holidays going?";

function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...extraHeaders },
  });
}
