/**
 * Clearanda command center: storage and who may do what. Not a route.
 *
 * Storage: the PRIVATE R2 bucket bound as CLEARANDA_OPS, used for Clearanda only. Never turn on public access for it.
 *   status/<agent-id>.json     the last good file from each agent     rejected/<agent-id>.json   why its newest file was refused
 *   decisions.json  controls.json  questions.json                     sync.json                  the PC sync's last report
 *   page/<file>                the dashboard page, fonts and logos (the repo is public, so the page is not in git)
 * R2 and not KV: a read is always the latest copy, and a save can be refused if someone else saved first, so no approval is lost.
 *
 * People: the aa_cl sign-in, checked against the live account on every request.
 *   role "admin"                              -> owner: reads and acts
 *   role "client" with the slug clearanda-ops -> viewer: reads only
 *   anyone else (clients, AvatarAgency staff) -> refused
 * The PC sync: Authorization: Bearer <CLEARANDA_SYNC_KEY>. It can push status files and read the return files, nothing else.
 * An agent: Authorization: Bearer ca_<agent-id>_<64 hex>. It can push its own status file and read its own entries, nothing else.
 *   The hex is HMAC-SHA256(CLEARANDA_SYNC_KEY, "clearanda-agent:<agent-id>:<version>"), so there is no extra secret to store here.
 *   Make the keys on the PC with 2ND_BRAIN/clearanda-ops/dashboard/agent-keys.mjs. To cancel one agent's key, raise its number in
 *   KEY_VERSION and deploy. A new CLEARANDA_SYNC_KEY cancels them all.
 */
import { configured, getClientSession } from "./client-auth.js";
import { EMPTY } from "./clearanda-core.js";

export const SLUG = "clearanda-ops";
export const HOME = "/clearanda/dashboard/";
export const LOGIN = "/login/?next=" + encodeURIComponent(HOME);
export const CHANGE = "/login/change/?next=" + encodeURIComponent(HOME);
export const PRIVATE = {
  "Cache-Control": "private, no-store", "Vary": "Cookie", "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff", "Referrer-Policy": "same-origin", "X-Frame-Options": "DENY",
};
export const reply = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { ...PRIVATE, "Content-Type": "application/json; charset=utf-8" } });

export const ready = (env) => configured(env) && !!env.CLEARANDA_OPS;

/** { role: "owner"|"viewer", by } or { status: 401|403, change? } */
export async function who(env, request) {
  const s = await getClientSession(env, request, { deep: true });
  if (!s) return { status: 401 };
  if (s.mc) return { status: 401, change: true };
  const by = String(s.n || "").trim().split(/\s+/)[0].toLowerCase().slice(0, 40) || "owner";
  if (s.r === "admin") return { role: "owner", by, session: s };
  if (s.r === "client" && (s.s || []).includes(SLUG)) return { role: "viewer", by, session: s };
  return { status: 403 };
}

export const KEY_VERSION = {   // the agents that may report directly
  "real-estate-search": 1, "outbound-prospecting": 1, "night-desk": 1, "estimate-follow-up": 1, "crew-dispatch": 1,
  "client-status-digest": 1, "covered": 1, "job-cost-reviewer": 1, "legal-counsel": 1,
  "walkthrough-tool": 1,   // not an agent: the live walkthrough on Michael's laptop. This key can only send walkthroughs.
};
/** The agent id this request's key belongs to, or null. */
export async function agentFor(env, request) {
  const secret = String(env.CLEARANDA_SYNC_KEY || ""), m = /^Bearer ca_([a-z0-9-]{1,60})_([0-9a-f]{64})$/.exec(request.headers.get("Authorization") || "");
  if (secret.length < 32 || !m || !Object.hasOwn(KEY_VERSION, m[1])) return null;
  const enc = new TextEncoder(), key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
  const sig = Uint8Array.from(m[2].match(/../g), (h) => parseInt(h, 16));
  return (await crypto.subtle.verify("HMAC", key, sig, enc.encode(`clearanda-agent:${m[1]}:${KEY_VERSION[m[1]]}`))) ? m[1] : null;
}

async function digest(text) { return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))); }
export async function isSync(env, request) {
  const key = String(env.CLEARANDA_SYNC_KEY || ""), m = /^Bearer (\S{1,200})$/.exec(request.headers.get("Authorization") || "");
  if (key.length < 32 || !m) return false;
  const [a, b] = await Promise.all([digest(key), digest(m[1])]);
  let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
}

async function readJson(env, key) {
  const o = await env.CLEARANDA_OPS.get(key);
  return o ? { etag: o.etag, value: JSON.parse(await o.text()) } : null;
}
export const putJson = (env, key, value, options) => env.CLEARANDA_OPS.put(key, JSON.stringify(value, null, 2) + "\n", { httpMetadata: { contentType: "application/json" }, ...options });

async function under(env, prefix, via = {}) {
  const out = {}; let cursor;
  do {
    const page = await env.CLEARANDA_OPS.list({ prefix, cursor });
    await Promise.all(page.objects.map(async (o) => { const g = await env.CLEARANDA_OPS.get(o.key); if (g) { const k = o.key.slice(prefix.length); via[k] = g.customMetadata?.via || "pc"; out[k] = await g.text(); } }));
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  return out;
}
/** { "<agent-id>.json": text }. Pass an object as via to learn who delivered each one: "agent" or "pc". */
export const statusFiles = (env, via) => under(env, "status/", via);
export async function rejectedFiles(env) { return Object.values(await under(env, "rejected/")).map((t) => JSON.parse(t)); }
export const lastSync = async (env) => (await readJson(env, "sync.json"))?.value || null;

/** The three return files plus their version tags. A missing file reads as empty. */
export async function returnFiles(env) {
  const names = Object.keys(EMPTY), got = await Promise.all(names.map((n) => readJson(env, n + ".json")));
  return {
    files: Object.fromEntries(names.map((n, i) => [n, got[i]?.value || EMPTY[n]])),
    etags: Object.fromEntries(names.map((n, i) => [n, got[i]?.etag || null])),
    exists: Object.fromEntries(names.map((n, i) => [n, !!got[i]])),
  };
}
/** Save one return file only if nobody saved it since it was read. False = somebody did; read again and retry. */
export async function saveReturn(env, name, value, etag) {
  const onlyIf = etag ? { etagMatches: etag } : new Headers({ "If-None-Match": "*" });
  return !!(await putJson(env, name + ".json", value, { onlyIf }));
}
