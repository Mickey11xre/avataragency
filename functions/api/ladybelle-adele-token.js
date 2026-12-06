// 2026-12-05 (Ada, STAGED, not deployed; Michael: 5-minute FREE DEMO, no subscription): before minting, the free-demo
// guard (functions/_lib/ladybelle-demo.js, Version B) charges any session this visitor still has open and REFUSES
// to mint once the 5 free minutes are used (403 {error:"demo_over"}). The reply carries {demo:{total_s, remaining_s}}
// so the page's countdown starts from the server's number. Story Time now reads the finished book (23 printed pages).
// Local testing only: EXTRA_ALLOWED_ORIGINS and NAPSTER_STUB=1 (fake token, no Napster call, localhost requests only).
import { DEMO_VERSIONS, demoOpen, demoCancel, originOk } from '../_lib/ladybelle-demo.js';
import { mintBookToken } from '../_lib/ladybelle-book-token.js';
import { humanCheck, logMissing, missingSettings } from '../_lib/ladybelle-guard.js';
// Deming QC 12-05 (MAJOR-A1): the reply also carries book:{token, exp}, the signed page token talesofladybelle.com's book
// endpoint requires (needs the same NAPSTER_API_KEY or BOOK_TOKEN_SECRET value on both projects).
const BOOK_FINISH_S = 180;   // time to finish the page after 0:00, plus connect time
const DEMO = DEMO_VERSIONS.b;
const STORY_PAGES = 23;   // printed pages p05-p27 of Lady Belle Finds a Home (talesofladybelle server/ladybelle-book-text.js)

// Cloudflare Pages Function — PUBLIC token endpoint for VERSION B of Lady Belle on Adele Harrison's client portal
// (/clients/aharrison/lady-belle-adele/), 2026-11-03: her agent on the TEST twin 60d835a2, cloned from ADELE'S OWN reads
// (livebrand-ops/lady-belle/nv2-real/RUNBOOK_ADELE_VOICE_TEST_2026-11-02.md). Otherwise an exact copy of
// /api/ladybelle-nv2-token (Version A, the approved British voice): same child-safe openings, Story Time start, origin
// check and per-IP limit. Its own visitor cookie and rate-limit key, so the two versions never share a memory.
// Until AGENT_ID is set it answers 503, and the stage says her conversation is arriving very soon.
//
// Required env var: NAPSTER_API_KEY. Optional binding: AISO_KV (per-IP rate limit).

