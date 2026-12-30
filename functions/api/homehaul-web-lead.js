// Cloudflare Pages Function: emails Michael when someone leaves their details on /homehaul/ (Michael, 2026-12-19) or /clearanda/ (2026-12-22).
// Clearanda visitors who will film it themselves are also emailed their walkthrough link (2026-12-30, _lib/clearanda-walk-email.js).
// Two moments: the visitor presses Send/Continue on a form, or Linda has collected name, email and phone and the visitor
// never pressed Send ("captured"). A HomeHaul visitor gets no email from here, so that page must never say one was sent.
// HomeHaul: nothing about the visitor is stored. Clearanda: the entry is also saved for the private dashboard (Michael 2026-12-29,
// see _lib/clearanda-forms.js). KV holds only counters and "already emailed" markers. Secret: RESEND_API_KEY. Binding: AISO_KV.

import { leadHeader, LEAD_TITLE, CLEARANDA_TITLE } from '../_lib/homehaul-mail.js';
import { saveForm } from '../_lib/clearanda-forms.js';
import { sendWalkLink } from '../_lib/clearanda-walk-email.js';

const FROM = 'HomeHaul <studio@avataragency.ai>', CLEARANDA_FROM = 'Clearanda <studio@avataragency.ai>';
const NOTIFY = 'michael@avataragency.ai';   // Michael only. Nobody else is added without his OK.
const ALLOWED_ORIGINS = ['https://avataragency.ai', 'https://www.avataragency.ai'];
const PER_IP_PER_HOUR = 12, PER_DAY = 100;
// A short note for the subject and header (blank for a normal lead), then the "What happened" line.
const KINDS = {
  estimate: ['', 'Sent the estimate form'],
  captured: ['form not sent', 'Told Linda their details but has not pressed Send'],
  scout_request: ['Scout visit', 'Asked for a Scout visit'],
  check_in: ['check in later', 'Not ready yet, asked us to check in later'],
};

// The form's own wording for each kind of space (names in clearanda/index.html), as the walkthrough's keys.
const SPACE_KEYS = { 'studio or 1-bedroom': 'studio', '2-bedroom': '2bd', '3-bedroom': '3bd', '4-bedroom': '4bd', '5 or more bedrooms': '5bd', 'apartment building or several units': 'building', 'office, up to 10 people': 'office-s', 'office, more than 10 people': 'office-l', 'store or restaurant': 'store', 'storage unit, workshop or garage': 'storage', 'something else': 'other' };

