// Cloudflare Pages Function: the full partner application on /clearanda/apply (Michael, 2026-12-30). Saves it for the private dashboard and
// emails Michael. The applicant gets no email from here, so the page must never say one was sent. The questions come from the same file the
// page uses, and only answers to those questions are kept. KV holds only counters and "already sent" markers.
// Secret: RESEND_API_KEY. Bindings: AISO_KV, CLEARANDA_OPS.

import { TYPES, questions } from '../../clearanda/apply-questions.js';
import { leadHeader } from '../_lib/homehaul-mail.js';
import { saveForm } from '../_lib/clearanda-forms.js';

const FROM = 'Clearanda <studio@avataragency.ai>';
const NOTIFY = 'michael@avataragency.ai';   // Michael only. Nobody else is added without his OK.
const ALLOWED_ORIGINS = ['https://avataragency.ai', 'https://www.avataragency.ai'];
const PER_IP_PER_HOUR = 6, PER_DAY = 60, ID = /^[a-z0-9-]{8,60}$/i;

export async function onRequestPost({ request, env }) {
  if (!ALLOWED_ORIGINS.includes(request.headers.get('Origin') || '')) return json({ ok: false, error: 'forbidden' }, 403);
  if (!env.RESEND_API_KEY || !env.AISO_KV) return json({ ok: false, error: 'not_configured' }, 503);
  const raw = await request.text();
  if (raw.length > 12000) return json({ ok: false, error: 'too long' }, 413);
  let b; try { b = JSON.parse(raw); } catch { return json({ ok: false, error: 'bad json' }, 400); }
  if (!b || typeof b !== 'object' || typeof b.for !== 'string' || !Object.hasOwn(TYPES, b.for)) return json({ ok: false, error: 'for' }, 400);

  const type = TYPES[b.for], work = type.g === 'work';
  const d = { business: clip(b.business, 160), name: clip(b.name, 160), email: clip(b.email, 160).toLowerCase(), phone: clip(b.phone, 40), zips: work ? clip(b.zips, 600) : '', work: type.role, page: b.for, lead_id: ID.test(b.lead_id || '') ? b.lead_id.toLowerCase() : '' };
  const digits = d.phone.replace(/\D/g, '').length;
  if (!d.name) return json({ ok: false, error: 'name' }, 400);
  if (!d.business) return json({ ok: false, error: 'business' }, 400);
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(d.email)) return json({ ok: false, error: 'email' }, 400);
  if ((work || type.phone || digits) && digits < 10) return json({ ok: false, error: 'phone' }, 400);
  if (work && !/\d{5}/.test(d.zips)) return json({ ok: false, error: 'zips' }, 400);
  if (b.agree !== true) return json({ ok: false, error: 'agree' }, 400);

  const given = b.answers && typeof b.answers === 'object' ? b.answers : {}, rows = [];
  for (const q of questions(b.for)) {
    const v = given[q.id];
    const a = q.kind === 'one' ? (q.a.includes(v) ? v : '') : q.kind === 'many' ? (Array.isArray(v) ? q.a.filter((x) => v.includes(x)).join(', ') : '') : clip(v, q.kind === 'long' ? 800 : 200);
    if (q.req && !a) return json({ ok: false, error: q.id }, 400);
    rows.push([q.q, a]);
  }
  rows.push(['They agreed to', work ? 'What they shared is accurate, and Clearanda may contact them about it' : 'Only share a client’s contact details after the client says it’s OK']);

  const once = ID.test(b.id || '') ? 'clearanda:application:' + b.id.toLowerCase() : '';
  if (once && await env.AISO_KV.get(once)) return json({ ok: true, skipped: 'already sent' });
  const now = new Date().toISOString(), ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  for (const [key, max, ttl] of [['rl:clearanda-application:' + ip + ':' + now.slice(0, 13), PER_IP_PER_HOUR, 3700], ['rl:clearanda-application:day:' + now.slice(0, 10), PER_DAY, 90000]]) {
    const n = parseInt((await env.AISO_KV.get(key)) || '0', 10);
    if (n >= max) return json({ ok: false, error: 'too many requests' }, 429);
    await env.AISO_KV.put(key, String(n + 1), { expirationTtl: ttl });
  }

  const saved = await saveForm(env, b.id, 'application', { ...d, rows });
  const mail = alert(d, rows, work);
  let sent = false;
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [NOTIFY], reply_to: d.email, subject: mail.subject, html: mail.html }),
    });
    sent = r.ok;
    if (!r.ok) console.error('Clearanda application email:', r.status);
  } catch (e) { console.error('Clearanda application email:', e.message); }
  if (!saved && !sent) return json({ ok: false, error: 'not saved' }, 502);   // one of the two is enough: they must never have to start over
  if (once) await env.AISO_KV.put(once, '1', { expirationTtl: 86400 });
  return json({ ok: true });
}

export function alert(d, rows, work) {
  const all = [['Name', d.name], ['Business or firm', d.business], ['Applying as', d.work], ['Email', d.email], ['Phone', d.phone], ...(work ? [['ZIP codes they cover', d.zips]] : []), ...rows];
  return {
    subject: ('Clearanda application: ' + [d.name, d.business, d.work].join(', ')).replace(/[\r\n]+/g, ' ').slice(0, 150),
    html: `<div style="max-width:640px;margin:0 auto;font-family:Arial,sans-serif;font-size:15px;line-height:1.5">
${leadHeader('Clearanda application', d.business || d.name, 'Clearanda')}
<div style="border:1px solid #e3d6cf;border-top:0;border-radius:0 0 10px 10px;padding:18px 24px">${all.map(([k, v]) => `<div style="padding:10px 0;border-bottom:1px solid #e3d6cf"><div style="color:#4a5a55;font-size:14px">${esc(k)}</div><div style="color:#16221f">${esc(v) || 'Not given'}</div></div>`).join('')}
<p style="margin:18px 0 0;font-size:13px;color:#4a5a55">Nothing here has been checked yet: license numbers, permits and insurance are what they typed. Reply to this email to write to them.</p></div></div>`,
  };
}

const clip = (s, n) => (typeof s === 'string' ? s : '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
