/**
 * /clients/armonddalton/proposal/ — PRIVATE review copy of the Armond Dalton proposal (Michael, 2026-12-07:
 * "place the proposal as a sub-page so Stephanie can review and make comments using our pin and comment technology").
 *
 * The proposal is confidential and this repo is public, so the page and its images are NOT in git. They live in the
 * REVIEWS KV namespace under adprop:<VER>:index.html and adprop:<VER>:img/<file>, put there with wrangler at deploy.
 * This route serves them only to a valid reviewer for site "adprop" (_lib/reviewers.js) or a signed-in owner session.
 *
 *   First visit:  /clients/armonddalton/proposal/?review=<code>   (sets an HttpOnly cookie for this path)
 *   Later visits and the images: the cookie. No code → a plain "private page" 404.
 *
 * The comment pins and Lisa come from the shared layer (/clients/_review/review.js data-site="adprop").
 * New proposal version: upload the files under a new VER prefix, change VER below, deploy.
 */
import { findReviewer } from "../../../_lib/reviewers.js";
import { ownerFromClientLogin } from "../../../_lib/owner-session.js";

const VER = "v8";
const SITE = "adprop";
const BASE = "/clients/armonddalton/proposal/";
const COOKIE = "aa_adprop";
const TYPES = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };

function cookieCode(request) {
  const m = (request.headers.get("Cookie") || "").match(/(?:^|;\s*)aa_adprop=([a-f0-9]{32})/i);
  return m ? m[1].toLowerCase() : null;
}

function privatePage() {
  return new Response(
    '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex, nofollow, noarchive"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Private page</title>' +
      '<body style="font:16px/1.6 system-ui,sans-serif;background:#0E1B2C;color:#E8E2D4;display:grid;place-items:center;min-height:100vh;margin:0;padding:16px">' +
      '<p>This page is private. Please use the review link you were sent.</p></body>',
    { status: 404, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow, noarchive" } }
  );
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  if (!env.REVIEWS) return new Response("Not configured", { status: 503 });

  // Who is asking: a code in the link, a code in the cookie, or Michael's signed-in session.
  const given = (url.searchParams.get("review") || "").toLowerCase();
  let code = /^[a-f0-9]{32}$/.test(given) ? given : cookieCode(request);
  let ok = code ? !!(await findReviewer(code, SITE)) : false;
  if (!ok) {
    code = null;
    ok = !!(await ownerFromClientLogin(env, request).catch(() => null));
  }
  if (!ok) return privatePage();

  if (url.pathname === BASE.slice(0, -1)) return Response.redirect(url.origin + BASE + url.search, 301);
  let rel = url.pathname.startsWith(BASE) ? url.pathname.slice(BASE.length) : "";
  if (rel === "" || rel === "index.html") rel = "index.html";
  if (rel !== "index.html" && !/^img\/[\w.\-]+\.(jpe?g|png|webp)$/i.test(rel)) return new Response("Not found", { status: 404 });

  const headers = new Headers({ "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow, noarchive" });
  if (code && code === given) headers.append("Set-Cookie", `${COOKIE}=${code}; Path=${BASE}; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`);

  if (rel === "index.html") {
    const html = await env.REVIEWS.get(`${SITE}:${VER}:index.html`);
    if (!html) return new Response("Proposal not uploaded", { status: 503 });
    headers.set("Content-Type", "text/html; charset=utf-8");
    return new Response(html, { headers });
  }
  const buf = await env.REVIEWS.get(`${SITE}:${VER}:${rel}`, "arrayBuffer");
  if (!buf) return new Response("Not found", { status: 404 });
  headers.set("Content-Type", TYPES[rel.split(".").pop().toLowerCase()] || "application/octet-stream");
  return new Response(buf, { headers });
}
