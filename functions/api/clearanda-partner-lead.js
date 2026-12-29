// Cloudflare Pages Function: emails Michael when a liquidator, cleanout coordinator or mover applies on /clearanda/, or when an
// agent, attorney or other referral partner signs up there (type "referral") (Michael, 2026-12-24).
// The applicant gets no email from here, so the page must never say one was sent. Each entry is also saved for the private
// dashboard (Michael 2026-12-29, see _lib/clearanda-forms.js); type "scout" is the form on scouts.html. KV holds only counters and "already emailed" markers. Secret: RESEND_API_KEY. Binding: AISO_KV.

import { leadHeader } from '../_lib/homehaul-mail.js';
import { saveForm } from '../_lib/clearanda-forms.js';

const FROM = 'Clearanda <studio@avataragency.ai>';
const NOTIFY = 'michael@avataragency.ai';   // Michael only. Nobody else is added without his OK.
const ALLOWED_ORIGINS = ['https://avataragency.ai', 'https://www.avataragency.ai'];
const PER_IP_PER_HOUR = 6, PER_DAY = 60;
const TITLE = { partner: 'Clearanda partner application', referral: 'Clearanda referral partner sign-up', scout: 'Clearanda Scout application' };

export async function onRequestPost({ request, env }) {
  if (!ALLOWED_ORIGINS.includes(request.headers.get('Origin') || '')) return json({ ok: false, error: 'forbidden' }, 403);
  if (!env.RESEND_API_KEY || !env.AISO_KV) return json({ ok: false, error: 'not_configured' }, 503);
  const raw = await request.text();
  if (raw.length > 4000) return json({ ok: false, error: 'too long' }, 413);
  let b; try { b = JSON.parse(raw); } catch { return json({ ok: false, error: 'bad json' }, 400); }
  if (!b || typeof b !== 'object') return json({ ok: false, error: 'bad json' }, 400);

  const referral = b.type === 'referral';   // a referral partner never enters a property, so there's no phone or ZIP to ask for
  const scout = b.type === 'scout';         // applies as a person: no business, and email is optional on that form
  const d = { referral, scout, heard: scout ? clip(b.heard, 60) : '', business: clip(b.business, 100), name: clip(b.name, 80), email: clip(b.email, 160).toLowerCase(), phone: clip(b.phone, 40), zips: clip(b.zips, 600), work: clip(b.work, 60) };
  if (!referral && !scout && !d.business) return json({ ok: false, error: 'business' }, 400);
  if (!d.name) return json({ ok: false, error: 'name' }, 400);
  if (!(scout && !d.email) && !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(d.email)) return json({ ok: false, error: 'email' }, 400);
  if (!referral && d.phone.replace(/\D/g, '').length < 10) return json({ ok: false, error: 'phone' }, 400);
  if (!referral && !/\d{5}/.test(d.zips)) return json({ ok: false, error: 'zips' }, 400);

  // The page gives each application an id, so a retry can't email the same one twice.
  const once = /^[a-z0-9-]{8,60}$/i.test(b.id || '') ? 'clearanda:partner:' + b.id : '';
  if (once && await env.AISO_KV.get(once)) return json({ ok: true, skipped: 'already sent' });
  const now = new Date().toISOString(), ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  for (const [key, max, ttl] of [['rl:clearanda-partner:' + ip + ':' + now.slice(0, 13), PER_IP_PER_HOUR, 3700], ['rl:clearanda-partner:day:' + now.slice(0, 10), PER_DAY, 90000]]) {
    const n = parseInt((await env.AISO_KV.get(key)) || '0', 10);
    if (n >= max) return json({ ok: false, error: 'too many requests' }, 429);
    await env.AISO_KV.put(key, String(n + 1), { expirationTtl: ttl });
  }

  await saveForm(env, b.id, referral ? 'referral' : scout ? 'scout' : 'partner', { name: d.name, business: d.business, email: d.email, phone: d.phone, zips: d.zips, work: d.work, heard: d.heard });

  const mail = alert(d);
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM, to: [NOTIFY], ...(d.email ? { reply_to: d.email } : {}), subject: mail.subject, html: mail.html }),
  });
  if (!r.ok) { console.error('Clearanda partner email:', r.status); return json({ ok: false, error: 'email' }, 502); }
  if (once) await env.AISO_KV.put(once, '1', { expirationTtl: 86400 });
  return json({ ok: true });
}

export function alert(d) {
  const title = d.referral ? TITLE.referral : d.scout ? TITLE.scout : TITLE.partner;
  const rows = (d.referral
    ? [['Name', d.name], ['Brokerage or firm', d.business], ['Role', d.work], ['Email', d.email], ['Where', 'The referral partner form on the Clearanda page']]
    : d.scout
    ? [['Name', d.name], ['Phone', d.phone], ['Email', d.email], ['ZIP code', d.zips], ['Heard about us from', d.heard], ['Where', 'The Scout application form on the Clearanda site']]
    : [['Business', d.business], ['Contact', d.name], ['Email', d.email], ['Phone', d.phone], ['What they do', d.work], ['ZIP codes they cover', d.zips], ['Where', 'The partner application form on the Clearanda page']])
    .map(([k, v]) => `<tr><td style="padding:9px 18px 9px 0;color:#4a5a55;vertical-align:top;white-space:nowrap;border-bottom:1px solid #e3d6cf">${k}</td><td style="padding:9px 0;color:#16221f;border-bottom:1px solid #e3d6cf">${esc(v) || 'Not given'}</td></tr>`).join('');
  return {
    subject: (title + ': ' + [d.referral || d.scout ? d.name : '', d.business, d.work].filter(Boolean).join(', ')).replace(/[\r\n]+/g, ' ').slice(0, 150),
    html: `<div style="max-width:640px;margin:0 auto;font-family:Arial,sans-serif;font-size:15px;line-height:1.5">
${leadHeader(title, d.referral || d.scout ? d.name : d.business, 'Clearanda')}
<div style="border:1px solid #e3d6cf;border-top:0;border-radius:0 0 10px 10px;padding:18px 24px"><table style="width:100%;border-collapse:collapse;font-size:15px">${rows}</table>
<p style="margin:18px 0 0;font-size:13px;color:#4a5a55">${d.referral ? '' : d.scout ? 'They agreed to a background check and ID verification. Neither has been started. ' : 'Nothing has been checked yet: license, insurance, references and background checks are still to do. '}${d.email ? 'Reply to this email to write to them.' : 'They gave no email, so call or text them.'}</p></div></div>`,
  };
}

const clip = (s, n) => (typeof s === 'string' ? s : '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
