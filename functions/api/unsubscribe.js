/**
 * AvatarAgency outreach unsubscribe (Michael approved 2026-12-25: "Build and publish live with KV opt-out logging").
 *
 *   POST /api/unsubscribe   public. JSON { email, reason? } or application/x-www-form-urlencoded (email field),
 *                           or RFC 8058 one-click (body "List-Unsubscribe=One-Click", email in ?email=).
 *                           Stores unsub:email:<normalized email> in the REVIEWS KV (production-bound, non-auth).
 *   GET  /api/unsubscribe   admin-only list of opt-outs (same aa_cl session check as /outreachleads).
 *   other methods           405.
 */
import { configured, getClientSession } from "../_lib/client-auth.js";

const PREFIX = "unsub:email:";
const MAX_EMAIL = 254;
const MAX_REASON = 500;
// Safe, conservative email check: one @, no spaces, a dotted domain with a 2+ letter TLD.
const EMAIL_RE = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;

const baseHeaders = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Referrer-Policy": "no-referrer",
  "Content-Type": "application/json; charset=utf-8",
};
const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), { status, headers: { ...baseHeaders, ...extra } });

export function normalizeEmail(raw) {
  const e = String(raw == null ? "" : raw).trim().toLowerCase();
  if (!e || e.length > MAX_EMAIL || !EMAIL_RE.test(e)) return null;
  return e;
}

async function readInput(request, url) {
  const ct = (request.headers.get("Content-Type") || "").toLowerCase();
  let email = null, reason = null, source = "page";
  let body = "";
  try { body = await request.text(); } catch { body = ""; }
  if (body.length > 10000) body = body.slice(0, 10000);

  if (ct.includes("application/json")) {
    try {
      const j = body ? JSON.parse(body) : {};
      if (j && typeof j === "object") {
        email = j.email;
        reason = j.reason;
      }
    } catch { /* fall through to query */ }
    source = "page";
  } else if (ct.includes("application/x-www-form-urlencoded") || ct.includes("multipart/form-data") || body) {
    const params = new URLSearchParams(body);
    if (params.get("List-Unsubscribe") === "One-Click") source = "one-click";
    else source = "form";
    email = params.get("email");
    reason = params.get("reason");
  }
  const qEmail = url.searchParams.get("email");
  if ((email == null || String(email).trim() === "") && qEmail) {
    email = qEmail;
    if (source === "page" && !body) source = "link";
  }
  if (url.searchParams.get("src") === "one-click") source = "one-click";
  return { email, reason, source };
}

export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  const input = await readInput(request, url);
  const email = normalizeEmail(input.email);
  if (!email) return json({ ok: false, error: "Please enter a valid email address." }, 400);
  if (!env.REVIEWS) return json({ ok: false, error: "Unsubscribe is temporarily unavailable. Please reply to the email to opt out." }, 503);

  let reason = input.reason == null ? "" : String(input.reason).trim().slice(0, MAX_REASON);
  const key = PREFIX + email;
  const now = new Date().toISOString();

  let existing = null;
  try {
    const raw = await env.REVIEWS.get(key);
    existing = raw ? JSON.parse(raw) : null;
  } catch { existing = null; }

  if (existing && typeof existing === "object") {
    const record = { ...existing, email, unsubscribedAt: existing.unsubscribedAt || now, lastRequestedAt: now };
    await env.REVIEWS.put(key, JSON.stringify(record));
    return json({ ok: true, email, unsubscribedAt: record.unsubscribedAt, alreadyUnsubscribed: true });
  }

  const record = { email, unsubscribedAt: now, reason, source: input.source };
  await env.REVIEWS.put(key, JSON.stringify(record));
  return json({ ok: true, email, unsubscribedAt: now });
}

export async function onRequestGet({ request, env }) {
  if (!configured(env)) return json({ ok: false, error: "Sign-in isn't configured." }, 503);
  const session = await getClientSession(env, request, { deep: true });
  if (!session || session.mc) return json({ ok: false, error: "Admin sign-in required" }, 401);
  if (session.r !== "admin") return json({ ok: false, error: "Forbidden" }, 403);
  if (!env.REVIEWS) return json({ ok: false, error: "Storage not configured." }, 503);

  const names = [];
  let cursor;
  for (let i = 0; i < 100; i++) {
    const page = await env.REVIEWS.list({ prefix: PREFIX, ...(cursor ? { cursor } : {}) });
    for (const k of page.keys || []) names.push(k.name);
    if (page.list_complete !== false || !page.cursor) break;
    cursor = page.cursor;
  }
  const items = [];
  for (const name of names) {
    const raw = await env.REVIEWS.get(name);
    let v = null;
    try { v = raw ? JSON.parse(raw) : null; } catch { v = null; }
    items.push(v && typeof v === "object" ? v : { email: name.slice(PREFIX.length), unsubscribedAt: null });
  }
  const t = (x) => Date.parse(x && (x.lastRequestedAt || x.unsubscribedAt)) || 0;
  items.sort((a, b) => (Date.parse(b.unsubscribedAt) || 0) - (Date.parse(a.unsubscribedAt) || 0) || t(b) - t(a));
  return json({ ok: true, count: items.length, items }, 200, { Vary: "Cookie" });
}

export async function onRequest({ request }) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { ...baseHeaders, Allow: "GET, POST" } });
  return json({ ok: false, error: "Method not allowed." }, 405, { Allow: "GET, POST" });
}
