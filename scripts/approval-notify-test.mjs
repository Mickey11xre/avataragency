#!/usr/bin/env node
/**
 * Mock tests for approval notifications (functions/_lib/approval-notify.js via functions/api/review.js).
 * No network, no real KV, no real email, no secrets. Uses an in-memory KV and a fake Resend.
 *   node scripts/approval-notify-test.mjs
 */
import { onRequest } from "../functions/api/review.js";
import { signSessionToken } from "../functions/_lib/owner-session.js";

let failed = 0;
const ok = (c, name, extra) => { console.log((c ? "PASS  " : "FAIL  ") + name + (!c && extra ? "  -- " + extra : "")); if (!c) failed++; };

function makeKV(opts = {}) {
  const m = new Map();
  return { m,
    async get(k) { if (opts.failGet && k.startsWith("review:")) throw new Error("kv down"); return m.has(k) ? m.get(k) : null; },
    async put(k, v) { m.set(k, v); }, async delete(k) { m.delete(k); } };
}
function harness(envOver = {}, fetchStatus = 200) {
  const sent = [];
  globalThis.fetch = async (url, init) => { sent.push({ url, init, body: JSON.parse(init.body) }); return new Response("{}", { status: fetchStatus }); };
  const env = { REVIEWS: makeKV(envOver.__kv || {}), RESEND_API_KEY: "re_TESTONLY_not_real", CF_PAGES_BRANCH: "main", ...envOver };
  delete env.__kv;
  async function post(doc, body, headers = {}) {
    const waits = [];
    const req = new Request("https://avataragency.ai/api/review?doc=" + doc, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body) });
    const res = await onRequest({ request: req, env, waitUntil: (p) => waits.push(p) });
    await Promise.all(waits);
    return { status: res.status, json: await res.json() };
  }
  return { env, sent, post };
}
const appr = (name, v, at = "2026-12-01T20:00:00Z") => ({ [name]: { at, v } });
const board = (items, name = "Adele") => ({ name, items });
// 2026-12-12: aharrison is an identity portal (standard client portal), so its boards no longer send the instant
// approval email; they go into the 30-minute digest. The instant-email checks below run on cullen-portraits, a portal
// that is not identity-enforced, so they keep testing the instant email unchanged. The aharrison digest is tested at the end.
const DOC = "cullen-portraits";

