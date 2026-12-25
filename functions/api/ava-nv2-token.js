// Cloudflare Pages Function — mints a short-lived Napster session token for Ava NV2, the live talking
// agent on the avataragency.ai homepage ("Talk to Ava", home-next/ava-panel.js → CFG.TOKEN_ENDPOINT).
//
// ✅ WIRED 2026-10-05 (Michael's go) to agent 1b0d0cb1 "Ava - Avatar Agency website (NV2-S) [en TEST]", created
//    English-locked from birth (`language: "en"` at creation). Same Seedance twin 93d5c657, same knowledge base
//    2c1980f2, same instructions and audio settings as before. Why: agent 5d72dc62 (2026-10-01 to 10-05, born WITHOUT a
//    language, `en` PATCHed on 10-02) still answered English questions in Spanish and German. ROLLBACK = put
//    '5d72dc62-ab7d-43b5-b781-0dc91e9a690b' back below; that agent is kept untouched.
//    Which agent id is which: livebrand-ops/AGENT-ROSTER.md.
//
// Required env var (Cloudflare Pages → Settings → Environment variables):
//   NAPSTER_API_KEY — the Napster Managed API key  (a redeploy is needed for a changed env var)
// Optional binding: AISO_KV — enables the per-IP rate limit below.
//
// Napster allows 5 concurrent sessions for the whole account, and every session is metered, so this
// endpoint only answers requests from our own pages and limits how fast one visitor can open sessions.

const AGENT_ID = '1b0d0cb1-231a-48fe-8f31-5cbaa317417d'; // Ava - Avatar Agency website (NV2-S) [en TEST], English from birth
const ALLOWED_ORIGINS = ['https://avataragency.ai', 'https://www.avataragency.ai'];
const EARLY_PER_IP_PER_HOUR = 6, EARLY_PER_DAY = 300;   // early starts (below) have their own limits, so they never use up a visitor's clicks
const PER_IP_PER_HOUR = 15;   // was 8; resting the mouse on Talk to Ava now makes a token early (at most 3 per page view)

