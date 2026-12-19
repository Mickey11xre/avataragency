/**
 * Gate for the client portals listed in GATED (functions/_lib/client-auth.js) — 2026-11-24, Andre Neidich first.
 *
 * /clients/<slug>/… for a slug NOT in GATED passes straight through, untouched: the other portals, the prospect pages
 * (accu, dental-arts, plaud, rentalizer, harvard preview…) and their own functions behave exactly as before.
 * For a gated slug, everything under it (pages, subpages, images, audio, video, iframes) needs an aa_cl sign-in that
 * may see that slug (admins see all):
 *   signed out          page -> 302 /login/?next=<path>       asset -> 401
 *   temporary password  page -> 302 /login/change/            asset -> 401
 *   other client's slug page -> 403 page                      asset -> 403
 *   not configured      503 (fails closed: never serves a gated portal without a working gate)
 * Pages get Cache-Control: private, no-store; assets private (this browser only), never a shared cache.
 */
import { GATED, configured, getClientSession, canAccess, esc, renewOwner, touchSeen, reviewNameOf, readCookie } from "../_lib/client-auth.js";

const ASSET_RECHECK_MS = 60 * 1000;   // env.ASSET_RECHECK_MS overrides it (tests)
const assetMemo = new Map();      // token -> { until, session }
async function assetSession(env, request) {
  const token = readCookie(request);
  if (!token) return null;
  const hit = assetMemo.get(token);
  const every = env.ASSET_RECHECK_MS != null ? Number(env.ASSET_RECHECK_MS) : ASSET_RECHECK_MS;
  if (every > 0 && hit && hit.until > Date.now()) return hit.session;
  const session = await getClientSession(env, request, { deep: true });
  if (assetMemo.size > 500) assetMemo.clear();
  assetMemo.set(token, { until: Date.now() + every, session });
  return session;
}

