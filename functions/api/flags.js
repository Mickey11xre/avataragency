// Read-only flags for Ava, Michael's personal assistant (Michael, 2026-12-12).
// The scheduled digest Worker (workers/portal-quiet-notify) writes one flag when it emails Michael that Laurie
// submitted or updated answers, after 30 quiet minutes. A flag holds question labels only, never answer text.
// This endpoint sends nothing: no email, no push.
//
//   GET  /api/flags?for=ava                 -> { flags: [{ key, client, event, questions, at, seen }] }
//   GET  /api/flags?for=ava&all=1           -> includes flags already marked seen
//   POST /api/flags?for=ava  { key, seen }  -> marks one flag seen (or unseen)
//
// Auth: the owner's review code in the X-Review-Code header, the owner's client-login session, or the
// X-Ava-Flag-Key header equal to the AVA_FLAG_KEY secret (Michael adds that secret himself). Anyone else: 401.

import { findReviewer } from "../_lib/reviewers.js";
import { ownerFromClientLogin } from "../_lib/owner-session.js";
import { kvKey } from "../_lib/preview-guard.js";

const PREFIX = "flags:ava:";
const KEY_RE = /^flags:ava:[A-Za-z0-9:.-]{1,80}$/;

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}

function sameSecret(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

async function authorized(env, request) {
  const given = request.headers.get("X-Ava-Flag-Key") || "";
  if (env.AVA_FLAG_KEY && sameSecret(given, String(env.AVA_FLAG_KEY))) return true;
  const code = request.headers.get("X-Review-Code") || "";
  const r = code ? await findReviewer(code, "schreiner") : null;
  if (r && r.role === "owner") return true;
  const o = await ownerFromClientLogin(env, request);
  return !!(o && o.role === "owner");
}

export async function onRequest(context) {
  const { request, env } = context;
  if (!env.REVIEWS) return json({ error: "Storage not configured" }, 503);
  const url = new URL(request.url);
  if ((url.searchParams.get("for") || "") !== "ava") return json({ error: "Unknown ?for=" }, 400);
  if (!(await authorized(env, request))) return json({ error: "no access" }, 401);
  const pfx = kvKey(env, PREFIX);

  if (request.method === "GET") {
    const all = url.searchParams.get("all") === "1";
    const flags = [];
    let cursor;
    do {
      const page = await env.REVIEWS.list({ prefix: pfx, cursor });
      cursor = page.list_complete ? undefined : page.cursor;
      for (const { name } of page.keys) {
        let f = null;
        try { f = JSON.parse((await env.REVIEWS.get(name)) || "null"); } catch { f = null; }
        if (!f) continue;
        if (!all && f.seen) continue;
        flags.push({ key: name.slice(pfx.length - PREFIX.length), client: f.client, event: f.event, questions: Array.isArray(f.questions) ? f.questions : [], at: f.at, seen: !!f.seen });
      }
    } while (cursor);
    flags.sort((a, b) => String(a.at).localeCompare(String(b.at)));
    return json({ flags });
  }

  if (request.method === "POST") {
    const origin = request.headers.get("Origin");
    if (origin && origin !== url.origin) return json({ error: "forbidden" }, 403);
    let body;
    try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
    const k = body && typeof body.key === "string" ? body.key : "";
    if (!KEY_RE.test(k)) return json({ error: "Bad key" }, 400);
    const storeKey = kvKey(env, k);
    const raw = await env.REVIEWS.get(storeKey);
    if (!raw) return json({ error: "No such flag" }, 404);
    const f = JSON.parse(raw);
    f.seen = body.seen !== false;
    await env.REVIEWS.put(storeKey, JSON.stringify(f), { expirationTtl: 90 * 24 * 3600 });
    return json({ ok: true, key: k, seen: f.seen });
  }

  return json({ error: "Method not allowed" }, 405);
}
