/**
 * Admin-only gate for the Gig Finder outreach leads dashboard, /outreachleads/ (Michael, 2026-12-24: "behind your admin login").
 * Covers /outreachleads, /outreachleads/, /outreachleads/index.html, /outreachleads/leads.json and every other /outreachleads/* path.
 * Uses the same aa_cl password sign-in as the client portals (functions/_lib/client-auth.js), checked deeply against KV on every
 * request, so a sign-out, password change or disabled account takes effect at once.
 *
 *   signed out             page -> 302 /login/?next=%2Foutreachleads%2F      data/asset -> 401 JSON
 *   temporary password     page -> 302 /login/change/?next=%2Foutreachleads%2F   data/asset -> 401 JSON
 *   signed in, not admin   403 (clients and staff never see internal outreach leads)
 *   admin (Michael)        served, private + no-store, noindex
 *   not configured         503 (fails closed)
 * Only GET and HEAD are allowed.
 */
import { configured, getClientSession, renewOwner } from "../_lib/client-auth.js";

const NEXT = "/login/?next=%2Foutreachleads%2F";
const NO_STORE = "private, no-store, no-cache, must-revalidate";
const base = { "Cache-Control": NO_STORE, "Vary": "Cookie", "X-Robots-Tag": "noindex, nofollow, noarchive", "Referrer-Policy": "same-origin" };
const redirect = (to) => new Response(null, { status: 302, headers: { ...base, Location: to } });
const jsonErr = (error, status) => new Response(JSON.stringify({ ok: false, error }), { status, headers: { ...base, "Content-Type": "application/json; charset=utf-8" } });
const plain = (text, status) => new Response(text, { status, headers: { ...base, "Content-Type": "text/plain; charset=utf-8" } });

function forbiddenPage() {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Admins only · AvatarAgency</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0a0a0c;color:#f4f4f6;font:16px/1.6 -apple-system,Segoe UI,system-ui,sans-serif;padding:24px}main{max-width:440px;text-align:center}b{color:#e3c478}a{color:#e3c478}</style></head>
<body><main><p style="font-weight:700;font-size:22px">Avatar<b>Agency</b></p><h1 style="font-weight:500;font-size:24px">This page is for AvatarAgency admins only</h1><p>You're signed in, but this internal page isn't part of your account. <a href="/login/">Go to your portal</a>.</p></main></body></html>`,
    { status: 403, headers: { ...base, "Content-Type": "text/html; charset=utf-8" } });
}

function isPage(request, pathname) {
  const accept = request.headers.get("Accept") || "";
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p.toLowerCase() === "/outreachleads") return true;
  return accept.includes("text/html") || pathname.endsWith("/") || /\.html?$/i.test(pathname) || !/\.[a-z0-9]{2,5}$/i.test(pathname);
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const page = isPage(request, url.pathname);
  if (request.method !== "GET" && request.method !== "HEAD") return plain("Method not allowed.", 405);
  if (!configured(env)) return page ? plain("Sign-in isn't configured on this deployment.", 503) : jsonErr("Sign-in isn't configured.", 503);

  const session = await getClientSession(env, request, { deep: true });
  if (!session) return page ? redirect(NEXT) : jsonErr("Sign in required.", 401);
  if (session.mc) return page ? redirect("/login/change/?next=%2Foutreachleads%2F") : jsonErr("Password change required.", 401);
  if (session.r !== "admin") return page ? forbiddenPage() : jsonErr("Forbidden.", 403);

  const renew = page ? await renewOwner(env, session) : null;
  const res = await context.next();
  const out = new Response(res.body, res);
  if (renew) out.headers.append("Set-Cookie", renew);
  out.headers.delete("ETag");
  out.headers.delete("Last-Modified");
  out.headers.set("Cache-Control", NO_STORE);
  out.headers.set("Vary", "Cookie");
  out.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  out.headers.set("Referrer-Policy", "same-origin");
  out.headers.set("X-Frame-Options", "DENY");
  return out;
}
