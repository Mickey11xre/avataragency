/**
 * Approval notifications for client review boards (/api/review).
 *
 * When a POST to /api/review newly sets an approval on a KNOWN client board, email Michael once.
 * Called from functions/api/review.js after the board is saved, through context.waitUntil, so it can
 * never slow down or break a save. It reads nothing but the board's own saved state and the request.
 *
 * "Newly set" = the approval was not in the previously saved board, or it is for a different version (v) than before.
 * A re-save of the same state, a comment, or a removed approval does not fire. Two shapes are understood:
 *   items[id].approvals[name] = { at, v }   (Adele, Greg, Laurie, Andre boards)
 *   items[id].approved === true             (older storyboard boards; the approver is the board "name")
 *
 * Safety:
 *   - Sends only to NOTIFY (Michael). Never to a client. The email carries no access code and the link has no query string.
 *   - Only boards listed in DOCS can email, and there is a per-board and a global hourly cap, because /api/review has no auth.
 *   - Preview deployments never send (allowEmail); they return a dry-run result instead.
 *   - Owner actions are skipped: an owner name, a valid owner review code (X-Review-Code), or a valid owner login session.
 *   - Dedupe: KV key notify:appr:<doc>:<item>:<name>:<v> (24 h) so the same approval never emails twice.
 *   - Kill switch: set APPROVAL_NOTIFY=0 on the Pages project (or remove RESEND_API_KEY). Unset = on (production only).
 * Bindings: REVIEWS (KV). Secret: RESEND_API_KEY (already used by review-pins). Optional: APPROVAL_NOTIFY_TO, APPROVAL_NOTIFY_FROM.
 */
import { allowEmail } from "./preview-guard.js";
import { findReviewer, SITES } from "./reviewers.js";
import { ownerFromClientLogin } from "./owner-session.js";

const NOTIFY = "michael@avataragency.ai";
const FROM = "AvatarAgency Review <studio@avataragency.ai>";
const DEDUPE_TTL = 24 * 3600;
const CAP_PER_DOC_HOUR = 15, CAP_ALL_HOUR = 40, MAX_PER_WRITE = 25;
const OWNER_NAMES = new Set(["michael", "michael rivera", "owner", "avataragency", "studio", "hadid", "charles"]);

/** Boards that may send. label = who/what for the subject; path = the portal page (no query, no code). */
export const DOCS = {
  "aharrison-aplus-adele": { label: "Tales of Lady Belle (Adele)", path: "/clients/aharrison/#aplus",
    items: { "amazon-description": "Amazon book description", "aplus-desktop": "A+ Content mockup (desktop)" } },
  "aharrison-kindness-adele": { label: "Tales of Lady Belle (Adele)", path: "/clients/aharrison/" },
  "aharrison-kindness": { label: "Tales of Lady Belle (kindness illustrations, comment copy)", path: "/clients/aharrison/kindness-illustrations/stephanie_comment/" },
  "cullen-portraits": { label: "Harvard Investment Group portraits", path: "/clients/cullen/" },
  "schreiner-history": { label: "The Thriving Project (Laurie)", path: "/clients/schreiner/" },
  "aneidich-overview": { label: "Pothole Heroes (Andre) overview", path: "/clients/aneidich/overview/" },
  "psmall-hermosa": { label: "Hermosa storyboard", path: "/clients/psmall/hermosa-storyboard.html" },
  "zz-notify-test": { label: "Notification test board (not a client)", path: "/" },
};

