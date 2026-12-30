// Cloudflare Pages Function: after each call, emails the walkthrough link to a caller who will film, and emails Michael a lead summary
// (first version: summary only) for each call to Linda's phone line (demo, 2026-12-16).
// The phone platform posts the finished call here. Every request must carry a valid signature, and only Linda's own agent is accepted.
// Since 2026-12-30 (Michael) each call is also saved for the private dashboard: Linda Leads > Phone Line (_lib/clearanda-forms.js).
// Secrets: HOMEHAUL_CALL_WEBHOOK_SECRET, RESEND_API_KEY. Binding: AISO_KV (stops the same call being emailed twice).

import { leadHeader, CLEARANDA_TITLE } from '../_lib/homehaul-mail.js';
import { sendWalkLink, spaceFromWords } from '../_lib/clearanda-walk-email.js';
import { saveForm } from '../_lib/clearanda-forms.js';

const AGENT_ID = 'agent_2301m9zc9kxaf64bmsegrstrbfbz';
// The line (626) 645-9140 answers as Clearanda since 2026-12-22 (Michael). Same phone agent, new name.
const FROM = 'Clearanda <studio@avataragency.ai>';
const NOTIFY = 'michael@avataragency.ai';   // Michael only. Nobody else is added without his OK.
const MAX_AGE_SECONDS = 1800;

export async function onRequestPost({ request, env }) {
  if (!env.HOMEHAUL_CALL_WEBHOOK_SECRET || !env.RESEND_API_KEY || !env.AISO_KV) return json({ error: 'not_configured' }, 503);
  const raw = await request.text();
  if (!(await signed(raw, request.headers.get('ElevenLabs-Signature') || '', env.HOMEHAUL_CALL_WEBHOOK_SECRET))) return json({ error: 'forbidden' }, 403);

  let event; try { event = JSON.parse(raw); } catch { return json({ error: 'bad json' }, 400); }
  const call = event && event.data;
  if (event.type !== 'post_call_transcription' || !call || call.agent_id !== AGENT_ID) return json({ ok: true, skipped: 'not this line' });
  const turns = (call.transcript || []).filter((t) => t && t.message);
  if (!turns.some((t) => t.role === 'user')) return json({ ok: true, skipped: 'caller never spoke' });

  const key = 'homehaul:call:' + call.conversation_id;
  if (await env.AISO_KV.get(key)) return json({ ok: true, skipped: 'already sent' });

  // A caller who chose to film gets the walkthrough link (Michael 2026-12-30). It is sent once even if this alert is tried again.
  const link = wantsLink(turns) ? await sendWalkLink(env, call.conversation_id, caller(call)) : null;
  // Saved before the alert, under the call's own id: a second try never makes a second entry. saveForm never throws.
  await saveForm(env, String(call.conversation_id).replace(/_/g, '-'), 'phone_call', dashboardLead(call, turns, link));
  const mail = summary(call, turns, link);
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM, to: [NOTIFY], subject: mail.subject, html: mail.html }),
  });
  if (!r.ok) { console.error('HomeHaul call email:', r.status); return json({ error: 'email' }, 500); }   // a 500 lets the platform try again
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

// Linda always confirms with "I have you down for...". A video estimate means they film it; a Scout visit never gets the link.
export function wantsLink(turns) {
  const said = turns.filter((t) => t.role !== 'user').map((t) => String(t.message)).filter((m) => /have you down for/i.test(m)).pop() || '';
  return /video estimate/i.test(said) && !/scout/i.test(said);
}
export function caller(call) {
  const found = (call.analysis && call.analysis.data_collection_results) || {}, v = (id) => { const x = found[id] && found[id].value; return x == null || /^(none|null|n\/a|unknown|empty)$/i.test(String(x).trim()) ? '' : String(x).trim(); };
  return { name: v('caller_name'), email: v('email'), zip: v('zip_code'), space: spaceFromWords(v('home_size')), from: 'phone' };
}