function slugOf(pathname) {
  let p = pathname;
  try { p = decodeURIComponent(pathname); } catch { /* keep raw */ }
  const parts = p.split("/").filter(Boolean);            // "", "clients", "<slug>", …
  return (parts[1] || "").toLowerCase();
}
function isPage(request, pathname) {
  const accept = request.headers.get("Accept") || "";
  return request.method === "GET" && (accept.includes("text/html") || pathname.endsWith("/") || /\.html?$/i.test(pathname) || !/\.[a-z0-9]{2,5}$/i.test(pathname));
}
const plain = (text, status) => new Response(text, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
const redirect = (to) => new Response(null, { status: 302, headers: { Location: to, "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });

function forbiddenPage() {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Not your portal · AvatarAgency</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0a0a0a;color:#f5f0e8;font:16px/1.6 -apple-system,Segoe UI,system-ui,sans-serif;padding:24px}main{max-width:440px;text-align:center}b{color:#C9A84C}a{color:#E4C97A}</style></head>
<body><main><p style="font-weight:700;font-size:22px">Avatar<b>Agency</b></p><h1 style="font-weight:500;font-size:24px">This portal belongs to another client</h1><p>You're signed in, but this page isn't part of your project. <a href="/login/">Go to your portal</a>, or contact Michael if you think this is a mistake.</p></main></body></html>`,
    { status: 403, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
}

// A small account menu on every gated page (2026-12-12): "Signed in as <name>", Change password, Who's been here (owner), Sign out.
function signedInBar(name, owner) {
  const B = "display:block;width:100%;text-align:left;min-height:40px;padding:8px 12px;border:0;border-radius:8px;background:transparent;color:#f4f4f6;font:500 13.5px/1.2 inherit;text-decoration:none;cursor:pointer";
  return '<style>#aa-cl-bar a:hover,#aa-cl-bar button.it:hover{background:#26262f}@media (max-width:640px){#aa-cl-bar{right:8px!important;bottom:8px!important}#aa-cl-who{display:none}}@media print{#aa-cl-bar{display:none!important}}</style>'
    + '<div id="aa-cl-bar" style="position:fixed;right:14px;bottom:14px;z-index:9999;font:500 13px/1.2 -apple-system,Segoe UI,system-ui,sans-serif;color:#f4f4f6">'
    + '<div id="aa-cl-menu" role="menu" hidden style="position:absolute;right:0;bottom:52px;min-width:210px;padding:6px;border-radius:12px;background:#15151b;border:1px solid #26262f;box-shadow:0 10px 30px rgba(0,0,0,.5)">'
    + '<a role="menuitem" style="' + B + '" href="/login/change/">Change password</a>'
    + (owner ? '<a role="menuitem" style="' + B + '" href="/login/activity/">Who’s been here</a>' : '')
    + '<button role="menuitem" type="button" class="it" id="aa-cl-out" style="' + B + '">Sign out</button></div>'
    + '<button type="button" id="aa-cl-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="aa-cl-menu" style="display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border-radius:999px;background:rgba(10,10,12,.88);border:1px solid rgba(201,162,75,.55);color:#f4f4f6;font:500 13px/1 inherit;cursor:pointer">'
    + '<span aria-hidden="true" style="width:8px;height:8px;border-radius:50%;background:#4ec98a"></span><span id="aa-cl-who">Signed in as <b style="color:#e3c478;font-weight:600">' + esc(name) + '</b></span><span style="color:#e3c478">Account ▾</span></button></div>'
    + '<script>(function(){var b=document.getElementById("aa-cl-btn"),m=document.getElementById("aa-cl-menu");'
    + 'm.querySelector("a").href="/login/change/?next="+encodeURIComponent(location.pathname);'
    + 'b.addEventListener("click",function(){var o=m.hidden;m.hidden=!o;b.setAttribute("aria-expanded",String(o));});'
    + 'document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!m.hidden){m.hidden=true;b.setAttribute("aria-expanded","false");b.focus();}});'
    + 'document.addEventListener("click",function(e){if(!m.hidden&&!document.getElementById("aa-cl-bar").contains(e.target)){m.hidden=true;b.setAttribute("aria-expanded","false");}});'
    + 'document.getElementById("aa-cl-out").addEventListener("click",function(){fetch("/api/client-auth",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({action:"logout"})}).finally(function(){try{Object.keys(localStorage).forEach(function(k){if(k.indexOf("aa_review:")===0)localStorage.removeItem(k);});}catch(e){}location.href="/login/?out=1";});});})();</script>';
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const slug = slugOf(url.pathname);
  if (!GATED.has(slug)) return context.next();

  const page = isPage(request, url.pathname);
  if (!configured(env)) return plain("Client sign-in isn't configured on this deployment.", 503);

  // Pages are always checked against KV. Assets are re-checked at most once a minute per session in this isolate (Deming m2), so a
  // sign-out, password change or disabled account stops asset downloads within about a minute without a KV read per image.
  const session = page ? await getClientSession(env, request, { deep: true }) : await assetSession(env, request);
  if (!session) return page ? redirect("/login/?next=" + encodeURIComponent(url.pathname + url.search)) : plain("Sign in required.", 401);
  if (session.mc) return page ? redirect("/login/change/?next=" + encodeURIComponent(url.pathname)) : plain("Password change required.", 401);
  if (!canAccess(session, slug)) return page ? forbiddenPage() : plain("Forbidden.", 403);

  const renew = page ? await renewOwner(env, session) : null;
  // Who's been here: coarse last-seen per person and portal (written at most every 10 minutes), pages only.
  if (page && session.user) { const t = touchSeen(env, session.user, slug === "lschreiner" ? "schreiner" : slug).catch(() => {}); if (context.waitUntil) context.waitUntil(t); else await t; }   // the owner's 90-day session slides forward while in use
  const res = await context.next();
  let out = new Response(res.body, res);
  if (renew) out.headers.append("Set-Cookie", renew);
  const type = res.headers.get("Content-Type") || "";
  out.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  out.headers.set("Referrer-Policy", "same-origin");
  if (type.startsWith("text/html")) {
    out.headers.delete("ETag");
    out.headers.set("Cache-Control", "private, no-store");
    const framed = request.headers.get("Sec-Fetch-Dest") === "iframe";   // a portal page shown in another portal page's tab: one Sign out pill, on the outer page
    const name = reviewNameOf(session.user) || String(session.e || "").slice(0, 40) || "you";
    out = new HTMLRewriter()
      .on("[data-viewer]", { element(el) { el.setInnerContent(name); } })
      .on("body", { element(el) { if (framed) return; el.append(signedInBar(name, session.r === "admin"), { html: true }); } })
      .transform(out);
  } else {
    if (!/no-store/i.test(res.headers.get("Cache-Control") || "")) out.headers.set("Cache-Control", "private, no-cache");   // revalidated on every use, so a signed-out browser can't reuse a cached copy (Deming m2)
  }
  return out;
}