const str = (v, n) => (typeof v === "string" ? v : "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, n);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Approvals present in `next` that were not in `prev` (or were for another version). Pure; no I/O. */
export function newApprovals(prev, next) {
  const out = [];
  const pItems = prev && typeof prev.items === "object" && prev.items ? prev.items : {};
  const nItems = next && typeof next.items === "object" && next.items ? next.items : {};
  for (const id of Object.keys(nItems).slice(0, 400)) {
    const n = nItems[id], p = pItems[id];
    if (!n || typeof n !== "object") continue;
    const item = str(id, 60);
    if (n.approvals && typeof n.approvals === "object" && !Array.isArray(n.approvals)) {
      for (const name of Object.keys(n.approvals).slice(0, 20)) {
        const a = n.approvals[name];
        if (!a || typeof a !== "object") continue;
        const v = str(a.v, 20), pa = p && p.approvals && typeof p.approvals === "object" ? p.approvals[name] : null;
        if (!pa || typeof pa !== "object" || str(pa.v, 20) !== v) out.push({ item, name: str(name, 80), v, at: str(a.at, 40) });
      }
    }
    if (n.approved === true && !(p && p.approved === true)) out.push({ item, name: str(next && next.name, 80) || "A reviewer", v: "", at: "" });
    if (out.length >= MAX_PER_WRITE) break;
  }
  return out.filter((a) => a.name);
}

function approvedCount(state) {
  const items = state && typeof state.items === "object" && state.items ? state.items : {};
  let total = 0, done = 0;
  for (const id of Object.keys(items)) {
    const it = items[id];
    if (!it || typeof it !== "object") continue;
    total++;
    if (it.approved === true || (it.approvals && typeof it.approvals === "object" && Object.keys(it.approvals).length)) done++;
  }
  return { total, done };
}

async function isOwnerRequest(env, request, doc) {
  try {
    const code = request.headers.get("X-Review-Code") || "";
    if (code) {
      const site = doc.split("-")[0];
      const r = SITES[site] ? await findReviewer(code, site) : null;
      if (r && r.role === "owner") return true;
    }
    if (await ownerFromClientLogin(env, request)) return true;
  } catch { /* fall through: not provably the owner */ }
  return false;
}

function when(at) {
  const d = at ? new Date(at) : new Date();
  const t = isNaN(d) ? new Date() : d;
  return t.toLocaleString("en-US", { timeZone: "America/Los_Angeles", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " Pacific";
}

/**
 * Decide and (in production) send. Returns a small result object; never throws.
 * opts.fetchImpl is for tests. opts.now is for tests.
 */
export async function notifyApprovals({ env, request, doc, prev, next, opts = {} }) {
  const res = { sent: false, would: 0, skipped: null };
  try {
    if (!env || env.APPROVAL_NOTIFY === "0") return { ...res, skipped: "disabled" };
    const meta = DOCS[doc];
    if (!meta) return { ...res, skipped: "unknown-board" };
    let found = newApprovals(prev, next);
    if (!found.length) return { ...res, skipped: "no-new-approval" };
    found = found.filter((a) => !OWNER_NAMES.has(a.name.toLowerCase()));
    if (!found.length) return { ...res, skipped: "owner-name" };
    if (await isOwnerRequest(env, request, doc)) return { ...res, skipped: "owner-session" };
    if (!allowEmail(env)) return { ...res, would: found.length, skipped: "preview-dry-run" };
    if (!env.RESEND_API_KEY || !env.REVIEWS) return { ...res, skipped: "not-configured" };

    // Dedupe: the same approval (board, item, person, version) emails once per 24 h.
    const fresh = [];
    for (const a of found) {
      const k = `notify:appr:${doc}:${a.item}:${a.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}:${a.v || "-"}`;
      if (await env.REVIEWS.get(k)) continue;
      fresh.push({ ...a, k });
    }
    if (!fresh.length) return { ...res, skipped: "duplicate" };

    // Flood caps (the board API is unauthenticated).
    const hour = new Date(opts.now || Date.now()).toISOString().slice(0, 13);
    const kDoc = `notify:cap:${doc}:${hour}`, kAll = `notify:cap:all:${hour}`;
    const nDoc = parseInt((await env.REVIEWS.get(kDoc)) || "0", 10) || 0, nAll = parseInt((await env.REVIEWS.get(kAll)) || "0", 10) || 0;
    if (nDoc >= CAP_PER_DOC_HOUR || nAll >= CAP_ALL_HOUR) return { ...res, skipped: "rate-capped" };

    // Claim the dedupe keys BEFORE sending, with a unique token, then read back: if another request claimed the same
    // approval at the same moment, only the one whose token survived sends. KV is not atomic, so this is best-effort
    // for near-simultaneous saves; the diff above already stops every normal re-save.
    const token = crypto.randomUUID();
    for (const a of fresh) await env.REVIEWS.put(a.k, token, { expirationTtl: DEDUPE_TTL });
    const mine = [];
    for (const a of fresh) if ((await env.REVIEWS.get(a.k)) === token) mine.push(a);
    if (!mine.length) return { ...res, skipped: "duplicate-race" };
    fresh.length = 0; fresh.push(...mine);
    await env.REVIEWS.put(kDoc, String(nDoc + 1), { expirationTtl: 7200 });
    await env.REVIEWS.put(kAll, String(nAll + 1), { expirationTtl: 7200 });

    const origin = new URL(request.url).origin;
    const link = origin + meta.path;
    const labelOf = (id) => (meta.items && meta.items[id]) || "Item " + id;
    const who = [...new Set(fresh.map((a) => a.name))].join(" and ");
    const subject = fresh.length === 1
      ? `Approved: ${labelOf(fresh[0].item)} by ${fresh[0].name} (${meta.label})`
      : `Approved: ${fresh.length} items by ${who} (${meta.label})`;
    const prog = approvedCount(next);
    const lines = fresh.map((a) => `- ${labelOf(a.item)}${a.v ? " (" + a.v + ")" : ""}: approved by ${a.name}, ${when(a.at)}`);
    const text = `${who} approved on the ${meta.label} portal.\n\n${lines.join("\n")}\n\n` +
      (prog.total ? `This board now has ${prog.done} of ${prog.total} items approved.\n\n` : "") +
      `Open the page: ${link}\n\nSent only to you. Clients are not notified, and no access code is in this email.\n`;
    const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#222"><p><b>${esc(who)}</b> approved on the ${esc(meta.label)} portal.</p><ul>` +
      fresh.map((a) => `<li>${esc(labelOf(a.item))}${a.v ? " (" + esc(a.v) + ")" : ""}: approved by ${esc(a.name)}, ${esc(when(a.at))}</li>`).join("") + `</ul>` +
      (prog.total ? `<p>This board now has ${prog.done} of ${prog.total} items approved.</p>` : "") +
      `<p><a href="${esc(link)}">Open the page</a></p><p style="color:#777;font-size:12px">Sent only to you. Clients are not notified, and no access code is in this email.</p></div>`;

    const f = opts.fetchImpl || fetch;
    const r = await f("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.APPROVAL_NOTIFY_FROM || FROM, to: [env.APPROVAL_NOTIFY_TO || NOTIFY], subject, text, html }),
    }).catch(() => null);
    if (r && r.ok) return { ...res, sent: true, would: fresh.length };
    // Failed send: release the dedupe keys so a later genuine new approval is not blocked, and log without the key.
    for (const a of fresh) await env.REVIEWS.delete(a.k).catch(() => {});
    console.log("approval-notify: resend failed", r ? r.status : "no response");
    return { ...res, would: fresh.length, skipped: "send-failed" };
  } catch (e) {
    console.log("approval-notify: error", e && e.message);
    return { ...res, skipped: "error" };
  }
}