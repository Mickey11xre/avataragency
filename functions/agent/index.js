/**
 * /agent — AvatarAgency front desk for AI agents.
 *   POST: remote MCP server (Streamable HTTP, JSON-RPC). GET: plain-language description (markdown, or JSON on Accept: application/json).
 *   GET with only Accept: text/event-stream: 405 (no server-initiated SSE stream; allowed by the MCP spec).
 * Core, security model and limits: functions/_lib/frontdesk-core.js. Knowledge base: functions/_lib/frontdesk-kb.js.
 */
import { handleMcpPost } from "../_lib/frontdesk-mcp.js";
import { describe } from "../_lib/frontdesk-describe.js";
import { json, text, options, logRequest, baseHeaders } from "../_lib/frontdesk-core.js";

export const onRequestPost = handleMcpPost;
export const onRequestOptions = ({ env }) => options(env);
export function onRequestGet({ request, env }) {
  const accept = (request.headers.get("Accept") || "").toLowerCase();
  logRequest(request, "describe");
  if (accept.includes("text/event-stream") && !accept.includes("text/html") && !accept.includes("json") && !accept.includes("markdown") && !accept.includes("text/plain"))
    return new Response(null, { status: 405, headers: baseHeaders(env, { Allow: "GET, POST, OPTIONS" }) });
  const d = describe(env, new URL(request.url).origin, request);
  if (accept.includes("application/json") && !accept.includes("text/html")) return json(env, d.json);
  return text(env, d.md);
}
