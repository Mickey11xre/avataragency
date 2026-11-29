/**
 * Remote MCP server, Streamable HTTP transport, stateless JSON responses (no SSE stream, no session id).
 * Methods: initialize, notifications/*, ping, tools/list, tools/call. Everything else: -32601.
 */
import { MCP_VERSIONS, TOOLS, runTool, json, readBody, limit, logRequest, baseHeaders, LIMIT_MESSAGE } from "./frontdesk-core.js";
import { KB_VERSION, KB_STATUS, BOOKING_URL } from "./frontdesk-kb.js";

const INSTRUCTIONS = "AvatarAgency's front desk (Los Angeles AI marketing agency). Every answer comes verbatim from AvatarAgency's approved public " +
  "knowledge base with source URLs; nothing is generated. Use search_kb for questions, get_pricing for prices (USD), and request_meeting to hand " +
  "off to a person (it queues a request and returns the booking link; it never books). Knowledge base " + KB_VERSION + " (" + KB_STATUS + ").";

const rpcError = (id, code, message, data) => ({ jsonrpc: "2.0", id: id === undefined ? null : id, error: { code, message, ...(data ? { data } : {}) } });
const ok = (id, result) => ({ jsonrpc: "2.0", id, result });

async function handleOne(env, request, msg) {
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return rpcError(msg && msg.id, -32600, "Invalid Request");
  const isNote = msg.id === undefined || msg.id === null;
  if (isNote) return null;                                   // notifications/initialized, notifications/cancelled, ...
  const p = msg.params && typeof msg.params === "object" ? msg.params : {};
  switch (msg.method) {
    case "initialize": {
      const asked = typeof p.protocolVersion === "string" ? p.protocolVersion : "";
      return ok(msg.id, { protocolVersion: MCP_VERSIONS.includes(asked) ? asked : MCP_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "avataragency-front-desk", title: "AvatarAgency front desk", version: KB_VERSION, websiteUrl: "https://avataragency.ai/" },
        instructions: INSTRUCTIONS });
    }
    case "ping": return ok(msg.id, {});
    case "tools/list": return ok(msg.id, { tools: TOOLS });
    case "tools/call": {
      const name = typeof p.name === "string" ? p.name : "";
      if (!TOOLS.some((t) => t.name === name)) return rpcError(msg.id, -32602, "Unknown tool");
      const args = p.arguments && typeof p.arguments === "object" && !Array.isArray(p.arguments) ? p.arguments : {};
      const lim = await limit(env, request, "q");
      if (!lim.ok) {
        const data = { error: "limit", message: LIMIT_MESSAGE, retry_after_seconds: lim.retryAfter, booking_url: BOOKING_URL };
        return ok(msg.id, { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data, isError: true });
      }
      let r;
      try { r = await runTool(env, request, name, args); } catch (e) { console.log(JSON.stringify({ fd: "tool_error", name, err: String(e).slice(0, 200) })); r = { isError: true, data: { error: "unavailable", booking_url: BOOKING_URL } }; }
      logRequest(request, "tool", { tool: name, isError: !!r.isError, rl: lim.mode });
      return ok(msg.id, { content: [{ type: "text", text: JSON.stringify(r.data, null, 2) }], structuredContent: r.data, isError: !!r.isError });
    }
    default: return rpcError(msg.id, -32601, "Method not found");
  }
}

export async function handleMcpPost(context) {
  const { request, env } = context;
  const b = await readBody(request);
  if (b.error) return json(env, rpcError(null, -32600, "Request too large"), 413);
  let body; try { body = JSON.parse(b.raw); } catch { return json(env, rpcError(null, -32700, "Parse error"), 400); }
  const batch = Array.isArray(body);
  const msgs = batch ? body.slice(0, 10) : [body];
  if (!msgs.length) return json(env, rpcError(null, -32600, "Invalid Request"), 400);
  const out = [];
  for (const m of msgs) { const r = await handleOne(env, request, m); if (r) out.push(r); }
  logRequest(request, "mcp", { methods: msgs.map((m) => m && m.method).slice(0, 10) });
  const asked = request.headers.get("MCP-Protocol-Version");
  const extra = { "MCP-Protocol-Version": MCP_VERSIONS.includes(asked) ? asked : MCP_VERSIONS[0] };
  if (!out.length) return new Response(null, { status: 202, headers: baseHeaders(env, extra) });
  return json(env, batch ? out : out[0], 200, extra);
}
