// Cloudflare Pages Function: /clearanda/walkthrough asks who a link in the walkthrough email belongs to (Michael, 2026-12-30).
// The random id from the email is the only way in. See _lib/clearanda-walk-email.js. Binding: AISO_KV.
const ALLOWED = ['https://avataragency.ai', 'https://www.avataragency.ai'];
export async function onRequestPost({ request, env }) {
  if (!ALLOWED.includes(request.headers.get('Origin') || '')) return json({ ok: false }, 403);
  if (!env.AISO_KV) return json({ ok: false }, 503);
  const raw = await request.text(); if (raw.length > 200) return json({ ok: false }, 413);
  let b; try { b = JSON.parse(raw); } catch { return json({ ok: false }, 400); }
  if (!b || !/^[0-9a-f]{32}$/.test(String(b.id || ''))) return json({ ok: false, error: 'expired' }, 404);
  const who = await env.AISO_KV.get('clearanda:walk:' + b.id, 'json');
  return who ? json({ ok: true, name: who.name, email: who.email, space: who.space, zip: who.zip }) : json({ ok: false, error: 'expired' }, 404);
}
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
