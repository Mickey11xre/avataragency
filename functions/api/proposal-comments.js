/**
 * /api/proposal-comments — INTERNAL comments on a Service Agreement Proposal (Michael and Stephanie only).
 * Never visible to the client: every request must come from an owner or staff session (see _lib/proposals.js);
 * a client code gets 403, no code gets 401. Stored in REVIEWS KV kvKey(commentsKey), separate from the
 * client's selections, the review board (review:*) and the pins (pins:*).
 *
 *   GET  /api/proposal-comments?site=aharrison                 → { ok, comments }
 *   POST /api/proposal-comments?site=aharrison  JSON (same-origin)
 *        add    { block, text }   → { ok, comment }
 *        edit   { id, text }      own comment (owner may edit any)
 *        delete { id }            own comment (owner may delete any)
 *        clear  {}                deletes every comment on this proposal (owner or staff)
 *
 * Clear from a shell instead (production key; preview deploys use "preview:" + key):
 *   npx wrangler kv key delete --namespace-id df3007c28e9a4de88cb3cea5b9e88607 --remote "proposal:aharrison:comments"
 */
import { PROPOSALS, proposalViewer, sameOrigin, json } from "../_lib/proposals.js";
import { kvKey } from "../_lib/preview-guard.js";

const MAX_TEXT = 2000, MAX_COMMENTS = 500, MAX_BODY = 8 * 1024;
const BLOCK_RE = /^[a-z0-9:._-]{1,64}$/i;
const clean = (v, max) => (typeof v === "string" ? v : "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, max);

export async function onRequest(context) {
  const { request, env } = context;
  if (!env.REVIEWS) return json({ error: "storage not configured" }, 503);
  const url = new URL(request.url);
  const site = (url.searchParams.get("site") || "").toLowerCase();
  const cfg = PROPOSALS[site];
  if (!cfg) return json({ error: "unknown site" }, 400);
  const me = await proposalViewer(env, request, site);
  if (!me) return json({ error: "no access" }, 401);
  if (!me.staff) return json({ error: "forbidden" }, 403);

  const key = kvKey(env, cfg.commentsKey);
  const load = async () => ((await env.REVIEWS.get(key, "json")) || { comments: [] }).comments || [];

  if (request.method === "GET") return json({ ok: true, me: { role: me.role, name: me.name }, comments: await load() });
  if (request.method !== "POST") return json({ error: "method not allowed" }, 405);
  if (!sameOrigin(request)) return json({ error: "cross-origin" }, 403);
  let b;
  try { const t = await request.text(); if (t.length > MAX_BODY) return json({ error: "too large" }, 413); b = JSON.parse(t); }
  catch { return json({ error: "invalid JSON" }, 400); }
  if (!b || typeof b !== "object") return json({ error: "invalid body" }, 400);

  if (b.action === "clear") {
    await env.REVIEWS.delete(key);
    return json({ ok: true, comments: [] });
  }
  let comments = await load();
  const now = new Date().toISOString();
  const mayChange = (c) => c && (me.role === "owner" || c.by === me.name);
  if (b.action === "add") {
    const block = clean(b.block, 64), text = clean(b.text, MAX_TEXT);
    if (!BLOCK_RE.test(block) || !text) return json({ error: "block and text are required" }, 400);
    if (comments.length >= MAX_COMMENTS) return json({ error: "too many comments; clear some first" }, 409);
    const c = { id: crypto.randomUUID().slice(0, 12), block, text, by: me.name, role: me.role, at: now };
    comments.push(c);
    await env.REVIEWS.put(key, JSON.stringify({ comments, updatedAt: now }));
    return json({ ok: true, comment: c });
  }
  if (b.action === "edit" || b.action === "delete") {
    const c = comments.find((x) => x.id === b.id);
    if (!c) return json({ error: "not found" }, 404);
    if (!mayChange(c)) return json({ error: "only the author or the owner can change this comment" }, 403);
    if (b.action === "edit") {
      const text = clean(b.text, MAX_TEXT);
      if (!text) return json({ error: "text is required" }, 400);
      c.text = text; c.editedAt = now;
    } else comments = comments.filter((x) => x.id !== b.id);
    if (comments.length) await env.REVIEWS.put(key, JSON.stringify({ comments, updatedAt: now }));
    else await env.REVIEWS.delete(key);
    return json({ ok: true, comment: b.action === "edit" ? c : undefined, comments });
  }
  return json({ error: "unknown action" }, 400);
}
