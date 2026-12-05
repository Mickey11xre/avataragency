/**
 * Service Agreement Proposal tabs on client portals (first: /clients/aharrison/, 2026-12-05).
 *
 * What lives where
 *   - Copy and prices: NOT in this public repo. One JSON file per proposal, uploaded to the REVIEWS KV
 *     namespace under contentKey (read-only from Functions). Source file and upload command:
 *     /workspace/aharrison-proposal/README-proposal.md on Hadid's box.
 *   - PDF / Word downloads: REVIEWS KV under fileKeyPrefix + "pdf" | "docx" (same upload notes).
 *   - Client selections: REVIEWS KV kvKey(selectionsKey)  (preview deploys write "preview:" + key).
 *   - Internal staff comments: REVIEWS KV kvKey(commentsKey) (never returned to a client session).
 *
 * Who can see a proposal
 *   - owner: Michael (owner review code, or a client-login admin session). Always, no client passcode.
 *   - staff: a reviewer whose role is "staff" for this site in _lib/reviewers.js (Stephanie, once Michael issues
 *     her code). Always.
 *   - client: the site's client review code (Adele and Bill share it). ONLY when clientVisible is true.
 *   - anyone else: 401.
 *
 * HIDE FLAG: clientVisible defaults to false. Flip it to true (commit, deploy) only after Michael confirms
 * Stephanie finished her line-by-line review. While false, a client session gets 404 from /api/proposal and the
 * page never shows the tab.
 */
import { findReviewer } from "./reviewers.js";
import { ownerFromClientLogin } from "./owner-session.js";

export const PROPOSALS = {
  aharrison: {
    clientVisible: false, // ⛔ keep false until Michael confirms Stephanie's line-by-line review is done
    contentKey: "proposal-content:aharrison",
    fileKeyPrefix: "proposal-file:aharrison:",
    selectionsKey: "proposal:aharrison:selections",
    commentsKey: "proposal:aharrison:comments",
  },
};

/** The hide flag. There is deliberately no env or query override: only the committed clientVisible value counts. */
export function clientCanSee(env, site) {
  const p = PROPOSALS[site];
  return !!(p && p.clientVisible === true);
}

export function reviewCode(request) {
  const url = new URL(request.url);
  return (request.headers.get("X-Review-Code") || url.searchParams.get("code") || "").trim().toLowerCase();
}

/** { role: "owner" | "staff" | "client", name, staff: boolean } or null. */
export async function proposalViewer(env, request, site) {
  if (!PROPOSALS[site]) return null;
  const r = await findReviewer(reviewCode(request), site);
  if (r && (r.role === "owner" || r.role === "staff")) return { role: r.role, name: r.name, staff: true };
  const o = await ownerFromClientLogin(env, request).catch(() => null);
  if (o) return { role: "owner", name: o.name, staff: true };
  if (r && r.role === "client") return { role: "client", name: r.name, staff: false };
  return null;
}

export function sameOrigin(request) {
  const origin = request.headers.get("Origin");
  return !origin || origin === new URL(request.url).origin;
}

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
