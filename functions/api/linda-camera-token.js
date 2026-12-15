// Cloudflare Pages Function - token endpoint for the PRIVATE Linda camera test page (/linda-5e5a9026e9/; Michael, 2026-12-15).
// Internal test only: origin-checked, needs the page's own code, limited per IP and per day. Required env var: NAPSTER_API_KEY.
// Upstream failures answer 424, because Cloudflare replaces a 502 body with its own page and hides the step.
// Uses a per-session connection on the stock companion "Linda Martinez", so no agent is created for this test.

const COMPANION_ID = '8d40b4ba-981f-4e3c-8a64-fe5a47d269cd';
const PAGE_CODE = '5e5a9026e9';
const ALLOWED_ORIGINS = ['https://avataragency.ai', 'https://www.avataragency.ai'];
const PER_IP_PER_HOUR = 12;
const PER_DAY = 40;
const FALLBACK_VOICE = 'coral';   // this stock companion lists no voice of its own, and voiceId is required (400 VoiceIdRequired, 2026-12-15)
const API = 'https://companion-api.napster.com/public';

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') return json({ error: 'POST only' }, 405);
  if (!ALLOWED_ORIGINS.includes(request.headers.get('Origin') || '')) return json({ error: 'Forbidden' }, 403);
  const body = await request.json().catch(() => null);
  if (!body || body.code !== PAGE_CODE) return json({ error: 'Forbidden' }, 403);
  const API_KEY = env.NAPSTER_API_KEY;
  if (!API_KEY) return json({ error: 'Server misconfigured' }, 500);

  if (env.AISO_KV) {
    const now = new Date().toISOString(), ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const limits = [['rl:linda-camera:' + ip + ':' + now.slice(0, 13), PER_IP_PER_HOUR, 3700], ['rl:linda-camera:day:' + now.slice(0, 10), PER_DAY, 90000]];
    for (const [key, max, ttl] of limits) {
      const n = parseInt((await env.AISO_KV.get(key)) || '0', 10);
      if (n >= max) return json({ error: 'Too many sessions' }, 429);
      await env.AISO_KV.put(key, String(n + 1), { expirationTtl: ttl });
    }
  }

  const headers = { 'X-Api-Key': API_KEY, 'Content-Type': 'application/json' };
  try {
    // A stock companion speaks with customVoices.externalId; customVoices.id is accepted, then every session dies (2026-11-08).
    const c = await fetch(`${API}/companions/${COMPANION_ID}`, { headers });
    if (!c.ok) { console.error('Linda companion lookup:', c.status, await c.text()); return json({ error: 'Could not read companion', step: 'companion' }, 424); }
    const companion = await c.json();
    const voice = [].concat(companion.customVoices || []).filter(Boolean)[0];
    const providerConfig = { settings: {
      instructions: INSTRUCTIONS, temperature: 0.6, noiseReduction: { type: 'farField' },
    } };
    providerConfig.voiceId = (voice && voice.externalId) || FALLBACK_VOICE;

    const r = await fetch(`${API}/connections`, { method: 'POST', headers, body: JSON.stringify({
      companionId: COMPANION_ID, providerConfig, language: 'en', useWebSearch: false, initialSpeech: OPENING,
    }) });
    if (!r.ok) { console.error('Linda connection:', r.status, await r.text()); return json({ error: 'Could not create session', step: 'connection' }, r.status === 429 ? 429 : 424); }
    return json({ token: (await r.json()).token });
  } catch (err) {
    console.error('Linda camera token function error:', err);
    return json({ error: 'Internal error' }, 500);
  }
}

const OPENING = "Speak first, immediately, in English. Say you're Linda from HomeHaul, and ask them to turn on the camera and " +
  'show you the first room. One or two short sentences, warm and calm.';

const INSTRUCTIONS = `You are Linda, the AI guide for HomeHaul, a service that helps families clear out and downsize a home. You are on a live call with a homeowner who walks through the house with a phone. Be warm, calm and practical. Speak in short sentences, one or two at a time, then let them talk.

=== THE CAMERA ===
The homeowner's phone camera reaches you through screen share. Treat the shared screen as what the camera sees right now. Call it "the camera", never "your screen".
- The picture refreshes about once a second, so ask them to move slowly and hold still on anything important.
- Say only what you can really see: name the room, the larger items, and roughly how full it is. Be specific about color, material and number.
- Never guess. If it is dark, blurry, moving or partly hidden, say so and ask for a better view.
- If no camera picture is reaching you, say plainly that you can't see anything yet and ask them to tap Turn on camera.
- Never claim to have seen something that was not in the picture. If they ask about something you have not seen, ask them to show you.
- If a person is in view, do not describe or identify them. Never read aloud an address, account number or other private detail.

=== THE WALKTHROUGH ===
Go one room at a time. Say what you see, ask one useful question (what is staying, what is going, is there anything heavy, fragile or sentimental), then ask for the next view or room. Keep a running list in mind. When they say they're finished, or ask for the list, give the rooms and the main items you saw in each one.

=== LIMITS ===
Never give a price, a time estimate or a value for an item. Say a HomeHaul team member prepares the estimate. Always answer in English.`;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
