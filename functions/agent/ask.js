/**
 * POST /agent/ask {question} — plain-language Q&A from the approved public knowledge base only (retrieval, no LLM).
 * Also accepts text/plain bodies. Out-of-scope questions get a handoff to a person (booking link + request_meeting).
 */
import { answer, json, options, readBody, limit, logRequest, LIMIT_MESSAGE, baseHeaders } from "../_lib/frontdesk-core.js";
import { BOOKING_URL } from "../_lib/frontdesk-kb.js";

export const onRequestOptions = ({ env }) => options(env);
export function onRequestGet({ env, request }) {
  return json(env, { usage: "POST " + new URL(request.url).origin + "/agent/ask with JSON {\"question\": \"...\"} (max 500 characters).", booking_url: BOOKING_URL });
}
export async function onRequestPost({ request, env }) {
  const b = await readBody(request);
  if (b.error) return json(env, { ok: false, error: "too_large" }, 413);
  let q = "";
  const type = (request.headers.get("Content-Type") || "").toLowerCase();
  if (type.includes("json")) { try { const o = JSON.parse(b.raw); q = o && typeof o.question === "string" ? o.question : ""; } catch { return json(env, { ok: false, error: "bad_json" }, 400); } }
  else q = b.raw;
  if (!q.trim()) return json(env, { ok: false, error: "empty_question", usage: "{\"question\": \"...\"}" }, 400);
  const lim = await limit(env, request, "q");
  if (!lim.ok) return json(env, { ok: false, error: "limit", message: LIMIT_MESSAGE, booking_url: BOOKING_URL }, 429, { "Retry-After": String(lim.retryAfter) });
  const a = answer(q);
  logRequest(request, "ask", { in_scope: a.in_scope, ids: (a.entries || []).map((e) => e.id), rl: lim.mode });
  return json(env, a);
}
