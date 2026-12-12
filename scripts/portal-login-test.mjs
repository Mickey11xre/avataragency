// Unit tests for the portal password sign-in (2026-12-12): node scripts/portal-login-test.mjs
// Mocked KV only; no network, no real accounts (test emails end in @example.test).
import { onRequest as auth } from "../functions/api/client-auth.js";
import { onRequest as review } from "../functions/api/review.js";
import { sessionIdentity } from "../functions/_lib/portal-identity.js";
import { hashPassword, startSession, touchSeen, getActivity, SEEN_EVERY_MIN } from "../functions/_lib/client-auth.js";

class KV {
  constructor() { this.m = new Map(); }
  async get(k, t) { const e = this.m.get(k); if (!e || (e.exp && e.exp < Date.now())) return null; return t === "json" ? JSON.parse(e.v) : e.v; }
  async put(k, v, o = {}) { this.m.set(k, { v: String(v), exp: o.expirationTtl ? Date.now() + o.expirationTtl * 1000 : 0, ttl: o.expirationTtl || 0 }); }
  async delete(k) { this.m.delete(k); }
  async list({ prefix = "" } = {}) { return { keys: [...this.m.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }; }
}
let pass = 0, fail = 0;
const ok = (c, msg) => { if (c) pass++; else { fail++; console.log("FAIL:", msg); } };
const ORIGIN = "https://portal-login.avataragency.pages.dev";
const mkEnv = (extra = {}) => ({ CLIENT_AUTH: new KV(), REVIEWS: new KV(), CLIENT_SESSION_SECRET: "t".repeat(64), CF_PAGES_BRANCH: "portal-login", ...extra });
const TEMP = "temp-pass-" + Math.random().toString(36).slice(2);
async function addUser(env, email, role, slugs, name, review_name, must_change = true, pw = TEMP) {
  const u = { email, name, review_name, role, slugs, hash: await hashPassword(pw), must_change, disabled: false, pwv: 1 };
  await env.CLIENT_AUTH.put("cl:user:" + email, JSON.stringify(u)); return u;
}
function req(path, { method = "GET", body, cookie, headers = {} } = {}) {
  const h = { Origin: ORIGIN, "CF-Connecting-IP": headers.ip || "1.2.3.4", ...headers };
  if (cookie) h.Cookie = cookie;
  if (body) h["Content-Type"] = "application/json";
  return new Request(ORIGIN + path, { method, headers: h, body: body ? JSON.stringify(body) : undefined });
}
const call = async (fn, env, r, extra = {}) => { const res = await fn({ request: r, env, ...extra }); let j = null; try { j = await res.clone().json(); } catch {} return { res, j, cookie: (res.headers.get("Set-Cookie") || "").split(";")[0] }; };
async function login(env, email, password, ip) { return call(auth, env, req("/api/client-auth", { method: "POST", body: { action: "login", email, password }, headers: { ip } })); }

const env = mkEnv();
const L = "laurie.test@example.test", A = "adele.test@example.test", S = "stephanie.test@example.test", M = "owner.test@example.test";
await addUser(env, L, "client", ["schreiner", "lschreiner"], "Laurie Test", "Laurie");
await addUser(env, A, "client", ["aharrison"], "Adele Test", "Adele");
await addUser(env, S, "staff", ["schreiner", "aharrison"], "Stephanie Test", "Stephanie");
await addUser(env, M, "admin", ["*"], "Michael Test", "Michael");

// --- forced change on first sign-in
let r = await login(env, L, TEMP);
ok(r.j.ok && r.j.must_change && r.j.next.startsWith("/login/change/"), "temp password forces change");
const tempCookie = r.cookie;
ok(await sessionIdentity(env, req("/x", { cookie: tempCookie }), "schreiner") === null, "must_change session gives no identity");
r = await call(auth, env, req("/api/client-auth", { method: "POST", cookie: tempCookie, body: { action: "change", current: TEMP, password: "short" } }));
ok(r.res.status === 400 && /10/.test(r.j.error), "min 10 characters");
r = await call(auth, env, req("/api/client-auth", { method: "POST", cookie: tempCookie, body: { action: "change", current: TEMP, password: "laurie-new-pass-1" } }));
ok(r.j.ok && r.j.next === "/clients/schreiner/", "change lands on portal");
const lCookie = r.cookie;
ok(await sessionIdentity(env, req("/x", { cookie: tempCookie }), "schreiner") === null, "old session ended after change (pwv bump)");

// sign in the rest (change temp passwords)
async function ready(email, pw) { let x = await login(env, email, TEMP); x = await call(auth, env, req("/api/client-auth", { method: "POST", cookie: x.cookie, body: { action: "change", current: TEMP, password: pw } })); return x.cookie; }
const aCookie = await ready(A, "adele-new-pass-1"), sCookie = await ready(S, "steph-new-pass-1"), mCookie = await ready(M, "owner-new-pass-1");

// --- identity mapping
const id = async (c, site) => sessionIdentity(env, req("/x", { cookie: c }), site);
let i1 = await id(lCookie, "schreiner"); ok(i1 && i1.role === "client" && i1.name === "Laurie", "Laurie -> client Laurie on schreiner");
ok(await id(lCookie, "aharrison") === null, "Laurie has no identity on aharrison");
i1 = await id(aCookie, "aharrison"); ok(i1 && i1.role === "client" && i1.name === "Adele", "Adele -> client on aharrison");
ok(await id(aCookie, "schreiner") === null, "Adele none on schreiner");
i1 = await id(sCookie, "schreiner"); ok(i1 && i1.role === "staff" && i1.name === "Stephanie", "Stephanie staff schreiner");
i1 = await id(sCookie, "aharrison"); ok(i1 && i1.role === "staff", "Stephanie staff aharrison");
i1 = await id(mCookie, "aharrison"); ok(i1 && i1.role === "owner" && i1.name === "Michael", "admin -> owner everywhere");

// --- /api/review under sessions
const rv = (doc, o) => call(review, env, req("/api/review?doc=" + doc, o));
r = await rv("schreiner-history&me=1", { cookie: lCookie }); ok(r.j.me && r.j.me.name === "Laurie" && r.j.me.via === "login" && r.j.answersEdit && r.j.draft, "me=1 Laurie via login, answersEdit, draft");
r = await rv("schreiner-history&me=1", { cookie: sCookie }); ok(r.j.me.role === "staff" && !r.j.draft && r.j.answers && !r.j.answersEdit, "staff: no draft, answers read-only");
r = await rv("schreiner-history&me=1", { cookie: mCookie }); ok(r.j.me.role === "owner" && r.j.draft && !r.j.answersEdit, "owner: draft, answers read-only");
r = await rv("schreiner-history&me=1", {}); ok(r.j.me === null, "anonymous: no identity");
r = await rv("schreiner-history", { method: "POST", cookie: lCookie, body: { name: "Somebody Else", items: { "01": { notes: [{ id: "n1", text: "hi", at: "2026-12-12T20:00:00Z", pin: { x: 10, y: 20, t: 3 } }], approvals: { "Laurie": true, "Fake": true } } } } });
ok(r.j.ok && r.j.me.name === "Laurie", "Laurie comment saved");
let st = JSON.parse(await env.REVIEWS.get("review:schreiner-history"));
ok(st.name === "Laurie" && st.items["01"].notes[0].name === "Laurie" && st.items["01"].notes[0].pin.t === 3, "comment+pin stamped Laurie, browser name ignored");
ok(st.items["01"].approvals.Laurie && !st.items["01"].approvals.Fake, "approval only under Laurie");
r = await rv("schreiner-history", { method: "POST", cookie: sCookie, body: { items: { "01": { notes: [] } } } });
st = JSON.parse(await env.REVIEWS.get("review:schreiner-history"));
ok(st.items["01"].notes.length === 1 && st.items["01"].notes[0].name === "Laurie", "staff cannot delete Laurie's note");
r = await rv("schreiner-history", { method: "POST", cookie: sCookie, body: { items: { "01": { notes: [...st.items["01"].notes, { id: "n2", text: "staff note", at: "2026-12-12T20:01:00Z" }] } } } });
st = JSON.parse(await env.REVIEWS.get("review:schreiner-history"));
ok(st.items["01"].notes[1].name === "Stephanie", "staff comment stamped Stephanie");
r = await rv("schreiner-answers", { method: "POST", cookie: lCookie, body: { items: { "soi-1": { text: "answer" } } } }); ok(r.j.ok, "Laurie writes answers");
r = await rv("schreiner-answers", { method: "POST", cookie: sCookie, body: { items: { "soi-1": { text: "x" } } } }); ok(r.res.status === 403, "staff cannot write answers");
r = await rv("schreiner-answers", { method: "POST", cookie: mCookie, body: { items: { "soi-1": { text: "x" } } } }); ok(r.res.status === 403, "owner cannot write answers");
r = await rv("schreiner-answers", { cookie: sCookie }); ok(r.j.items && r.j.items["soi-1"].text === "answer", "staff reads answers");
r = await rv("schreiner-answers", {}); ok(!r.j.items, "anonymous gets no answers");
r = await rv("schreiner-questions", { method: "POST", cookie: lCookie, body: { items: {} } }); ok(r.res.status === 403, "questions: client 403");
r = await rv("schreiner-questions", { method: "POST", cookie: sCookie, body: { items: {} } }); ok(r.res.status === 403, "questions: staff 403");
r = await rv("schreiner-questions", { method: "POST", cookie: mCookie, body: { items: {} } }); ok(r.j.ok, "questions: owner ok");
r = await rv("schreiner-history", { method: "POST", cookie: aCookie, body: { items: {} } }); ok(r.res.status === 401, "Adele cannot save on schreiner");
r = await rv("schreiner-history", { method: "POST", body: { items: {} } }); ok(r.res.status === 401, "anonymous save 401");
// disabled account: identity ends at once
let du = JSON.parse(await env.CLIENT_AUTH.get("cl:user:" + A)); du.disabled = true; await env.CLIENT_AUTH.put("cl:user:" + A, JSON.stringify(du));
ok(await id(aCookie, "aharrison") === null, "disabled account loses identity"); du.disabled = false; await env.CLIENT_AUTH.put("cl:user:" + A, JSON.stringify(du));

// --- lockout (5 failures) and generic errors
const env2 = mkEnv(); await addUser(env2, L, "client", ["schreiner"], "Laurie Test", "Laurie", false, "right-password-1");
let last; for (let k = 0; k < 5; k++) last = await call(auth, env2, req("/api/client-auth", { method: "POST", body: { action: "login", email: L, password: "wrong" + k } }));
ok(last.res.status === 429, "locked after 5 failures");
r = await call(auth, env2, req("/api/client-auth", { method: "POST", body: { action: "login", email: L, password: "right-password-1" } })); ok(r.res.status === 429, "right password refused while locked");
r = await call(auth, env2, req("/api/client-auth", { method: "POST", body: { action: "login", email: "nobody@example.test", password: "x" }, headers: { ip: "9.9.9.9" } }));
const r2 = await call(auth, env2, req("/api/client-auth", { method: "POST", body: { action: "login", email: L, password: "y" }, headers: { ip: "9.9.9.8" } }));
ok(r.j.error === "That email and password don't match. Check them and try again." && r.res.status === 401, "unknown email generic error");

// --- forgot password: no key
const e3 = mkEnv(); await addUser(e3, L, "client", ["schreiner"], "Laurie Test", "Laurie", false, "old-password-1");
r = await call(auth, e3, req("/api/client-auth", { method: "POST", body: { action: "forgot", email: L } }));
ok(r.j.ok && r.j.contact && /contact Michael/i.test(r.j.message), "missing RESEND_API_KEY -> contact Michael");
ok(![...e3.CLIENT_AUTH.m.keys()].some((k) => k.startsWith("cl:reset:")), "no token stored without key");
// with a mocked Resend
const sent = []; const fetcher = async (url, init) => { sent.push({ url, init }); return new Response("{}", { status: 200 }); };
const e4 = mkEnv({ RESEND_API_KEY: "re_test_mock" }); await addUser(e4, L, "client", ["schreiner"], "Laurie Test", "Laurie", false, "old-password-1");
const oldLogin = await call(auth, e4, req("/api/client-auth", { method: "POST", body: { action: "login", email: L, password: "old-password-1" } }));
r = await call(auth, e4, req("/api/client-auth", { method: "POST", body: { action: "forgot", email: L } }), { fetcher });
const r404 = await call(auth, e4, req("/api/client-auth", { method: "POST", body: { action: "forgot", email: "nobody@example.test" } }), { fetcher });
ok(r.j.ok && r404.j.ok && r.j.message === r404.j.message, "same answer for known and unknown email");
ok(sent.length === 1 && sent[0].url === "https://api.resend.com/emails", "one Resend call (unknown email sends nothing)");
const mail = JSON.parse(sent[0].init.body);
ok(mail.from === "AvatarAgency Review <studio@avataragency.ai>" && mail.subject === "Reset your AvatarAgency portal password" && mail.to[0] === L, "from/subject/to");
const token = /t=([a-f0-9]{64})/.exec(mail.text)[1];
const resetKeys = [...e4.CLIENT_AUTH.m.entries()].filter(([k]) => k.startsWith("cl:reset:"));
ok(resetKeys.length === 1 && !resetKeys[0][0].includes(token) && !resetKeys[0][1].v.includes(token) && resetKeys[0][1].ttl === 3600, "only hashed token stored, TTL 60 min");
r = await call(auth, e4, req("/api/client-auth?action=reset-check&t=" + token)); ok(r.j.ok, "reset-check ok");
r = await call(auth, e4, req("/api/client-auth", { method: "POST", body: { action: "reset", token, password: "brand-new-pass-1" } })); ok(r.j.ok && r.j.next === "/clients/schreiner/", "reset sets password");
r = await call(auth, e4, req("/api/client-auth", { method: "POST", body: { action: "reset", token, password: "another-pass-12" } })); ok(r.res.status === 400, "token single use");
ok(await sessionIdentity(e4, req("/x", { cookie: oldLogin.cookie }), "schreiner") === null, "reset ends older sessions");
r = await call(auth, e4, req("/api/client-auth", { method: "POST", body: { action: "login", email: L, password: "brand-new-pass-1" }, headers: { ip: "5.5.5.5" } })); ok(r.j.ok, "login with new password");
// rate limit per email: 3 sends per hour
sent.length = 0; for (let k = 0; k < 5; k++) await call(auth, e4, req("/api/client-auth", { method: "POST", body: { action: "forgot", email: L }, headers: { ip: "7.7.7." + k } }), { fetcher });
ok(sent.length === 2, "per-email limit (3/hour incl. earlier one) -> " + sent.length);
// per-IP limit
let rl; for (let k = 0; k < 11; k++) rl = await call(auth, e4, req("/api/client-auth", { method: "POST", body: { action: "forgot", email: "x" + k + "@example.test" }, headers: { ip: "8.8.8.8" } }), { fetcher });
ok(rl.res.status === 429, "per-IP limit");
// Resend failure is graceful
const bad = async () => new Response("no", { status: 500 }); const e5 = mkEnv({ RESEND_API_KEY: "re_x" }); await addUser(e5, L, "client", ["schreiner"], "L", "Laurie", false, "old-password-1");
r = await call(auth, e5, req("/api/client-auth", { method: "POST", body: { action: "forgot", email: L } }), { fetcher: bad }); ok(r.j.ok, "Resend 500 still same answer");

// --- activity log
const act = JSON.parse(await env.CLIENT_AUTH.get("cl:act:" + L));
ok(act.signins.length >= 1 && act.role === "client" && env.CLIENT_AUTH.m.get("cl:act:" + L).ttl === 180 * 86400, "sign-ins logged, 180-day TTL");
const lu = JSON.parse(await env.CLIENT_AUTH.get("cl:user:" + L)); const t0 = new Date("2026-12-12T20:00:00Z");
ok(await touchSeen(env, lu, "schreiner", t0) === true, "first visit recorded");
ok(await touchSeen(env, lu, "schreiner", new Date(t0.getTime() + 60000)) === false, "visit within 10 min not rewritten");
ok(await touchSeen(env, lu, "schreiner", new Date(t0.getTime() + SEEN_EVERY_MIN * 60000 + 1)) === true, "visit after 10 min recorded");
r = await call(auth, env, req("/api/client-auth", { method: "POST", cookie: lCookie, body: { action: "logout" } }));
ok((await getActivity(env, L)).signouts.length === 1, "sign-out logged");
r = await call(auth, env, req("/api/client-auth?action=activity", { cookie: sCookie })); ok(r.res.status === 403, "activity: staff 403");
r = await call(auth, env, req("/api/client-auth?action=activity", { cookie: aCookie })); ok(r.res.status === 403, "activity: client 403");
r = await call(auth, env, req("/api/client-auth?action=activity&slug=schreiner", { cookie: mCookie }));
ok(r.j.ok && r.j.people.some((p) => p.email === L && p.seen.schreiner) && !r.j.people.some((p) => p.email === A), "owner sees Who's been here, filtered by portal");
ok(await sessionIdentity(env, req("/x", { cookie: lCookie }), "schreiner") === null, "logged-out session has no identity");

// --- me / chooser
r = await call(auth, env, req("/api/client-auth?action=me", { cookie: mCookie }));
ok(r.j.ok && r.j.portals.map((p) => p.slug).join() === "schreiner,aharrison", "owner chooser lists both portals");
r = await call(auth, env, req("/api/client-auth?action=me", { cookie: sCookie })); ok(r.j.role === "staff" && r.j.portals.length === 2, "staff me");

console.log(pass + "/" + (pass + fail) + " passed");
process.exit(fail ? 1 : 0);
