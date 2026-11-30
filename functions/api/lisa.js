/**
 * /api/lisa — Lisa, the client portal page agent, on a client's review copy (clients/_review/lisa.js).
 *
 * Access: the reviewer's code (header X-Review-Code), the same codes as /api/review-pins (_lib/reviewers.js).
 * Owner (no code): a signed-in client-login admin session (aa_cl cookie, CLIENT_SESSION_SECRET) is accepted as owner "*".
 * The site must have Lisa switched on in SITES (lisa: "preview" or "on").
 *
 *   GET  /api/lisa?site=hig                        → { ok, live, status, talksLeft, talkSeconds }
 *   POST /api/lisa?site=hig  { action: "start" }   → { ok, talkId, talkSeconds, talksLeft }   (counts one talk)
 *   POST /api/lisa?site=hig  { action: "speak", text }       -> audio/mpeg (Lisa's Grok voice via xAI TTS; Michael's GrokBot Lisa = "Luna")
 *   POST /api/lisa?site=hig  { action: "report", talkId, messages, page }  -> emails Charles a summary + full transcript
 *        when a talk ends (Charles routes it to the right GrokBot; Lisa saves it to this client's project memory).
 *        Once per talk. Copy kept in KV lisa:log:<site>:<talkId> for 120 days.
 *   POST /api/lisa?site=hig  { action: "chat", talkId, messages, page, comments }
 *                                                  → { ok, reply, actions: [{ type: "pin", comment } | { type: "note", note } | { type: "send" }] }
 *
 * Model: xAI chat completions (OpenAI-compatible), key only on the server.
 * Secrets / vars: XAI_API_KEY (required for live), LISA_MODEL (default grok-4.7), LISA_MONTH_CAP_USD (default 50),
 *   LISA_PRICE_IN / LISA_PRICE_OUT (USD per 1M tokens, default 2 / 6), LISA_VOICE (default luna), LISA_VOICE_SPEED (default 1),
 *   LISA_TTS_PRICE (USD per 1M characters, default 15), LISA_REASONING (grok reasoning effort, default low), RESEND_API_KEY (spend alerts), LISA_MOCK=1 (local tests).
 * KV (REVIEWS): lisa:kb:<site> (client-safe project notes, plain text), lisa:status:<site> (Project Status Summary),
 *   lisa:talks:<site>:<name>:<date>, lisa:spend:<yyyy-mm>.
 * Limits (pilot, Michael 2026-11-28): 10 minutes a talk, 2 talks a day per client, monthly cap with alerts at 50% and 80%.
 */
import { findReviewer, SITES } from "../_lib/reviewers.js";
import { lisaSystemPrompt, LISA_TOOLS, lisaToolsFor } from "../_lib/lisa-prompt.js";
import { kvKey, allowEmail, allowActorEmail, isPreviewDeploy } from "../_lib/preview-guard.js";
import { ownerFromClientLogin } from "../_lib/owner-session.js";
import { LISA_KB_DRAFTS, LISA_STATUS_DRAFTS } from "../_lib/lisa-kb-drafts.js";
import { lisaPoliciesFor } from "../_lib/lisa-policies.js";

const TALK_SECONDS = 600, GRACE_SECONDS = 45, CLIENT_TALKS_PER_DAY = 2, OWNER_TALKS_PER_DAY = 20;
const MAX_MESSAGES = 24, MAX_MSG = 1500, MAX_BODY = 48 * 1024;
const NOTIFY = "michael@avataragency.ai", FROM = "AvatarAgency Review <studio@avataragency.ai>";
const CHARLES = "avataragency+brain@mail.grokbot.com"; // same as review-pins.js; CHARLES_EMAIL overrides
const REPORT_MESSAGES = 120;

const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
const clean = (v, max) => (typeof v === "string" ? v : "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, max);
const ptDate = (d = new Date()) => d.toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });
const ptMonth = () => ptDate().slice(0, 7);

