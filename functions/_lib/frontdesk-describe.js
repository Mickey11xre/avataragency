import { TOOLS, caps, MCP_VERSIONS } from "./frontdesk-core.js";
import { KB_VERSION, KB_STATUS, KB_UPDATED, BOOKING_URL, AVA_URL, CONTACT_URL } from "./frontdesk-kb.js";

export function describe(env, origin, request) {
  const c = caps(env, request), mode = env.AISO_KV ? "kv (shared daily counters)" : "memory (this preview has no AISO_KV binding; counters are per server instance)";
  const md = `# AvatarAgency front desk

AvatarAgency is a Los Angeles AI marketing agency (talking AI agents, digital twins, AI video, AI Referral Optimization).
This is its front desk for AI agents. Every answer comes word for word from AvatarAgency's approved public knowledge base,
with source URLs. Nothing is generated, and nothing is booked automatically.

Knowledge base: ${KB_VERSION}, ${KB_STATUS}, updated ${KB_UPDATED}.

## Endpoints
- MCP server (Streamable HTTP, JSON-RPC 2.0, no sign-in): POST ${origin}/agent  (protocol versions: ${MCP_VERSIONS.join(", ")})
- Plain-language questions: POST ${origin}/agent/ask  with JSON {"question": "..."}  → {answer, sources, in_scope, handoff?}
- Discovery: ${origin}/.well-known/poppy.json (Personal Agent Protocol 1.0) and ${origin}/.well-known/mcp.json

## MCP tools
${TOOLS.map((t) => "- `" + t.name + "`: " + t.description).join("\n")}

## Talk to a person
Book a free 30-minute strategy call: ${BOOKING_URL}
Or use request_meeting (queues a request for Michael Rivera's office; no booking, no automatic reply).
Live AI agent for people: ${AVA_URL} · Contact: ${CONTACT_URL}

## Limits
- ${c.q.ip} questions or tool calls per caller per day; ${c.lead.ip} meeting requests per caller per day (US Pacific day).
- Rate-limit mode: ${mode}.
- Questions are capped at 500 characters and treated as search terms only.
- Poppy-Session and Poppy-Version headers are accepted and logged; signed-out tools do not require them.
`;
  return { md, json: { name: "AvatarAgency front desk", kb_version: KB_VERSION, kb_status: KB_STATUS, kb_updated: KB_UPDATED,
    mcp: { endpoint: origin + "/agent", transport: "streamable-http", protocol_versions: MCP_VERSIONS, auth: "none" },
    ask: { endpoint: origin + "/agent/ask", method: "POST", body: { question: "string (max 500 chars)" } },
    tools: TOOLS.map((t) => ({ name: t.name, description: t.description })),
    booking_url: BOOKING_URL, ava_url: AVA_URL, contact_url: CONTACT_URL,
    limits: { per_caller_per_day: c.q.ip, meeting_requests_per_caller_per_day: c.lead.ip, day: "US Pacific", mode: env.AISO_KV ? "kv" : "memory" } } };
}
