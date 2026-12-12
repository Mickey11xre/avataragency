/**
 * Owner Lisa access via the client-login session cookie (aa_cl).
 *
 * Compatible with functions/_lib/client-auth.js on the client-login branch, so this
 * works as soon as that branch is merged and CLIENT_SESSION_SECRET (and, in
 * production, CLIENT_AUTH) are bound. This file is only the *read* path: it never
 * creates sessions, sets cookies, or sends email.
 *
 * Rules (Michael, 2026-11-29):
 *   - A signed-in admin session is treated as owner "*" for /api/lisa and /api/review-pins.
 *   - The owner does not type a review access code.
 *   - Client review codes for Andre and Laurie are unchanged.
 *   - A client-role session is not enough for Lisa; those clients still use their codes.
 *
 * Cookie: aa_cl = base64url(JSON payload) + "." + base64url(HMAC-SHA256(secret, body))
 * Payload fields used: r (role), n (name), e (email), sid, mc (must-change), exp, v.
 * When CLIENT_AUTH is bound, the session and user records are also checked (logout,
 * password reset, and disabled accounts take effect). When only the secret is bound
 * (a preview test), a valid, unexpired admin token is accepted so the path can be
 * exercised before client-login merges.
 */
const COOKIE = "aa_cl";
const enc = new TextEncoder();

function configuredSecret(env) {
  return !!(env && env.CLIENT_SESSION_SECRET && String(env.CLIENT_SESSION_SECRET).length >= 32);
}

function b64u(bytes) {
  let s = "";
  const a = new Uint8Array(bytes);
  for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function unb64u(str) {
  const s = String(str).replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(s + "===".slice((s.length + 3) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function readCookie(request, name = COOKIE) {
  const m = (request.headers.get("Cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
  return m ? decodeURIComponent(m[1]) : "";
}

async function hmacKey(env) {
  return crypto.subtle.importKey("raw", enc.encode(String(env.CLIENT_SESSION_SECRET)), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export async function verifySessionToken(env, token) {
  if (!configuredSecret(env)) return null;
  const m = /^([A-Za-z0-9_-]{10,2000})\.([A-Za-z0-9_-]{43})$/.exec(token || "");
  if (!m) return null;
  let ok = false;
  try { ok = await crypto.subtle.verify("HMAC", await hmacKey(env), unb64u(m[2]), enc.encode(m[1])); } catch { return null; }
  if (!ok) return null;
  try {
    const p = JSON.parse(new TextDecoder().decode(unb64u(m[1])));
    return p && typeof p.exp === "number" && p.exp > Date.now() ? p : null;
  } catch { return null; }
}

/** Sign a token (local/preview tests only). Not used in production request handling. */
export async function signSessionToken(env, payload) {
  const body = b64u(enc.encode(JSON.stringify(payload)));
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await hmacKey(env), enc.encode(body)));
  return body + "." + b64u(sig);
}

/**
 * If the request carries a valid client-login admin session, return a Lisa/review
 * owner identity. Otherwise null. Safe to call when client-login is not bound yet.
 */
export async function ownerFromClientLogin(env, request) {
  if (!configuredSecret(env)) return null;
  const p = await verifySessionToken(env, readCookie(request));
  if (!p || p.r !== "admin" || p.mc) return null;
  if (env.CLIENT_AUTH) {
    // Same checks as client sessions (Deming M1): the KV session must exist, and the account must be active with the same
    // password version in the session record, the cookie and the account, so a password change or reset ends this at once.
    const s = await env.CLIENT_AUTH.get("cl:sess:" + p.sid, "json");
    if (!s || s.email !== p.e) return null;
    const email = String(p.e || "").trim().toLowerCase();
    const u = email ? await env.CLIENT_AUTH.get("cl:user:" + email, "json") : null;
    if (!u || u.disabled || u.role !== "admin") return null;
    if ((u.pwv || 1) !== (s.pwv || 1) || (u.pwv || 1) !== (p.v || 1)) return null;
  }
  const name = String(p.n || "Michael").trim().split(/\s+/)[0].slice(0, 80) || "Michael";
  return { role: "owner", name, via: "client-login" };
}