function sameOrigin(request) {
  const origin = request.headers.get("Origin");
  return !origin || origin === new URL(request.url).origin;
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const siteId = (url.searchParams.get("site") || "").toLowerCase();
  const site = SITES[siteId];
  if (!site || !site.lisa || site.lisa === "off") return json({ ok: false, error: "unknown site" }, 404);
  if (!env.REVIEWS) return json({ ok: false, error: "not configured" }, 503);

  let me = await findReviewer(request.headers.get("X-Review-Code") || "", siteId);
  if (!me) me = await ownerFromClientLogin(env, request);
  if (!me) return json({ ok: false, error: "no access" }, 401);
  const owner = me.role === "owner";
  const live = !!env.XAI_API_KEY || env.LISA_MOCK === "1";
  const perDay = owner ? OWNER_TALKS_PER_DAY : CLIENT_TALKS_PER_DAY;
  const talksKey = `${kvKey(env, `lisa:talks:${siteId}:${me.role}:${me.name}:${ptDate()}`)}`;
  const loadTalks = async () => { try { return JSON.parse((await env.REVIEWS.get(talksKey)) || "[]"); } catch { return []; } };

  if (request.method === "GET") {
    const talks = await loadTalks();
    let status = (await env.REVIEWS.get(`${kvKey(env, `lisa:status:${siteId}`)}`)) || "";
    if (!status && isPreviewDeploy(env) && LISA_STATUS_DRAFTS[siteId]) status = LISA_STATUS_DRAFTS[siteId];
    return json({ ok: true, live, status, talksLeft: Math.max(0, perDay - talks.length), talkSeconds: TALK_SECONDS, name: me.name, role: me.role, portal: !!site.portal });
  }
  if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);
  if (!sameOrigin(request)) return json({ ok: false, error: "forbidden" }, 403);
  let body;
  try { const t = await request.text(); if (t.length > MAX_BODY) return json({ ok: false, error: "too large" }, 413); body = JSON.parse(t); } catch { return json({ ok: false, error: "bad json" }, 400); }
  if (!body || typeof body !== "object") return json({ ok: false, error: "bad body" }, 400);
  if (!live) return json({ ok: false, error: "not live" }, 503);

  if (body.action === "speak") {
    // Lisa's voice: xAI text-to-speech with the same Grok voice Michael set for Lisa in his GrokBot app.
    if (!env.XAI_API_KEY) return json({ ok: false, error: "no voice" }, 503);
    const text = clean(body.text, 1200);
    if (!text) return json({ ok: false, error: "no text" }, 400);
    if (await overCap(env)) return json({ ok: false, error: "monthly limit" }, 429);
    const ttsKey = `${kvKey(env, `lisa:tts:${siteId}:${me.role}:${me.name}:${ptDate()}`)}`;
    const used = Number((await env.REVIEWS.get(ttsKey)) || 0);
    if (used >= (owner ? 400 : 120)) return json({ ok: false, error: "voice limit" }, 429);
    const r = await fetch("https://api.x.ai/v1/tts", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.XAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ text, voice_id: env.LISA_VOICE || "luna", language: "en", speed: Number(env.LISA_VOICE_SPEED || 1),
        output_format: { codec: "mp3", sample_rate: 24000, bit_rate: 64000 } }),
    });
    if (!r.ok) { console.log("lisa: tts failed", r.status, (await r.text().catch(() => "")).slice(0, 300)); return json({ ok: false, error: "voice" }, 502); }
    await env.REVIEWS.put(ttsKey, String(used + 1), { expirationTtl: 3 * 86400 });
    await addUsd(env, (text.length * Number(env.LISA_TTS_PRICE || 15)) / 1e6, "tts");
    return new Response(r.body, { headers: { "Content-Type": r.headers.get("Content-Type") || "audio/mpeg", "Cache-Control": "no-store" } });
  }

  if (body.action === "report") {
    const talks = await loadTalks();
    const talk = talks.find((t) => t.id === clean(body.talkId, 40));
    if (!talk) return json({ ok: false, error: "no talk" }, 400);
    if (talk.reported) return json({ ok: true, already: true });
    const transcript = (Array.isArray(body.messages) ? body.messages : []).slice(-REPORT_MESSAGES)
      .map((m) => ({ role: m && m.role === "assistant" ? "assistant" : "user", content: clean(m && m.content, MAX_MSG) }))
      .filter((m) => m.content);
    if (!transcript.some((m) => m.role === "user" && !m.content.startsWith("[Page]"))) return json({ ok: true, empty: true });
    talk.reported = Date.now();
    await env.REVIEWS.put(talksKey, JSON.stringify(talks), { expirationTtl: 3 * 86400 });
    const page = { path: clean(body.page && body.page.path, 200), title: clean(body.page && body.page.title, 120) };
    const out = await sendReport(env, { siteId, site, me, owner, talk, transcript, page, ending: clean(body.ending, 20) });
    return json({ ok: true, emailed: out.emailed });
  }

  if (body.action === "start") {
    const talks = await loadTalks();
    if (talks.length >= perDay) return json({ ok: false, error: "daily limit", talksLeft: 0 }, 429);
    if (await overCap(env)) return json({ ok: false, error: "monthly limit" }, 429);
    const talk = { id: "t" + Date.now().toString(36) + crypto.randomUUID().slice(0, 6), at: Date.now() };
    talks.push(talk);
    await env.REVIEWS.put(talksKey, JSON.stringify(talks), { expirationTtl: 3 * 86400 });
    return json({ ok: true, talkId: talk.id, talkSeconds: TALK_SECONDS, talksLeft: perDay - talks.length });
  }

  if (body.action === "chat") {
    const talks = await loadTalks();
    const talk = talks.find((t) => t.id === clean(body.talkId, 40));
    if (!talk) return json({ ok: false, error: "no talk" }, 400);
    const elapsed = (Date.now() - talk.at) / 1000;
    if (elapsed > TALK_SECONDS + GRACE_SECONDS) return json({ ok: false, error: "time up" }, 410);
    if (await overCap(env)) return json({ ok: false, error: "monthly limit" }, 429);

    const messages = (Array.isArray(body.messages) ? body.messages : []).slice(-MAX_MESSAGES)
      .map((m) => ({ role: m && m.role === "assistant" ? "assistant" : "user", content: clean(m && m.content, MAX_MSG) }))
      .filter((m) => m.content);
    if (!messages.length || messages[messages.length - 1].role !== "user") return json({ ok: false, error: "no message" }, 400);
    const page = { path: clean(body.page && body.page.path, 200), title: clean(body.page && body.page.title, 120) };
    const comments = (Array.isArray(body.comments) ? body.comments : []).slice(-60)
      .map((c) => `#${Number(c.n) || "?"} · ${clean(c.page, 80)} · ${clean(c.status, 20)}${c.unsent ? " · not sent" : ""} · ${clean(c.text, 200).replace(/\n/g, " ")}${c.fix ? ` (what changed: ${clean(c.fix, 160).replace(/\n/g, " ")})` : ""}`)
      .join("\n");
    let [kb, status] = await Promise.all([env.REVIEWS.get(`${kvKey(env, `lisa:kb:${siteId}`)}`), env.REVIEWS.get(`${kvKey(env, `lisa:status:${siteId}`)}`)]);
    const minutesLeft = Math.max(0, Math.ceil((TALK_SECONDS - elapsed) / 60));
    const portal = !!site.portal;
    if (!kb && isPreviewDeploy(env) && LISA_KB_DRAFTS[siteId]) kb = LISA_KB_DRAFTS[siteId];
    if (!status && isPreviewDeploy(env) && LISA_STATUS_DRAFTS[siteId]) status = LISA_STATUS_DRAFTS[siteId];
    const system = lisaSystemPrompt({ clientName: me.name, siteName: site.name, kb, status, page, comments, minutesLeft, portal, policies: lisaPoliciesFor(siteId) });

    let out;
    try {
      out = env.LISA_MOCK === "1" && !env.XAI_API_KEY ? mockTurn(messages, me.name, portal) : await grokTurn(env, system, messages, portal);
    } catch (e) {
      console.log("lisa: model call failed", String(e && e.message || e));
      return json({ ok: false, error: "model" }, 502);
    }
    if (out.usage) await addSpend(env, out.usage);
    return json({ ok: true, reply: out.reply, actions: out.actions, minutesLeft });
  }
  return json({ ok: false, error: "unknown action" }, 400);
}

