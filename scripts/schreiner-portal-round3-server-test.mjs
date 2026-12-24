// Server tests for the round-3 pass (mock KV, test-only codes; never touches live KV).
//   node scripts/schreiner-portal-round3-server-test.mjs      (run from the worktree root; mock KV, test-only codes)
import { onRequest } from "../functions/api/review.js";
import { onRequest as flagsRequest } from "../functions/api/flags.js";
import { onRequest as draftGate } from "../functions/thrivingincollege/review/intake-41ea092747/_middleware.js";
import { REVIEWERS } from "../functions/_lib/reviewers.js";
import { run, compose } from "../workers/portal-quiet-notify/index.js";
import { createHash } from "node:crypto";
import { execSync } from "node:child_process";
import { existsSync } from "node:fs";
import { onRequest as reachGate } from "../functions/thrivingincollege/review/reach-752cdf956f/_middleware.js";
import { onRequest as thrivingGuard } from "../functions/thrivingincollege/_middleware.js";
import { onRequest as thriveprojectGuard } from "../functions/thriveproject/_middleware.js";
import { onRequest as scriptsGuard } from "../functions/scripts/_middleware.js";
import { onRequest as workersGuard } from "../functions/workers/_middleware.js";
import { onRequest as napsterGate } from "../functions/internal/napster-prep-0731/_middleware.js";
import { onRequest as realestateGate } from "../functions/reports/realestate-pricing/_middleware.js";
import { onRequest as harrisonReviewGate } from "../functions/clients/harrison/intake/review/_middleware.js";
import { onRequest as paperworkGate } from "../functions/clients/anawrocki/paperwork/_middleware.js";
import { onRequest as dotfileGuard } from "../functions/.gitignore.js";
import { onRequest as intakeDocs } from "../functions/api/intake-docs.js";
import { isBlocked } from "../functions/_lib/thriving-guard.js";
import { onRequest as rootMw } from "../functions/_middleware.js";

const h = (c) => createHash("sha256").update(c).digest("hex");
const L = "a".repeat(32), S = "b".repeat(32), M = "c".repeat(32), X = "d".repeat(32);
REVIEWERS[h(L)] = { site: "schreiner", role: "client", name: "Laurie" };
REVIEWERS[h(S)] = { site: ["aharrison", "schreiner"], role: "staff", name: "Stephanie" };
REVIEWERS[h(M)] = { site: "*", role: "owner", name: "Michael" };
REVIEWERS[h(X)] = { site: "aharrison", role: "client", name: "Adele" };

let ok = 0, bad = 0; const t = (n, c, extra) => { c ? ok++ : bad++; console.log((c ? "PASS " : "FAIL ") + n + (extra !== undefined && !c ? "  -- " + JSON.stringify(extra) : "")); };

