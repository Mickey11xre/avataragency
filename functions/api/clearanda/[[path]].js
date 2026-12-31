/**
 * /api/clearanda/* : the Clearanda command center's data (2026-12-27). Nothing here sends an email, call, text or post.
 *
 *   GET  status              owner, viewer   every agent file, checked and merged, plus the website form entries, decisions, controls and questions
 *   POST decisions           owner           { approval_id, status: approved|edit|rejected|null, note }
 *                                            or { kind: "partner", partner_id, decision: approved|declined|null }  a website application
 *   POST controls            owner           { agent, act: run|pause|note, text }  or  { signoff: attorney|michael, value }
 *   POST questions           owner           { agent, about: { kind, id, label }, text }
 *   POST deleted             owner           { id }  one entry, by the del_id the status call gave it (see _lib/clearanda-deletes.js)
 *   POST pictures            owner           { id, frame }  removes one walkthrough picture for good
 *   GET  walkthroughs/<id>/<file>.jpg  owner, viewer  one walkthrough picture (see _lib/clearanda-walkthroughs.js)
 *   POST walkthroughs/<id>             walkthrough tool key  one finished walkthrough; answers which pictures are already in
 *   PUT  walkthroughs/<id>/<file>.jpg  walkthrough tool key  one of its pictures
 *   POST status/<agent-id>   PC sync key     one agent file; a bad file is refused with the reason and the last good one stays
 *   GET  returns             PC sync key     the three files the agents read
 *                            agent key       the same two, for that agent only: its own file, and only its own entries
 *   POST sync                PC sync key     { errors: [text] } after every pass, so the page can say when the PC stops syncing
 */
import { merge, feed, view, change, fail, ptNow } from "../../_lib/clearanda-core.js";
import { readForms, placeForms, PARTNER_FORMS } from "../../_lib/clearanda-forms.js";
import { withoutDeleted, deleteEntry, estimateDeleted } from "../../_lib/clearanda-deletes.js";
import { readWalkthroughs, placeWalkthroughs, placePhones, picture, isPicture, removePicture, receiveWalkthrough, receivePicture } from "../../_lib/clearanda-walkthroughs.js";
import { ready, who, isSync, agentFor, reply, statusFiles, rejectedFiles, returnFiles, saveReturn, putJson, lastSync, PRIVATE } from "../../_lib/clearanda-ops.js";
import { bumpStamp, stampBeforeBuild, readCached, writeCached } from "../../_lib/clearanda-cache.js";

const PEOPLE_MAX = 20000, FILE_MAX = 1000000, PICTURE_MAX = 2000000, TOOL = "walkthrough-tool", SYNC_LATE_MIN = 15;
const list = (v) => (Array.isArray(v) ? v : []);
const plainObj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});

async function bodyBytes(request, max) {
  if (Number(request.headers.get("Content-Length") || 0) > max) throw fail(413, "That is too large.");
  const buf = await request.arrayBuffer();
  if (buf.byteLength > max) throw fail(413, "That is too large.");
  return new Uint8Array(buf);
}
const bodyText = async (request, max) => new TextDecoder().decode(await bodyBytes(request, max));
function parse(text) { try { return plainObj(JSON.parse(text || "{}")); } catch { throw fail(400, "The request was not valid JSON."); } }

async function buildStatus(env, me) {
  const via = {};
  let formsDown = false;
  const [texts, bad, sync, ret, walks, forms] = await Promise.all([statusFiles(env, via), rejectedFiles(env), lastSync(env), returnFiles(env), readWalkthroughs(env, me.role),
    readForms(env).catch((e) => { console.log("clearanda forms:", e.message); formsDown = true; return []; })]);
  const data = feed(placeForms(placePhones(await withoutDeleted(env, placeWalkthroughs(merge(texts), walks)), forms), forms), ret.files);
  if (formsDown) data.problems.unshift({ file: "Website forms", level: "warning", text: "The website form entries could not be read just now. Reload to try again; every entry was also emailed." });
  for (const r of bad) for (const t of r.reasons) data.problems.unshift({ file: r.agent + ".json", level: "rejected", text: `${t}${texts[r.agent + ".json"] ? " Showing this agent's last good file." : ""}` });
  // Only while some agent still reports through the PC. An agent that reports directly is covered by the page's own "Late" flag.
  const pc = Object.values(via).includes("pc");
  let late = false;
  if (pc) {
    const age = sync ? (Date.now() - Date.parse(sync.at)) / 60000 : Infinity;
    late = age > SYNC_LATE_MIN;
    if (late) data.problems.unshift({ file: "PC sync", level: "warning", text: "The PC has not synced for over " + SYNC_LATE_MIN + " minutes. Agents will not see new decisions, and this page may be out of date, until it does." });
    for (const t of sync?.errors || []) data.problems.unshift({ file: "PC sync", level: "warning", text: t });
  }
  // formsDown is left out of the saved copy: it is a temporary read failure, and the next poll should try again.
  return { body: JSON.stringify({ ...data, role: me.role, synced_at: sync?.at || null }), cacheable: !formsDown, meta: { pc, sync: sync?.at || "", lateMin: SYNC_LATE_MIN, late } };
}

