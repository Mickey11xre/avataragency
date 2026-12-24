// Service agreement tab on a client portal (Michael, 2026-12-21; first used on Adele's portal).
//
//   GET  /api/portal-agreement?site=aharrison
//        owner / staff → { agreement } (always)
//        client        → { agreement } only after BOTH Michael and Stephanie released the current version, else {}
//   POST { action, rev, ... }
//        save        owner/staff  doc            → new revision; clears both releases, so the client stops seeing it
//        release     owner/staff  own release only
//        unrelease   owner/staff  own release only
//        sign        client       name, agree    → freezes the document with its SHA-256 fingerprint
//        countersign owner        name
//
// Every POST names the revision it was made from; a stale one gets 409, so nobody releases or signs a version they did not see.
// No agreement text, names of services or prices live in this file: the repo is public. They are in KV only.
import { sessionIdentity } from '../_lib/portal-identity.js';
import { findReviewer, SITES } from '../_lib/reviewers.js';
import { kvKey } from '../_lib/preview-guard.js';
import { recordActivity } from '../_lib/quiet-notify.js';

const ALLOWED = new Set(['aharrison', 'lschreiner']);
const RELEASERS = ['Michael', 'Stephanie'];
const MAX_BODY = 96 * 1024;

export const bothReleased = (a) => !!a && RELEASERS.every((n) => a.release && a.release[n] && a.release[n].rev === a.rev);
const isTeam = (me) => !!me && (me.role === 'owner' || me.role === 'staff');
/** Which of the two releases this person holds. */
const releaserOf = (me) => (me.role === 'owner' ? 'Michael' : (me.role === 'staff' && me.name === 'Stephanie' ? 'Stephanie' : null));

async function sha256(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
const money = (v) => { const n = Math.round(Number(v) * 100) / 100; return Number.isFinite(n) && n >= 0 && n <= 1000000 ? n : 0; };

/** Prices are always clean numbers, and the shape is always the one the page draws. */
export function cleanDoc(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.parts)) return null;
  const s = (v, n) => String(v == null ? '' : v).slice(0, n);
  const months = Math.round(Number(d.months));
  return {
    title: s(d.title, 200), date: s(d.date, 60), intro: s(d.intro, 3000), guidance: s(d.guidance, 3000),
    pay: (Array.isArray(d.pay) ? d.pay : []).slice(0, 12).map((x) => s(x, 1000)),
    months: months >= 1 && months <= 36 ? months : 12,
    parts: d.parts.slice(0, 12).map((p) => ({
      id: s(p.id, 24), name: s(p.name, 200), note: s(p.note, 800),
      items: (Array.isArray(p.items) ? p.items : []).slice(0, 30).map((i) => ({
        id: s(i.id, 24), no: s(i.no, 8), name: s(i.name, 200), her: s(i.her, 1000),
        text: (Array.isArray(i.text) ? i.text : []).slice(0, 12).map((t) => [s(t[0], 120), s(t[1], 1200)]),
        rows: (Array.isArray(i.rows) ? i.rows : []).slice(0, 30).map((r) => ({ id: s(r.id, 24), name: s(r.name, 300), once: money(r.once), month: money(r.month), on: r.on !== false })),
      })),
    })),
    terms: (Array.isArray(d.terms) ? d.terms : []).slice(0, 12).map((t) => ({ name: s(t.name, 120), sub: s(t.sub, 160), paras: (t.paras || []).slice(0, 12).map((x) => s(x, 2000)), list: (t.list || []).slice(0, 16).map((x) => s(x, 2000)) })),
  };
}

