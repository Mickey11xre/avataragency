// Tests for /api/unsubscribe (2026-12-25): node scripts/unsubscribe-test.mjs
// Mocked KV only; no network, no live KV. Test emails end in @example.test.
import { onRequestPost, onRequestGet, onRequest as other, normalizeEmail } from "../functions/api/unsubscribe.js";
import { onRequest as auth } from "../functions/api/client-auth.js";
import { hashPassword } from "../functions/_lib/client-auth.js";

class KV {
  constructor() { this.m = new Map(); this.pageSize = 1000; }
  async get(k, t) { const e = this.m.get(k); if (!e) return null; return t === "json" ? JSON.parse(e) : e; }
  async put(k, v) { this.m.set(k, String(v)); }
  async delete(k) { this.m.delete(k); }
  async list({ prefix = "", cursor } = {}) {
    const all = [...this.m.keys()].filter((k) => k.startsWith(prefix)).sort();
    const start = cursor ? parseInt(cursor, 10) : 0;
    const slice = all.slice(start, start + this.pageSize);
    const end = start + slice.length;
    return end < all.length ? { keys: slice.map((name) => ({ name })), list_complete: false, cursor: String(end) } : { keys: slice.map((name) => ({ name })), list_complete: true };
  }
}
let pass = 0, fail = 0;
const ok = (c, msg) => { if (c) { pass++; } else { fail++; console.log("FAIL:", msg); } };
const ORIGIN = "https://avataragency.ai";
const env = { CLIENT_AUTH: new KV(), REVIEWS: new KV(), CLIENT_SESSION_SECRET: "t".repeat(64) };
const PW = "test-pass-" + Math.random().toString(36).slice(2) + "-xyz";
async function addUser(email, role, slugs, name) {
  await env.CLIENT_AUTH.put("cl:user:" + email, JSON.stringify({ email, name, role, slugs, hash: await hashPassword(PW), must_change: false, disabled: false, pwv: 1 }));
}
const L = "laurie.test@example.test", S = "stephanie.test@example.test", M = "owner.test@example.test";
await addUser(L, "client", ["lschreiner"], "Laurie Test");
await addUser(S, "staff", ["lschreiner"], "Stephanie Test");
await addUser(M, "admin", ["*"], "Michael Rivera");
async function login(email) {
  const res = await auth({ request: new Request(ORIGIN + "/api/client-auth", { method: "POST", headers: { Origin: ORIGIN, "Content-Type": "application/json", "CF-Connecting-IP": "1.2.3.4" }, body: JSON.stringify({ action: "login", email, password: PW }) }), env });
  return (res.headers.get("Set-Cookie") || "").split(";")[0];
}
const lC = await login(L), sC = await login(S), mC = await login(M);

async function post(path, body, headers = {}) {
  const res = await onRequestPost({ request: new Request(ORIGIN + path, { method: "POST", headers, body }), env });
  return { status: res.status, j: await res.json(), cc: res.headers.get("Cache-Control"), robots: res.headers.get("X-Robots-Tag") };
}
async function get(cookie) {
  const res = await onRequestGet({ request: new Request(ORIGIN + "/api/unsubscribe", { headers: cookie ? { Cookie: cookie } : {} }), env });
  return { status: res.status, j: await res.json(), cc: res.headers.get("Cache-Control") };
}

// normalization
ok(normalizeEmail("  Person@Example.TEST ") === "person@example.test", "normalize trims and lowercases");
ok(normalizeEmail("a".repeat(250) + "@example.test") === null, "over 254 chars rejected");

// valid JSON POST
const r1 = await post("/api/unsubscribe", JSON.stringify({ email: "  Prospect.One@Example.TEST ", reason: "no thanks" }), { "Content-Type": "application/json" });
ok(r1.status === 200 && r1.j.ok === true && r1.j.email === "prospect.one@example.test" && r1.j.unsubscribedAt && !r1.j.alreadyUnsubscribed, "valid POST -> 200 (got " + r1.status + " " + JSON.stringify(r1.j) + ")");
ok(/no-store/.test(r1.cc) && /noindex/.test(r1.robots), "POST response no-store + noindex");
const stored = JSON.parse(await env.REVIEWS.get("unsub:email:prospect.one@example.test"));
ok(stored && stored.email === "prospect.one@example.test" && stored.unsubscribedAt === r1.j.unsubscribedAt && stored.reason === "no thanks" && stored.source === "page", "writes unsub:email:<email> with record");