// Fleet standard #2 — persistent memory. Napster only remembers a visitor when every session of theirs
// carries the same externalClientId (^[A-Za-z0-9_-]{1,32}$); the dashboard Memory switch alone is not
// enough. We mint an anonymous random id in a first-party cookie — no name, no email, nothing personal —
// so a returning visitor gets the same id and Ava picks up where they left off. The panel's same-origin
// fetch sends and stores the cookie on its own; no page change needed.
const VISITOR_COOKIE = 'aa_ava_vid';
const VISITOR_MAX_AGE = 60 * 60 * 24 * 365;

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') return json({ error: 'POST only' }, 405);

  const origin = request.headers.get('Origin') || '';
  if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'Forbidden' }, 403);

  const API_KEY = env.NAPSTER_API_KEY;
  if (!API_KEY) return json({ error: 'Server misconfigured' }, 500);
  if (AGENT_ID.startsWith('REPLACE_')) return json({ error: 'Agent not configured yet' }, 503);

  // warm = ava-panel.js connects her quietly while the visitor is looking at her stage (data-early). With no
  // initialSpeech she stays silent; on the
  // click the page sends `greet`, and she says the same opening then.
  let ask = {}; try { ask = (await request.clone().json()) || {}; } catch { /* no body */ }
  const warm = ask.warm === true;
  // asked = the visitor typed a question before she was on (homepage chat, 2026-12-24). She stays silent until the page sends her
  // a short hello with the question, so her usual opening does not play first.
  const asked = ask.asked === true;

  if (warm && !env.AISO_KV) return json({ error: 'Early start is off' }, 429);
  if (warm) {
    const now = new Date().toISOString(), ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    for (const [key, max, ttl] of [['rl:ava-early:' + ip + ':' + now.slice(0, 13), EARLY_PER_IP_PER_HOUR, 3700], ['rl:ava-early:day:' + now.slice(0, 10), EARLY_PER_DAY, 90000]]) {
      const n = parseInt((await env.AISO_KV.get(key)) || '0', 10);
      if (n >= max) return json({ error: 'Too many early starts' }, 429);
      await env.AISO_KV.put(key, String(n + 1), { expirationTtl: ttl });
    }
  } else if (env.AISO_KV) {
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const key = 'rl:ava-nv2-token:' + ip + ':' + new Date().toISOString().slice(0, 13);
    const n = parseInt((await env.AISO_KV.get(key)) || '0', 10);
    if (n >= PER_IP_PER_HOUR) return json({ error: 'Too many sessions' }, 429);
    await env.AISO_KV.put(key, String(n + 1), { expirationTtl: 3700 });
  }

  const cookies = request.headers.get('Cookie') || '';
  const known = cookies.match(new RegExp('(?:^|;\\s*)' + VISITOR_COOKIE + '=([a-f0-9]{32})(?:;|$)'));
  const visitorId = known ? known[1] : crypto.randomUUID().replace(/-/g, '');
  // Returning visitors, "like Lisa on livebrand.ai" (Michael, 2 Oct). ava-panel.js sets aa_ava_seen once a live
  // conversation has really started in this browser, and aa_ava_name when the visitor typed their first name into
  // one of the panel's forms. A returning visitor is welcomed BACK instead of hearing the first-time intro, and a
  // known name goes to Napster as the session profile (the same shape Lisa's token Worker sends).
  const seen = /(?:^|;\s*)aa_ava_seen=1(?:;|$)/.test(cookies);
  const firstName = readFirstName(cookies);
  const returning = Boolean(known && seen);
  // Paid-ad landing pages (29 Oct, Michael): the three /sprint/ pages share this agent, so tell Ava which sprint the
  // visitor is looking at, in her opening and in the session's visitor context. Every other page is unchanged.
  const sprint = await sprintFor(request);
  const opening = returning ? welcomeBack(firstName, sprint) : (sprint ? sprintFirstVisit(sprint) : FIRST_VISIT);
  const connection = { channelType: 'webrtc', externalClientId: visitorId, ...(warm || asked ? {} : { initialSpeech: opening }) };
  if (firstName || sprint) {
    const where = sprint ? `Visitor on the ${sprint.name} landing page (avataragency.ai/sprint/${sprint.slug}/), most likely from a paid ad` : 'Visitor on the Avatar Agency website';
    connection.externalClientProfile = {
      ...(firstName ? { name: firstName } : {}),
      context: where + (returning ? ', who has talked with Ava before.' : '.') + (sprint ? ` Focus on the ${sprint.name} unless they ask about something else.` : ''),
    };
  }

  try {
    const r = await fetch(
      `https://companion-api.napster.com/public/agents/${AGENT_ID}/connections`,
      {
        method: 'POST',
        headers: { 'X-Api-Key': API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify(connection),
      }
    );

    if (!r.ok) {
      const detail = await r.text();
      console.error('Napster token error:', r.status, detail);
      return json({ error: 'Could not create session' }, r.status === 429 ? 429 : 502);
    }

    const data = await r.json();
    // Re-sent on every session so the year counts from the visitor's LAST conversation.
    const setCookie = `${VISITOR_COOKIE}=${visitorId}; Path=/; Max-Age=${VISITOR_MAX_AGE}; Secure; HttpOnly; SameSite=Lax`;
    return json(warm ? { token: data.token, greet: opening.replace(SPEAK_FIRST, SPEAK_NOW) } : { token: data.token }, 200, { 'Set-Cookie': setCookie });
  } catch (err) {
    console.error('Ava NV2 token function error:', err);
    return json({ error: 'Internal error' }, 500);
  }
}

// Every opening below starts with SPEAK_FIRST; an early start swaps it for SPEAK_NOW when the visitor clicks.
const SPEAK_FIRST = 'Speak first, immediately, before the visitor says anything, in English';
const SPEAK_NOW = 'The visitor just pressed Talk to Ava. Speak now, in English';

