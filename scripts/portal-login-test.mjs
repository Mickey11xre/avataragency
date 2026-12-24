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
const resetKeys = [...e4.CLIENT_AUTH.m.entries()].filter(([k, e]) => k.startsWith("cl:reset:") && !e.v.includes("decoy"));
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
ok(r.j.ok && r.j.portals.map((p) => p.slug).join() === "lschreiner,aharrison", "owner chooser lists both portals");
r = await call(auth, env, req("/api/client-auth?action=me", { cookie: sCookie })); ok(r.j.role === "staff" && r.j.portals.length === 2, "staff me");


// ===== round 2 (Deming QC 32baab3) =====
import { onRequest as root } from "../functions/_middleware.js";
import { onRequest as gate } from "../functions/clients/_middleware.js";
import { ownerFromClientLogin } from "../functions/_lib/owner-session.js";
import { canAccess } from "../functions/_lib/client-auth.js";
const rootCall = async (path) => { const res = await root({ request: new Request(ORIGIN + path), next: async () => new Response("passed", { status: 200 }) }); return res; };

// B1: repeated slashes never reach the static file
for (const p of ["//clients/schreiner/", "///clients/aharrison/", "//clients/schreiner/phase1/", "//clients//aharrison//proposal.js", "/clients//schreiner/", "//clients/lschreiner/?x=1"]) {
  const res = await rootCall(p);
  ok(res.status === 301 && !res.headers.get("Location").includes("//") && res.headers.get("Location").startsWith("/clients/"), "B1 " + p + " -> 301 collapsed (" + res.headers.get("Location") + ")");
}
ok((await rootCall("//clients/schreiner/?a=b")).headers.get("Location") === "/clients/schreiner/?a=b", "B1 query kept");
ok((await rootCall("/clients/schreiner/")).status === 200, "single-slash path passes through");
ok((await rootCall("/%2fclients/schreiner/")).status === 301, "B1 encoded slash redirected (N2)");
ok((await rootCall("/clients/%5cschreiner/")).status === 301, "B1 encoded backslash redirected (N2)");
ok((await rootCall("/index.html")).status === 200, "ordinary page passes");
// m5 / M3 interim
ok((await rootCall("/scripts/client-admin.mjs")).status === 404 && (await rootCall("/Scripts/x.js")).status === 404, "m5 /scripts/ not served");
ok((await rootCall("/thrivingincollege/_src/pages/review/intake-41ea092747/")).status === 404, "M3 interim: draft _src copy not served");

// M1: owner API sessions end with a password change / reset
const eM = mkEnv(); await addUser(eM, M, "admin", ["*"], "Michael Test", "Michael", false, "owner-pass-12345");
const mLogin = await call(auth, eM, req("/api/client-auth", { method: "POST", body: { action: "login", email: M, password: "owner-pass-12345" } }));
ok(!!(await ownerFromClientLogin(eM, req("/x", { cookie: mLogin.cookie }))), "M1 owner session valid before change");
const other = await call(auth, eM, req("/api/client-auth", { method: "POST", body: { action: "login", email: M, password: "owner-pass-12345" }, headers: { ip: "2.2.2.2" } }));
await call(auth, eM, req("/api/client-auth", { method: "POST", cookie: other.cookie, body: { action: "change", current: "owner-pass-12345", password: "owner-pass-67890" } }));
ok(await ownerFromClientLogin(eM, req("/x", { cookie: mLogin.cookie })) === null, "M1 old owner cookie refused by ownerFromClientLogin after password change");
const rvM = await call(review, eM, req("/api/review?doc=schreiner-history&me=1", { cookie: mLogin.cookie })); ok(rvM.j.me === null, "M1 /api/review me=1 refused for the old owner cookie");
const rvP = await call(review, eM, req("/api/review?doc=schreiner-history", { method: "POST", cookie: mLogin.cookie, body: { items: {} } })); ok(rvP.res.status === 401, "M1 /api/review POST refused for the old owner cookie");