export async function onRequestPost({ request, env }) {
  if (!ALLOWED_ORIGINS.includes(request.headers.get('Origin') || '')) return json({ ok: false, error: 'forbidden' }, 403);
  if (!env.RESEND_API_KEY || !env.AISO_KV) return json({ ok: false, error: 'not_configured' }, 503);
  const raw = await request.text();
  if (raw.length > 4000) return json({ ok: false, error: 'too long' }, 413);
  let b; try { b = JSON.parse(raw); } catch { return json({ ok: false, error: 'bad json' }, 400); }
  if (!b || typeof b !== 'object') return json({ ok: false, error: 'bad json' }, 400);

  const kind = Object.hasOwn(KINDS, b.type) ? b.type : 'estimate';
  const d = { name: clip(b.first_name, 60), email: clip(b.email, 160).toLowerCase(), phone: clip(b.phone, 40), zip: clip(b.zip, 10), size: clip(b.size_label, 60), who: b.who, when: clip(b.check_in_label, 60), source: b.source };
  // clearanda/lead.js sends the brand; its form also starts the size with "Clearanda, ", which the email doesn't repeat.
  const mark = /^Clearanda,\s*/;
  if (b.brand === 'clearanda' || mark.test(d.size)) { d.brand = 'Clearanda'; d.size = d.size.replace(mark, ''); }
  d.address = [clip(b.street, 100), clip(b.unit, 30), clip(b.city, 60)].filter(Boolean).join(', ');   // Clearanda only (Michael 2026-12-23)
  if (d.address && d.zip) d.address += ' ' + d.zip;
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(d.email)) return json({ ok: false, error: 'email' }, 400);
  if (kind !== 'check_in' && d.phone.replace(/\D/g, '').length < 10) return json({ ok: false, error: 'phone' }, 400);

  // The page gives each alert an id, so a retry can't email the same one twice.
  const once = /^[a-z0-9-]{8,60}$/i.test(b.id || '') ? 'homehaul:web:' + b.id : '';
  if (once && await env.AISO_KV.get(once)) return json({ ok: true, skipped: 'already sent' });
  const now = new Date().toISOString(), ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  for (const [key, max, ttl] of [['rl:homehaul-web:' + ip + ':' + now.slice(0, 13), PER_IP_PER_HOUR, 3700], ['rl:homehaul-web:day:' + now.slice(0, 10), PER_DAY, 90000]]) {
    const n = parseInt((await env.AISO_KV.get(key)) || '0', 10);
    if (n >= max) return json({ ok: false, error: 'too many requests' }, 429);
    await env.AISO_KV.put(key, String(n + 1), { expirationTtl: ttl });
  }

  if (d.brand) await saveForm(env, b.id, kind, { name: d.name, email: d.email, phone: d.phone, zip: d.zip, size: d.size, address: d.address, who: d.who === 'scout' ? 'scout' : 'me', when: kind === 'check_in' ? d.when : '', source: d.source === 'linda-stage' ? 'linda-stage' : 'form' });

  // Clearanda: someone who pressed Send and will film it themselves gets the walkthrough link, the same email a caller gets (Michael 2026-12-30).
  let link = null;
  if (d.brand && kind === 'estimate' && d.who !== 'scout' && once) link = await sendWalkLink(env, b.id, { name: d.name, email: d.email, zip: d.zip, space: SPACE_KEYS[d.size.toLowerCase()] || '', from: d.source === 'linda-stage' ? 'avatar' : 'form' });
  if (link) d.link = link.note;
  const mail = alert(kind, d);
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: d.brand ? CLEARANDA_FROM : FROM, to: [NOTIFY], reply_to: d.email, subject: mail.subject, html: mail.html }),
  });
  if (!r.ok) { console.error((d.brand || 'HomeHaul') + ' web lead email:', r.status); return json({ ok: false, error: 'email' }, 502); }
  if (once) await env.AISO_KV.put(once, '1', { expirationTtl: 86400 });
  return json({ ok: true, link_sent: !!(link && link.sent) });   // so Linda only says a link was emailed when it was
}

export function alert(kind, d) {
  const [note, what] = KINDS[kind], brand = d.brand || 'HomeHaul', titles = d.brand ? CLEARANDA_TITLE : LEAD_TITLE;
  const title = d.source === 'linda-stage' ? titles.avatar : titles.form;
  const rows = [
    ['Name', d.name], ['Email', d.email], ['Phone', d.phone], [d.brand ? 'Space' : 'Home', [d.size, d.zip && 'ZIP ' + d.zip].filter(Boolean).join(', ')],
    ...(d.brand && kind !== 'check_in' ? [['Property address', d.address || 'Not given yet']] : []),
    ...(kind === 'check_in' ? [['Check in', d.when]] : [['Who films', d.who === 'scout' ? `A ${brand} Scout` : 'They film it with Linda']]),
    ...(d.link ? [['Walkthrough link', d.link]] : []),
    ['What happened', what], ['Where', d.source === 'linda-stage' ? `With Linda on the ${brand} page` : `The estimate form on the ${brand} page`],
  ].map(([k, v]) => `<tr><td style="padding:9px 18px 9px 0;color:#4a5a55;vertical-align:top;white-space:nowrap;border-bottom:1px solid #e3d6cf">${k}</td><td style="padding:9px 0;color:#16221f;border-bottom:1px solid #e3d6cf">${esc(v) || 'Not given'}</td></tr>`).join('');
  return {
    subject: (title + ': ' + [d.name || 'no name', d.phone, note].filter(Boolean).join(', ')).replace(/[\r\n]+/g, ' ').slice(0, 150),
    html: `<div style="max-width:640px;margin:0 auto;font-family:Arial,sans-serif;font-size:15px;line-height:1.5">
${leadHeader(title, [d.name || 'A visitor', note].filter(Boolean).join(', '), brand)}
<div style="border:1px solid #e3d6cf;border-top:0;border-radius:0 0 10px 10px;padding:18px 24px"><table style="width:100%;border-collapse:collapse;font-size:15px">${rows}</table>
<p style="margin:18px 0 0;font-size:13px;color:#4a5a55">${d.source === 'linda-stage' ? 'Linda may have typed these from what she heard, so check spellings. ' : ''}Reply to this email to write to them.</p></div></div>`,
  };
}

const clip = (s, n) => (typeof s === 'string' ? s : '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
