// Gate tests for the staff-only portal prototype (2026-12-18): node scripts/aharrison-prototype-gate-test.mjs
// Runs root middleware -> clients middleware -> route with mocked KV. No network, no real accounts, no real content.
import { onRequest as root } from "../functions/_middleware.js";
import { onRequest as gate } from "../functions/clients/_middleware.js";
import { onRequest as route } from "../functions/clients/aharrison-prototype/[[path]].js";
import { startSession, landingFor } from "../functions/_lib/client-auth.js";

globalThis.HTMLRewriter = class { on() { return this; } transform(r) { return r; } };
class KV {
  constructor() { this.m = new Map(); }
  async get(k, t) { const v = this.m.get(k); if (v == null) return null; return t === "json" ? JSON.parse(v) : t === "arrayBuffer" ? new TextEncoder().encode(v).buffer : v; }
  async put(k, v) { this.m.set(k, String(v)); }
  async delete(k) { this.m.delete(k); }
}
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };
const env = { CLIENT_AUTH: new KV(), REVIEWS: new KV(), CLIENT_SESSION_SECRET: "t".repeat(64), ASSET_RECHECK_MS: 0 };
const P = "/clients/aharrison-prototype/";
for (const f of ["index.html", "phase1-signed.pdf", "phase2-signed.pdf"]) await env.REVIEWS.put("aharrison-prototype:v1:" + f, "SECRET " + f);
async function cookie(role, slugs, extra = {}) {
  const u = { email: role + slugs.join("") + "@example.test", name: "Test", role, slugs, pwv: 1, ...extra };
  await env.CLIENT_AUTH.put("cl:user:" + u.email, JSON.stringify(u));
  return (await startSession(env, u)).cookie.split(";")[0];
}
async function get(path, c, { accept = "text/html", method = "GET" } = {}) {
  const request = new Request("https://x.test" + path, { method, headers: { Accept: accept, ...(c ? { Cookie: c } : {}) } });
  const ctx = (next) => ({ request, env, next });
  const res = await root(ctx(() => gate(ctx(() => route(ctx())))));
  return { s: res.status, loc: res.headers.get("Location") || "", cc: res.headers.get("Cache-Control") || "", cd: res.headers.get("Content-Disposition"), body: await res.text() };
}
const FILES = ["", "index.html", "signed/phase1-signed.pdf", "signed/phase2-signed.pdf"];
const admin = await cookie("admin", ["*"]), staff = await cookie("staff", ["schreiner", "aharrison", "aharrison-prototype"]);
const blocked = {
  "Adele-like client": await cookie("client", ["aharrison"]),
  "client wrongly given the slug": await cookie("client", ["aharrison", "aharrison-prototype"]),
  "client wrongly given *": await cookie("client", ["*"]),
  "staff without the slug": await cookie("staff", ["schreiner", "aharrison"]),
};
for (const f of FILES) {
  let r = await get(P + f); ok(r.s === 302 && r.loc.startsWith("/login/"), `signed out page ${f}: ${r.s}`);
  r = await get(P + f, null, { accept: "*/*" }); ok((r.s === 302 || r.s === 401) && !r.body.includes("SECRET"), `signed out asset ${f}: ${r.s}`);
  for (const [n, c] of Object.entries(blocked)) for (const accept of ["text/html", "*/*"]) { r = await get(P + f, c, { accept }); ok(r.s === 403 && !r.body.includes("SECRET"), `${n} ${f}: ${r.s}`); }
  for (const c of [admin, staff]) { r = await get(P + f, c); ok(r.s === 200 && r.body.includes("SECRET") && /no-store/.test(r.cc) && r.cd === "inline", `staff/admin ${f}: ${r.s} ${r.cc}`); }
}
for (const v of ["/" + P, "/clients//aharrison-prototype/", "/clients%2Faharrison-prototype/", "/clients%5Caharrison-prototype/", "/%63lients/aharrison-prototype/"]) { const r = await get(v); ok(r.s === 301 && r.loc === P, `variant ${v}: ${r.s} ${r.loc}`); }
for (const v of ["/clients%252Faharrison-prototype/", "/clients/aharrison-prototype./", "/clients/aharrison-prototype/index.html."]) { const r = await get(v); ok(!r.body.includes("SECRET"), `variant ${v}: ${r.s}`); }
ok((await get("/clients/AHARRISON-PROTOTYPE/")).s === 302, "upper case is gated");
ok((await get(P + "constructor", admin)).s === 404 && (await get(P + "nope", admin)).s === 404, "unknown files 404");
ok((await get(P, admin, { method: "POST" })).s === 405, "POST refused");
ok((await get(P + "signed/phase1-signed.pdf", await cookie("staff", ["aharrison-prototype"], { must_change: true, email: "mc@example.test" }))).s === 302, "temporary password is sent to change it");
ok(landingFor({ r: "staff", s: ["schreiner", "aharrison", "aharrison-prototype"] }) === "/clients/schreiner/", "staff landing page unchanged");
console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