await new Promise((r) => setTimeout(r, 5));
const r2 = await post("/api/unsubscribe", JSON.stringify({ email: "prospect.one@example.test" }), { "Content-Type": "application/json" });
ok(r2.status === 200 && r2.j.alreadyUnsubscribed === true && r2.j.unsubscribedAt === r1.j.unsubscribedAt, "second POST idempotent -> alreadyUnsubscribed, same unsubscribedAt");
const stored2 = JSON.parse(await env.REVIEWS.get("unsub:email:prospect.one@example.test"));
ok(stored2.unsubscribedAt === r1.j.unsubscribedAt && stored2.lastRequestedAt && stored2.reason === "no thanks", "idempotent keeps original unsubscribedAt and sets lastRequestedAt");

// invalid / empty
for (const bad of ["", "   ", "not-an-email", "a@b", "a b@example.test", "@example.test", "x@"]) {
  const r = await post("/api/unsubscribe", JSON.stringify({ email: bad }), { "Content-Type": "application/json" });
  ok(r.status === 400 && r.j.ok === false && r.j.error === "Please enter a valid email address.", "invalid email " + JSON.stringify(bad) + " -> 400 (got " + r.status + ")");
}
{ const r = await post("/api/unsubscribe", JSON.stringify({}), { "Content-Type": "application/json" }); ok(r.status === 400, "missing email -> 400"); }
{ const r = await post("/api/unsubscribe", "{bad json", { "Content-Type": "application/json" }); ok(r.status === 400, "bad json -> 400"); }
ok(![...env.REVIEWS.m.keys()].some((k) => k.startsWith("unsub:") && /invalid|not-an| $/.test(k)), "no invalid keys written");

// RFC 8058 one-click
const r3 = await post("/api/unsubscribe?email=oneclick@example.test", "List-Unsubscribe=One-Click", { "Content-Type": "application/x-www-form-urlencoded" });
ok(r3.status === 200 && r3.j.ok && r3.j.email === "oneclick@example.test", "one-click POST -> 200 (got " + r3.status + ")");
const oc = JSON.parse(await env.REVIEWS.get("unsub:email:oneclick@example.test"));
ok(oc && oc.source === "one-click", "one-click source recorded");

// form-encoded with email field
const r4 = await post("/api/unsubscribe", "email=Form.User%40example.test", { "Content-Type": "application/x-www-form-urlencoded" });
ok(r4.status === 200 && r4.j.email === "form.user@example.test", "form-encoded email -> 200");

// GET admin list
{ const r = await get(null); ok(r.status === 401 && r.j.error === "Admin sign-in required", "GET signed out -> 401 (got " + r.status + ")"); }
{ const r = await get("aa_cl=forged.token"); ok(r.status === 401, "GET forged cookie -> 401"); }
{ const r = await get(lC); ok(r.status === 403 && r.j.error === "Forbidden", "GET client -> 403 (got " + r.status + ")"); }
{ const r = await get(sC); ok(r.status === 403 && r.j.error === "Forbidden", "GET staff -> 403 (got " + r.status + ")"); }

// pagination: add more keys than one page
env.REVIEWS.pageSize = 2;
await new Promise((r) => setTimeout(r, 5));
await post("/api/unsubscribe", JSON.stringify({ email: "latest@example.test" }), { "Content-Type": "application/json" });
await env.REVIEWS.put("review:other", "{}");
{ const r = await get(mC);
  const emails = r.j.items.map((i) => i.email);
  ok(r.status === 200 && r.j.ok && r.j.count === 4 && emails.length === 4, "GET admin -> 200 with all 4 opt-outs across pages (got " + r.status + " count " + r.j.count + ")");
  ok(emails[0] === "latest@example.test", "newest first (got " + emails[0] + ")");
  ok(!emails.includes(undefined) && !JSON.stringify(r.j).includes("review:other"), "only unsub:email: keys listed");
  ok(/no-store/.test(r.cc), "GET admin no-store");
}

// other methods
for (const m of ["PUT", "DELETE", "PATCH"]) {
  const res = await other({ request: new Request(ORIGIN + "/api/unsubscribe", { method: m }), env });
  ok(res.status === 405, m + " -> 405 (got " + res.status + ")");
}

console.log((fail ? "FAILED" : "PASSED") + ": " + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