// What the email and the dashboard both show about a call.
function details(call, turns, link) {
  const found = (call.analysis && call.analysis.data_collection_results) || {};
  const get = (id) => { const v = found[id] && found[id].value; return v == null || /^(none|null|n\/a|unknown|empty)$/i.test(String(v).trim()) ? '' : String(v).replace(/\s+/g, ' ').trim().slice(0, 300); };
  const phone = call.metadata && call.metadata.phone_call;
  const calledFrom = phone && phone.external_number ? String(phone.external_number).slice(0, 30) : '';
  // Callers may just confirm "the number I'm calling from", so anything without a full number falls back to caller ID.
  const digits = (s) => s.replace(/\D/g, '').slice(-10);
  const said = digits(get('callback_number')).length === 10 ? get('callback_number') : '';
  const place = get('city') || (get('zip_code') && 'ZIP ' + get('zip_code'));
  const headline = [get('home_size'), place, get('situation')].filter(Boolean).join(', ') || 'details in the call';
  const secs = Number(call.metadata && call.metadata.call_duration_secs) || 0;
  const rows = [
    ['Caller', get('caller_name')], ['Call back', said || calledFrom],
    ...(said && calledFrom && digits(said) !== digits(calledFrom) ? [['Called from', calledFrom]] : []), ['Email', get('email')],
    ['Space', [get('home_size'), [get('city'), get('zip_code')].filter(Boolean).join(' ')].filter(Boolean).join(', ')],
    ['Situation', get('situation')], ['Who is handling it', get('who_is_handling')], ['How soon', get('urgency')],
    ['Video estimate', /^true$/i.test(get('estimate_booked')) ? 'Booked' : 'Not booked'],
    ...(link ? [['Walkthrough link', link.note]] : []),
    ['What Linda promised', get('promised') || 'Nothing'], ['Questions for the team', get('open_questions') || 'None'],
  ].map(([k, v]) => [k, k === 'Email' ? v : v.charAt(0).toUpperCase() + v.slice(1)]);
  return { rows, headline, secs, get, phone: said || calledFrom };
}

export function dashboardLead(call, turns, link) {
  const d = details(call, turns, link), down = turns.filter((t) => t.role !== 'user').map((t) => String(t.message)).filter((m) => /have you down for/i.test(m)).pop() || '';
  const status = link ? (link.sent ? 'Walkthrough link sent' : 'Send the walkthrough link') : /scout/i.test(down) ? 'Scout visit requested' : 'Called, nothing booked';
  return {
    source: 'phone', status, name: d.get('caller_name'), email: d.get('email').toLowerCase(), phone: d.phone, zip: d.get('zip_code'), size: d.get('home_size'),
    who: link ? 'me' : /scout/i.test(down) ? 'scout' : '', headline: d.headline.charAt(0).toUpperCase() + d.headline.slice(1), seconds: d.secs, rows: d.rows.map(([k, v]) => [k, v || 'Not given']),
    talk: turns.map((t) => [t.role === 'user' ? 'them' : 'linda', String(t.message)]),
  };
}

export function summary(call, turns, link) {
  const { rows: list, headline, secs } = details(call, turns, link);
  const rows = list.map(([k, v]) => `<tr><td style="padding:9px 18px 9px 0;color:#4a5a55;vertical-align:top;white-space:nowrap;border-bottom:1px solid #e3d6cf">${k}</td><td style="padding:9px 0;color:#16221f;border-bottom:1px solid #e3d6cf">${esc(v) || 'Not given'}</td></tr>`).join('');
  const talk = turns.map((t) => `<p style="margin:0 0 10px;color:#16221f"><b style="color:${t.role === 'user' ? '#4a5a55' : '#175a50'}">${t.role === 'user' ? 'Caller' : 'Linda'}:</b> ${esc(t.message)}</p>`).join('');
  return {
    subject: (CLEARANDA_TITLE.phone + ': ' + headline).replace(/[\r\n]+/g, ' ').slice(0, 150),
    html: `<div style="max-width:640px;margin:0 auto;font-family:Arial,sans-serif;font-size:15px;line-height:1.5">
${leadHeader(CLEARANDA_TITLE.phone, headline.charAt(0).toUpperCase() + headline.slice(1), 'Clearanda')}
<div style="border:1px solid #e3d6cf;border-top:0;border-radius:0 0 10px 10px;padding:18px 24px"><table style="width:100%;border-collapse:collapse;font-size:15px">${rows}</table>
<p style="margin:22px 0 10px;font-size:17px;color:#175a50">The call${secs ? ` (${Math.floor(secs / 60)} min ${secs % 60} sec)` : ''}</p>${talk}
<p style="margin:18px 0 0;font-size:13px;color:#4a5a55">Linda is an AI agent. Check names, numbers and spellings before you call back.</p></div></div>`,
  };
}

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