function makeKV() {
  const kv = new Map();
  return { kv, REVIEWS: {
    get: async (k) => kv.get(k) ?? null,
    put: async (k, v) => kv.set(k, v),
    delete: async (k) => kv.delete(k),
    list: async ({ prefix }) => ({ keys: [...kv.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }),
  } };
}
const waits = [];
async function review(env, method, doc, { code, body, q = "" } = {}) {
  const headers = { "Content-Type": "application/json" }; if (code) headers["X-Review-Code"] = code;
  const r = await onRequest({ env, request: new Request("https://avataragency.ai/api/review?doc=" + doc + q, { method, headers, body: body ? JSON.stringify(body) : undefined }), waitUntil(p) { waits.push(p); } });
  await Promise.all(waits.splice(0));
  return [r.status, await r.json()];
}

// ---------------- answers board ----------------
{
  const { kv, REVIEWS } = makeKV(); const env = { REVIEWS, CF_PAGES_BRANCH: "main" };
  let [s, j] = await review(env, "GET", "schreiner-history", { code: L, q: "&me=1" }); t("me=1: Laurie gets answers:true and answersEdit:true", j.answers === true && j.answersEdit === true);
  for (const [who, code] of [["owner", M], ["staff", S]]) {
    [s, j] = await review(env, "GET", "schreiner-history", { code, q: "&me=1" }); t("me=1: " + who + " gets answers:true (read) but not answersEdit", j.answers === true && j.answersEdit !== true, j);
  }
  for (const [who, code] of [["anonymous", undefined], ["other portal", X]]) {
    [s, j] = await review(env, "GET", "schreiner-history", { code, q: "&me=1" }); t("me=1: " + who + " does not get answers:true", j.answers !== true);
  }
  [s, j] = await review(env, "GET", "schreiner-history", { code: L, q: "&me=1" }); t("me=1: Laurie gets the draft address", typeof j.draft === "string" && j.draft.includes("intake-41ea092747"));
  [s, j] = await review(env, "GET", "schreiner-history", { code: S, q: "&me=1" }); t("me=1: staff gets no draft address", j.draft === undefined);
  [s, j] = await review(env, "GET", "schreiner-history", { q: "&me=1" }); t("me=1: anonymous gets no draft address", j.draft === undefined);
  [s, j] = await review(env, "GET", "schreiner-history", { code: M, q: "&me=1" }); t("me=1: owner gets the draft address", typeof j.draft === "string");

  const SECRET = "Laurie private answer text 12345";
  [s] = await review(env, "POST", "schreiner-answers", { code: L, body: { items: { "soi-1": { text: SECRET }, "res-2": { text: "x".repeat(25000) }, "bogus": { text: "drop me" } } } });
  t("Laurie can save answers", s === 200, s);
  const saved = JSON.parse(kv.get("review:schreiner-answers"));
  t("answers stored; unknown keys dropped; 25k answer cut at the 1,000-character sanity limit", saved.items["soi-1"].text === SECRET && saved.items["res-2"].text.length === 1000 && !saved.items.bogus);
  [s] = await review(env, "POST", "schreiner-answers", { code: L, body: { items: { "soi-1": { text: SECRET }, "soi-2": { text: "second" } } } });
  const saved2 = JSON.parse(kv.get("review:schreiner-answers"));
  t("a later save that leaves a key out keeps the saved answer", saved2.items["res-2"].text.length === 1000 && saved2.items["soi-2"].text === "second");
  [s] = await review(env, "POST", "schreiner-answers", { code: L, body: { items: { "soi-3": { text: "y".repeat(1000) }, "soi-4": { text: "z".repeat(1000) } } } });
  t("answers of 1,000 characters are kept whole", s === 200 && JSON.parse(kv.get("review:schreiner-answers")).items["soi-3"].text.length === 1000, s);
  [s, j] = await review(env, "GET", "schreiner-answers", { code: L });
  t("Laurie reads her answers back (round trip)", s === 200 && j.items["soi-1"].text === SECRET && j.items["soi-2"].text === "second");
  for (const [who, code] of [["owner", M], ["staff", S]]) {
    [s, j] = await review(env, "GET", "schreiner-answers", { code });
    t(who + " GET on the answers board returns Laurie's text (read-only view)", s === 200 && j.items && j.items["soi-1"].text === SECRET, j);
  }
  for (const [who, code] of [["anonymous", undefined], ["other portal code", X]]) {
    [s, j] = await review(env, "GET", "schreiner-answers", { code });
    t(who + " GET on the answers board gets no contents (401)", s === 401 && !j.items && JSON.stringify(j).indexOf(SECRET) === -1, j);
  }
  for (const [who, code, want] of [["owner", M, 403], ["staff", S, 403], ["anonymous", undefined, 401], ["other portal code", X, 401]]) {
    [s] = await review(env, "POST", "schreiner-answers", { code, body: { items: { "soi-1": { text: "tamper" } } } });
    t(who + " POST on the answers board is refused (" + want + ")", s === want, s);
  }
  t("refused writes left Laurie's answers unchanged", JSON.parse(kv.get("review:schreiner-answers")).items["soi-1"].text === SECRET);

  // owner-only questions board
  [s] = await review(env, "POST", "schreiner-questions", { code: L, body: { items: { soi: { answered: true } } } }); t("Laurie cannot write schreiner-questions (403)", s === 403, s);
  [s] = await review(env, "POST", "schreiner-questions", { code: S, body: { items: { soi: { answered: true } } } }); t("staff cannot write schreiner-questions (403)", s === 403, s);
  [s] = await review(env, "POST", "schreiner-questions", { body: { items: { soi: { answered: true } } } }); t("anonymous cannot write schreiner-questions (401)", s === 401, s);
  [s] = await review(env, "POST", "schreiner-questions", { code: M, body: { items: { soi: { answered: true } } } }); t("owner can write schreiner-questions", s === 200, s);
  [s, j] = await review(env, "GET", "schreiner-questions", { code: L }); t("schreiner-questions stays readable for Laurie (flags only)", j.items.soi.answered === true);

  // digest record holds labels only
  const q = JSON.parse(kv.get("quiet:schreiner"));
  const dump = JSON.stringify(q);
  t("quiet record has one answers event with question labels", q.events.filter((e) => e.kind === "answers").length === 1 && q.events.find((e) => e.kind === "answers").questions.includes("Smart Order Intake, question 1"));
  t("quiet record holds no answer text", !dump.includes(SECRET) && !dump.includes("second") && !dump.includes("yyyy"));
}

// ---------------- quiet period, email and Ava flag (fake clock) ----------------
{
  const { kv, REVIEWS } = makeKV(); const env = { REVIEWS, CF_PAGES_BRANCH: "main", RESEND_API_KEY: "x" };
  const A1 = "SECRET-ANSWER-ONE", A2 = "SECRET-ANSWER-TWO";
  await review(env, "POST", "schreiner-answers", { code: L, body: { items: { "soi-1": { text: A1 } } } });
  let last = Date.parse(JSON.parse(kv.get("quiet:schreiner")).lastAt);
  await review(env, "POST", "schreiner-answers", { code: L, body: { items: { "soi-1": { text: A1 }, "res-1": { text: A2 } } } });
  const rec = JSON.parse(kv.get("quiet:schreiner"));
  t("typing: repeated saves coalesce into one answers event", rec.events.filter((e) => e.kind === "answers").length === 1 && rec.events[0].count === 2);
  t("the event lists both changed questions by label", rec.events[0].questions.length === 2 && rec.events[0].questions.includes("Researcher workflow, question 1"), rec.events[0].questions);
  last = Date.parse(rec.lastAt);
  const sent = []; const f = async (u, o) => { sent.push(JSON.parse(o.body)); return { ok: true, status: 200 }; };
  const flagKeys = () => [...kv.keys()].filter((k) => k.startsWith("flags:ava:"));
  await run(env, last + 5 * 60000, f); t("no email and no flag while Laurie is typing / 5 min after", sent.length === 0 && flagKeys().length === 0);
  await run(env, last + 29 * 60000, f); t("no email and no flag at 29 minutes", sent.length === 0 && flagKeys().length === 0);
  await run(env, last + 30 * 60000 + 1000, f);
  t("one email at 30 minutes", sent.length === 1, sent.length);
  t("flag written at the same moment as the email", flagKeys().length === 1, flagKeys());
  const mail = sent[0];
  t("email keeps the sender 'AvatarAgency Review <studio@avataragency.ai>'", mail.from === "AvatarAgency Review <studio@avataragency.ai>", mail.from);
  t("email keeps the subject pattern 'The Thriving Project: N update(s) from Laurie'", /^The Thriving Project: 1 update from Laurie$/.test(mail.subject), mail.subject);
  t("email names the questions by label and says answers were submitted or updated", /submitted or updated answers/.test(mail.text) && /Smart Order Intake, question 1/.test(mail.text) && /Researcher workflow, question 1/.test(mail.text));
  t("email contains no answer text", !JSON.stringify(mail).includes(A1) && !JSON.stringify(mail).includes(A2));
  const flag = JSON.parse(kv.get(flagKeys()[0]));
  t("flag shape {client, event, questions, at, seen:false}", flag.client === "schreiner" && flag.event === "answers-updated" && flag.seen === false && flag.questions.length === 2 && typeof flag.at === "string", flag);
  t("flag contains no answer text", !JSON.stringify(flag).includes(A1) && !JSON.stringify(flag).includes(A2));
  await run(env, last + 90 * 60000, f); t("no second email or flag for the same quiet burst", sent.length === 1 && flagKeys().length === 1);
  // new burst
  await review(env, "POST", "schreiner-answers", { code: L, body: { items: { "soi-1": { text: A1 + " edited" } } } });
  const last2 = Date.parse(JSON.parse(kv.get("quiet:schreiner")).lastAt);
  await run(env, last2 + 29 * 60000, f); t("new burst: nothing at 29 minutes", sent.length === 1 && flagKeys().length === 1);
  await run(env, last2 + 31 * 60000, f); t("new burst: one more email and one more flag after 30 minutes", sent.length === 2 && flagKeys().length === 2);
  t("new burst email names only the question changed in that burst", /Smart Order Intake, question 1/.test(sent[1].text) && !/Researcher workflow/.test(sent[1].text));
  // a digest without answers writes no flag
  await review(env, "POST", "schreiner-phase2-menu", { code: L, body: { items: { a: { checked: true } } } });
  const last3 = Date.parse(JSON.parse(kv.get("quiet:schreiner")).lastAt);
  await run(env, last3 + 31 * 60000, f); t("a digest with no answers sends its email but writes no flag", sent.length === 3 && flagKeys().length === 2);
  // preview
  kv.set("preview:quiet:schreiner", JSON.stringify({ events: [{ kind: "answers", doc: "schreiner-answers", name: "Laurie", questions: ["Smart Order Intake, question 1"], at: "2000-01-01T00:00:00Z" }], lastAt: "2000-01-01T00:00:00Z" }));
  await run(env, Date.now(), f); t("preview keys never emailed and never flagged", sent.length === 3 && flagKeys().length === 2);
}

// ---------------- flags endpoint ----------------
{
  const { kv, REVIEWS } = makeKV(); const env = { REVIEWS, CF_PAGES_BRANCH: "main", AVA_FLAG_KEY: "k".repeat(40) };
  kv.set("flags:ava:schreiner-answers:2026-12-12T20:00:00.000Z", JSON.stringify({ client: "schreiner", event: "answers-updated", questions: ["Smart Order Intake, question 1"], at: "2026-12-12T20:00:00.000Z", seen: false }));
  async function fl(method, { code, key, body, q = "" } = {}) {
    const headers = { "Content-Type": "application/json" }; if (code) headers["X-Review-Code"] = code; if (key) headers["X-Ava-Flag-Key"] = key;
    const r = await flagsRequest({ env, request: new Request("https://avataragency.ai/api/flags?for=ava" + q, { method, headers, body: body ? JSON.stringify(body) : undefined }) });
    let j = null; try { j = await r.json(); } catch {}
    return [r.status, j];
  }
  let [s, j] = await fl("GET"); t("flags: no auth -> 401", s === 401, s);
  [s] = await fl("GET", { code: L }); t("flags: Laurie's code -> 401", s === 401, s);
  [s] = await fl("GET", { code: S }); t("flags: staff code -> 401", s === 401, s);
  [s] = await fl("GET", { key: "wrong" + "k".repeat(35) }); t("flags: wrong AVA key -> 401", s === 401, s);
  [s, j] = await fl("GET", { code: M }); t("flags: owner code reads the flag", s === 200 && j.flags.length === 1 && j.flags[0].questions[0] === "Smart Order Intake, question 1", j);
  [s, j] = await fl("GET", { key: "k".repeat(40) }); t("flags: AVA_FLAG_KEY header reads the flag", s === 200 && j.flags.length === 1);
  const before = kv.size;
  [s, j] = await fl("POST", { code: M, body: { key: "flags:ava:schreiner-answers:2026-12-12T20:00:00.000Z", seen: true } });
  t("flags: owner can mark a flag seen", s === 200 && j.seen === true, s);
  [s, j] = await fl("GET", { code: M }); t("flags: seen flags are hidden unless all=1", j.flags.length === 0);
  [s, j] = await fl("GET", { code: M, q: "&all=1" }); t("flags: all=1 shows seen flags", j.flags.length === 1 && j.flags[0].seen === true);
  [s] = await fl("POST", { code: L, body: { key: "flags:ava:schreiner-answers:2026-12-12T20:00:00.000Z" } }); t("flags: Laurie cannot mark seen (401)", s === 401);
  const noKey = { REVIEWS, CF_PAGES_BRANCH: "main" };
  const r = await flagsRequest({ env: noKey, request: new Request("https://avataragency.ai/api/flags?for=ava", { headers: { "X-Ava-Flag-Key": "" } }) });
  t("flags: with no AVA_FLAG_KEY secret set, an empty header is not accepted", r.status === 401, r.status);
  const pv = { REVIEWS, CF_PAGES_BRANCH: "schreiner-portal-v2" };
  kv.set("preview:flags:ava:schreiner-answers:2026-12-12T21:00:00.000Z", JSON.stringify({ client: "schreiner", event: "answers-updated", questions: [], at: "2026-12-12T21:00:00.000Z", seen: false }));
  const rp = await flagsRequest({ env: pv, request: new Request("https://x/api/flags?for=ava", { headers: { "X-Review-Code": M } }) });
  const jp = await rp.json(); t("flags: on a preview the endpoint reads preview: keys only", jp.flags.length === 1 && jp.flags[0].at.startsWith("2026-12-12T21"), jp);
}

// ---------------- draft gate ----------------
{
  const gate = async (url, { cookie, code } = {}) => {
    const headers = {}; if (cookie) headers.Cookie = cookie;
    const res = await draftGate({ request: new Request(url, { headers }), env: {}, next: async () => new Response("<html>DRAFT</html>", { headers: { "Content-Type": "text/html" } }) });
    return res;
  };
  const base = "https://avataragency.ai/thrivingincollege/review/intake-41ea092747/";
  let r = await gate(base); t("draft: anonymous -> 404", r.status === 404 && !(await r.text()).includes("DRAFT"));
  r = await gate(base + "?review=" + S); t("draft: staff code -> 302 (Michael 2026-12-23)", r.status === 302);
  r = await gate(base + "?review=" + X); t("draft: other portal code -> 404", r.status === 404);
  r = await gate(base + "?review=" + "e".repeat(32)); t("draft: unknown code -> 404", r.status === 404);
  r = await gate(base, { cookie: "aa_rv_schreiner_draft=" + S }); t("draft: staff cookie -> served", r.status === 200);
  r = await gate(base + "?review=" + L); t("draft: Laurie's code -> 302 to the clean address, HttpOnly cookie set", r.status === 302 && r.headers.get("Location") === "/thrivingincollege/review/intake-41ea092747/" && /aa_rv_schreiner_draft=/.test(r.headers.get("Set-Cookie")) && /HttpOnly/.test(r.headers.get("Set-Cookie")), [r.status, r.headers.get("Location")]);
  r = await gate(base, { cookie: "aa_rv_schreiner_draft=" + L }); t("draft: Laurie cookie -> draft served, no-store", r.status === 200 && (await r.text()).includes("DRAFT") && /no-store/.test(r.headers.get("Cache-Control")));
  r = await gate(base + "?review=" + M); t("draft: owner code -> 302", r.status === 302);
  r = await gate(base, { cookie: "aa_rv_schreiner_draft=" + M }); t("draft: owner cookie -> served", r.status === 200);
  r = await draftGate({ request: new Request(base, { method: "POST" }), env: {}, next: async () => new Response("x") }); t("draft: POST -> 405", r.status === 405);
}

// ---------------- R3-1: nothing private is served under another address (Michael 2026-12-12) ----------------
{
  const NEXT = async () => new Response("<html>PAGE</html>", { headers: { "Content-Type": "text/html" } });
  const call = async (fn, url, { cookie, env = {} } = {}) => { const headers = {}; if (cookie) headers.Cookie = cookie; return fn({ request: new Request(url, { headers }), env, next: NEXT }); };
  const A = "https://avataragency.ai";
  // the reach page: owner and Laurie only
  const reach = A + "/thrivingincollege/review/reach-752cdf956f/";
  let r = await call(reachGate, reach); t("reach: anonymous -> 404", r.status === 404 && !(await r.text()).includes("PAGE"));
  for (const [who, c] of [["staff", S], ["other portal", X], ["unknown", "e".repeat(32)]]) { r = await call(reachGate, reach + "?review=" + c); t("reach: " + who + " code -> 404", r.status === 404); }
  r = await call(reachGate, reach + "?review=" + L); t("reach: Laurie's code -> 302, cookie scoped to the reach folder", r.status === 302 && /aa_rv_schreiner_reach=[a-f0-9]{32}; Path=\/thrivingincollege\/review\/reach-752cdf956f;/.test(r.headers.get("Set-Cookie") || "") && !/review=/.test(r.headers.get("Location")));
  r = await call(reachGate, reach, { cookie: "aa_rv_schreiner_reach=" + L }); t("reach: Laurie's cookie -> served, no-store", r.status === 200 && /no-store/.test(r.headers.get("Cache-Control")));
  r = await call(reachGate, reach, { cookie: "aa_rv_schreiner_reach=" + M }); t("reach: owner cookie -> served", r.status === 200);
  r = await call(reachGate, reach, { cookie: "aa_rv_schreiner_reach=" + S }); t("reach: staff cookie -> 404", r.status === 404);
  r = await call(reachGate, reach, { cookie: "aa_rv_schreiner_draft=" + L }); t("reach: the intake draft's cookie does not open it", r.status === 404);
  // everything under /thrivingincollege/
  const blocked = ["/thrivingincollege/_src/", "/thrivingincollege/_src/pages/review/intake-41ea092747/", "/thrivingincollege/_src/pages/review/reach-752cdf956f/index.html", "/thrivingincollege/_src/original-site/README.md",
    "/thrivingincollege/_src/functions/api/checkout.js", "/thrivingincollege/_src/data/prices.json", "/thrivingincollege/%5Fsrc/pages/", "/thrivingincollege/%255Fsrc/pages/", "/thrivingincollege//_src/x", "/thrivingincollege/_SRC/x",
    "/thrivingincollege/build.js", "/thrivingincollege/sync-prices.js", "/thrivingincollege/check-served.js", "/thrivingincollege/strip-comments.js", "/thrivingincollege/review/", "/thrivingincollege/review", "/thrivingincollege/review/other-slug/",
    "/thrivingincollege/review/intake-41ea092747x/", "/thrivingincollege/review//intake-41ea092747/", "/thrivingincollege/review/INTAKE-41ea092747/", "/thrivingincollege/review/intake-41ea092747%2Findex.html", "/thrivingincollege/review/%69ntake-41ea092747/", "/thrivingincollege/review/reach-752cdf956f%2f"];
  for (const p of blocked) { r = await call(thrivingGuard, A + p); t("thrivingincollege guard: " + p + " -> 404", r.status === 404 && !(await r.text()).includes("PAGE")); }
  const open = ["/thrivingincollege/", "/thrivingincollege", "/thrivingincollege/instruments/", "/thrivingincollege/store/", "/thrivingincollege/css/site.css", "/thrivingincollege/assets/x.webp", "/thrivingincollege/api/checkout", "/thrivingincollege/files/permissions-request.pdf",
    "/thrivingincollege/review/intake-41ea092747/", "/thrivingincollege/review/intake-41ea092747", "/thrivingincollege/review/reach-752cdf956f/", "/thrivingincollege/review/reach-752cdf956f/index.html", "/thrivingincollege/llms.txt", "/thrivingincollege/robots.txt"];
  for (const p of open) { r = await call(thrivingGuard, A + p); t("thrivingincollege guard passes " + p + " on to its own handler", r.status === 200); }
  t("isBlocked: undecodable path is blocked", isBlocked("/thrivingincollege/%E0%A4%A") === true);
  // thriveproject source folder, code folders, dotfiles
  for (const p of ["/thriveproject/_src/", "/thriveproject/_src/README.md", "/thriveproject/_src/build.js", "/thriveproject/%5Fsrc/assets/frames/000.webp"]) { r = await call(thriveprojectGuard, A + p); t("thriveproject guard: " + p + " -> 404", r.status === 404); }
  for (const p of ["/thriveproject/", "/thriveproject/index.html", "/thriveproject/assets/frames/000.webp"]) { r = await call(thriveprojectGuard, A + p); t("thriveproject guard passes " + p, r.status === 200); }
  for (const [n, fn, p] of [["scripts", scriptsGuard, "/scripts/serve.js"], ["scripts", scriptsGuard, "/scripts/lisa-portals-preview-test.mjs"], ["workers", workersGuard, "/workers/portal-quiet-notify/index.js"], ["dotfile", dotfileGuard, "/.gitignore"]]) {
    r = await call(fn, A + p); t(n + " deny: " + p + " -> 404", r.status === 404 && !(await r.text()).includes("PAGE"));
  }
  // owner-only internal pages
  const owned = [["napster prep", napsterGate, "/internal/napster-prep-0731/", "aa_rv_owner_napster"], ["real-estate pricing", realestateGate, "/reports/realestate-pricing/", "aa_rv_owner_realestate"], ["Harrison intake review", harrisonReviewGate, "/clients/harrison/intake/review", "aa_rv_owner_harrison_review"], ["anawrocki paperwork", paperworkGate, "/clients/anawrocki/paperwork/", "aa_rv_owner_anawrocki_paperwork"]];
  for (const [n, fn, p, ck] of owned) {
    r = await call(fn, A + p); t(n + ": anonymous -> 404", r.status === 404 && !(await r.text()).includes("PAGE"));
    for (const [who, c] of [["Laurie", L], ["staff", S], ["other portal", X], ["unknown", "e".repeat(32)]]) { r = await call(fn, A + p + "?review=" + c); t(n + ": " + who + " code -> 404", r.status === 404); }
    r = await call(fn, A + p + "?review=" + M); t(n + ": owner code -> 302 to the clean address with a cookie", r.status === 302 && !/review=/.test(r.headers.get("Location")) && new RegExp(ck + "=[a-f0-9]{32}; Path=" + p.replace(/\/$/, "")).test(r.headers.get("Set-Cookie") || ""));
    r = await call(fn, A + p, { cookie: ck + "=" + M }); t(n + ": owner cookie -> served, no-store", r.status === 200 && /no-store/.test(r.headers.get("Cache-Control")));
    r = await call(fn, A + p, { cookie: ck + "=" + L }); t(n + ": Laurie's cookie -> 404", r.status === 404);
  }
  // every tracked dotfile has a deny route (the repo root is the deployed folder)
  let tracked = [];
  try { tracked = execSync("git ls-files", { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }).split("\n").filter(Boolean); } catch (e) { tracked = []; }
  const dots = tracked.filter((f) => f.split("/").some((seg) => seg.startsWith(".")) && !f.startsWith("functions/") && !f.startsWith("workers/") && !f.startsWith("scripts/"));
  t("tracked dotfiles found (the check is real)", dots.length >= 2, dots);
  for (const f of dots) t("dotfile " + f + " has a deny route in functions/", existsSync("functions/" + f + ".js"), "functions/" + f + ".js");
}

// ---------------- /api/intake-docs: the list of file names needs the key or the owner ----------------
{
  const { kv, REVIEWS } = makeKV(); const env = { REVIEWS, DOCS_KEY: "k".repeat(24) };
  kv.set("docsidx:harrison", JSON.stringify([{ key: "1-a.pdf", fn: "Contract draft.pdf", type: "application/pdf", size: 10, ts: 1 }])); kv.set("docs:harrison:1-a.pdf", btoa("hello"));
  const get = async (q, { code, cookie, key } = {}) => { const headers = {}; if (code) headers["X-Review-Code"] = code; if (key) headers["X-Docs-Key"] = key; if (cookie) headers.Cookie = cookie; const r = await intakeDocs({ env, request: new Request("https://avataragency.ai/api/intake-docs?" + q, { headers }) }); return [r.status, await r.text()]; };
  let [s, b] = await get("c=harrison"); t("intake-docs: anonymous list -> 401, no file names", s === 401 && !b.includes("Contract"), s);
  [s, b] = await get("c=harrison&k=wrong"); t("intake-docs: wrong key -> 401", s === 401 && !b.includes("Contract"));
  [s, b] = await get("c=harrison", { code: L }); t("intake-docs: Laurie's code (not the owner) -> 401", s === 401);
  [s, b] = await get("c=harrison", { code: S }); t("intake-docs: staff code -> 401", s === 401);
  [s, b] = await get("c=harrison&k=" + env.DOCS_KEY); t("intake-docs: the key -> list", s === 200 && b.includes("Contract draft.pdf"));
  [s, b] = await get("c=harrison", { key: env.DOCS_KEY }); t("intake-docs: the key as a header -> list", s === 200);
  [s, b] = await get("c=harrison", { code: M }); t("intake-docs: owner code -> list", s === 200 && b.includes("Contract draft.pdf"));
  [s, b] = await get("c=harrison&get=1-a.pdf"); t("intake-docs: anonymous download -> 403", s === 403);
  [s, b] = await get("c=harrison&get=1-a.pdf&k=" + env.DOCS_KEY); t("intake-docs: key download works", s === 200 && b === "hello");
  [s, b] = await get("c=harrison&get=1-a.pdf", { code: M }); t("intake-docs: owner download works", s === 200);
  const noKeyEnv = { REVIEWS }; const r2 = await intakeDocs({ env: noKeyEnv, request: new Request("https://avataragency.ai/api/intake-docs?c=harrison&k=") }); t("intake-docs: with no DOCS_KEY configured an empty key does not open it", r2.status === 401);
  const up = await intakeDocs({ env, request: new Request("https://avataragency.ai/api/intake-docs?c=harrison", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ files: [{ fn: "new.pdf", type: "application/pdf", data: btoa("x") }] }) }) });
  t("intake-docs: the client can still upload (POST stays open)", up.status === 200);
  [s, b] = await get("c=harrison&k=" + env.DOCS_KEY); t("intake-docs: the upload shows up for the key holder", b.includes("new.pdf"));
}

