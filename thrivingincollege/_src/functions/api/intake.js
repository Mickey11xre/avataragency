/**
 * Smart Order Intake — Cloudflare Pages Function (Phase 1, signed agreement 8-18-26,
 * item 06 "— Smart Order Intake": "Follow-up forms triggered at the moment of purchase
 * that collect the information you presently have to chase by email, so invoicing and
 * administration proceed without back-and-forth.")
 *
 *   GET  /api/intake?session_id=cs_…   open (or reopen) the intake for a paid Stripe order;
 *                                      returns the order, saved answers and a resume token
 *   GET  /api/intake?t=<token>         reopen from the buyer's private resume link
 *   POST /api/intake  { t, action: "save" | "send", answers, fields, missing, page }
 *   POST /api/intake  header X-Intake-Cron: <INTAKE_CRON_KEY>, body { action: "remind" }
 *                     day-3 reminder sweep, called once a day by workers/thriving-intake-remind
 *
 * SOURCE lives in thrivingincollege/_src/functions/. build.js copies it into the
 * repo's functions/ tree; never edit the built copy.
 *
 * SETUP (Cloudflare Pages project settings). Every call below is behind an env check,
 * so a deploy without these still loads and answers with { configured: false }.
 *   - STRIPE_SECRET_KEY    (secret)  reads the Checkout Session (test key on previews)
 *   - THRIVE_INTAKE        (KV)      intake records. NEVER the portals' REVIEWS namespace.
 *   - INTAKE_TOKEN_SECRET  (secret)  HMAC key for the private resume links
 *   - RESEND_API_KEY       (secret)  email
 *   - INTAKE_FROM          (plain)   verified sender on her domain, e.g.
 *                                    "The Thriving Project <…@thrivingincollege.org>"
 *   - INTAKE_NOTIFY_TO     (plain)   Dr. Schreiner's address(es), comma-separated
 *   - INTAKE_CRON_KEY      (secret)  shared with the reminder Worker
 *   - INTAKE_TEST_TO       (plain)   previews/staging ONLY: every email goes here instead
 *                                    (set to michael@avataragency.ai). Unset = no email.
 *
 * Key prefix: records on her live domain are "intake:<session>"; every other host
 * (pages.dev previews, avataragency.ai staging, localhost) writes "preview:intake:<session>"
 * and never emails a buyer or Dr. Schreiner.
 */
