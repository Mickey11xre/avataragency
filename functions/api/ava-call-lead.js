// Cloudflare Pages Function: emails Michael a summary after each call to Ava's phone line, (747) 528-4404 (2026-12-24).
// The phone platform posts the finished call here. Every request must carry a valid signature, and only Ava's own agent is accepted.
// Same pattern as homehaul-call-lead.js, kept separate on purpose: its own webhook, its own secret, its own email.
// Secrets: AVA_CALL_WEBHOOK_SECRET, RESEND_API_KEY. Binding: AISO_KV (stops the same call being emailed twice).

const AGENT_ID = 'agent_2301manph367fkerqn6ngpjbb6m7';
const FROM = 'Ava at AvatarAgency <studio@avataragency.ai>';
const NOTIFY = 'michael@avataragency.ai';   // Michael only. Nobody else is added without his OK.
const MAX_AGE_SECONDS = 1800;

export async function onRequestPost({ request, env }) {
  if (!env.AVA_CALL_WEBHOOK_SECRET || !env.RESEND_API_KEY || !env.AISO_KV) return json({ error: 'not_configured' }, 503);
  const raw = await request.text();
  if (!(await signed(raw, request.headers.get('ElevenLabs-Signature') || '', env.AVA_CALL_WEBHOOK_SECRET.trim()))) return json({ error: 'forbidden' }, 403);

  let event; try { event = JSON.parse(raw); } catch { return json({ error: 'bad json' }, 400); }
  const call = event && event.data;
  if (!event || event.type !== 'post_call_transcription' || !call || call.agent_id !== AGENT_ID) return json({ ok: true, skipped: 'not this line' });
  const turns = (call.transcript || []).filter((t) => t && t.message);
  if (!turns.some((t) => t.role === 'user')) return json({ ok: true, skipped: 'caller never spoke' });

  const key = 'ava:call:' + call.conversation_id;
  if (await env.AISO_KV.get(key)) return json({ ok: true, skipped: 'already sent' });

  const mail = summary(call, turns);
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM, to: [NOTIFY], subject: mail.subject, html: mail.html }),
  });
  if (!r.ok) { console.error('Ava call email:', r.status); return json({ error: 'email' }, 500); }   // a 500 lets the platform try again
  await env.AISO_KV.put(key, '1', { expirationTtl: 604800 });   // only a marker, no caller details
  return json({ ok: true });
}

// Header looks like "t=1700000000,v0=<hex>", where the hex is HMAC-SHA256 of "<t>.<body>".
async function signed(raw, header, secret) {
  const parts = header.split(',').map((p) => p.trim());
  const t = (parts.find((p) => p.startsWith('t=')) || '').slice(2);
  const given = parts.filter((p) => p.startsWith('v0=')).map((p) => p.slice(3));
  if (!/^\d+$/.test(t) || !given.length || Math.abs(Date.now() / 1000 - Number(t)) > MAX_AGE_SECONDS) return false;
  const enc = new TextEncoder();
  const k = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  for (const hex of given) {
    if (!/^[0-9a-f]{64}$/i.test(hex)) continue;
    if (await crypto.subtle.verify('HMAC', k, Uint8Array.from(hex.match(/../g), (h) => parseInt(h, 16)), enc.encode(t + '.' + raw))) return true;
  }
  return false;
}

export function summary(call, turns) {
  const found = (call.analysis && call.analysis.data_collection_results) || {};
  const get = (id) => { const f = found['ava_' + id], v = f && f.value; return v == null || /^(none|null|n\/a|unknown|empty|not (given|provided))$/i.test(String(v).trim()) ? '' : String(v).replace(/\s+/g, ' ').trim().slice(0, 400); };
  const phone = call.metadata && call.metadata.phone_call;
  const calledFrom = phone && phone.external_number ? String(phone.external_number).slice(0, 30) : '';
  // Callers may just confirm "the number I'm calling from", so anything without a full number falls back to caller ID.
  const digits = (s) => s.replace(/\D/g, '').slice(-10);
  const pretty = (s) => { const d = digits(s); return d.length === 10 && /^[+\d\s().-]+$/.test(s) ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : s; };
  const said = digits(get('callback_number')).length === 10 ? get('callback_number') : '';
  const wants = /^true$/i.test(get('wants_strategy_call'));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const headline = cap([get('caller_name'), get('business')].filter(Boolean).join(', ') || get('service') || 'details in the call');
  const secs = Number(call.metadata && call.metadata.call_duration_secs) || 0;
  const rows = [
    ['Caller', get('caller_name')], ['Call back', pretty(said || calledFrom)],
    ...(said && calledFrom && digits(said) !== digits(calledFrom) ? [['Called from', pretty(calledFrom)]] : []),
    ['Email', get('email')], ['Business', get('business')], ['What they need', get('need')], ['Interested in', get('service')],
    ['Strategy call', wants ? 'Yes, wants one' : 'Did not ask for one'], ['Best time', get('best_time')],
    ['What Ava promised', get('promised') || 'Nothing'], ['Questions for you', get('open_questions') || 'None'],
  ].map(([k, v]) => `<tr><td style="padding:9px 18px 9px 0;color:#6b6558;vertical-align:top;white-space:nowrap;border-bottom:1px solid #e8dfc9">${k}</td><td style="padding:9px 0;color:#0a0a0a;border-bottom:1px solid #e8dfc9">${esc(k === 'Email' ? v : cap(v)) || 'Not given'}</td></tr>`).join('');
  const talk = turns.map((t) => `<p style="margin:0 0 10px;color:#0a0a0a"><b style="color:${t.role === 'user' ? '#6b6558' : '#8a6d1f'}">${t.role === 'user' ? 'Caller' : 'Ava'}:</b> ${esc(t.message)}</p>`).join('');
  return {
    subject: ((wants ? 'Ava phone call, wants a strategy call: ' : 'Ava phone call: ') + headline).replace(/[\r\n]+/g, ' ').slice(0, 150),
    html: `<div style="max-width:640px;margin:0 auto;font-family:Arial,sans-serif;font-size:15px;line-height:1.5">
<div style="background:#0a0a0a;border-radius:10px 10px 0 0;padding:20px 24px"><div style="font-size:15px;font-weight:bold;color:#ffffff">Avatar<span style="color:#C9A84C">Agency</span></div>
<div style="margin-top:10px;font-size:14px;color:#E4C97A">New call to Ava</div><div style="font-size:21px;font-weight:bold;color:#ffffff">${esc(headline)}</div></div>
<div style="border:1px solid #e8dfc9;border-top:0;border-radius:0 0 10px 10px;padding:18px 24px"><table style="width:100%;border-collapse:collapse;font-size:15px">${rows}</table>
<p style="margin:22px 0 10px;font-size:17px;font-weight:bold;color:#0a0a0a">The call${secs ? ` (${Math.floor(secs / 60)} min ${secs % 60} sec)` : ''}</p>${talk}
<p style="margin:18px 0 0;font-size:13px;color:#6b6558">Ava is an AI agent. Check names, numbers and spellings before you call back.</p></div></div>`,
  };
}

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