// ---------------- digest: answers that arrive while the email is going out keep only their own labels (N-R3-8) + emoji cap (N-R3-6) ----------------
{
  const { kv, REVIEWS } = makeKV(); const env = { REVIEWS, CF_PAGES_BRANCH: "main", RESEND_API_KEY: "test" };
  const long = "x".repeat(999) + "\u{1F600}";
  let [s2, j2] = await review(env, "POST", "schreiner-answers", { code: L, body: { items: { "soi-1": { text: long } } } });
  const stored = JSON.parse(kv.get("review:schreiner-answers")).items["soi-1"].text;
  t("answers: a 1000-unit cut never leaves half an emoji", s2 === 200 && stored.length === 999 && !/[\uD800-\uDBFF]$/.test(stored), stored.length);
  const qk = "quiet:schreiner"; const rec = JSON.parse(kv.get(qk) || "{}");
  t("quiet record: answers event carries a per-question time and no text", rec.events && rec.events[0].qat && !JSON.stringify(rec).includes("xxxx"), rec.events);
  const sentAt = Date.parse(rec.lastAt) + 31 * 60000;
  let mailed = [];
  const q1 = "Smart Order Intake, question 1", q2 = "Smart Order Intake, question 2", newAt = new Date(sentAt + 5).toISOString();
  const fakeFetch = async (_u, init) => {   // Laurie saves question 2 while the email is being sent
    mailed.push(JSON.parse(init.body));
    const e = JSON.parse(kv.get(qk)); const ev = e.events[0];
    ev.questions = [q1, q2]; ev.qat = { ...ev.qat, [q2]: newAt }; ev.at = newAt; e.lastAt = newAt; kv.set(qk, JSON.stringify(e));
    return { ok: true, status: 200 };
  };
  await run({ ...env, QUIET_MINUTES: "30" }, sentAt, fakeFetch);
  t("digest: one email went out", mailed.length === 1);
  const left = JSON.parse(kv.get(qk) || "null");
  t("digest: an answer saved during the send is kept for the next one, with only its own label", left && left.events.length === 1 && JSON.stringify(left.events[0].questions) === JSON.stringify([q2]), left && left.events[0].questions);
}