const LIVE_HOSTS = ['thrivingincollege.org', 'www.thrivingincollege.org'];
const CS_ID = /^cs_(live|test)_[A-Za-z0-9]{10,}$/;
const PAGE_RE = /^\/[A-Za-z0-9\/_-]*review\/intake-[0-9a-f]{6,}\/$/;
const MAX_BODY = 96 * 1024;
const enc = new TextEncoder();

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
}
const isLive = request => LIVE_HOSTS.includes(new URL(request.url).hostname);
const prefix = request => (isLive(request) ? '' : 'preview:') + 'intake:';
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clean = (v, max) => (typeof v === 'string' ? v : '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
function sameOrigin(request) { const o = request.headers.get('Origin'); return !o || o === new URL(request.url).origin; }

function b64url(bytes) { let s = ''; for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
async function sign(env, sessionId) {
  const key = await crypto.subtle.importKey('raw', enc.encode(env.INTAKE_TOKEN_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode('intake:' + sessionId));
  return b64url(enc.encode(sessionId)) + '.' + b64url(sig).slice(0, 32);
}
async function verify(env, token) {
  if (typeof token !== 'string' || token.length > 300 || !token.includes('.')) return null;
  let sessionId;
  try { sessionId = atob(token.split('.')[0].replace(/-/g, '+').replace(/_/g, '/')); } catch (e) { return null; }
  if (!CS_ID.test(sessionId)) return null;
  const good = await sign(env, sessionId);
  if (good.length !== token.length) return null;
  let diff = 0; for (let i = 0; i < good.length; i++) diff |= good.charCodeAt(i) ^ token.charCodeAt(i);
  return diff === 0 ? sessionId : null;
}

async function stripeSession(env, id) {
  const r = await fetch('https://api.stripe.com/v1/checkout/sessions/' + id + '?expand[]=line_items', { headers: { Authorization: 'Bearer ' + env.STRIPE_SECRET_KEY } });
  if (!r.ok) return null;
  const s = await r.json();
  if ((s.metadata || {}).store !== 'thrivingincollege' || s.status !== 'complete') return null;
  const f = {};
  for (const x of (s.custom_fields || [])) { const v = x.type === 'dropdown' ? (x.dropdown && x.dropdown.value) : (x.text && x.text.value); if (v) f[x.key] = v; }
  return {
    id: s.id, payment_status: s.payment_status, amount_total: s.amount_total, currency: s.currency,
    email: s.customer_details && s.customer_details.email, name: s.customer_details && s.customer_details.name,
    institution: f.institution || '', instrument: f.instrument || '', po_number: f.po_number || '',
    discount: (s.metadata || {}).discount || 'none', items_meta: (s.metadata || {}).items || '',
    items: ((s.line_items && s.line_items.data) || []).map(li => ({ description: li.description, quantity: li.quantity, amount_total: li.amount_total })),
    test: !s.livemode
  };
}

function configured(env) {
  const missing = ['STRIPE_SECRET_KEY', 'THRIVE_INTAKE', 'INTAKE_TOKEN_SECRET'].filter(k => !env[k]);
  return { ok: !missing.length, missing };
}

async function sendMail(env, request, { to, subject, html, text, replyTo }) {
  if (!env.RESEND_API_KEY || !env.INTAKE_FROM) return 'skipped: email not configured';
  let recipients = to;
  if (!isLive(request)) {
    if (!env.INTAKE_TEST_TO) return 'skipped: preview without INTAKE_TEST_TO';
    recipients = env.INTAKE_TEST_TO; subject = '[PREVIEW] ' + subject;
  }
  const list = String(recipients || '').split(',').map(s => s.trim()).filter(Boolean);
  if (!list.length) return 'skipped: no recipient';
  const body = { from: env.INTAKE_FROM, to: list, subject, html, text };
  if (replyTo) body.reply_to = replyTo;
  try {
    const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    return r.ok ? 'sent' : 'error ' + r.status;
  } catch (e) { return 'error unreachable'; }
}

const money = (c, cur) => new Intl.NumberFormat('en-US', { style: 'currency', currency: (cur || 'usd').toUpperCase() }).format((c || 0) / 100);

function laurieEmail(rec, resumeUrl) {
  const o = rec.order;
  const missing = [];
  if (o.payment_status !== 'paid') missing.push('ACH payment still clearing. Hold setup until Stripe confirms.');
  for (const m of rec.missing || []) missing.push(m);
  const rows = (rec.fields || []).map(f => '<tr><td style="padding:4px 10px 4px 0;color:#555;vertical-align:top">' + esc(f.section) + ' · ' + esc(f.label) + '</td><td style="padding:4px 0">' + esc(f.value) + '</td></tr>').join('');
  const html = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#1c3327;max-width:680px">' +
    '<h2 style="font-family:Georgia,serif">New order intake: ' + esc(o.institution || o.name || o.email) + '</h2>' +
    '<p>Order ' + esc(o.id.slice(-10)) + ' · ' + esc(money(o.amount_total, o.currency)) + ' · ' + (o.payment_status === 'paid' ? 'Paid' : 'Payment clearing') + (o.po_number ? ' · PO ' + esc(o.po_number) : '') + '</p>' +
    '<h3>Still missing</h3>' + (missing.length ? '<ul>' + missing.map(m => '<li>' + esc(m) + '</li>').join('') + '</ul>' : '<p>Nothing. Everything needed to begin is in.</p>') +
    '<h3>Answers</h3><table style="border-collapse:collapse">' + rows + '</table>' +
    '<p style="color:#555;font-size:12px">Buyer: ' + esc(o.name) + ' · ' + esc(o.email) + '. The buyer can update their answers from their private link; you will get a new summary if they send again.</p></div>';
  const text = 'New order intake: ' + (o.institution || o.email) + '\n\nStill missing:\n' + (missing.length ? missing.map(m => '- ' + m).join('\n') : '- Nothing') + '\n\n' + (rec.fields || []).map(f => f.section + ' · ' + f.label + ': ' + f.value).join('\n');
  return { subject: 'Order intake' + (missing.length ? ' (' + missing.length + ' still missing)' : ' complete') + ': ' + (o.institution || o.email), html, text };
}
function buyerEmail(rec, resumeUrl, reminder) {
  const o = rec.order;
  const intro = reminder
    ? 'A quick reminder: Dr. Schreiner needs a few details before she can set up your survey. Your answers so far are saved.'
    : 'Thank you. Dr. Schreiner has your details. Here is your copy. Your business office or institutional research office can finish or update their parts from the same private link.';
  const html = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#1c3327;max-width:640px"><p>' + esc(intro) + '</p>' +
    '<p><a href="' + esc(resumeUrl) + '" style="display:inline-block;background:#2e5540;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none">' + (reminder ? 'Finish your order details' : 'Open or update your answers') + '</a></p>' +
    '<p style="color:#555;font-size:12px">This link is private to your order. Please share it only with colleagues who are completing the form.</p>' +
    (reminder ? '' : '<table style="border-collapse:collapse;font-size:13px">' + (rec.fields || []).map(f => '<tr><td style="padding:3px 10px 3px 0;color:#555">' + esc(f.label) + '</td><td>' + esc(f.value) + '</td></tr>').join('') + '</table>') +
    '<p>The Thriving Project · Dr. Laurie A. Schreiner</p></div>';
  const text = intro + '\n\n' + resumeUrl + '\n\nThe Thriving Project · Dr. Laurie A. Schreiner';
  return { subject: reminder ? 'Reminder: a few details for your Thriving Quotient order' : 'Your Thriving Quotient order details (copy)', html, text };
}
function resumeUrl(request, rec, token) {
  const u = new URL(request.url);
  const page = rec.page && PAGE_RE.test(rec.page) ? rec.page : u.pathname.replace(/\/api\/intake\/?$/, '') + '/welcome/';
  return u.origin + page + '?t=' + encodeURIComponent(token);
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const cfg = configured(env);
  if (!cfg.ok) return json({ configured: false, missing: cfg.missing }, 200);
  const q = new URL(request.url).searchParams;
  let sessionId = null;
  if (q.get('t')) { sessionId = await verify(env, q.get('t')); if (!sessionId) return json({ error: 'link not valid' }, 404); }
  else if (CS_ID.test(q.get('session_id') || '')) sessionId = q.get('session_id');
  else return json({ error: 'missing order' }, 400);

  const key = prefix(request) + sessionId;
  let rec = await env.THRIVE_INTAKE.get(key, 'json');
  if (!rec) {
    const order = await stripeSession(env, sessionId);
    if (!order) return json({ error: 'order not found' }, 404);
    rec = { order, answers: {}, fields: [], missing: [], createdAt: new Date().toISOString(), updatedAt: null, done: null, remindedAt: null, page: null };
    await env.THRIVE_INTAKE.put(key, JSON.stringify(rec));
  }
  const token = await sign(env, sessionId);
  return json({ configured: true, preview: !isLive(request), token, order: rec.order, answers: rec.answers || {}, done: rec.done });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const cfg = configured(env);
  if (!cfg.ok) return json({ configured: false, missing: cfg.missing }, 200);
  const cron = request.headers.get('X-Intake-Cron');
  if (cron !== null) return remindSweep(request, env, cron);
  if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403);
  const raw = await request.text();
  if (raw.length > MAX_BODY) return json({ error: 'too large' }, 413);
  let b; try { b = JSON.parse(raw); } catch (e) { return json({ error: 'bad request' }, 400); }
  const sessionId = await verify(env, b.t);
  if (!sessionId) return json({ error: 'link not valid' }, 404);
  const key = prefix(request) + sessionId;
  const rec = await env.THRIVE_INTAKE.get(key, 'json');
  if (!rec) return json({ error: 'order not found' }, 404);

  const answers = {};
  if (b.answers && typeof b.answers === 'object') for (const [k, v] of Object.entries(b.answers).slice(0, 400)) {
    if (!/^[A-Za-z0-9_]{1,40}$/.test(k)) continue;
    answers[k] = typeof v === 'boolean' ? v : clean(String(v), 4000);
  }
  rec.answers = answers;
  rec.updatedAt = new Date().toISOString();
  if (typeof b.page === 'string' && PAGE_RE.test(b.page)) rec.page = b.page;
  const result = { saved: true };
  if (b.action === 'send') {
    rec.fields = (Array.isArray(b.fields) ? b.fields : []).slice(0, 300).map(f => ({ section: clean(f && f.section, 60), label: clean(f && f.label, 160), value: clean(f && String(f.value), 2000) })).filter(f => f.label && f.value);
    rec.missing = (Array.isArray(b.missing) ? b.missing : []).slice(0, 40).map(m => clean(m, 300)).filter(Boolean);
    rec.done = rec.done || rec.updatedAt;        // stays set on later saves
    rec.sentAt = rec.updatedAt;
    const token = await sign(env, sessionId);
    const url = resumeUrl(request, rec, token);
    const l = laurieEmail(rec, url);
    result.laurie = await sendMail(env, request, { to: env.INTAKE_NOTIFY_TO, ...l, replyTo: rec.order.email });
    const c = buyerEmail(rec, url, false);
    result.buyer = await sendMail(env, request, { to: rec.order.email, ...c, replyTo: env.INTAKE_NOTIFY_TO });
    result.done = rec.done;
  }
  await env.THRIVE_INTAKE.put(key, JSON.stringify(rec));
  return json(result);
}


// Day-3 reminder: one reminder per order, only while the intake is not sent.
const REMIND_AFTER_MS = 3 * 24 * 3600 * 1000;
async function remindSweep(request, env, key) {
  if (!env.INTAKE_CRON_KEY || key !== env.INTAKE_CRON_KEY) return json({ error: 'forbidden' }, 403);
  const now = Date.now(), out = { checked: 0, reminded: 0, results: [] };
  let cursor;
  do {
    const page = await env.THRIVE_INTAKE.list({ prefix: prefix(request), cursor });
    for (const k of page.keys) {
      out.checked++;
      const rec = await env.THRIVE_INTAKE.get(k.name, 'json');
      if (!rec || rec.done || rec.remindedAt || !rec.createdAt) continue;
      if (now - Date.parse(rec.createdAt) < REMIND_AFTER_MS) continue;
      const token = await sign(env, rec.order.id);
      const m = buyerEmail(rec, resumeUrl(request, rec, token), true);
      const r = await sendMail(env, request, { to: rec.order.email, ...m, replyTo: env.INTAKE_NOTIFY_TO });
      if (r === 'sent') { rec.remindedAt = new Date().toISOString(); await env.THRIVE_INTAKE.put(k.name, JSON.stringify(rec)); out.reminded++; }
      out.results.push(r);
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return json(out);
}
