// Cloudflare Pages Function — shared review state for client storyboards.
// Stores each storyboard's approvals + comments server-side so BOTH the client
// and Michael see the same state from any device/browser.
//
// Required binding (Cloudflare Pages → Settings → Functions → KV namespace bindings):
//   REVIEWS  →  a Workers KV namespace (create one named e.g. "client-reviews")
//
// API:
//   GET  /api/review?doc=psmall-hermosa   → { state } (or {} if none yet)
//   POST /api/review?doc=psmall-hermosa   → body: { name, items:{ "01":{approved,comment}, ... } }
//                                            saves + stamps updatedAt; last write wins.
//
// Identity portals (Michael, 2026-12-12): for docs of a portal with identity: true in functions/_lib/reviewers.js
// (docs named "<site>-..."), the visitor is known from their personal review code (X-Review-Code header, the same
// code as the pin layer) or an owner login session. For those docs:
//   GET  /api/review?doc=<doc>&me=1        → { me: { name, role } } or { me: null }
//                                            For schreiner it also returns { draft } (the private Smart Order Intake draft
//                                            address) when the visitor is Laurie (client) or the owner, never to staff or anonymous.
//   POST doc=schreiner-questions           → owner only (403 for client and staff codes).
//   doc=schreiner-answers                  → Laurie's answers. GET returns contents to Laurie, the owner and Schreiner staff
//                                            (401 to visitors without access; {} to a code that may not read them); POST only from Laurie's code (403 otherwise).
//   GET or POST of an identity portal's board (doc=schreiner-...) without a valid code or session → 401 { error: "no access" }.
//   POST with one                          → the board's "name" is the code's name, every NEW comment (notes[].name)
//                                            is stamped with it, and approvals can only be added or removed under it.
//                                            Other people's comments and approvals are kept as they were saved
//                                            (only an owner can remove or change them). The browser's names are ignored.
// Every other board behaves exactly as before.

import { notifyApprovals } from "../_lib/approval-notify.js";
import { isPreviewDeploy } from "../_lib/preview-guard.js";
import { findReviewer, identitySiteForDoc } from "../_lib/reviewers.js";
import { ownerFromClientLogin } from "../_lib/owner-session.js";
import { sessionIdentity } from "../_lib/portal-identity.js";
import { GATED, configured } from "../_lib/client-auth.js";
import { activityEvents, recordActivity } from "../_lib/quiet-notify.js";

// Staff-only and staff-written boards on identity portals (Michael, 2026-12-20, Adele's live portal):
//   <site>-staff, <site>-staff-...  read and written only by the owner and staff (staff notes, pricing prep, staff-only comments).
//                                   Clients get 403, so these boards never reach a client's browser.
//   <site>-team,  <site>-team-...   readable by everyone on the portal, written only by the owner and staff (status board, meetings).
export function isStaffDoc(doc, site) { return !!site && (doc === site + '-staff' || doc.startsWith(site + '-staff-')); }
export function isTeamDoc(doc, site) { return !!site && (doc === site + '-team' || doc.startsWith(site + '-team-')); }
const isTeamMember = (me) => !!me && (me.role === 'owner' || me.role === 'staff');