// ---------------- M2: the boards of an identity portal need a valid reviewer; root middleware collapses repeated slashes ----------------
{
  const { kv, REVIEWS } = makeKV(); const env = { REVIEWS, CF_PAGES_BRANCH: "main" };
  let [s, j] = await review(env, "POST", "schreiner-history", { code: L, body: { items: { v1: { notes: [{ text: "board note one", at: 1 }], approvals: [] } } } });
  t("M2 setup: Laurie saves a comment on the portal board", s === 200, [s, j]);
  [s, j] = await review(env, "GET", "schreiner-history", {});
  t("M2: anonymous GET of the portal board is 401 with no comments", s === 401 && JSON.stringify(j).indexOf("board note one") === -1, [s, j]);
  for (const doc of ["schreiner-history", "schreiner-phase2-menu", "schreiner-questions", "schreiner-history-legacy", "schreiner-history-intake"]) {
    [s, j] = await review(env, "GET", doc, {});
    t("M2: anonymous GET of " + doc + " is 401", s === 401 && !j.items, s);
    [s, j] = await review(env, "GET", doc, { code: "e".repeat(32) });
    t("M2: an unknown code on " + doc + " is 401", s === 401 && !j.items, s);
    [s, j] = await review(env, "GET", doc, { code: X });
    t("M2: another portal's client code on " + doc + " is 401", s === 401 && !j.items, s);
  }
  for (const [who, code] of [["Laurie (client)", L], ["Stephanie (staff)", S], ["Michael (owner)", M]]) {
    [s, j] = await review(env, "GET", "schreiner-history", { code });
    t("M2: " + who + " still reads the portal board", s === 200 && JSON.stringify(j).indexOf("board note one") > -1, [s, j]);
    [s, j] = await review(env, "GET", "schreiner-phase2-menu", { code });
    t("M2: " + who + " still opens the PHASE 2 board (200)", s === 200, s);
  }
  const me = await onRequest({ env, request: new Request("https://avataragency.ai/api/review?doc=schreiner-history&me=1"), waitUntil() {} });
  t("M2: ?me=1 still answers a visitor without a code (so the portal can show its sign-in note)", me.status === 200 && (await me.json()).me === null);
  const pubGet = await onRequest({ env, request: new Request("https://avataragency.ai/api/review?doc=aharrison-test"), waitUntil() {} });
  t("M2: a board that is not an identity portal behaves as before (200)", pubGet.status === 200, pubGet.status);

  const nxt = () => { let called = false; return { next: async () => { called = true; return new Response("next"); }, get called() { return called; } }; };
  for (const [u, want] of [
    ["https://x.dev//clients/schreiner/", "/clients/schreiner/"],
    ["https://x.dev///thrivingincollege/_src/original-site/a.txt?x=1", "/thrivingincollege/_src/original-site/a.txt?x=1"],
    ["https://x.dev/thrivingincollege//review///reach-752cdf956f/", "/thrivingincollege/review/reach-752cdf956f/"],
    ["https://x.dev//", "/"],
  ]) {
    const c = nxt(); const rsp = await rootMw({ request: new Request(u), next: c.next });
    t("root middleware: " + u.replace("https://x.dev", "") + " -> 301 " + want, rsp.status === 301 && rsp.headers.get("Location") === want && !c.called, [rsp.status, rsp.headers.get("Location")]);
  }
  const c2 = nxt(); const rsp2 = await rootMw({ request: new Request("https://x.dev/clients/schreiner/?review=" + "f".repeat(32)), next: c2.next });
  t("root middleware: a normal path passes straight on", c2.called && (await rsp2.text()) === "next");
  const c3 = nxt(); const rsp3 = await rootMw({ request: new Request("https://x.dev//api/review?doc=a", { method: "POST", body: "{}" }), next: c3.next });
  t("root middleware: a POST gets a 308 so the method and body are kept", rsp3.status === 308 && rsp3.headers.get("Location") === "/api/review?doc=a");
}
// ---------------- N1: percent-encoded letters must not skip the gates (Deming 2026-12-12) ----------------
{
  const call = async (path, method = "GET") => {
    let called = false;
    const rsp = await rootMw({ request: new Request("https://x.dev" + path, method === "GET" ? {} : { method, body: "{}" }), next: async () => { called = true; return new Response("next"); } });
    return { status: rsp.status, loc: rsp.headers.get("Location"), called };
  };
  const cases = [
    ["/%63lients/schreiner/", "/clients/schreiner/"],
    ["/c%6Cients/aharrison/", "/clients/aharrison/"],
    ["/%63%6c%69%65%6e%74%73/schreiner/", "/clients/schreiner/"],
    ["/%74hrivingincollege/review/intake-41ea092747/", "/thrivingincollege/review/intake-41ea092747/"],
    ["/thrivingincollege/%72eview/intake-41ea092747/", "/thrivingincollege/review/intake-41ea092747/"],
    ["/thrivingincollege/review/intake-41ea09274%37/", "/thrivingincollege/review/intake-41ea092747/"],
    ["/thrivingincollege/%5Fsrc/pages/", "/thrivingincollege/_src/pages/"],
    ["/thrivingincollege/%5fsrc/original-site/README.md", "/thrivingincollege/_src/original-site/README.md"],
    ["/thriveproject/%5Fsrc/build.js", "/thriveproject/_src/build.js"],
    ["/%73cripts/serve.js", "/scripts/serve.js"],
    ["/%2Egitignore", "/.gitignore"],
    ["/internal/%6Eapster-prep-0731/", "/internal/napster-prep-0731/"],
    ["/reports/%72ealestate-pricing/", "/reports/realestate-pricing/"],
    ["/clients/harrison/intake/%72eview", "/clients/harrison/intake/review"],
    ["/%61pi/review?doc=schreiner-history", "/api/review?doc=schreiner-history"],
    ["//%63lients//schreiner/", "/clients/schreiner/"],
    ["/%77ork/", "/work/"],
  ];
  for (const [p, want] of cases) {
    const x = await call(p);
    t("N1: " + p + " -> 301 " + want, x.status === 301 && x.loc === want && !x.called, x);
  }
  for (const p of ["/clients/schreiner/", "/clients/schreiner/?review=" + "f".repeat(32), "/api/review?doc=schreiner-history", "/thrivingincollege/files/permissions-request.pdf", "/x%20y", "/%C3%A9"]) {
    const x = await call(p);
    t("N1: " + p + " is left alone (no unreserved code, no double slash)", x.called && x.status === 200, x);
  }
  // N2 (Deming, 2026-12-12): an encoded slash is mapped to "/" and redirected; a leftover %25 (double encoding) is a 404.
  { const x = await call("/a%2Fb"); t("N2: /a%2Fb -> 301 /a/b", x.status === 301 && x.loc === "/a/b" && !x.called, x); }
  { const x = await call("/%2563lients/"); t("N2: /%2563lients/ -> 404 (leftover %25)", x.status === 404 && !x.called, x); }
  const post = await call("/%63lients/schreiner/", "POST");
  t("N1: a POST to an encoded path gets 308 to the plain path", post.status === 308 && post.loc === "/clients/schreiner/", post);
  const evil = await call("/%2F%2Fevil.example/");
  t("N1/N2: encoded slashes at the start become one slash on this site, never a scheme-relative redirect", evil.status === 301 && evil.loc === "/evil.example/", evil);
}

