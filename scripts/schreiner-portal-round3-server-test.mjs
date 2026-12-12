// Server tests for the round-3 pass (mock KV, test-only codes; never touches live KV).
//   node scripts/schreiner-portal-round3-server-test.mjs      (run from the worktree root; mock KV, test-only codes)
import { onRequest } from "../functions/api/review.js";
import { onRequest as flagsRequest } from "../functions/api/flags.js";
import { onRequest as draftGate } from "../functions/thrivingincollege/review/intake-41ea092747/_middleware.js";
import { REVIEWERS } from "../functions/_lib/reviewers.js";
import { run, compose } from "../workers/portal-quiet-notify/index.js";
import { createHash } from "node:crypto";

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
    t(who + " GET on the answers board gets no contents", s === 200 && JSON.stringify(j) === "{}", j);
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
  [s, j] = await review(env, "GET", "schreiner-questions"); t("schreiner-questions stays readable (flags only)", j.items.soi.answered === true);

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
  r = await gate(base + "?review=" + S); t("draft: staff code -> 404", r.status === 404);
  r = await gate(base + "?review=" + X); t("draft: other portal code -> 404", r.status === 404);
  r = await gate(base + "?review=" + "e".repeat(32)); t("draft: unknown code -> 404", r.status === 404);
  r = await gate(base, { cookie: "aa_rv_schreiner_draft=" + S }); t("draft: staff cookie -> 404", r.status === 404);
  r = await gate(base + "?review=" + L); t("draft: Laurie's code -> 302 to the clean address, HttpOnly cookie set", r.status === 302 && r.headers.get("Location") === "/thrivingincollege/review/intake-41ea092747/" && /aa_rv_schreiner_draft=/.test(r.headers.get("Set-Cookie")) && /HttpOnly/.test(r.headers.get("Set-Cookie")), [r.status, r.headers.get("Location")]);
  r = await gate(base, { cookie: "aa_rv_schreiner_draft=" + L }); t("draft: Laurie cookie -> draft served, no-store", r.status === 200 && (await r.text()).includes("DRAFT") && /no-store/.test(r.headers.get("Cache-Control")));
  r = await gate(base + "?review=" + M); t("draft: owner code -> 302", r.status === 302);
  r = await gate(base, { cookie: "aa_rv_schreiner_draft=" + M }); t("draft: owner cookie -> served", r.status === 200);
  r = await draftGate({ request: new Request(base, { method: "POST" }), env: {}, next: async () => new Response("x") }); t("draft: POST -> 405", r.status === 405);
}
console.log("RESULT " + ok + " passed, " + bad + " failed");
process.exit(bad ? 1 : 0);