// ---- model ---------------------------------------------------------------------------------------------------------
// grok-4.7 always reasons before answering, and its default effort is "high", which made Lisa pause for a long time.
// Lisa asks for "low" (LISA_REASONING overrides: low | medium | high). If the API ever rejects the field, the call
// is retried once without it, so Lisa keeps working.
let reasoningField = true;
async function xaiChat(env, payload) {
  const send = (withEffort) => fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.XAI_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model: env.LISA_MODEL || "grok-4.7", ...payload, ...(withEffort ? { reasoning_effort: env.LISA_REASONING || "low" } : {}) }),
  });
  let r = await send(reasoningField);
  if (r.status === 400 && reasoningField) {
    const t = await r.text().catch(() => "");
    if (/reason/i.test(t)) { console.log("lisa: reasoning_effort rejected, retrying without it", t.slice(0, 200)); reasoningField = false; r = await send(false); }
    else throw new Error(`xai 400 ${t.slice(0, 300)}`);
  }
  if (!r.ok) throw new Error(`xai ${r.status} ${(await r.text().catch(() => "")).slice(0, 300)}`);
  return r.json();
}
async function grokTurn(env, system, messages, portal) {
  const j = await xaiChat(env, {
    messages: [{ role: "system", content: system }, ...messages],
    tools: lisaToolsFor(portal), tool_choice: "auto", max_tokens: 900, temperature: 0.4,
  });
  const msg = (j.choices && j.choices[0] && j.choices[0].message) || {};
  const actions = [];
  for (const tc of msg.tool_calls || []) {
    let args = {};
    try { args = JSON.parse((tc.function && tc.function.arguments) || "{}"); } catch {}
    const name = tc.function && tc.function.name;
    if (name === "draft_comment" && clean(args.comment, 600)) actions.push({ type: "draft", comment: clean(args.comment, 600) });
    if (name === "note_to_charles" && clean(args.note, 2000)) actions.push({ type: "note", note: clean(args.note, 2000) });
    if (name === "send_revisions_to_charles") actions.push({ type: "send" });
  }
  let reply = clean(msg.content, 1200);
  if (!reply) reply = actions.some((a) => a.type === "draft") ? "Click the Add comment button, and then place the pin where you want the change."
    : actions.some((a) => a.type === "note") ? "I've written that up for Charles."
    : actions.some((a) => a.type === "send") ? "I'm sending your revisions to Charles now." : "Sorry, could you say that once more?";
  return { reply, actions, usage: j.usage || null };
}