// ---------------- N2: encoded slashes (%2F, %5C) and backslashes must not skip the gates (Deming 2026-12-12) ----------------
{
  const call = async (path, method = "GET") => {
    let called = false;
    const rsp = await rootMw({ request: new Request("https://x.dev" + path, method === "GET" ? {} : { method, body: "{}" }), next: async () => { called = true; return new Response("next"); } });
    return { status: rsp.status, loc: rsp.headers.get("Location"), called };
  };
  const redirects = [
    // the slash right after the first folder
    ["/thrivingincollege%2F_src/redirects.txt", "/thrivingincollege/_src/redirects.txt"],
    ["/thrivingincollege%2f_src/redirects.txt", "/thrivingincollege/_src/redirects.txt"],
    ["/thrivingincollege%2Fbuild.js", "/thrivingincollege/build.js"],
    ["/thriveproject%2F_src/README.md", "/thriveproject/_src/README.md"],
    ["/scripts%2Flisa-policies-isolation-test.mjs", "/scripts/lisa-policies-isolation-test.mjs"],
    ["/workers%2Fportal-quiet-notify/index.js", "/workers/portal-quiet-notify/index.js"],
    ["/internal%2Fnapster-prep-0731/", "/internal/napster-prep-0731/"],
    ["/reports%2Frealestate-pricing/", "/reports/realestate-pricing/"],
    ["/clients%2Fharrison/intake/review", "/clients/harrison/intake/review"],
    ["/thrivingincollege%2Freview/intake-41ea092747/", "/thrivingincollege/review/intake-41ea092747/"],
    ["/thrivingincollege%2Freview/reach-752cdf956f/", "/thrivingincollege/review/reach-752cdf956f/"],
    // deeper positions
    ["/thrivingincollege/_src%2Fredirects.txt", "/thrivingincollege/_src/redirects.txt"],
    ["/thrivingincollege/review%2Fintake-41ea092747/", "/thrivingincollege/review/intake-41ea092747/"],
    ["/clients/harrison%2Fintake%2Freview", "/clients/harrison/intake/review"],
    ["/clients/harrison/intake%2Freview.html", "/clients/harrison/intake/review.html"],
    ["/workers/portal-quiet-notify%2Findex.js", "/workers/portal-quiet-notify/index.js"],
    // backslash spellings
    ["/internal%5Cnapster-prep-0731/", "/internal/napster-prep-0731/"],
    ["/internal%5cnapster-prep-0731/", "/internal/napster-prep-0731/"],
    ["/scripts%5Cserve.js", "/scripts/serve.js"],
    // mixed with // and with letter encodings
    ["/thrivingincollege%2F%2F_src/pages/", "/thrivingincollege/_src/pages/"],
    ["/thrivingincollege%2F/_src/pages/", "/thrivingincollege/_src/pages/"],
    ["//thrivingincollege%2F_src/pages/", "/thrivingincollege/_src/pages/"],
    ["/thrivingincollege//%2F_src/pages/", "/thrivingincollege/_src/pages/"],
    ["/%74hrivingincollege%2F%5Fsrc/pages/", "/thrivingincollege/_src/pages/"],
    ["/thrivingincollege%2F%5Fsrc/%70ages/", "/thrivingincollege/_src/pages/"],
    ["/%69nternal%2F%6Eapster-prep-0731/", "/internal/napster-prep-0731/"],
    ["/clients%2F%68arrison/intake/%72eview?x=1", "/clients/harrison/intake/review?x=1"],
    // the query is kept
    ["/internal%2Fnapster-prep-0731/?a=b", "/internal/napster-prep-0731/?a=b"],
  ];
  for (const [p, want] of redirects) {
    const x = await call(p);
    t("N2: " + p + " -> 301 " + want, x.status === 301 && x.loc === want && !x.called, x);
  }
  for (const p of ["/thrivingincollege%252F_src/redirects.txt", "/internal%252Fnapster-prep-0731/", "/scripts%255Cserve.js", "/thrivingincollege%25252F_src/", "/%252e%252e/", "/%2563lients/schreiner/"]) {
    const x = await call(p);
    t("N2: double-encoded " + p + " is 404", x.status === 404 && !x.called, x);
  }
  for (const p of ["/%2F%2Fevil.example/", "/%2f%2fevil.example/", "/%5Cevil.example/", "/%5C%5Cevil.example/", "//evil.example/", "/%2F%5Cevil.example/"]) {
    const x = await call(p);
    t("N2: " + p + " never redirects off this site", !x.called && x.loc && x.loc.startsWith("/") && !x.loc.startsWith("//") && !x.loc.includes("\\") && !/^\/[\\]/.test(x.loc), x);
  }
  const post = await call("/internal%2Fnapster-prep-0731/", "POST");
  t("N2: a POST to an encoded-slash path gets 308 to the plain path", post.status === 308 && post.loc === "/internal/napster-prep-0731/", post);
  for (const p of ["/clients/schreiner/", "/thrivingincollege/files/permissions-request.pdf", "/x%20y"]) {
    const x = await call(p);
    t("N2: plain " + p + " passes straight on", x.called && x.status === 200, x);
  }
}
// ---------------- anawrocki paperwork: encoded-slash, encoded-letter, // and double-encoded spellings reach the canonical path ----------------
{
  const call = async (path) => {
    let called = false;
    const rsp = await rootMw({ request: new Request("https://x.dev" + path), next: async () => { called = true; return new Response("next"); } });
    return { status: rsp.status, loc: rsp.headers.get("Location"), called };
  };
  const want = "/clients/anawrocki/paperwork/invoice-AA2026090401.pdf";
  for (const p of ["/clients%2Fanawrocki/paperwork/invoice-AA2026090401.pdf", "/clients/anawrocki%2Fpaperwork/invoice-AA2026090401.pdf", "/clients/anawrocki/paperwork%2Finvoice-AA2026090401.pdf",
                   "/clients%2f%61nawrocki%2Fpaperwork/invoice-AA2026090401.pdf", "/clients%5Canawrocki%5Cpaperwork/invoice-AA2026090401.pdf", "//clients/anawrocki//paperwork/invoice-AA2026090401.pdf",
                   "/%63lients/anawrocki/paperwork/invoice-AA2026090401.pdf", "/clients/anawrocki/%70aperwork/invoice-AA2026090401.pdf"]) {
    const x = await call(p);
    t("paperwork: " + p + " -> 301 canonical path", x.status === 301 && x.loc === want && !x.called, x);
  }
  for (const p of ["/clients%252Fanawrocki/paperwork/invoice-AA2026090401.pdf", "/clients/anawrocki%252Fpaperwork/invoice-AA2026090401.pdf", "/clients/anawrocki/paperwork%255Cinvoice-AA2026090401.pdf"]) {
    const x = await call(p);
    t("paperwork: double-encoded " + p + " -> 404", x.status === 404 && !x.called, x);
  }
  const x = await call(want);
  t("paperwork: the plain path passes to the folder gate", x.called && x.status === 200, x);
}
console.log("RESULT " + ok + " passed, " + bad + " failed");
process.exit(bad ? 1 : 0);