const DOC_RE = /^[a-z0-9-]{1,64}$/;
const MAX_BODY = 64 * 1024; // 64 KB is plenty for approvals + notes
const DRAFT_PATH = '/thrivingincollege/review/intake-41ea092747/';
// Laurie's answers to her open questions (Michael, 2026-12-12; visibility updated 11:30 AM). Laurie, the owner and Schreiner
// staff may read this board; only Laurie, signed in with her own client code, may write it. Anyone else gets no contents.
const ANSWERS_DOC = 'schreiner-answers';
const ANSWER_KEYS = ['soi-1', 'soi-2', 'soi-3', 'soi-4', 'soi-5', 'soi-6', 'soi-7', 'res-1', 'res-2', 'res-3', 'res-4'];
const ANSWER_MAX = 1000;             // modest sanity limit per answer, in characters (Michael 2026-12-12)
// Cut at the limit without splitting an emoji or other two-unit character in half (a lone surrogate would break later reads).
function capText(t) { let c = t.slice(0, ANSWER_MAX); const last = c.charCodeAt(c.length - 1); if (c.length === ANSWER_MAX && last >= 0xD800 && last <= 0xDBFF) c = c.slice(0, -1); return c; }
const ANSWERS_MAX_BODY = 128 * 1024;  // the whole board, 11 answers of up to 1,000 characters
function isLaurie(me) { return !!me && me.role === 'client' && me.name === 'Laurie'; }
// Readers of the answers: Laurie, the owner (Michael) and staff on the Schreiner site (Stephanie).
function canReadAnswers(me) { return isLaurie(me) || (!!me && (me.role === 'owner' || me.role === 'staff')); }
function cleanAnswers(prevItems, nextItems) {
  const out = {};
  const prev = prevItems && typeof prevItems === 'object' ? prevItems : {};
  for (const k of ANSWER_KEYS) {
    const n = nextItems && nextItems[k];
    if (n && typeof n === 'object' && typeof n.text === 'string') out[k] = { text: capText(n.text) };
    else if (prev[k] && typeof prev[k].text === 'string') out[k] = { text: prev[k].text };   // a key left out of the save keeps its saved answer
  }
  return out;
}
// Question labels for the digest: the notification names the questions, never the answers.
const ANSWER_LABELS = {
  'soi-1': 'Smart Order Intake, question 1', 'soi-2': 'Smart Order Intake, question 2', 'soi-3': 'Smart Order Intake, question 3',
  'soi-4': 'Smart Order Intake, question 4', 'soi-5': 'Smart Order Intake, question 5', 'soi-6': 'Smart Order Intake, question 6',
  'soi-7': 'Smart Order Intake, question 7',
  'res-1': 'Researcher workflow, question 1', 'res-2': 'Researcher workflow, question 2', 'res-3': 'Researcher workflow, question 3',
  'res-4': 'Researcher workflow, question 4',
};
function changedAnswerLabels(prevItems, nextItems) {
  const p = prevItems && typeof prevItems === 'object' ? prevItems : {}, n = nextItems && typeof nextItems === 'object' ? nextItems : {};
  const txt = (o, k) => (o[k] && typeof o[k].text === 'string' ? o[k].text : '');
  return ANSWER_KEYS.filter((k) => txt(p, k) !== txt(n, k)).map((k) => ANSWER_LABELS[k]);
} // 64 KB is plenty for approvals + notes

