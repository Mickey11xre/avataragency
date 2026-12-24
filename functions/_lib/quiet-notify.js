/**
 * Quiet-period activity digest for identity portals (Michael, 2026-12-12).
 *
 * Instead of one email per comment or approval, every client action on an identity portal (reviewers.js
 * identity: true) is added to one KV record per portal: quiet:<site>. A small scheduled Worker
 * (workers/portal-quiet-notify) checks every 5 minutes and, once a portal has had 30 minutes with no new
 * activity, emails Michael ONE summary of everything that happened, then clears the record.
 *
 * Recorded (owner actions are recorded only on TEAM_DIGEST portals; nobody is emailed about their own):
 *   - a new comment (with its pin, if any)          kind "comment"
 *   - an approval added / removed                   kind "approval" / "unapproval"
 *   - a form sent (the board's "done" newly set)    kind "sent"
 *   - other saves (intake answers, PHASE 2 ticks)   kind "update", one line per board, coalesced
 * Preview deployments write under the "preview:" prefix (kvKey), which the Worker never reads.
 */
import { kvKey } from "./preview-guard.js";
import { SITES } from "./reviewers.js";

const MAX_EVENTS = 60;

// Portals where the team hears about each other (Michael, 2026-12-21): the owner's posts are recorded too, and the
// Worker leaves each person's own posts out of their email. Elsewhere owner actions are still never recorded.
const TEAM_DIGEST = /^(?:aharrison|lschreiner)-/;

/** Plain-language name of a board, for the email. */
export function boardLabel(doc) {
  if (doc === "schreiner-history") return "History video";
  if (doc === "aharrison-feed") return "Updates";
  if (doc === "aharrison-comments") return "Comments";
  if (doc === "aharrison-menu") return "Agreements menu (choices and notes)";
  if (doc === "aharrison-agreement") return "Service Agreement, signed";
  if (doc === "aharrison-team") return "Status board";
  if (doc === "aharrison-staff") return "Staff notes";
  if (doc === "aharrison-staff-comments") return "Staff-only comments";
  if (doc === "aharrison-portal") return "Lady Belle portal (Active Projects)";
  if (doc === "aharrison-kindness-adele") return "Kindness illustrations";
  if (doc === "aharrison-kindness") return "Kindness illustrations (Stephanie)";
  if (doc === "aharrison-aplus-adele") return "Amazon book page";
  if (doc === "schreiner-phase2-menu") return "PHASE 2 menu";
  if (doc === "aharrison-phase3-menu") return "PHASE 3 menu";
  if (doc === "schreiner-answers") return "answers to your questions";
  if (/^schreiner-history-test/.test(doc)) return "History Intake Form (test)";
  if (/^schreiner-history-/.test(doc)) return "History Intake Form";
  const std = /^[a-z0-9]+-(feed|comments|menu|agreement|team|staff|staff-comments)$/.exec(doc);   // every standard portal
  if (std) return { feed: "Updates", comments: "Comments", menu: "Agreements menu (choices and notes)", agreement: "Service Agreement, signed", team: "Status board", staff: "Staff notes", "staff-comments": "Staff-only comments" }[std[1]];
  return doc;
}

/** What changed between the saved board and the new one, as digest events. Pure; no I/O. */
export function activityEvents(doc, prev, next, me) {
  if (!me || (me.role === "owner" && !TEAM_DIGEST.test(doc))) return [];
  const at = (next && next.updatedAt) || new Date().toISOString();
  const out = [];
  const pi = (prev && prev.items) || {}, ni = (next && next.items) || {};
  let other = false;
  for (const id of Object.keys(ni)) {
    const p = pi[id] || {}, n = ni[id] || {};
    const prevIds = new Set((Array.isArray(p.notes) ? p.notes : []).map((x) => x && x.id));
    for (const x of Array.isArray(n.notes) ? n.notes : []) {
      if (x && !prevIds.has(x.id) && x.name === me.name) {
        out.push({ kind: "comment", doc, item: id, name: me.name, text: String(x.text || "").slice(0, 300),
          pin: x.pin && typeof x.pin === "object" ? { t: typeof x.pin.t === "number" ? x.pin.t : null } : null, at });
      }
    }
    const pa = (p.approvals && typeof p.approvals === "object") ? p.approvals : {}, na = (n.approvals && typeof n.approvals === "object") ? n.approvals : {};
    if (na[me.name] && (!pa[me.name] || pa[me.name].v !== na[me.name].v)) out.push({ kind: "approval", doc, item: id, name: me.name, at });
    if (!na[me.name] && pa[me.name]) out.push({ kind: "unapproval", doc, item: id, name: me.name, at });
    if (!("notes" in n) && !("approvals" in n) && JSON.stringify(p) !== JSON.stringify(n)) other = true;
  }
  if (next && next.done && !(prev && prev.done)) out.push({ kind: "sent", doc, name: me.name, at });
  else if (other) out.push({ kind: "update", doc, name: me.name, at });
  return out;
}

/** When each question label was last saved (labels only), so a digest can tell which ones arrived after it was sent. */
function stampQuestions(e) { const o = {}; for (const l of (Array.isArray(e.questions) ? e.questions : [])) o[l] = e.at; return o; }

/** Add events to the portal's quiet-period record. Never throws. */
export async function recordActivity(env, site, events) {
  try {
    if (!events.length || !env || !env.REVIEWS) return;
    const key = kvKey(env, `quiet:${site}`);
    let rec = null;
    try { const s = await env.REVIEWS.get(key); rec = s ? JSON.parse(s) : null; } catch { rec = null; }
    if (!rec || !Array.isArray(rec.events)) rec = { site, label: (SITES[site] && SITES[site].name) || site, path: (SITES[site] && SITES[site].base) ? SITES[site].base + "/" : "/", first: events[0].at, events: [] };
    for (const e of events) {
      if (e.kind === "answers") {
        // Laurie's answers (Michael 2026-12-12): one event per quiet burst; each save refreshes its time and adds the question labels.
        const i = rec.events.findIndex((x) => x.kind === "answers" && x.doc === e.doc);
        if (i >= 0) {
          const have = Array.isArray(rec.events[i].questions) ? rec.events[i].questions : [];
          rec.events[i].questions = [...have, ...(Array.isArray(e.questions) ? e.questions : []).filter((x) => !have.includes(x))];
          rec.events[i].qat = { ...(rec.events[i].qat || {}), ...stampQuestions(e) };
          rec.events[i].at = e.at; rec.events[i].count = (rec.events[i].count || 1) + 1; continue;
        }
        e.qat = stampQuestions(e);
      }
      if (e.kind === "update") {
        const i = rec.events.findIndex((x) => x.kind === "update" && x.doc === e.doc && x.name === e.name);
        if (i >= 0) { rec.events[i].at = e.at; rec.events[i].count = (rec.events[i].count || 1) + 1; continue; }
      }
      rec.events.push(e);
    }
    if (rec.events.length > MAX_EVENTS) rec.events = rec.events.slice(-MAX_EVENTS);
    rec.lastAt = events[events.length - 1].at;
    await env.REVIEWS.put(key, JSON.stringify(rec), { expirationTtl: 14 * 24 * 3600 });
  } catch (e) {
    console.log("quiet-notify: record failed", e && e.message);
  }
}