const AGENT_ID = '3a2aa33d-6d4c-48dc-8fdf-8914a48afd90'; // livebrand-ops/lady-belle/nv2-real/.agent-id-adele-twin - Adele-voice TEST twin 60d835a2 (11-02)
const ALLOWED_ORIGINS = ['https://avataragency.ai', 'https://www.avataragency.ai'];
const PER_IP_PER_HOUR = 8;
const VISITOR_COOKIE = 'aa_belle_adele_vid';
const VISITOR_MAX_AGE = 60 * 60 * 24 * 365;
const COOKIE_PATH = '/api';   // the visitor cookies must reach this endpoint

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') return json({ error: 'POST only' }, 405);

  if (!originOk(request, env, ALLOWED_ORIGINS)) return json({ error: 'Forbidden' }, 403);
  const host = new URL(request.url).hostname;
  const stub = env.NAPSTER_STUB === '1' && (host === 'localhost' || host === '127.0.0.1');

  const API_KEY = env.NAPSTER_API_KEY;
  if (!API_KEY && !stub) { logMissing('token endpoint', missingSettings(env, request, { kv: ['AISO_KV'] })); return json({ error: 'Server misconfigured' }, 500); }
  if (AGENT_ID.startsWith('REPLACE_')) return json({ error: 'Agent not configured yet' }, 503);

  // 12-05 evening (Deming residual MAJOR): a verified person (Cloudflare Turnstile) before anything is minted, checked before
  // the per-IP counter so a script with no token does not even use up the visitor's session allowance.
  let reqBody = {}; try { reqBody = (await request.clone().json()) || {}; } catch (e) {}
  const human = await humanCheck(request, env, reqBody);
  if (!human.ok) return json({ error: human.error }, human.status);

  if (env.AISO_KV) {
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const key = 'rl:ladybelle-adele-public:' + ip + ':' + new Date().toISOString().slice(0, 13);
    const n = parseInt((await env.AISO_KV.get(key)) || '0', 10);
    if (n >= PER_IP_PER_HOUR) return json({ error: 'Too many sessions' }, 429);
    await env.AISO_KV.put(key, String(n + 1), { expirationTtl: 3700 });
  }

  // "Read to me" on Kindness Story Time starts the session with {mode: "story", page}: her first words begin the story.
  let story = null;
  try { const b = await request.clone().json(); if (b && b.mode === "story") story = { page: Math.min(STORY_PAGES, Math.max(1, parseInt(b.page, 10) || 1)) }; } catch (e) {}

  const cookies = request.headers.get('Cookie') || '';
  const known = cookies.match(new RegExp('(?:^|;\\s*)' + VISITOR_COOKIE + '=([a-f0-9]{32})(?:;|$)'));
  const visitorId = known ? known[1] : crypto.randomUUID().replace(/-/g, '');
  // ladybelle-stage.js sets aa_belle_seen once a live conversation has really started in this browser.
  const seen = /(?:^|;\s*)aa_belle_seen=1(?:;|$)/.test(cookies);
  const returning = Boolean(known && seen);
  const setCookie = `${VISITOR_COOKIE}=${visitorId}; Path=${COOKIE_PATH}; Max-Age=${VISITOR_MAX_AGE}; Secure; HttpOnly; SameSite=Lax`;

  // The 5 free minutes, checked on the server (not localStorage).
  const demo = await demoOpen(env, DEMO, visitorId);
  if (!demo.ok) return json({ error: 'demo_over', demo: { total_s: demo.total_s, remaining_s: 0 } }, 403, { 'Set-Cookie': setCookie });
  const demoOut = { total_s: demo.total_s, remaining_s: demo.remaining_s, guard: demo.guard };
  const book = await mintBookToken(env, demo.remaining_s + BOOK_FINISH_S, 'aa-b', Date.now(), { u0: Math.max(0, demo.total_s - demo.remaining_s), cs: demo.remaining_s });
  if (!book) logMissing('token endpoint', missingSettings(env, request, { kv: ['AISO_KV'] }));   // no BOOK_TOKEN_SECRET / NAPSTER_API_KEY: Story Time stays closed
  if (stub) return json({ token: 'stub-token-local-test', demo: demoOut, book }, 200, { 'Set-Cookie': setCookie });

  const firstName = cleanName((context.data && context.data.viewer && context.data.viewer.name) || '');
  const connection = { channelType: 'webrtc', externalClientId: visitorId, initialSpeech: story ? storyStart(story.page) : returning ? welcomeBack(firstName) : firstVisit(firstName) };
  if (firstName) {
    connection.externalClientProfile = { name: firstName, context: 'Visitor talking with Lady Belle, a storybook puppy character' + (returning ? ', who has talked with her before.' : '.') };
  }

  try {
    const r = await fetch(`https://companion-api.napster.com/public/agents/${AGENT_ID}/connections`, {
      method: 'POST',
      headers: { 'X-Api-Key': API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(connection),
    });
    if (!r.ok) {
      const detail = await r.text();
      console.error('Napster token error (Lady Belle, Adele voice):', r.status, detail);
      await demoCancel(env, DEMO, visitorId);   // nothing was used
      return json({ error: 'Could not create session' }, r.status === 429 ? 429 : 502);
    }
    const data = await r.json();
    return json({ token: data.token, demo: demoOut, book }, 200, { 'Set-Cookie': setCookie });
  } catch (err) {
    console.error('Lady Belle (Adele voice) token function error:', err);
    await demoCancel(env, DEMO, visitorId);
    return json({ error: 'Internal error' }, 500);
  }
}

// Guidance, not a script — the model paraphrases initialSpeech. Visitors have usually just watched her video
// introduction, so the live greeting is short. Child-safe: no questions about the visitor beyond what they enjoy.
function firstVisit(name) {
  return "Speak first, immediately, before the visitor says anything, in English. Greet them warmly and briefly" +
    (name ? " by their first name, " + name : "") + ", as Lady Belle the little Snoodle puppy, happy they came to talk " +
    "with you, then ask what their favorite thing to do is. Under ten seconds, gentle, cheerful and child-safe.";
}

function storyStart(page) {
  return "Speak first, immediately, in English. The child just pressed Read to me. Say happily, in one short sentence, that you are " +
    "going to read them your story, Lady Belle Finds a Home. Then call start_story, then show_page with page " + page +
    ", and read that one page exactly as written, slowly, like a bedtime story. Then call page_finished and wait for the child to turn the page. Gentle, warm and child-safe.";
}

function welcomeBack(name) {
  return "Speak first, immediately, before the visitor says anything, in English. This friend has talked with you " +
    "before" + (name ? ", and their first name is " + name : "") + ". Welcome them back warmly" + (name ? " by name" : "") +
    " - do not repeat your introduction. If you remember what you talked about last time, mention it in a few words; " +
    "otherwise ask what they would like to talk about today. Under ten seconds, gentle, cheerful and child-safe.";
}

// Letters only, 30 max, first word only: the name comes from the visitor's own portfolio request.
function cleanName(v) {
  return String(v).trim().split(/\s+/)[0].replace(/[^A-Za-zÀ-ÖØ-öø-ÿ'-]/g, '').slice(0, 30);
}

function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...extraHeaders },
  });
}