// M2: board reads need a reviewer allowed on the doc
await env.REVIEWS.put("review:aharrison-kindness-adele", JSON.stringify({ name: "Adele", items: { "1": { notes: [{ id: "a", name: "Adele", text: "secret note" }] } } }));
await env.REVIEWS.put("review:schreiner-history", JSON.stringify({ name: "Laurie", items: { "01": { notes: [{ id: "a", name: "Laurie", text: "secret note" }] } } }));
r = await rv("aharrison-kindness-adele", {}); ok(r.res.status === 401 && !JSON.stringify(r.j).includes("secret"), "M2 anonymous read refused (aharrison)");
r = await rv("schreiner-history", {}); ok(r.res.status === 401 && !JSON.stringify(r.j).includes("secret"), "M2 anonymous read refused (schreiner)");
r = await rv("aharrison-kindness-adele", { cookie: lCookie }); ok(r.res.status === 401, "M2 Laurie cannot read Adele's board");
r = await rv("aharrison-kindness-adele", { cookie: aCookie }); ok(r.res.status === 200 && JSON.stringify(r.j).includes("secret"), "M2 Adele reads her board");
r = await rv("schreiner-history", { cookie: aCookie }); ok(r.res.status === 401, "M2 Adele cannot read Laurie's board");
r = await rv("schreiner-history", { cookie: sCookie }); ok(r.res.status === 200, "M2 staff reads schreiner");
r = await rv("aharrison-kindness-adele", { cookie: mCookie }); ok(r.res.status === 200, "M2 owner reads aharrison");
r = await rv("schreiner-history", { cookie: tempCookie }); ok(r.res.status === 401, "M2 temp-password session refused");
r = await rv("psmall-hermosa", {}); ok(r.res.status === 200, "M2 non-identity boards unchanged");
const envNoAuth = mkEnv(); delete envNoAuth.CLIENT_AUTH; await envNoAuth.REVIEWS.put("review:schreiner-history", JSON.stringify({ items: {} }));
r = await call(review, envNoAuth, req("/api/review?doc=schreiner-history")); ok(r.res.status === 401, "Schreiner boards need a reviewer even when sign-in is not configured (upstream round 4)");
await envNoAuth.REVIEWS.put("review:aharrison-kindness-adele", JSON.stringify({ items: {} }));
r = await call(review, envNoAuth, req("/api/review?doc=aharrison-kindness-adele")); ok(r.res.status === 200, "Adele boards readable as on her branch when sign-in is not configured");

// m1: staff may open lschreiner (child of schreiner); others unchanged
ok(canAccess({ r: "staff", s: ["schreiner", "aharrison"] }, "lschreiner") === true, "m1 staff -> lschreiner");
ok(canAccess({ r: "client", s: ["aharrison"] }, "lschreiner") === false, "m1 Adele -> lschreiner refused");
ok(canAccess({ r: "staff", s: ["aharrison"] }, "lschreiner") === false, "m1 staff without schreiner refused");

// m2: assets are re-checked (ASSET_RECHECK_MS=0 here; production uses 60 s)
const eA = mkEnv({ ASSET_RECHECK_MS: 0 }); await addUser(eA, L, "client", ["schreiner", "lschreiner"], "Laurie Test", "Laurie", false, "laurie-asset-pass-1");
const aL = await call(auth, eA, req("/api/client-auth", { method: "POST", body: { action: "login", email: L, password: "laurie-asset-pass-1" } }));
const asset = (cookie, path = "/clients/schreiner/art/x.webp") => gate({ request: new Request(ORIGIN + path, { headers: cookie ? { Cookie: cookie, Accept: "image/webp" } : { Accept: "image/webp" } }), env: eA, next: async () => new Response("img", { headers: { "Content-Type": "image/webp", ETag: "x" } }) });
let ar = await asset(aL.cookie); ok(ar.status === 200 && ar.headers.get("Cache-Control") === "private, no-cache", "m2 signed-in asset 200, private no-cache");
ok((await asset("")).status === 401, "asset without session 401");
ok((await asset(aL.cookie, "/clients/aharrison/proposal.js")).status === 403, "asset of another portal 403");
await call(auth, eA, req("/api/client-auth", { method: "POST", cookie: aL.cookie, body: { action: "logout" } }));
ok((await asset(aL.cookie)).status === 401, "m2 asset refused after sign-out (signature alone is not enough)");
const aL2 = await call(auth, eA, req("/api/client-auth", { method: "POST", body: { action: "login", email: L, password: "laurie-asset-pass-1" }, headers: { ip: "3.3.3.3" } }));
const lu2 = JSON.parse(await eA.CLIENT_AUTH.get("cl:user:" + L)); lu2.disabled = true; await eA.CLIENT_AUTH.put("cl:user:" + L, JSON.stringify(lu2));
ok((await asset(aL2.cookie)).status === 401, "m2 asset refused after the account is disabled");