{ // 1 client approval fires once, only to Michael
  const h = harness();
  await h.post(DOC, board({ "aplus-desktop": { notes: [], approvals: {} } }));
  const r = await h.post(DOC, board({ "aplus-desktop": { notes: [], approvals: appr("Adele", "v1") } }));
  ok(r.status === 200 && r.json.ok === true, "save still returns ok:true");
  ok(h.sent.length === 1, "new client approval sends exactly 1 email", String(h.sent.length));
  const b = h.sent[0] && h.sent[0].body;
  ok(b && b.to.length === 1 && b.to[0] === "michael@avataragency.ai" && !b.cc && !b.bcc, "recipient is only michael@avataragency.ai");
  ok(b && /Adele/.test(b.subject) && /Harvard Investment Group portraits/.test(b.subject), "subject names approver and item", b && b.subject);
  ok(b && b.text.includes("https://avataragency.ai/clients/cullen/") && !/[?&](review|code)=/i.test(b.text + b.html), "link has no query string or code");
  ok(b && !/[a-f0-9]{32}/i.test(b.text + b.html) && !b.text.includes("re_TESTONLY"), "no 32-hex code or API key in the email");
  ok(h.sent[0].init.headers.Authorization.startsWith("Bearer re_TESTONLY") && h.sent[0].url === "https://api.resend.com/emails", "uses Resend with the bound key");
  ok(/studio@avataragency\.ai/.test(b.from), "sender is the existing review sender");
  // 2 identical re-save
  await h.post(DOC, board({ "aplus-desktop": { notes: [], approvals: appr("Adele", "v1") } }));
  ok(h.sent.length === 1, "re-save of the same approval does not send again");
  // 3 comment only
  await h.post(DOC, board({ "aplus-desktop": { notes: [{ id: "n1", name: "Adele", text: "hi" }], approvals: appr("Adele", "v1") } }));
  ok(h.sent.length === 1, "adding a comment does not send");
  // 4 removal then re-approval of same version inside 24 h is deduped
  await h.post(DOC, board({ "aplus-desktop": { notes: [], approvals: {} } }));
  await h.post(DOC, board({ "aplus-desktop": { notes: [], approvals: appr("Adele", "v1") } }));
  ok(h.sent.length === 1, "remove then re-approve same version within 24 h is deduped (no second email)");
  ok(h.sent.length === 1, "removal itself sends nothing");
  // 7 new version fires
  await h.post(DOC, board({ "aplus-desktop": { notes: [], approvals: appr("Adele", "v2") } }));
  ok(h.sent.length === 2 && /\(v2\)/.test(h.sent[1].body.text), "approval of a new version (v2) sends");
}
{ // concurrent identical saves dedupe
  const h = harness();
  const bd = board({ x1: { approvals: appr("Adele", "v1") } });
  await Promise.all([h.post(DOC, bd), h.post(DOC, bd)]);
  ok(h.sent.length <= 1, "two identical simultaneous saves send at most 1 email", String(h.sent.length));
}
{ // legacy boolean
  const h = harness();
  await h.post("psmall-hermosa", { name: "Pat", items: { "01": { approved: false } } });
  await h.post("psmall-hermosa", { name: "Pat", items: { "01": { approved: true, comment: "ok" } } });
  ok(h.sent.length === 1 && /Pat/.test(h.sent[0].body.subject), "legacy approved:true fires with the board name");
  await h.post("psmall-hermosa", { name: "Pat", items: { "01": { approved: true, comment: "edit" } } });
  ok(h.sent.length === 1, "legacy re-save does not fire");
}
{ // owner by name
  const h = harness();
  await h.post(DOC, board({ a: { approvals: appr("Michael", "v1") } }, "Michael"));
  ok(h.sent.length === 0, "owner-name approval (Michael) does not send");
}
{ // owner by session
  const secret = "x".repeat(40);
  const h = harness({ CLIENT_SESSION_SECRET: secret });
  const tok = await signSessionToken(h.env, { r: "admin", n: "Michael", e: "m@example.invalid", sid: "s", exp: Date.now() + 60000 });
  await h.post(DOC, board({ a: { approvals: appr("Adele", "v1") } }), { Cookie: "aa_cl=" + tok });
  ok(h.sent.length === 0, "valid owner login session does not send");
  const h2 = harness({ CLIENT_SESSION_SECRET: secret });
  await h2.post(DOC, board({ a: { approvals: appr("Adele", "v1") } }), { Cookie: "aa_cl=garbage.garbage" });
  ok(h2.sent.length === 1, "invalid session cookie is treated as a client");
}
{ // unknown board / disabled / no key
  const h = harness();
  await h.post("some-random-board", board({ a: { approvals: appr("Adele", "v1") } }));
  ok(h.sent.length === 0, "unknown board does not send (anti-spam)");
  const h2 = harness({ APPROVAL_NOTIFY: "0" });
  await h2.post(DOC, board({ a: { approvals: appr("Adele", "v1") } }));
  ok(h2.sent.length === 0, "APPROVAL_NOTIFY=0 kill switch works");
  const h3 = harness({ RESEND_API_KEY: undefined });
  const r3 = await h3.post(DOC, board({ a: { approvals: appr("Adele", "v1") } }));
  ok(h3.sent.length === 0 && r3.status === 200, "no RESEND_API_KEY: save ok, no send");
}
{ // preview deploy never sends, returns dry-run
  const h = harness({ CF_PAGES_BRANCH: "portal-approval-notify" });
  const r = await h.post(DOC, board({ a: { approvals: appr("Adele", "v1") } }));
  ok(h.sent.length === 0 && r.json.notifyDryRun && r.json.notifyDryRun.wouldEmail === 1, "preview deploy: no email, dry-run result returned", JSON.stringify(r.json));
  ok(![...h.env.REVIEWS.m.keys()].some((k) => k.startsWith("notify:")), "preview deploy writes no dedupe/cap keys");
  const hp = harness({ CF_PAGES_BRANCH: "main" });
  const rp = await hp.post(DOC, board({ a: { approvals: appr("Adele", "v1") } }));
  ok(!("notifyDryRun" in rp.json), "production response has no dry-run field");
}
{ // resend failure
  const h = harness({}, 500);
  const r = await h.post(DOC, board({ a: { approvals: appr("Adele", "v1") } }));
  ok(r.status === 200 && r.json.ok, "Resend failure: board save still succeeds");
  ok(![...h.env.REVIEWS.m.keys()].some((k) => k.startsWith("notify:appr:")), "failed send releases the dedupe key");
}
{ // KV read failure on previous state
  const h = harness({ __kv: { failGet: true } });
  const r = await h.post(DOC, board({ a: { approvals: appr("Adele", "v1") } }));
  ok(r.status === 200 && r.json.ok, "prior-state read failure does not break the save");
}
{ // several approvals in one write -> one email
  const h = harness();
  await h.post(DOC, board({ a: { approvals: appr("Adele", "v1") }, b: { approvals: appr("Adele", "v1") }, c: { approvals: appr("Adele", "v1") } }));
  ok(h.sent.length === 1 && /3 items/.test(h.sent[0].body.subject), "3 approvals in one save -> 1 email", h.sent[0] && h.sent[0].body.subject);
}
{ // rate cap per board
  const h = harness();
  for (let i = 0; i < 20; i++) await h.post(DOC, board({ ["i" + i]: { approvals: appr("Adele", "v1") } }));
  ok(h.sent.length === 15, "per-board hourly cap holds at 15", String(h.sent.length));
}
{ // html escaping
  const h = harness();
  await h.post(DOC, board({ a: { approvals: appr("<b>x</b>", "v1") } }));
  ok(h.sent.length === 1 && !h.sent[0].body.html.includes("<b>x</b>"), "approver name is HTML-escaped");
}
{ // GET untouched
  const h = harness();
  const res = await onRequest({ request: new Request("https://avataragency.ai/api/review?doc=" + DOC), env: h.env, waitUntil() {} });
  ok(res.status === 200 && h.sent.length === 0, "GET behaves as before and sends nothing");
}
// ---- 2026-12-12 standard portal: aharrison boards -> quiet-period digest, never the instant approval email ----
{
  const fs = await import("node:fs");
  let adele = "";
  try { const t = fs.readFileSync(process.env.LISA_CODES || "/workspace/lisa-portals/codes.txt", "utf8"); const m = (t.split("[aharrison_client]")[1] || "").match(/code:\s*([a-f0-9]{32})/i); adele = m ? m[1] : ""; } catch {}
  const AD = "aharrison-aplus-adele";
  const quiet = (h) => { const k = [...h.env.REVIEWS.m.keys()].find((x) => /quiet:aharrison$/.test(x)); return k ? JSON.parse(h.env.REVIEWS.m.get(k)) : null; };
  { const h = harness();
    const r = await h.post(AD, board({ "aplus-desktop": { notes: [], approvals: appr("Adele", "v2") } }));
    ok(r.status === 401 && h.sent.length === 0, "aharrison: save without a personal code or owner session is refused (401), nothing sent", String(r.status)); }
  { const secret = "x".repeat(40); const h = harness({ CLIENT_SESSION_SECRET: secret });
    const tok = await signSessionToken(h.env, { r: "admin", n: "Michael", e: "m@example.invalid", sid: "s", exp: Date.now() + 60000 });
    const r = await h.post(AD, board({ "aplus-desktop": { notes: [], approvals: appr("Adele", "v2") } }), { Cookie: "aa_cl=" + tok });
    ok(r.status === 200 && r.json.ok === true, "aharrison: owner session save succeeds");
    ok(h.sent.length === 0 && !quiet(h), "aharrison: owner save sends no instant email and records no digest activity"); }
  if (!adele) { console.log("SKIP  aharrison client digest checks (Adele's code file not available)"); }
  else {
    const H = { "X-Review-Code": adele };
    const h = harness();
    await h.post(AD, board({ "aplus-desktop": { notes: [], approvals: {} } }), H);
    const r = await h.post(AD, board({ "aplus-desktop": { notes: [], approvals: appr("Adele", "v2") } }), H);
    const q = quiet(h);
    ok(r.status === 200 && r.json.ok === true, "aharrison: client approval save succeeds");
    ok(h.sent.length === 0, "aharrison: client approval sends no instant email", String(h.sent.length));
    ok(q && q.events.some((e) => e.kind === "approval" && e.doc === AD && e.item === "aplus-desktop" && e.name === "Adele"), "aharrison: client approval is recorded for the 30-minute digest");
    ok(![...h.env.REVIEWS.m.keys()].some((k) => k.startsWith("notify:appr:")), "aharrison: no instant-email dedupe keys written");
    await h.post(AD, board({ "aplus-desktop": { notes: [{ id: "n9", name: "Adele", text: "note" }], approvals: appr("Adele", "v2") } }), H);
    const q2 = quiet(h);
    ok(h.sent.length === 0 && q2.events.some((e) => e.kind === "comment" && e.text === "note"), "aharrison: client comment sends no instant email and is recorded for the digest");
    const hp = harness({ CF_PAGES_BRANCH: "aharrison-portal-v2" });
    await hp.post(AD, board({ "aplus-desktop": { notes: [], approvals: appr("Adele", "v2") } }), H);
    ok(hp.sent.length === 0 && [...hp.env.REVIEWS.m.keys()].some((k) => k.startsWith("preview:") && /quiet:aharrison$/.test(k)) && ![...hp.env.REVIEWS.m.keys()].some((k) => k === "quiet:aharrison"), "aharrison: preview deploy records digest activity under preview: only");
  }
}
console.log(failed ? `\n${failed} FAILED` : "\nALL PASSED");
process.exit(failed ? 1 : 0);