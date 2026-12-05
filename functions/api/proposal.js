/**
 * /api/proposal — the Service Agreement Proposal tab on a client portal. Config, access and the hide flag:
 * functions/_lib/proposals.js.
 *
 *   GET  /api/proposal?site=aharrison                 → { ok, me, visibleToClient, content, selections, staffModule? }
 *   GET  /api/proposal?site=aharrison&file=pdf|docx   → the agreement file (attachment)
 *   POST /api/proposal?site=aharrison  { action: "select", items: ["A1","B2", ...] }   client only, same-origin
 *
 * Every request carries the reviewer code (X-Review-Code) or a client-login admin session.
 *   no / unknown code                 → 401
 *   client code while the flag is off → 404 (the client page never learns the tab exists)
 *   owner / staff                     → always; staffModule (the internal comment UI) is added ONLY for them
 * Staff ticks are never saved (POST select → 403), so Michael and Stephanie cannot overwrite the client's picks.
 */
import { PROPOSALS, clientCanSee, proposalViewer, sameOrigin, json } from "../_lib/proposals.js";
import { kvKey } from "../_lib/preview-guard.js";
import { STAFF_MODULE } from "../_lib/proposal-staff-ui.js";

const MAX_BODY = 8 * 1024;

export async function onRequest(context) {
  const { request, env } = context;
  if (!env.REVIEWS) return json({ error: "storage not configured" }, 503);
  const url = new URL(request.url);
  const site = (url.searchParams.get("site") || "").toLowerCase();
  const cfg = PROPOSALS[site];
  if (!cfg) return json({ error: "unknown site" }, 400);

  const me = await proposalViewer(env, request, site);
  if (!me) return json({ error: "no access" }, 401);
  const visibleToClient = clientCanSee(env, site);
  if (!me.staff && !visibleToClient) return json({ error: "not found" }, 404);

  const content = await env.REVIEWS.get(cfg.contentKey, "json");
  if (!content) return json({ error: "proposal content not uploaded" }, 503);
  const selKey = kvKey(env, cfg.selectionsKey);

  if (request.method === "GET") {
    const file = url.searchParams.get("file");
    if (file) {
      const f = ((content.downloads && content.downloads.files) || []).find((x) => x.key === file);
      if (!f) return json({ error: "unknown file" }, 404);
      const body = await env.REVIEWS.get(cfg.fileKeyPrefix + f.key, "arrayBuffer");
      if (!body) return json({ error: "file not uploaded" }, 503);
      return new Response(body, { headers: {
        "Content-Type": f.type || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${String(f.filename || f.key).replace(/[^\w.\-]/g, "_")}"`,
        "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" } });
    }
    const selections = (await env.REVIEWS.get(selKey, "json")) || { items: [] };
    const { _readme, ...pub } = content;
    const out = { ok: true, me: { role: me.role, name: me.name, staff: me.staff }, visibleToClient, content: pub, selections };
    if (me.staff) out.staffModule = STAFF_MODULE;
    return json(out);
  }

  if (request.method === "POST") {
    if (!sameOrigin(request)) return json({ error: "cross-origin" }, 403);
    let body;
    try { const t = await request.text(); if (t.length > MAX_BODY) return json({ error: "too large" }, 413); body = JSON.parse(t); }
    catch { return json({ error: "invalid JSON" }, 400); }
    if (!body || body.action !== "select") return json({ error: "unknown action" }, 400);
    if (me.role !== "client") return json({ error: "staff view is read-only; selections are saved by the client" }, 403);
    const valid = new Set();
    for (const g of content.groups || []) for (const it of g.items || []) valid.add(it.code);
    const items = Array.isArray(body.items) ? [...new Set(body.items.filter((c) => typeof c === "string" && valid.has(c)))] : [];
    const state = { items, by: me.name, version: content.version || "", updatedAt: new Date().toISOString() };
    await env.REVIEWS.put(selKey, JSON.stringify(state));
    return json({ ok: true, selections: state });
  }
  return json({ error: "method not allowed" }, 405);
}