// m3: lockout is per email + IP; a stranger cannot lock the client out
const e6 = mkEnv(); await addUser(e6, L, "client", ["schreiner"], "Laurie Test", "Laurie", false, "right-password-1");
let lk; for (let k = 0; k < 6; k++) lk = await call(auth, e6, req("/api/client-auth", { method: "POST", body: { action: "login", email: L, password: "wrong" + k }, headers: { ip: "66.66.66.66" } }));
ok(lk.res.status === 429, "m3 stranger's IP locked after 5");
r = await call(auth, e6, req("/api/client-auth", { method: "POST", body: { action: "login", email: L, password: "right-password-1" }, headers: { ip: "10.0.0.7" } }));
ok(r.j.ok === true, "m3 the real client from another IP still signs in while the stranger is locked");
r = await call(auth, e6, req("/api/client-auth", { method: "POST", body: { action: "login", email: L, password: "right-password-1" }, headers: { ip: "66.66.66.66" } }));
ok(r.res.status === 429, "m3 stranger's IP stays locked even with the right password");
const e7 = mkEnv(); await addUser(e7, L, "client", ["schreiner"], "Laurie Test", "Laurie", false, "right-password-1");
let any; for (let k = 0; k < 42; k++) any = await call(auth, e7, req("/api/client-auth", { method: "POST", body: { action: "login", email: L, password: "w" + k }, headers: { ip: "7.7." + Math.floor(k / 4) + "." + (k % 4) } }));
r = await call(auth, e7, req("/api/client-auth", { method: "POST", body: { action: "login", email: L, password: "right-password-1" }, headers: { ip: "9.9.9.9" } }));
ok(r.res.status === 429, "m3 a guessing run spread over many IPs hits the per-email ceiling");
// reset clears every counter
{ const sent2 = []; const e8 = mkEnv({ RESEND_API_KEY: "re_t" }); await addUser(e8, L, "client", ["schreiner"], "Laurie Test", "Laurie", false, "right-password-1");
  for (let k = 0; k < 5; k++) await call(auth, e8, req("/api/client-auth", { method: "POST", body: { action: "login", email: L, password: "no" + k }, headers: { ip: "4.4.4.4" } }));
  await call(auth, e8, req("/api/client-auth", { method: "POST", body: { action: "forgot", email: L } }), { fetcher: async (u, i) => { sent2.push(JSON.parse(i.body)); return new Response("{}"); } });
  const tk = /t=([a-f0-9]{64})/.exec(sent2[0].text)[1];
  const chk = await call(auth, e8, req("/api/client-auth?action=reset-check&t=" + tk)); ok(chk.j.ok && chk.j.email === L, "n3 reset-check returns the email for the password manager");
  await call(auth, e8, req("/api/client-auth", { method: "POST", body: { action: "reset", token: tk, password: "after-reset-pass-1" } }));
  r = await call(auth, e8, req("/api/client-auth", { method: "POST", body: { action: "login", email: L, password: "after-reset-pass-1" }, headers: { ip: "4.4.4.4" } })); ok(r.j.ok, "m3 reset clears the lock"); }

// n1: unknown email does the same writes as a real one
{ const e9 = mkEnv({ RESEND_API_KEY: "re_t" }); await addUser(e9, L, "client", ["schreiner"], "L", "Laurie", false, "pw-pw-pw-pw-1");
  const count = () => [...e9.CLIENT_AUTH.m.keys()].filter((k) => k.startsWith("cl:reset:")).length;
  await call(auth, e9, req("/api/client-auth", { method: "POST", body: { action: "forgot", email: L } }), { fetcher: async () => new Response("{}") });
  const real = count(); await call(auth, e9, req("/api/client-auth", { method: "POST", body: { action: "forgot", email: "ghost@example.test" } }), { fetcher: async () => new Response("{}") });
  ok(real === 1 && count() === 2, "n1 unknown email writes one (decoy) record just like a real one"); }

// n2: owner-link sign-in is logged
{ const { onRequest: ownerLink } = await import("../functions/login/owner.js"); const eO = mkEnv(); await addUser(eO, M, "admin", ["*"], "Michael Test", "Michael", false, "x-owner-pass-1");
  const t = "a".repeat(64); const hash = await (await import("../functions/_lib/client-auth.js")).sha256Hex(t);
  await eO.CLIENT_AUTH.put("cl:olink:" + hash, JSON.stringify({ email: M, created: new Date().toISOString() }));
  const fd = new FormData(); fd.set("t", t);
  const res = await ownerLink({ request: new Request(ORIGIN + "/login/owner", { method: "POST", body: fd, headers: { Origin: ORIGIN } }), env: eO });
  ok(res.status === 303 && (await getActivity(eO, M)).signins.length === 1, "n2 owner-link sign-in recorded in Who's been here"); }


