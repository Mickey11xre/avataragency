// Gate tests for the admin-only outreach leads dashboard (2026-12-24): node scripts/outreachleads-gate-test.mjs
// Mocked KV only; no network, no real accounts (test emails end in @example.test).
import { onRequest as gate } from "../functions/outreachleads/_middleware.js";
import { onRequest as clientsGate } from "../functions/clients/_middleware.js";
import { onRequest as auth } from "../functions/api/client-auth.js";
import { landingFor, hashPassword } from "../functions/_lib/client-auth.js";

class KV {
  constructor() { this.m = new Map(); }
  async get(k, t) { const e = this.m.get(k); if (!e || (e.exp && e.exp < Date.now())) return null; return t === "json" ? JSON.parse(e.v) : e.v; }
  async put(k, v, o = {}) { this.m.set(k, { v: String(v), exp: o.expirationTtl ? Date.now() + o.expirationTtl * 1000 : 0 }); }
  async delete(k) { this.m.delete(k); }
  async list({ prefix = "" } = {}) { return { keys: [...this.m.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }; }
}
let pass = 0, fail = 0;
const ok = (c, msg) => { if (c) pass++; else { fail++; console.log("FAIL:", msg); } };
const ORIGIN = "https://avataragency.ai";
const env = { CLIENT_AUTH: new KV(), CLIENT_SESSION_SECRET: "t".repeat(64) };
const PW = "test-pass-" + Math.random().toString(36).slice(2) + "-xyz";
async function addUser(email, role, slugs, name, must_change = false) {
  await env.CLIENT_AUTH.put("cl:user:" + email, JSON.stringify({ email, name, role, slugs, hash: await hashPassword(PW), must_change, disabled: false, pwv: 1 }));
}
const L = "laurie.test@example.test", S = "stephanie.test@example.test", M = "owner.test@example.test", T = "temp.test@example.test";
await addUser(L, "client", ["lschreiner"], "Laurie Test");
await addUser(S, "staff", ["lschreiner", "aharrison"], "Stephanie Test");
await addUser(M, "admin", ["*"], "Michael Rivera");
await addUser(T, "admin", ["*"], "Temp Admin", true);

async function login(email, next) {
  const res = await auth({ request: new Request(ORIGIN + "/api/client-auth", { method: "POST", headers: { Origin: ORIGIN, "Content-Type": "application/json", "CF-Connecting-IP": "1.2.3.4" }, body: JSON.stringify({ action: "login", email, password: PW, next }) }), env });
  return { j: await res.json(), cookie: (res.headers.get("Set-Cookie") || "").split(";")[0] };
}
const lC = (await login(L)).cookie, sC = (await login(S)).cookie, mC = (await login(M)).cookie, tC = (await login(T)).cookie;

const HTML = { Accept: "text/html,application/xhtml+xml" };
async function hit(path, cookie, headers = HTML, method = "GET", type = "text/html") {
  let served = false;
  const res = await gate({ request: new Request(ORIGIN + path, { method, headers: { ...headers, ...(cookie ? { Cookie: cookie } : {}) } }), env, next: async () => { served = true; return new Response("served", { status: 200, headers: { "Content-Type": type, ETag: "abc" } }); } });
  return { status: res.status, loc: res.headers.get("Location"), served, cc: res.headers.get("Cache-Control"), robots: res.headers.get("X-Robots-Tag"), body: await res.text() };
}

// signed out
for (const p of ["/outreachleads", "/outreachleads/", "/outreachleads/index.html"]) {
  const r = await hit(p);
  ok(r.status === 302 && r.loc === "/login/?next=%2Foutreachleads%2F" && !r.served, "signed out " + p + " -> 302 login (got " + r.status + " " + r.loc + ")");
}
for (const p of ["/outreachleads/leads.json", "/outreachleads/other.js"]) {
  const r = await hit(p, null, { Accept: "*/*" });
  ok(r.status === 401 && !r.served && /Sign in required/.test(r.body), "signed out " + p + " -> 401 (got " + r.status + ")");
}
{ const r = await hit("/outreachleads/leads.json", null, HTML); ok(r.status !== 200 && !r.served, "signed out leads.json with html accept never served"); }

// non-admin
for (const [who, c] of [["client", lC], ["staff", sC]]) {
  for (const p of ["/outreachleads", "/outreachleads/"]) { const r = await hit(p, c); ok(r.status === 403 && !r.served, who + " " + p + " -> 403 (got " + r.status + ")"); }
  const r = await hit("/outreachleads/leads.json", c, { Accept: "*/*" });
  ok(r.status === 403 && !r.served, who + " leads.json -> 403 (got " + r.status + ")");
}
// admin with a temporary password
{ const r = await hit("/outreachleads/", tC); ok(r.status === 302 && /\/login\/change\//.test(r.loc) && !r.served, "admin must_change -> change page (got " + r.status + ")"); }
{ const r = await hit("/outreachleads/leads.json", tC, { Accept: "*/*" }); ok(r.status === 401 && !r.served, "admin must_change leads.json -> 401"); }

// admin
for (const p of ["/outreachleads", "/outreachleads/", "/outreachleads/index.html"]) {
  const r = await hit(p, mC);
  ok(r.status === 200 && r.served && /no-store/.test(r.cc) && /noindex/.test(r.robots), "admin " + p + " -> 200 private (got " + r.status + ")");
}
{ const r = await hit("/outreachleads/leads.json", mC, { Accept: "*/*" }, "GET", "application/json"); ok(r.status === 200 && r.served && /no-store/.test(r.cc), "admin leads.json -> 200 no-store"); }
{ const r = await hit("/outreachleads/", mC, HTML, "POST"); ok(r.status === 405 && !r.served, "POST -> 405"); }
{ const r = await gate({ request: new Request(ORIGIN + "/outreachleads/"), env: {}, next: async () => new Response("served") }); ok(r.status === 503, "not configured -> 503 fails closed"); }
// forged cookie
{ const r = await hit("/outreachleads/leads.json", "aa_cl=forged.token", { Accept: "*/*" }); ok(r.status === 401 && !r.served, "forged cookie -> 401"); }

// login next handling
ok((await login(M, "/outreachleads/")).j.next === "/outreachleads/", "admin login next=/outreachleads/ -> /outreachleads/");
ok((await login(M, "/outreachleads")).j.next === "/outreachleads/", "admin login next=/outreachleads -> /outreachleads/");
ok((await login(L, "/outreachleads/")).j.next === "/clients/lschreiner/", "client login next=/outreachleads/ -> own portal");
ok((await login(S, "/outreachleads/")).j.next !== "/outreachleads/", "staff login next=/outreachleads/ not sent there");
ok((await login(M, "/outreachleads/leads.json")).j.next === "/login/", "admin next to sub-asset not honoured (exact paths only)");
ok((await login(M, "//evil.com/outreachleads/")).j.next === "/login/", "open redirect rejected");
ok((await login(M, "https://evil.com")).j.next === "/login/", "absolute URL rejected");
ok((await login(L, "/clients/lschreiner/")).j.next === "/clients/lschreiner/", "existing client next unchanged");
ok((await login(M, "/clients/aharrison/")).j.next === "/clients/aharrison/", "existing admin portal next unchanged");
ok((await login(T, "/outreachleads/")).j.next.startsWith("/login/change/"), "temp password still goes to change page");
ok(landingFor({ r: "admin", s: ["*"] }, "/outreachleads/") === "/outreachleads/", "landingFor admin");

// existing portal gate unchanged
{
  const r = await clientsGate({ request: new Request(ORIGIN + "/clients/lschreiner/", { headers: HTML }), env, next: async () => new Response("portal") });
  ok(r.status === 302 && /\/login\/\?next=/.test(r.headers.get("Location")), "portal gate signed out still 302");
  globalThis.HTMLRewriter = class { on() { return this; } transform(r) { return r; } };
  const r2 = await clientsGate({ request: new Request(ORIGIN + "/clients/lschreiner/", { headers: { ...HTML, Cookie: lC } }), env, next: async () => new Response("<html><body>portal</body></html>", { headers: { "Content-Type": "text/html" } }) });
  ok(r2.status === 200, "portal gate client still 200 (got " + r2.status + ")");
}

console.log(pass + "/" + (pass + fail) + " passed");
process.exit(fail ? 1 : 0);
