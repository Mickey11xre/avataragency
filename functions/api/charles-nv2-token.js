// Cloudflare Pages Function — PUBLIC token endpoint for CHARLES WARD NV2, the fictional engagement partner (Lilts Berger
// & Associates, CPAs) on the Armond Dalton "Oceanview Marine Company" audit-simulation concept page
// (/clients/armonddalton/marina, stage mount #ov-mount). Ported from seger-nv2-token.js (2026-12-08).
// Anyone with the demo link can talk to him, so it is ORIGIN-CHECKED and RATE-LIMITED per IP, with its own budget.
//
// Required env var: NAPSTER_API_KEY. Optional binding: AISO_KV (per-IP rate limit).
// Fleet standard: #2 memory = externalClientId from an anonymous visitor cookie; #8 speaks first = initialSpeech
// (first visit = the Welcome from SCRIPT.welcome in demo/oceanview.js, in spoken form; returning = welcome back).
//
// Agent: livebrand-ops/charles-nv2/.agent-id once created. Empty AGENT_ID = 503 -> the stage stays on the scripted
// Charles (oceanview.js SCRIPT), so the page never dead-ends.

// 2026-12-09: twin 26648e76-a672-4263-8355-b3622d6a3188 reached v2, persona repaired, agent created (Michael).
const AGENT_ID = '3d1b2b24-e821-415d-9b87-dee61c89968a'; // NV2 Charles Ward (livebrand-ops/charles-nv2/.agent-id)
const ALLOWED_ORIGINS = ['https://avataragency.ai', 'https://www.avataragency.ai'];
const PER_IP_PER_HOUR = 30;   // Michael 12-10: a demo room or class shares one IP (was 8, the fleet default)
const VISITOR_COOKIE = 'aa_charles_vid';
const VISITOR_MAX_AGE = 60 * 60 * 24 * 365;
const COOKIE_PATH = '/api';   // the visitor cookies must reach this endpoint

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') return json({ error: 'POST only' }, 405);

  const origin = request.headers.get('Origin') || '';
  if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'Forbidden' }, 403);

  if (!AGENT_ID) return json({ error: 'Charles is not configured yet' }, 503);

  const API_KEY = env.NAPSTER_API_KEY;
  if (!API_KEY) return json({ error: 'Server misconfigured' }, 500);

  if (env.AISO_KV) {
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const key = 'rl:charles-nv2-public:' + ip + ':' + new Date().toISOString().slice(0, 13);
    const n = parseInt((await env.AISO_KV.get(key)) || '0', 10);
    if (n >= PER_IP_PER_HOUR) return json({ error: 'Too many sessions' }, 429);
    await env.AISO_KV.put(key, String(n + 1), { expirationTtl: 3700 });
  }

  const cookies = request.headers.get('Cookie') || '';
  const known = cookies.match(new RegExp('(?:^|;\\s*)' + VISITOR_COOKIE + '=([a-f0-9]{32})(?:;|$)'));
  const visitorId = known ? known[1] : crypto.randomUUID().replace(/-/g, '');
  // The Charles stage (oceanview.js revealLive) sets aa_charles_seen=1 once a live conversation has really started in
  // this browser, so a returning visitor gets the short welcome-back instead of the full Welcome.
  const seen = /(?:^|;\s*)aa_charles_seen=1(?:;|$)/.test(cookies);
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
      console.error('Napster token error (Charles NV2):', r.status, detail);
      return json({ error: 'Could not create session' }, r.status === 429 ? 429 : 502);
    }
    const data = await r.json();
    const setCookie = `${VISITOR_COOKIE}=${visitorId}; Path=${COOKIE_PATH}; Max-Age=${VISITOR_MAX_AGE}; Secure; HttpOnly; SameSite=Lax`;
    return json({ token: data.token }, 200, { 'Set-Cookie': setCookie });
  } catch (err) {
    console.error('Charles NV2 token function error:', err);
    return json({ error: 'Internal error' }, 500);
  }
}

// The Welcome = SCRIPT.welcome.a in clients/armonddalton/demo/oceanview.js, in SPOKEN form (no digits, no ampersand).
// Handoff rule: the opening line is the Welcome, said once, never repeated. Keep this in step with oceanview.js and the
// OPENING in charles-nv2/instructions.md if the script changes (e.g. if Michael drops the years).
const WELCOME =
  "Welcome to the team. I'm Charles Ward, engagement partner at Lilts Berger and Associates, C-P-As. " +
  "You're joining us as a first-year staff auditor on the audit of Oceanview Marine Company's twenty twenty-four " +
  "financial statements. You're picking up where Bill Cullen left off. He's been pulled onto other engagements. " +
  "Oceanview's year end was December thirty-first, and today is February eighteenth, twenty twenty-five. " +
  "Your job is to complete the audit and prepare the file for my review. Start with the permanent file to get to " +
  "know the client, and ask me anything using the questions on the right.";

const FIRST_VISIT = "Speak first, immediately, before the visitor says anything, in English. Say this welcome word " +
  "for word, calm and professional, then stop and wait. Say it once only and never repeat it later in the " +
  'conversation: "' + WELCOME + '"';

const WELCOME_BACK = "Speak first, immediately, before the visitor says anything, in English. This visitor has been " +
  "here before and has already heard your welcome - do not repeat it. Welcome them back in one or two sentences, " +
  "calm and professional, like a partner greeting a staff auditor on the engagement. If you remember what you talked " +
  "about last time, mention it in a few words; otherwise ask what they would like to go over. Under ten seconds.";

function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...extraHeaders },
  });
}