export async function onRequest(context) {
  const { request, env } = context;

  if (!env.REVIEWS) {
    return json(
      { error: 'Review storage not configured', hint: 'Bind a KV namespace as REVIEWS in Pages → Settings → Functions' },
      503
    );
  }

  const url = new URL(request.url);
  const doc = (url.searchParams.get('doc') || '').toLowerCase();
  if (!DOC_RE.test(doc)) {
    return json({ error: 'Invalid or missing ?doc=' }, 400);
  }
  const key = `review:${doc}`;
  const idSite = identitySiteForDoc(doc);
  const identify = async () => {
    if (!idSite) return null;
    // 2026-12-12: a password sign-in (aa_cl session) is checked first and is authoritative; the personal review code
    // (X-Review-Code) stays as a fallback until Michael retires the codes; then the older owner-session path.
    const code = request.headers.get('X-Review-Code') || '';
    return (await sessionIdentity(env, request, idSite)) || (await findReviewer(code, idSite)) || (await ownerFromClientLogin(env, request));
  };

  if (request.method === 'GET') {
    if (idSite && url.searchParams.get('me') === '1') {
      const me = await identify();
      const out = { me: me ? { name: me.name, role: me.role, ...(me.via === 'login' ? { via: 'login' } : {}) } : null };
      if (idSite === 'schreiner' && me && (me.role === 'owner' || me.role === 'client')) out.draft = DRAFT_PATH;
      if (idSite === 'schreiner' && canReadAnswers(me)) out.answers = true;   // the page shows the answer fields (read-only unless editable)
      if (idSite === 'schreiner' && isLaurie(me)) out.answersEdit = true;           // only Laurie may type
      return json(out);
    }
    // Board reads (Deming M2, both branches):
    //  - Schreiner (upstream round 4): every Schreiner board needs a reviewer the server knows (a signed-in person allowed on the
    //    portal, or a valid personal code), whether or not password sign-in is configured.
    //  - Adele (aharrison): boards stay readable as on her branch, EXCEPT while the portal is behind password sign-in
    //    (CLIENT_AUTH + CLIENT_SESSION_SECRET configured): then they need a signed-in person allowed on aharrison or a valid code,
    //    so the boards behind the gate cannot be read without signing in (portal-login M2).
    let who = null;
    if (idSite === 'schreiner' || (idSite && configured(env) && GATED.has(idSite))) {
      who = await identify();
      if (!who) return json({ error: 'no access', hint: 'Sign in to your portal, or open your personal portal link once on this device.' }, 401);
    }
    if (isStaffDoc(doc, idSite)) {
      if (!who) who = await identify();
      if (!isTeamMember(who)) return json({ error: 'staff only' }, who ? 403 : 401);
    }
    if (doc === ANSWERS_DOC) {
      if (!canReadAnswers(who)) return json({});   // a code without the right to read the answers gets nothing
      const mine = await env.REVIEWS.get(key);
      return json(mine ? JSON.parse(mine) : {});
    }
    const stored = await env.REVIEWS.get(key);
    return json(stored ? JSON.parse(stored) : {});
  }

  if (request.method === 'POST') {
    let me = null;
    if (idSite) {
      if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403);
      me = await identify();
      if (!me) return json({ error: 'no access', hint: 'Sign in to your portal, or open your personal portal link once on this device.' }, 401);
      // The "answered" flags behind Laurie's question groups: only the owner may change them (Deming R2-2).
      if (doc === 'schreiner-questions' && me.role !== 'owner') return json({ error: 'owner only' }, 403);
      if ((isStaffDoc(doc, idSite) || isTeamDoc(doc, idSite)) && !isTeamMember(me)) return json({ error: 'staff only' }, 403);
    }
    if (doc === ANSWERS_DOC) {
      if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403);
      if (!isLaurie(await identify())) return json({ error: 'only Laurie can save answers' }, 403);
    }
    let body;
    try {
      const text = await request.text();
      if (text.length > (doc === ANSWERS_DOC ? ANSWERS_MAX_BODY : MAX_BODY)) return json({ error: 'Payload too large' }, 413);
      body = JSON.parse(text);
    } catch {
      return json({ error: 'Invalid JSON' }, 400);
    }
    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
      return json({ error: 'Body must be an object' }, 400);
    }
    // Approval notification (email to Michael only): compare with the previously saved board, save, then notify in the background.
    // A read or notify failure never affects the save. Preview deploys never send; they return a dry-run result.
    let prev = null;
    try { const s = await env.REVIEWS.get(key); prev = s ? JSON.parse(s) : null; } catch { prev = null; }
    let items = typeof body.items === 'object' && body.items !== null && !Array.isArray(body.items) ? body.items : {};
    if (me) items = stampItems(prev && prev.items, items, me);
    if (doc === ANSWERS_DOC) items = cleanAnswers(prev && prev.items, items);
    const state = {
      name: me ? me.name : (typeof body.name === 'string' ? body.name.slice(0, 120) : ''),
      items,
      updatedAt: new Date().toISOString(),
    };
    // "done" (an ISO date: the client pressed Send on a form) is kept, and stays set on later autosaves (Michael 2026-12-12).
    // Before this, the field was dropped, so a sent History Intake Form did not stay marked as sent.
    const done = typeof body.done === 'string' ? body.done.slice(0, 40) : (prev && typeof prev.done === 'string' ? prev.done : '');
    if (done) state.done = done;
    await env.REVIEWS.put(key, JSON.stringify(state));
    // Identity portals: no instant approval email; everything goes into the 30-minute quiet-period digest
    // (functions/_lib/quiet-notify.js + workers/portal-quiet-notify). Other boards keep the instant approval email.
    // Answers: the digest learns only which questions changed (labels), never the answer text. Each save refreshes the
    // event's time, and the scheduled digest sends once, 30 quiet minutes after the last save.
    const changedQ = doc === ANSWERS_DOC ? changedAnswerLabels(prev && prev.items, state.items) : [];
    const pending = doc === ANSWERS_DOC
      ? (changedQ.length ? recordActivity(env, idSite, [{ kind: 'answers', doc, name: 'Laurie', questions: changedQ, at: state.updatedAt }]) : Promise.resolve({})).then(() => ({}))
      : idSite
      ? recordActivity(env, idSite, activityEvents(doc, prev, state, me)).then(() => ({}))
      : notifyApprovals({ env, request, doc, prev, next: state });
    if (context.waitUntil) context.waitUntil(pending);
    const out = { ok: true, updatedAt: state.updatedAt };
    if (me) out.me = { name: me.name, role: me.role };
    if (isPreviewDeploy(env)) { const r = await pending; if (r.would) out.notifyDryRun = { wouldEmail: r.would, reason: r.skipped }; }
    return json(out);
  }

  return json({ error: 'Method not allowed' }, 405);
}