const cachedReply = (body) => new Response(body, { status: 200, headers: { ...PRIVATE, "Content-Type": "application/json; charset=utf-8" } });

/** The dashboard data: the saved copy when it is still current, otherwise built again and saved. fresh = right after a dashboard write. */
async function status(env, me, { fresh = false } = {}) {
  if (!fresh) {
    const hit = await readCached(env, me.role);
    if (hit != null) return cachedReply(hit);
  }
  const stamp = await stampBeforeBuild(env);
  const built = await buildStatus(env, me);
  if (built.cacheable) await writeCached(env, me.role, built.body, stamp, built.meta);
  return cachedReply(built.body);
}

async function act(env, me, kind, body) {
  if (kind === "deleted") {
    await deleteEntry(env, await withoutDeleted(env, placeWalkthroughs(merge(await statusFiles(env)), await readWalkthroughs(env, me.role))), body.id, me.by);
    await bumpStamp(env, { drop: true });
    return await status(env, me, { fresh: true });
  }
  if (kind === "pictures") {
    await removePicture(env, body.id, body.frame);
    await bumpStamp(env, { drop: true });
    return await status(env, me, { fresh: true });
  }
  // The agents read estimate decisions and act on them, so one about an example must never be saved.
  if (kind === "decisions" && typeof body.estimate_id === "string" && (await readWalkthroughs(env, me.role)).some((r) => r.example && r.id === body.estimate_id.trim())) throw fail(409, "This is an example walkthrough. Decisions on it are not saved.");
  if (kind === "decisions" && body.kind === "partner" && !(await readForms(env)).some((x) => "f-" + x.key === body.partner_id && PARTNER_FORMS.includes(x.form))) throw fail(404, "That application is no longer on the dashboard.");
  const data = merge(await statusFiles(env));
  for (let i = 0; i < 5; i++) {
    const { files, etags } = await returnFiles(env);
    const next = change(kind, body, data, files, me.by);
    if (await saveReturn(env, kind, next, etags[kind])) {
      await bumpStamp(env, { drop: true });   // a decision, control or question saved on the dashboard
      return reply(view(data, { ...files, [kind]: next }));
    }
  }
  throw fail(409, "Someone else was saving at the same moment. Try again.");
}

/** What one agent may read: its own decisions, controls and questions, plus the two sign-offs. Always all three, even when empty. */
function own(files, id) {
  const c = plainObj(files.controls.controls);
  const estAgents = ['estimate-reviewer', 'linda', 'night-desk', 'client-status-digest'];
  return {
    decisions: {
      decisions: list(files.decisions.decisions).filter((x) => x.agent === id),
      ...(estAgents.includes(id) ? { estimate_decisions: list(files.decisions.estimate_decisions) } : {}),
    },
    controls: {
      controls: Object.hasOwn(c, id) ? { [id]: c[id] } : {},
      phase2_signoffs: plainObj(files.controls.phase2_signoffs),
      stop_outbound: !!files.controls.stop_outbound,
    },
    questions: { questions: list(files.questions.questions).filter((x) => x.agent === id) },
  };
}