// First visit: Michael's script, word for word (23 Dec), now that the recorded intro is gone from the homepage. Same wording as
// the OPENING in her instructions (livebrand-ops/ava-nv2/instructions.md); change both together. The other openings below are
// guidance she puts in her own words. The brand is two words because the voice says exactly what it reads ("AvatarAgency" comes
// out as one jumbled word). No "I'm not real" (Michael, 2 Oct: too redundant).
const FIRST_VISIT =
  "Speak first, immediately, before the visitor says anything, in English, warm and friendly. Say exactly these words and " +
  "nothing else, then wait for the answer: Hi, I'm Ava, a digital avatar created by Avatar Agency. I can answer your " +
  "questions, show you how everything works, and book a call with our team when you're ready. So, what brought you here today?";

function welcomeBack(name, sprint) {
  return "Speak first, immediately, before the visitor says anything, in English. This visitor has talked with you " +
    "before" + (name ? ", and their first name is " + name : "") + ". Welcome them back warmly" + (name ? " by name" : "") +
    " - do not repeat your full introduction. " +
    (sprint ? "They are now on the page for the " + sprint.name + ", so offer to answer anything about it. " : "") +
    "If you remember what you talked about last time, mention it in a few " +
    "words and offer to pick up there; otherwise ask what brings them back today. Under ten seconds, friendly and " +
    "natural. Do not mention pricing.";
}

// The three paid-ad landing pages. Keyed by the slug in /sprint/<slug>/; `about` is what the page offers, in the words
// Ava should use. She never quotes a price (Michael, 2026-12-24): pricing is for the strategy call.
const SPRINTS = {
  'website-agent': { name: 'Talking Website Agent Sprint', about: 'a talking AI agent like you, on their own website, trained on their business and booking onto their calendar, live in fourteen days' },
  'listing-film': { name: 'Real Estate Listing Film Sprint', about: 'cinematic walkthrough films of any three of their listings, made from the photos they already have, delivered in fourteen days' },
  'avatar-launch': { name: 'Avatar Launch Sprint', about: 'a custom avatar for their brand or a digital twin of them, plus their first ten video ads, in thirty days' },
};

// Which sprint page asked for the session: the page's own label in the request body (AVA_STAGE_CONFIG.page, e.g.
// "sprint-listing-film", if a future panel sends it), else the Referer path. Only the three known slugs are accepted,
// so nothing a visitor controls reaches the session text.
async function sprintFor(request) {
  let slug = '';
  try { const b = await request.clone().json(); slug = String((b && b.page) || '').replace(/^sprint-/, ''); } catch { /* "{}" or no body */ }
  if (!SPRINTS[slug]) {
    try { const m = new URL(request.headers.get('Referer') || '').pathname.match(/^\/sprint\/([a-z-]+)\/?/); slug = m ? m[1] : ''; } catch { slug = ''; }
  }
  return SPRINTS[slug] ? { slug, ...SPRINTS[slug] } : null;
}

function sprintFirstVisit(s) {
  return "Speak first, immediately, before the visitor says anything, in English. Open warmly: you're Ava, a digital " +
    "avatar created by Avatar Agency. This visitor is on the page for the " + s.name + ": " + s.about + ". " +
    (s.slug === 'website-agent' ? "Mention in a few words that you're a live example of the agent this page is about. " : "") +
    "Say you can answer anything about it and book their free strategy call with Michael when they're ready, then ask " +
    "one short question about their business. Under fifteen seconds, friendly and natural. Do not mention pricing in " +
    "this opening.";
}

// Letters only, 30 max: the cookie is written by our own page from the visitor's own form input, and this keeps
// anything else out of the session's opening guidance.
function readFirstName(cookies) {
  const m = cookies.match(/(?:^|;\s*)aa_ava_name=([^;]{1,90})/);
  if (!m) return '';
  let v = '';
  try { v = decodeURIComponent(m[1]); } catch { return ''; }
  return v.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ'-]/g, '').slice(0, 30);
}

function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...extraHeaders },
  });
}
