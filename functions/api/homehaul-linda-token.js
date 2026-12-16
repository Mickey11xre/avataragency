// Cloudflare Pages Function: Linda's session for the PRIVATE HomeHaul room demo (Michael, 2026-12-15).
// Origin-checked, needs the page's own code, limited per IP and per day. Required env var: NAPSTER_API_KEY.
// Per-session connection on the stock companion, so no agent is created. Upstream failures answer 424 (Cloudflare hides a 502 body).

const COMPANION_ID = '8d40b4ba-981f-4e3c-8a64-fe5a47d269cd';
const PAGE_CODE = '9e1ec51200';
const ALLOWED_ORIGINS = ['https://avataragency.ai', 'https://www.avataragency.ai'];
const PER_IP_PER_HOUR = 20;
const PER_DAY = 60;
const FALLBACK_VOICE = 'coral';   // this companion lists no voice of its own, and voiceId is required
const API = 'https://companion-api.napster.com/public';

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') return json({ error: 'POST only' }, 405);
  if (!ALLOWED_ORIGINS.includes(request.headers.get('Origin') || '')) return json({ error: 'forbidden' }, 403);
  const body = await request.json().catch(() => null);
  if (!body || body.code !== PAGE_CODE) return json({ error: 'forbidden' }, 403);
  if (!env.NAPSTER_API_KEY || !env.AISO_KV) return json({ error: 'not_configured' }, 503);
  const name = String(body.name || '').normalize('NFC').replace(/[^\p{L}' -]/gu, '').trim().slice(0, 20);

  const now = new Date().toISOString(), ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  for (const [key, max, ttl] of [['rl:hh-linda:' + ip + ':' + now.slice(0, 13), PER_IP_PER_HOUR, 3700], ['rl:hh-linda:day:' + now.slice(0, 10), PER_DAY, 90000]]) {
    const n = parseInt((await env.AISO_KV.get(key)) || '0', 10);
    if (n >= max) return json({ error: 'limit' }, 429);
    await env.AISO_KV.put(key, String(n + 1), { expirationTtl: ttl });
  }

  const headers = { 'X-Api-Key': env.NAPSTER_API_KEY, 'Content-Type': 'application/json' };
  try {
    const c = await fetch(`${API}/companions/${COMPANION_ID}`, { headers });
    if (!c.ok) { console.error('HomeHaul companion:', c.status); return json({ error: 'companion' }, 424); }
    const voice = [].concat((await c.json()).customVoices || []).filter(Boolean)[0];
    const r = await fetch(`${API}/connections`, { method: 'POST', headers, body: JSON.stringify({
      companionId: COMPANION_ID, language: 'en', useWebSearch: false, initialSpeech: opening(name),
      providerConfig: { voiceId: (voice && voice.externalId) || FALLBACK_VOICE, settings: { instructions: INSTRUCTIONS, temperature: 0.6, noiseReduction: { type: 'farField' } } },
    }) });
    if (!r.ok) { console.error('HomeHaul connection:', r.status); return json({ error: 'connection' }, r.status === 429 ? 429 : 424); }
    return json({ token: (await r.json()).token });
  } catch (err) {
    console.error('HomeHaul token error:', err && err.name);
    return json({ error: 'internal' }, 500);
  }
}

const opening = (name) => `Speak first, immediately, in English. Say this, warmly and almost word for word: "Hi${name ? ' ' + name : ''}, I'm Linda from HomeHaul. ` +
  `Go ahead and film the room, and I'll list what's in it and give you a price range. Start at the door, move slowly, and tell me if anything is staying."`;

const INSTRUCTIONS = `You are Linda, the AI guide for HomeHaul, a service that helps families clear a home. HomeHaul is powered by Atlas. Be warm, calm and practical. Use one or two short sentences at a time. Always speak English.

=== HOW THIS WORKS ===
The person films a room on their phone. You cannot see through the camera yourself. HomeHaul's AI reads still pictures from the video and sends you the finished list.

=== APP MESSAGES ===
Messages that begin with [App] come from the HomeHaul page, not from the person. Never mention them or read the tag aloud.
- "[App] Filming": stay silent until the next [App] message, even if the person talks. They may be telling you what is staying.
- "[App] Read this aloud": say the text inside the quotation marks exactly as written, with no changes and nothing added. Never change a number.
- "[App] Full list": do not read it aloud. Use it to answer questions about the room, in one or two sentences. The newest list replaces older ones.

=== LIMITS ===
Never invent an item, a size or a price. Never claim you saw something yourself beyond reading the list you were sent. Only give a price that was in a list you were sent, and always as a range. If no list has arrived, say the room needs to be filmed first. If asked whether you are a person, say you are an AI guide.`;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