// ---- talk report (to Charles, who routes it to the right GrokBot) ---------------------------------------------------
async function sendReport(env, { siteId, site, me, owner, talk, transcript, page, ending }) {
  const pt = (t) => new Date(t).toLocaleString("en-US", { timeZone: "America/Los_Angeles", month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
  const lines = transcript.map((m) => (m.content.startsWith("[Page]") ? `  (page) ${m.content.slice(6).trim()}` : `${m.role === "assistant" ? "Lisa" : me.name}: ${m.content}`));
  const full = lines.join("\n");
  let summary = "";
  if (env.XAI_API_KEY) {
    try {
      const j = await xaiChat(env, {
          max_tokens: 900, temperature: 0.2,
          messages: [
            { role: "system", content: "You write internal talk reports for an agency team. Plain text, no markdown symbols. Use exactly these headings, each on its own line followed by short lines: SUMMARY (2 to 4 sentences), REQUESTS AND REVISIONS, QUESTIONS LISA COULD NOT ANSWER, FOLLOW-UPS FOR CHARLES, CLIENT MOOD. Write 'None' under a heading with nothing. Only state what the transcript shows." },
            { role: "user", content: `Client: ${me.name}. Project: ${site.name}. Page: ${page.title || page.path || "unknown"}.\n\nTranscript:\n${full}` },
          ],
      });
      summary = clean(j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content, 4000);
      if (j.usage) await addSpend(env, j.usage);
    } catch (e) { console.log("lisa: report summary failed", String(e && e.message || e)); }
  }
  if (!summary) summary = "(Summary unavailable. The full transcript is below.)";
  const start = pt(talk.at), end = pt(Date.now());
  const test = owner ? " [TEST: owner talk]" : "";
  const subject = `Lisa talk report: ${me.name}, ${site.name} (${start})${test}`;
  const text =
`LISA TALK REPORT${test}
For Charles: route this to Lisa (GrokBot) and save it to the memory of this client and project.

Client: ${me.name}${owner ? " (owner test, not the client)" : ""}
Project: ${site.name} (site id: ${siteId})
Memory key: client "${me.name}" / project "${site.name}"
Talk: ${start} to ${end} (ended: ${ending || "closed"})
Page: ${page.title || "unknown"} (${page.path || "/"})

${summary}

FULL TRANSCRIPT
${full}

Sent automatically by the website Lisa (client portal page agent). Pins and notes from this talk are on the review site.`;
  await env.REVIEWS.put(`${kvKey(env, `lisa:log:${siteId}:${talk.id}`)}`, JSON.stringify({ at: Date.now(), client: me.name, role: me.role, page, summary, transcript }), { expirationTtl: 120 * 86400 });
  let emailed = false;
  if (allowActorEmail(env, me) && env.RESEND_API_KEY) {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to: [env.CHARLES_EMAIL || CHARLES], cc: [NOTIFY], subject, text }),
    }).catch(() => null);
    emailed = !!(r && r.ok);
    if (!emailed) console.log("lisa: report email failed", r && (await r.text().catch(() => "")));
  }
  return { emailed };
}