// ===== round 3 (Deming N1): percent-encoded letters, through the real root middleware and its canonicalPath =====
{
  const { canonicalPath } = await import("../functions/_middleware.js");
  const rc = async (path, method = "GET") => root({ request: new Request(ORIGIN + path, { method }), next: async () => new Response("passed", { status: 200 }) });
  const cases = [
    ["/%63lients/schreiner/", "/clients/schreiner/"], ["/c%6cients/aharrison/", "/clients/aharrison/"], ["/cl%69ents/lschreiner/", "/clients/lschreiner/"],
    ["/client%73/schreiner/", "/clients/schreiner/"], ["/%63%6c%69%65%6e%74%73/aharrison/", "/clients/aharrison/"], ["/%63lients/%61harrison/", "/clients/aharrison/"],
    ["/%43lients/schreiner/", "/Clients/schreiner/"], ["//%63lients//schreiner/", "/clients/schreiner/"], ["/%63lients/schreiner/phase1/", "/clients/schreiner/phase1/"],
    ["/%74hrivingincollege/review/intake-41ea092747/", "/thrivingincollege/review/intake-41ea092747/"], ["/thrivingincollege/%5Fsrc/pages/x", "/thrivingincollege/_src/pages/x"],
    ["/%6cogin/", "/login/"], ["/%61pi/client-auth", "/api/client-auth"],
  ];
  for (const [from, to] of cases) {
    const res = await rc(from);
    ok(res.status === 301 && res.headers.get("Location") === to, "N1 " + from + " -> 301 " + to + " (got " + res.status + " " + res.headers.get("Location") + ")");
  }
  ok((await rc("/%63lients/schreiner/?a=b")).headers.get("Location") === "/clients/schreiner/?a=b", "N1 query kept");
  ok((await rc("/%63lients/schreiner/", "POST")).status === 308, "N1 POST gets 308");
  ok((await rc("/clients/schreiner/%20x")).status === 200, "N1 %20 (not unreserved) left alone");
  ok((await rc("/clients/schreiner/")).status === 200, "N1 plain path passes");
  ok(canonicalPath("/%63lients//%61harrison/") === "/clients/aharrison/", "N1 canonicalPath decodes and collapses");
  ok((await rc("/%63lients/%2fschreiner/")).status === 400 || (await rc("/%63lients/%2fschreiner/")).status === 301, "N1 encoded slash with encoded letter is not served");
}

// ===== N2 (Deming): encoded slashes and backslashes after the first folder =====
{
  const rc = async (path, method = "GET") => root({ request: new Request(ORIGIN + path, { method }), next: async () => new Response("passed", { status: 200 }) });
  const cases = [
    ["/clients%2Fschreiner/", "/clients/schreiner/"], ["/clients%2fschreiner/", "/clients/schreiner/"], ["/clients%5Cschreiner/", "/clients/schreiner/"],
    ["/clients%5cschreiner/", "/clients/schreiner/"], ["/clients/schreiner%2Fphase2/", "/clients/schreiner/phase2/"], ["/clients/aharrison%2Fkindness-illustrations/", "/clients/aharrison/kindness-illustrations/"], ["/clients%2F%2Fschreiner/", "/clients/schreiner/"], ["/%63lients%2Fschreiner/", "/clients/schreiner/"],
    ["/clients%2Flschreiner/", "/clients/lschreiner/"],
  ];
  for (const [from, to] of cases) {
    const res = await rc(from);
    ok((res.status === 301) && res.headers.get("Location") === to, "N2 " + from + " -> 301 " + to + " (got " + res.status + " " + res.headers.get("Location") + ")");
  }
  for (const p of ["/clients%252Fschreiner/", "/clients/schreiner%255Cphase2/", "/clients%252fschreiner/", "/%252e%252e/clients/"]) {
    const res = await rc(p);
    ok(res.status === 404, "N2 leftover encoded slash/percent " + p + " -> 404 (got " + res.status + ")");
  }
  const evil = await rc("/%2F%2Fevil.example/");
  ok(evil.status === 301 && evil.headers.get("Location") === "/evil.example/", "N2 //host via encoded slashes stays same-origin (got " + evil.headers.get("Location") + ")");
  ok((await rc("/clients%2Fschreiner/", "POST")).status === 308, "N2 POST gets 308");
}
console.log(pass + "/" + (pass + fail) + " passed");
process.exit(fail ? 1 : 0);