export async function onRequest(context) {
  const { request, env } = context;
  if (!env.REVIEWS) return json({ error: 'storage not configured' }, 503);
  const site = (new URL(request.url).searchParams.get('site') || '').toLowerCase();
  if (!ALLOWED.has(site) || !SITES[site]) return json({ error: 'not found' }, 404);
  const me = (await sessionIdentity(env, request, site)) || (await findReviewer(request.headers.get('X-Review-Code') || '', site));
  if (!me) return json({ error: 'no access' }, 401);
  const key = kvKey(env, `agreement:${site}`);
  const raw = await env.REVIEWS.get(key);
  const cur = raw ? JSON.parse(raw) : null;

  if (request.method === 'GET') {
    if (!cur) return json({});
    if (isTeam(me)) return json({ agreement: cur });
    return json(bothReleased(cur) ? { agreement: forClient(cur) } : {});
  }
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403);

  let body;
  try {
    const t = await request.text();
    if (t.length > MAX_BODY) return json({ error: 'too large' }, 413);
    body = JSON.parse(t);
  } catch { return json({ error: 'Invalid JSON' }, 400); }
  if (!body || typeof body !== 'object') return json({ error: 'Invalid JSON' }, 400);

  const team = isTeam(me), at = new Date().toISOString(), action = body.action;
  const teamAction = action === 'save' || action === 'release' || action === 'unrelease';
  if (teamAction && !team) return json({ error: 'staff only' }, 403);
  if (action === 'sign' && me.role !== 'client') return json({ error: 'client only' }, 403);
  if (action === 'countersign' && me.role !== 'owner') return json({ error: 'owner only' }, 403);
  if (!teamAction && action !== 'sign' && action !== 'countersign') return json({ error: 'unknown action' }, 400);
  if (action === 'sign' && !bothReleased(cur)) return json({ error: 'not released' }, 403);
  if ((cur ? cur.rev : 0) !== body.rev) return json({ error: 'changed', hint: 'Someone changed the agreement since this page loaded it.' }, 409);

  const next = cur ? { ...cur } : { rev: 0, release: {}, signed: {} };
  const signed = next.signed || {};
  if (action === 'save') {
    if (signed.client) return json({ error: 'signed', hint: 'A signed agreement cannot be edited.' }, 409);
    const doc = cleanDoc(body.doc);
    if (!doc) return json({ error: 'Invalid document' }, 400);
    next.doc = doc; next.rev += 1; next.release = {}; next.updatedAt = at; next.updatedBy = me.name;
  } else if (action === 'release' || action === 'unrelease') {
    if (!cur) return json({ error: 'nothing saved yet' }, 409);
    if (signed.client) return json({ error: 'signed' }, 409);
    const who = releaserOf(me);
    if (!who) return json({ error: 'only Michael and Stephanie release' }, 403);
    next.release = { ...(next.release || {}) };
    if (action === 'release') next.release[who] = { at, rev: next.rev }; else delete next.release[who];
  } else {
    const name = String(body.name || '').trim().slice(0, 120);
    if (name.length < 3) return json({ error: 'name needed' }, 400);
    if (action === 'sign') {
      if (signed.client) return json({ error: 'already signed' }, 409);
      if (body.agree !== true) return json({ error: 'agreement box not ticked' }, 400);
      next.hash = await sha256(JSON.stringify(cur.doc));
      next.signed = { client: { name, at, by: me.name, ip: request.headers.get('CF-Connecting-IP') || '', agent: (request.headers.get('User-Agent') || '').slice(0, 300) } };
    } else {
      if (!signed.client || signed.provider) return json({ error: 'not ready to countersign' }, 409);
      if (next.hash !== await sha256(JSON.stringify(cur.doc))) return json({ error: 'document does not match the signed copy' }, 409);
      next.signed = { ...signed, provider: { name, at, by: me.name } };
    }
  }
  await env.REVIEWS.put(key, JSON.stringify(next));
  // A separate copy of each signed state, never written again by this file.
  if (action === 'sign' || action === 'countersign') await env.REVIEWS.put(kvKey(env, `agreement-signed:${site}:${at}`), JSON.stringify(next));
  if (action === 'sign') {
    const p = recordActivity(env, site, [{ kind: 'sent', doc: `${site}-agreement`, name: me.name, at }]);
    if (context.waitUntil) context.waitUntil(p); else await p;
  }
  return json({ agreement: team ? next : forClient(next) });
}

/** What the client's browser receives: no release log, no network details. */
function forClient(a) {
  const c = (a.signed && a.signed.client) || null, p = (a.signed && a.signed.provider) || null;
  return { rev: a.rev, doc: a.doc, hash: a.hash || '', signed: { ...(c ? { client: { name: c.name, at: c.at } } : {}), ...(p ? { provider: { name: p.name, at: p.at } } : {}) } };
}
function sameOrigin(request) {
  const o = request.headers.get('Origin');
  return !!o && o === new URL(request.url).origin;
}
function json(o, status = 200) {
  return new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
}
