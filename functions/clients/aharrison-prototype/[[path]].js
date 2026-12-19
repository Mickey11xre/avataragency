/**
 * /clients/aharrison-prototype/ : PRIVATE, STAFF-ONLY portal prototype (Michael, 2026-12-18).
 *
 * This repo is public and the page holds confidential terms, so neither the page nor its PDFs are in git. They live in the
 * REVIEWS KV namespace under aharrison-prototype:<VER>:<file>, uploaded with wrangler. Nothing public can read those keys:
 * /api/review only accepts doc names without a colon.
 *
 * Two checks, both fail closed:
 *   1. functions/clients/_middleware.js: the slug is in GATED, so a visitor must be signed in and may see this slug.
 *   2. Here: the session's role must be "admin" or "staff". A client account is refused even if this slug is ever added to it.
 * New version: upload under a new VER prefix, change VER, deploy.
 */
import { getClientSession } from "../../_lib/client-auth.js";

const VER = "v1";
const BASE = "/clients/aharrison-prototype/";
const FILES = {
  "": { key: "index.html", type: "text/html; charset=utf-8" },
  "index.html": { key: "index.html", type: "text/html; charset=utf-8" },
  "signed/phase1-signed.pdf": { key: "phase1-signed.pdf", type: "application/pdf" },
  "signed/phase2-signed.pdf": { key: "phase2-signed.pdf", type: "application/pdf" },
};
const HEADERS = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow, noarchive", "X-Content-Type-Options": "nosniff" };
const plain = (text, status) => new Response(text, { status, headers: { ...HEADERS, "Content-Type": "text/plain; charset=utf-8" } });

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== "GET" && request.method !== "HEAD") return plain("Method not allowed", 405);

  const session = await getClientSession(env, request, { deep: true });
  if (!session || session.mc || (session.r !== "admin" && session.r !== "staff")) return plain("This page is for AvatarAgency staff only.", 403);

  const { pathname } = new URL(request.url);
  if (pathname === BASE.slice(0, -1)) return new Response(null, { status: 302, headers: { ...HEADERS, Location: BASE } });
  const rel = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : null;
  const file = rel !== null && Object.hasOwn(FILES, rel) ? FILES[rel] : null;
  if (!file) return plain("Not found", 404);
  if (!env.REVIEWS) return plain("Not configured", 503);

  const body = await env.REVIEWS.get(`aharrison-prototype:${VER}:${file.key}`, "arrayBuffer");
  if (!body) return plain("Not uploaded yet", 404);
  return new Response(request.method === "HEAD" ? null : body, { headers: { ...HEADERS, "Content-Type": file.type, "Content-Disposition": "inline" } });
}