async function receive(env, id, text, via) {
  const file = id + ".json";
  if (via === "pc" && (await env.CLEARANDA_OPS.head("status/" + file))?.customMetadata?.via === "agent") return reply({ error: "This agent reports directly now, so the copy on the PC is not used." }, 409);
  const one = merge({ [file]: text });
  const reasons = one.problems.filter((p) => p.level === "rejected").map((p) => p.text);
  if (reasons.length) {
    await putJson(env, "rejected/" + file, { agent: id, at: ptNow(), reasons });
    await bumpStamp(env);
    return reply({ ok: false, error: reasons.join(" "), problems: one.problems }, 422);
  }
  await env.CLEARANDA_OPS.put("status/" + file, text, { httpMetadata: { contentType: "application/json" }, customMetadata: { via } });
  await env.CLEARANDA_OPS.delete("rejected/" + file);
  await bumpStamp(env);
  return reply({ ok: true, problems: one.problems });
}

export async function onRequest({ request, env }) {
  try {
    if (!ready(env)) return reply({ error: "The command center isn't set up on this deployment." }, 503);
    const url = new URL(request.url), path = url.pathname.replace(/^\/api\/clearanda\/?/, "").replace(/\/$/, "");
    const get = request.method === "GET", post = request.method === "POST";
    const agent = /^status\/([a-z0-9-]{1,60})$/.exec(path);

    const walk = /^walkthroughs\/([A-Za-z0-9-]{4,60})(\/[^/]+)?$/.exec(path), sendsPicture = request.method === "PUT" && isPicture(path);
    if (walk && ((post && !walk[2]) || sendsPicture)) {
      const mine = await agentFor(env, request);
      if (mine !== TOOL) return reply({ error: mine ? "This key cannot send walkthroughs." : "A valid key is required." }, mine ? 403 : 401);
      const gone = () => estimateDeleted(env, walk[1]);
      const sent = sendsPicture ? await receivePicture(env, path, await bodyBytes(request, PICTURE_MAX), gone) : await receiveWalkthrough(env, walk[1], parse(await bodyText(request, FILE_MAX)), gone);
      if (!sendsPicture) await bumpStamp(env);   // a picture alone does not change the dashboard data
      return reply(sent);
    }

    if ((agent && post) || (path === "returns" && get) || (path === "sync" && post)) {
      const mine = await agentFor(env, request);
      if (!mine && !(await isSync(env, request))) return reply({ error: "A valid key is required." }, 401);
      if (mine === TOOL) return reply({ error: "This key can only send walkthroughs." }, 403);
      if (mine && (path === "sync" || (agent && agent[1] !== mine))) return reply({ error: `This key belongs to ${mine} and can only be used for its own file.` }, 403);
      if (agent) return await receive(env, agent[1], await bodyText(request, FILE_MAX), mine ? "agent" : "pc");
      if (path === "returns") {
        const { files, exists } = await returnFiles(env);
        if (mine) return reply(own(files, mine));
        return reply(Object.fromEntries(Object.entries(files).map(([k, v]) => [k, exists[k] ? v : null])));
      }
      const errors = parse(await bodyText(request, PEOPLE_MAX)).errors;
      await putJson(env, "sync.json", { at: ptNow(), errors: (Array.isArray(errors) ? errors : []).filter((e) => typeof e === "string").slice(0, 20).map((e) => e.slice(0, 500)) });
      await bumpStamp(env);
      return reply({ ok: true });
    }

    const read = (path === "status" || isPicture(path)) && get, write = ["decisions", "controls", "questions", "deleted", "pictures"].includes(path) && post;
    if (!read && !write) return reply({ error: "Not found." }, 404);
    if (write) {
      if (request.headers.get("Origin") !== url.origin) return reply({ error: "Requests from other sites are refused." }, 403);
      if (!/^application\/json\b/i.test(request.headers.get("Content-Type") || "")) return reply({ error: "Send JSON." }, 415);
    }
    const me = await who(env, request);
    if (!me.role) return reply({ error: me.status === 401 ? "Sign in required." : "This page isn't part of your account." }, me.status);
    if (read) return isPicture(path) ? await picture(env, path, me.role) : await status(env, me);
    if (me.role !== "owner") return reply({ error: "Your account is view only." }, 403);
    return await act(env, me, path, parse(await bodyText(request, PEOPLE_MAX)));
  } catch (e) {
    if (e.status) return reply({ error: e.message }, e.status);
    console.log("clearanda api:", e.stack || String(e));
    return reply({ error: "The server hit an error. Nothing was saved." }, 500);
  }
}