/**
 * Identity portals: rebuild the incoming items so names come from the verified code, not the browser.
 * - notes (comments): a note new to the board is stamped with me.name. A non-owner cannot change or remove
 *   someone else's saved note: those are restored exactly as saved.
 * - approvals: a non-owner can only add, change or remove their own (key = me.name). Everyone else's stay as saved.
 * Fields without names (comment text in the intake form, checkbox ticks) pass through unchanged.
 */
export function stampItems(prevItems, nextItems, me) {
  const owner = me.role === 'owner';
  const prevAll = prevItems && typeof prevItems === 'object' ? prevItems : {};
  const out = {};
  const ids = new Set([...Object.keys(prevAll), ...Object.keys(nextItems)]);
  for (const id of ids) {
    const p = prevAll[id] && typeof prevAll[id] === 'object' ? prevAll[id] : null;
    const n = nextItems[id] && typeof nextItems[id] === 'object' && !Array.isArray(nextItems[id]) ? { ...nextItems[id] } : null;
    if (!n) {
      // Item dropped by the browser: a non-owner may not drop other people's notes or approvals.
      if (p && !owner && (othersNotes(p, me).length || othersApprovals(p, me).length)) {
        out[id] = { ...(Array.isArray(p.notes) ? { notes: othersNotes(p, me) } : {}),
                    ...(p.approvals && typeof p.approvals === 'object' ? { approvals: pick(p.approvals, othersApprovals(p, me)) } : {}) };
      }
      continue;
    }
    if (Array.isArray(n.notes) || (p && Array.isArray(p.notes))) {
      const prevNotes = p && Array.isArray(p.notes) ? p.notes.filter((x) => x && typeof x === 'object') : [];
      const prevById = new Map(prevNotes.filter((x) => x.id).map((x) => [String(x.id), x]));
      const seen = new Set();
      const notes = [];
      for (const x of Array.isArray(n.notes) ? n.notes : []) {
        if (!x || typeof x !== 'object') continue;
        const old = x.id != null ? prevById.get(String(x.id)) : null;
        if (old) {
          seen.add(String(x.id));
          notes.push(old.name === me.name || owner ? { ...x, name: old.name } : old);
        } else {
          notes.push({ ...x, name: me.name });
        }
      }
      if (!owner) for (const old of prevNotes) if (old.name !== me.name && old.id != null && !seen.has(String(old.id))) notes.push(old);
      notes.sort((a, b) => String(a.at || '').localeCompare(String(b.at || '')));
      n.notes = notes;
    }
    if ((n.approvals && typeof n.approvals === 'object') || (p && p.approvals && typeof p.approvals === 'object')) {
      const pa = p && p.approvals && typeof p.approvals === 'object' ? p.approvals : {};
      const na = n.approvals && typeof n.approvals === 'object' && !Array.isArray(n.approvals) ? n.approvals : {};
      const approvals = {};
      if (owner) Object.assign(approvals, na);
      else {
        for (const k of Object.keys(pa)) if (k !== me.name) approvals[k] = pa[k];
        if (na[me.name]) approvals[me.name] = na[me.name];
      }
      n.approvals = approvals;
    }
    out[id] = n;
  }
  return out;
}
function othersNotes(p, me) { return Array.isArray(p.notes) ? p.notes.filter((x) => x && x.name !== me.name) : []; }
function othersApprovals(p, me) { return p.approvals && typeof p.approvals === 'object' ? Object.keys(p.approvals).filter((k) => k !== me.name) : []; }
function pick(o, keys) { const r = {}; for (const k of keys) r[k] = o[k]; return r; }

function sameOrigin(request) {
  const origin = request.headers.get('Origin');
  return !origin || origin === new URL(request.url).origin;
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}
