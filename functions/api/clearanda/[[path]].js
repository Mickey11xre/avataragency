/**
 * /api/clearanda/* : the Clearanda command center's data (2026-12-27). Nothing here sends an email, call, text or post.
 *
 *   GET  status              owner, viewer   every agent file, checked and merged, plus decisions, controls and questions
 *   POST decisions           owner           { approval_id, status: approved|edit|rejected|null, note }
 *   POST controls            owner           { agent, act: run|pause|note, text }  or  { signoff: attorney|michael, value }
 *   POST questions           owner           { agent, about: { kind, id, label }, text }
 *   POST status/<agent-id>   PC sync key     one agent file; a bad file is refused with the reason and the last good one stays
 *   GET  returns             PC sync key     the three files the agents read
 *   POST sync                PC sync key     { errors: [text] } after every pass, so the page can say when the PC stops syncing
 */
import { merge, feed, view, change, fail, ptNow } from "../../_lib/clearanda-core.js";
import { ready, who, isSync, reply, statusFiles, rejectedFiles, returnFiles, saveReturn, putJson, lastSync } from "../../_lib/clearanda-ops.js";

const PEOPLE_MAX = 20000, FILE_MAX = 1000000, SYNC_LATE_MIN = 15;
const plainObj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});

async function bodyText(request, max) {
  if (Number(request.headers.get("Content-Length") || 0) > max) throw fail(413, "That is too large.");
  const buf = await request.arrayBuffer();
  if (buf.byteLength > max) throw fail(413, "That is too large.");
  return new TextDecoder().decode(buf);
}
function parse(text) { try { return plainObj(JSON.parse(text || "{}")); } catch { throw fail(400, "The request was not valid JSON."); } }

async function status(env, me) {
  const [texts, bad, sync, ret] = await Promise.all([statusFiles(env), rejectedFiles(env), lastSync(env), returnFiles(env)]);
  const data = feed(merge(texts), ret.files);
  for (const r of bad) for (const t of r.reasons) data.problems.unshift({ file: r.agent + ".json", level: "rejected", text: `${t}${texts[r.agent + ".json"] ? " Showing this agent's last good file." : ""}` });
  if (data.agents.length || sync) {
    const age = sync ? (Date.now() - Date.parse(sync.at)) / 60000 : Infinity;
    if (age > SYNC_LATE_MIN) data.problems.unshift({ file: "PC sync", level: "warning", text: "The PC has not synced for over " + SYNC_LATE_MIN + " minutes. Agents will not see new decisions, and this page may be out of date, until it does." });
    for (const t of sync?.errors || []) data.problems.unshift({ file: "PC sync", level: "warning", text: t });
  }
  return reply({ ...data, role: me.role, synced_at: sync?.at || null });
}

async function act(env, me, kind, body) {
  const data = merge(await statusFiles(env));
  for (let i = 0; i < 5; i++) {
    const { files, etags } = await returnFiles(env);
    const next = change(kind, body, data, files, me.by);
    if (await saveReturn(env, kind, next, etags[kind])) return reply(view(data, { ...files, [kind]: next }));
  }
  throw fail(409, "Someone else was saving at the same moment. Try again.");
}

async function receive(env, id, text) {
  const file = id + ".json", one = merge({ [file]: text });
  const reasons = one.problems.filter((p) => p.level === "rejected").map((p) => p.text);
  if (reasons.length) {
    await putJson(env, "rejected/" + file, { agent: id, at: ptNow(), reasons });
    return reply({ ok: false, error: reasons.join(" "), problems: one.problems }, 422);
  }
  await env.CLEARANDA_OPS.put("status/" + file, text, { httpMetadata: { contentType: "application/json" } });
  await env.CLEARANDA_OPS.delete("rejected/" + file);
  return reply({ ok: true, problems: one.problems });
}

export async function onRequest({ request, env }) {
  try {
    if (!ready(env)) return reply({ error: "The command center isn't set up on this deployment." }, 503);
    const url = new URL(request.url), path = url.pathname.replace(/^\/api\/clearanda\/?/, "").replace(/\/$/, "");
    const get = request.method === "GET", post = request.method === "POST";
    const agent = /^status\/([a-z0-9-]{1,60})$/.exec(path);

    if ((agent && post) || (path === "returns" && get) || (path === "sync" && post)) {
      if (!(await isSync(env, request))) return reply({ error: "A valid sync key is required." }, 401);
      if (agent) return await receive(env, agent[1], await bodyText(request, FILE_MAX));
      if (path === "returns") {
        const { files, exists } = await returnFiles(env);
        return reply(Object.fromEntries(Object.entries(files).map(([k, v]) => [k, exists[k] ? v : null])));
      }
      const errors = parse(await bodyText(request, PEOPLE_MAX)).errors;
      await putJson(env, "sync.json", { at: ptNow(), errors: (Array.isArray(errors) ? errors : []).filter((e) => typeof e === "string").slice(0, 20).map((e) => e.slice(0, 500)) });
      return reply({ ok: true });
    }

    const read = path === "status" && get, write = ["decisions", "controls", "questions"].includes(path) && post;
    if (!read && !write) return reply({ error: "Not found." }, 404);
    if (write) {
      if (request.headers.get("Origin") !== url.origin) return reply({ error: "Requests from other sites are refused." }, 403);
      if (!/^application\/json\b/i.test(request.headers.get("Content-Type") || "")) return reply({ error: "Send JSON." }, 415);
    }
    const me = await who(env, request);
    if (!me.role) return reply({ error: me.status === 401 ? "Sign in required." : "This page isn't part of your account." }, me.status);
    if (read) return await status(env, me);
    if (me.role !== "owner") return reply({ error: "Your account is view only." }, 403);
    return await act(env, me, path, parse(await bodyText(request, PEOPLE_MAX)));
  } catch (e) {
    if (e.status) return reply({ error: e.message }, e.status);
    console.log("clearanda api:", e.stack || String(e));
    return reply({ error: "The server hit an error. Nothing was saved." }, 500);
  }
}
