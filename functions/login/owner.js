/**
 * /login/owner?t=<token> — one-time owner sign-in link (2026-11-29). Michael opens it once per device and is signed in as
 * the owner (admin, every portal, the review layer and Lisa) for 90 days, renewed while he uses it. No password typed.
 *
 *   GET   shows a "Continue" button only. Link previewers and mail scanners fetch GETs, so a GET never uses the link.
 *   POST  (the button) checks the token, deletes it (single use), signs the owner in, and opens the portal chooser.
 *
 * Links are made with:  node scripts/client-admin.mjs owner-link --email michael@avataragency.ai [--preview] --out <file>
 * KV (CLIENT_AUTH): cl:olink:<sha256(token)> -> { email, created }   TTL 7 days. Only the hash is stored.
 * The first use also replaces the account's temporary password with a random one nobody knows (must_change cleared),
 * so the owner account can't be opened with an old temporary password. A password can be set later with `reset`.
 */
import { configured, getUser, putUser, startSession, hashPassword, randomHex, esc, logEvent } from "../_lib/client-auth.js";

const page = (body, status = 200, headers = {}) => new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Owner sign-in · AvatarAgency</title>
<link rel="stylesheet" href="/login/login.css?v=2"></head><body>
<header class="top"><a class="logo" href="https://avataragency.ai/">Avatar<span class="g">Agency</span></a></header>
<main>${body}</main><footer>Private owner sign-in. Do not forward this link.</footer></body></html>`,
  { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "same-origin", "X-Frame-Options": "DENY", ...headers } });

const card = (h, p, extra = "") => `<section class="card"><p class="eyebrow">Owner access</p><h1>${h}</h1><p class="lede">${p}</p>${extra}</section>`;
async function sha256Hex(s) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function onRequest(context) {
  const { request, env } = context;
  if (!configured(env)) return page(card("Not available", "Sign-in isn't configured on this deployment."), 503);
  const url = new URL(request.url);
  if (request.method === "GET") {
    const t = url.searchParams.get("t") || "";
    if (!/^[a-f0-9]{64}$/.test(t)) return page(card("Link not valid", "This owner link is incomplete. Ask Hadid for a new one."), 400);
    return page(card("Continue as owner", "This one-time link signs you in on this device for 90 days. It stops working once used.",
      `<form method="post" action="/login/owner"><input type="hidden" name="t" value="${esc(t)}"><button class="btn btn-gold" type="submit" style="width:100%">Continue</button></form>`));
  }
  if (request.method !== "POST") return page(card("Not allowed", ""), 405);
  const origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) return page(card("Not allowed", "Open the link directly."), 403);
  const form = await request.formData().catch(() => null);
  const t = String((form && form.get("t")) || "");
  if (!/^[a-f0-9]{64}$/.test(t)) return page(card("Link not valid", "Ask Hadid for a new owner link."), 400);
  const key = "cl:olink:" + (await sha256Hex(t));
  const rec = await env.CLIENT_AUTH.get(key, "json");
  if (!rec || !rec.email) return page(card("Link already used or expired", "Each owner link works once, for 7 days. Ask Hadid for a new one."), 410);
  await env.CLIENT_AUTH.delete(key);
  const user = await getUser(env, rec.email);
  if (!user || user.disabled || user.role !== "admin") return page(card("Not an owner account", ""), 403);
  if (user.must_change) {                    // retire the temporary password: the owner signs in by link, not by password
    user.hash = await hashPassword(randomHex(32));
    user.must_change = false;
    user.password_changed = new Date().toISOString();
  }
  user.last_login = new Date().toISOString();
  await putUser(env, user);
  const { cookie } = await startSession(env, user);
  await logEvent(env, user, "signin");   // owner-link sign-ins show in "Who's been here" too (Deming n2)
  return new Response(null, { status: 303, headers: { Location: "/login/", "Set-Cookie": cookie, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" } });
}