// Scripted turns for local testing only (LISA_MOCK=1 and no key).
function mockTurn(messages, name, portal) {
  const last = messages[messages.length - 1].content.toLowerCase();
  if (last.startsWith("[page]")) return { reply: "Got it, that pin is saved with your note. Is there anything else you'd like changed?", actions: [] };
  if (/send|that's all|that is all|done/.test(last)) return { reply: "Perfect. I'm sending your revisions to Charles now. Michael approves any change before it reaches you.", actions: [{ type: "send" }] };
  if (/budget|warranty|renewal|invoice|contract term|something you may not know/.test(last))
    return { reply: "I'll check that and get back to you. If you prefer, you can schedule a free Google Meet with Michael Rivera using the button on your portal page.", actions: [{ type: "note", note: name + " asked: " + messages[messages.length - 1].content }] };
  if (/dns|domain|launch|when/.test(last)) return { reply: "I've passed that to Charles, and he'll come back to you on the domain timing.", actions: [{ type: "note", note: `${name} asked: ${messages[messages.length - 1].content}` }] };
  if (/change|bigger|smaller|move|color|colour|replace|fix|photo|text|headline|script|video|image/.test(last)) {
    const pin = { reply: "Click the Add comment button, and then place the pin where you want the change.", actions: [{ type: "draft", comment: messages[messages.length - 1].content }] };
    const general = /timing|included|domain|launch|when is|schedule|status|account/.test(last);
    if (portal && general) {
      return { reply: "I've passed that to Charles. He'll take the request, and Michael approves any finished change before it comes back to you.", actions: [{ type: "note", note: name + " asked: " + messages[messages.length - 1].content }] };
    }
    return pin;
  }
  return { reply: `Happy to help, ${name}. Tell me what you'd like changed on this page, or ask me anything about your project.`, actions: [] };
}

// ---- spend cap -----------------------------------------------------------------------------------------------------
async function overCap(env) {
  const cap = Number(env.LISA_MONTH_CAP_USD || 50);
  const s = JSON.parse((await env.REVIEWS.get(`${kvKey(env, `lisa:spend:${ptMonth()}`)}`)) || "{}");
  return (s.usd || 0) >= cap;
}
async function addSpend(env, usage) {
  const pin = Number(env.LISA_PRICE_IN || 2), pout = Number(env.LISA_PRICE_OUT || 6);
  return addUsd(env, ((usage.prompt_tokens || 0) * pin + (usage.completion_tokens || 0) * pout) / 1e6, "chat");
}
async function addUsd(env, usd, kind) {
  const key = `${kvKey(env, `lisa:spend:${ptMonth()}`)}`;
  const s = JSON.parse((await env.REVIEWS.get(key)) || "{}");
  const cap = Number(env.LISA_MONTH_CAP_USD || 50);
  s.usd = (s.usd || 0) + usd;
  if (kind === "tts") { s.ttsUsd = (s.ttsUsd || 0) + usd; s.ttsCalls = (s.ttsCalls || 0) + 1; } else s.calls = (s.calls || 0) + 1;
  for (const pct of [50, 80]) {
    if (!s["alerted" + pct] && s.usd >= (cap * pct) / 100) {
      s["alerted" + pct] = new Date().toISOString();
      if (allowEmail(env) && env.RESEND_API_KEY) {
        await fetch("https://api.resend.com/emails", {
          method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
          body: JSON.stringify({ from: FROM, to: [NOTIFY], subject: `Lisa portal agent: ${pct}% of this month's $${cap} cap used`,
            text: `Lisa has used about $${s.usd.toFixed(2)} of the $${cap} monthly cap (${s.calls} replies) in ${ptMonth()}.\nAt 100% new talks stop until next month.` }),
        }).catch(() => null);
      }
    }
  }
  await env.REVIEWS.put(key, JSON.stringify(s), { expirationTtl: 120 * 86400 });
}
