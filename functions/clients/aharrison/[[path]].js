/**
 * /clients/aharrison/ : Adele Harrison's live portal (Michael, 2026-12-20).
 *
 * The page holds confidential terms and staff notes, and this repo is public, so the page is not in git. It lives in the REVIEWS
 * KV namespace under aharrison-portal:<VER>:<file>, uploaded with wrangler. /api/review cannot read those keys (doc names have no colon).
 *
 * Two builds of one page:
 *   client.html  Adele's page: no Staff tab, no pricing prep, no staff-only notes in the file at all.
 *   staff.html   Michael's and Stephanie's page: everything, plus "Preview as Adele".
 * Who gets which comes only from the signed-in session, checked here; it fails closed.
 *   1. functions/clients/_middleware.js: aharrison is in GATED, so a visitor must be signed in and allowed on aharrison.
 *   2. Here: role "admin" or "staff" -> staff.html; role "client" with aharrison on the account -> client.html; anyone else 403.
 *
 * Only the portal root and its signed PDFs are handled here. Every other path (art, phase pages, the old page at
 * /clients/aharrison/index.html) goes on to the static files exactly as before. Rollback: delete this file and deploy.
 * New version: upload under a new VER prefix, change VER, deploy.
 */
import { getClientSession, canAccess } from "../../_lib/client-auth.js";

const VER = "v1";
const BASE = "/clients/aharrison/";
const PDFS = {
  "signed/phase1-signed.pdf": "phase1-signed.pdf",
  "signed/phase2-signed.pdf": "phase2-signed.pdf",
};
const HEADERS = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow, noarchive", "X-Content-Type-Options": "nosniff" };
const plain = (text, status) => new Response(text, { status, headers: { ...HEADERS, "Content-Type": "text/plain; charset=utf-8" } });

export async function onRequest(context) {
  const { request, env } = context;
  const { pathname } = new URL(request.url);
  const rel = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : null;
  const isRoot = pathname === BASE || pathname === BASE.slice(0, -1);
  const pdfKey = rel !== null && Object.hasOwn(PDFS, rel) ? PDFS[rel] : null;
  if (!isRoot && !pdfKey) return context.next();
  if (request.method !== "GET" && request.method !== "HEAD") return plain("Method not allowed", 405);
  if (pathname === BASE.slice(0, -1)) return new Response(null, { status: 302, headers: { ...HEADERS, Location: BASE } });

  const session = await getClientSession(env, request, { deep: true });
  if (!session || session.mc) return plain("Please sign in to your portal.", 401);
  const team = session.r === "admin" || session.r === "staff";
  if (!team && !(session.r === "client" && canAccess(session, "aharrison"))) return plain("This portal belongs to another client.", 403);
  // Staff need aharrison named on their account (not "*"): /api/review identifies staff only on the slugs they hold.
  if (session.r === "staff" && !(session.s || []).includes("aharrison")) return plain("This portal belongs to another client.", 403);
  if (!env.REVIEWS) return plain("Not configured", 503);

  const key = pdfKey || (team ? "staff.html" : "client.html");
  const body = await env.REVIEWS.get(`aharrison-portal:${VER}:${key}`, "arrayBuffer");
  if (!body) return plain("Not uploaded yet", 404);
  return new Response(request.method === "HEAD" ? null : body, {
    headers: { ...HEADERS, "Content-Type": pdfKey ? "application/pdf" : "text/html; charset=utf-8", "Content-Disposition": "inline" },
  });
}
