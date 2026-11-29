/**
 * Mute owner-role / owner-session review and Lisa-talk emails.
 *
 * No real emails, no access codes, no secrets printed. Test reviewer hashes are
 * injected only in this process and removed in a finally block.
 *
 * Run: node scripts/mute-owner-alerts-test.mjs
 */
import { allowEmail, allowActorEmail, isPreviewDeploy } from "../functions/_lib/preview-guard.js";
import { REVIEWERS } from "../functions/_lib/reviewers.js";
import { signSessionToken } from "../functions/_lib/owner-session.js";
import { onRequest as pinsOnRequest } from "../functions/api/review-pins.js";
import { onRequest as lisaOnRequest } from "../functions/api/lisa.js";
import fs from "fs";

const results = [];
function pass(name, extra) { results.push({ ok: true, name, extra: extra || "" }); console.log("PASS  " + name + (extra ? "  — " + extra : "")); }
function fail(name, extra) { results.push({ ok: false, name, extra: String(extra || "") }); console.log("FAIL  " + name + "  — " + String(extra || "")); }

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function mockKV() {
  const map = new Map();
  return {
    async get(k, type) {
      const v = map.get(k);
      if (v == null) return null;
      if (type === "json") return JSON.parse(v);
      return v;
    },
    async put(k, v) { map.set(k, typeof v === "string" ? v : JSON.stringify(v)); },
  };
}

function installFetchCapture() {
  const sent = [];
  const prev = globalThis.fetch;
  globalThis.fetch = async (url, opts = {}) => {
    const u = String(url);
    if (u.includes("api.resend.com")) {
      sent.push({ url: u, body: JSON.parse(opts.body || "{}") });
      return { ok: true, status: 200, text: async () => "ok" };
    }
    throw new Error("unexpected fetch: " + u);
  };
  return {
    sent,
    restore() { globalThis.fetch = prev; },
  };
}

function envBase(over = {}) {
  return {
    REVIEWS: mockKV(),
    RESEND_API_KEY: "test-key-not-real",
    CF_PAGES_BRANCH: "main",
    LISA_MOCK: "1",
    ...over,
  };
}

const CLIENT_CODE = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
const OWNER_CODE = "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb";
const SECRET = "a".repeat(32);

async function adminCookie(env, over = {}) {
  const token = await signSessionToken(env, {
    v: 1,
    r: "admin",
    n: "Michael Rivera",
    e: "owner@example.com",
    sid: "s-test",
    mc: false,
    exp: Date.now() + 60 * 60 * 1000,
    ...over,
  });
  return "aa_cl=" + token;
}

async function call(handler, { url, method = "GET", headers = {}, body, env }) {
  const req = new Request(url, {
    method,
    headers: {
      Origin: "https://avataragency.ai",
      ...(body != null ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
    ...(body != null ? { body: JSON.stringify(body) } : {}),
  });
  const res = await handler({ request: req, env });
  const text = await res.text();
  let data = null;
  try { data = JSON.parse(text); } catch { data = text; }
  return { status: res.status, data };
}

function helperTests() {
  if (isPreviewDeploy({}) && isPreviewDeploy({ CF_PAGES_BRANCH: "mute-owner-alerts" }) && !isPreviewDeploy({ CF_PAGES_BRANCH: "main" })) {
    pass("isPreviewDeploy: unset and preview branches are preview; main is production");
  } else fail("isPreviewDeploy");

  const prod = { CF_PAGES_BRANCH: "main" };
  const preview = { CF_PAGES_BRANCH: "mute-owner-alerts" };
  if (allowEmail(prod) && !allowEmail(preview) && !allowEmail({})) pass("allowEmail is true only on production main");
  else fail("allowEmail");

  const owner = { role: "owner", name: "Michael" };
  const andre = { role: "client", name: "Andre" };
  const laurie = { role: "client", name: "Laurie" };
  const greg = { role: "client", name: "Greg" };
  const fakeName = { role: "client", name: "Michael" }; // self-declared dropdown; not owner role

  if (!allowActorEmail(prod, owner) && !allowActorEmail({ ...prod, NOTIFY_OWNER_EVENTS: "0" }, owner) && !allowActorEmail({ ...prod, NOTIFY_OWNER_EVENTS: "" }, owner)) {
    pass("owner events muted by default and when NOTIFY_OWNER_EVENTS is not exactly 1");
  } else fail("owner default mute");

  if (allowActorEmail({ ...prod, NOTIFY_OWNER_EVENTS: "1" }, owner)) pass("NOTIFY_OWNER_EVENTS=1 turns owner alerts back on");
  else fail("NOTIFY_OWNER_EVENTS=1");

  if (allowActorEmail(prod, andre) && allowActorEmail(prod, laurie) && allowActorEmail(prod, greg) && allowActorEmail(prod, { role: "client", name: "Stephanie" })) {
    pass("client/reviewer events still send on production (Andre, Laurie, Greg, Stephanie)");
  } else fail("client events allowed");

  if (allowActorEmail(prod, fakeName) && !allowActorEmail(prod, owner)) {
    pass("self-declared name Michael with role client is not muted (dropdown is unreliable)");
  } else fail("self-declared Michael name must not mute");

  if (!allowActorEmail(preview, andre) && !allowActorEmail(preview, owner) && !allowActorEmail({ ...preview, NOTIFY_OWNER_EVENTS: "1" }, owner)) {
    pass("preview deploys still send no email, even with NOTIFY_OWNER_EVENTS=1");
  } else fail("preview still blocked");
}

async function pinAndLisaTests() {
  const clientHash = await sha256Hex(CLIENT_CODE);
  const ownerHash = await sha256Hex(OWNER_CODE);
  const injected = [];
  const add = (hash, rec) => { REVIEWERS[hash] = rec; injected.push(hash); };
  add(clientHash, { site: "aneidich", role: "client", name: "Andre" });
  add(ownerHash, { site: "*", role: "owner", name: "Michael" });

  const cap = installFetchCapture();
  try {
    // --- box: client sends email ---
    {
      const env = envBase();
      cap.sent.length = 0;
      const r = await call(pinsOnRequest, {
        url: "https://avataragency.ai/api/review-pins?site=aneidich",
        method: "POST",
        headers: { "X-Review-Code": CLIENT_CODE },
        body: { action: "box", page: "/clients/aneidich/", title: "Portal", text: "Please change the headline." },
        env,
      });
      if (r.status === 200 && r.data && r.data.ok && r.data.emailed === true && cap.sent.length === 1 && /Andre/.test(cap.sent[0].body.subject || "")) {
        pass("review-pins box: client event sends one email");
      } else fail("review-pins box client", JSON.stringify({ status: r.status, emailed: r.data && r.data.emailed, n: cap.sent.length, data: r.data }).slice(0, 240));
    }

    // --- box: owner code sends no email ---
    {
      const env = envBase();
      cap.sent.length = 0;
      const r = await call(pinsOnRequest, {
        url: "https://avataragency.ai/api/review-pins?site=aneidich",
        method: "POST",
        headers: { "X-Review-Code": OWNER_CODE },
        body: { action: "box", page: "/clients/aneidich/", title: "Portal", text: "Owner note, should not email." },
        env,
      });
      if (r.status === 200 && r.data && r.data.ok && r.data.emailed === false && cap.sent.length === 0 && r.data.round) {
        pass("review-pins box: owner-code event stamps the round but sends no email");
      } else fail("review-pins box owner code", JSON.stringify({ status: r.status, emailed: r.data && r.data.emailed, n: cap.sent.length, data: r.data }).slice(0, 240));
    }

    // --- box: owner session sends no email ---
    {
      const env = envBase({ CLIENT_SESSION_SECRET: SECRET });
      cap.sent.length = 0;
      const r = await call(pinsOnRequest, {
        url: "https://avataragency.ai/api/review-pins?site=schreiner",
        method: "POST",
        headers: { Cookie: await adminCookie(env) },
        body: { action: "box", page: "/clients/schreiner/", title: "Portal", text: "Owner session note, should not email." },
        env,
      });
      if (r.status === 200 && r.data && r.data.ok && r.data.emailed === false && cap.sent.length === 0) {
        pass("review-pins box: owner-session event sends no email");
      } else fail("review-pins box owner session", JSON.stringify({ status: r.status, emailed: r.data && r.data.emailed, n: cap.sent.length, data: r.data }).slice(0, 240));
    }

    // --- box: owner with NOTIFY_OWNER_EVENTS=1 does send ---
    {
      const env = envBase({ NOTIFY_OWNER_EVENTS: "1" });
      cap.sent.length = 0;
      const r = await call(pinsOnRequest, {
        url: "https://avataragency.ai/api/review-pins?site=aneidich",
        method: "POST",
        headers: { "X-Review-Code": OWNER_CODE },
        body: { action: "box", page: "/clients/aneidich/", title: "Portal", text: "Owner note with flag on." },
        env,
      });
      if (r.status === 200 && r.data && r.data.ok && r.data.emailed === true && cap.sent.length === 1) {
        pass("review-pins box: owner event sends when NOTIFY_OWNER_EVENTS=1");
      } else fail("review-pins box owner flag on", JSON.stringify({ status: r.status, emailed: r.data && r.data.emailed, n: cap.sent.length }).slice(0, 240));
    }

    // --- send: client emails, owner does not ---
    async function addThenSend(code, env) {
      const add = await call(pinsOnRequest, {
        url: "https://avataragency.ai/api/review-pins?site=aneidich",
        method: "POST",
        headers: { "X-Review-Code": code },
        body: { action: "add", page: "/clients/aneidich/", title: "Portal", text: "Pin this asset.", anchor: { px: 0.5, py: 0.5, snippet: "script card" } },
        env,
      });
      if (!(add.data && add.data.ok)) return { add, send: null };
      cap.sent.length = 0;
      const send = await call(pinsOnRequest, {
        url: "https://avataragency.ai/api/review-pins?site=aneidich",
        method: "POST",
        headers: { "X-Review-Code": code },
        body: { action: "send" },
        env,
      });
      return { add, send, n: cap.sent.length };
    }

    {
      const env = envBase();
      const r = await addThenSend(CLIENT_CODE, env);
      if (r.send && r.send.status === 200 && r.send.data.ok && r.send.data.emailed === true && r.n === 1) {
        pass("review-pins send: client event sends one email");
      } else fail("review-pins send client", JSON.stringify(r.send && r.send.data).slice(0, 240));
    }

    {
      const env = envBase();
      const r = await addThenSend(OWNER_CODE, env);
      if (r.send && r.send.status === 200 && r.send.data.ok && r.send.data.emailed === false && r.n === 0) {
        pass("review-pins send: owner-code event sends no email");
      } else fail("review-pins send owner", JSON.stringify(r.send && r.send.data).slice(0, 240));
    }

    // --- Lisa talk reports ---
    async function reportTalk(code, env, headers) {
      const start = await call(lisaOnRequest, {
        url: "https://avataragency.ai/api/lisa?site=aneidich",
        method: "POST",
        headers: { ...(code ? { "X-Review-Code": code } : {}), ...(headers || {}) },
        body: { action: "start" },
        env,
      });
      if (!(start.data && start.data.ok && start.data.talkId)) return { start, report: null, n: cap.sent.length };
      cap.sent.length = 0;
      const report = await call(lisaOnRequest, {
        url: "https://avataragency.ai/api/lisa?site=aneidich",
        method: "POST",
        headers: { ...(code ? { "X-Review-Code": code } : {}), ...(headers || {}) },
        body: {
          action: "report",
          talkId: start.data.talkId,
          messages: [
            { role: "assistant", content: "Hello. Is there anything I can help you with today?" },
            { role: "user", content: "Please change the hero headline." },
          ],
          page: { path: "/clients/aneidich/", title: "Portal" },
          ending: "closed",
        },
        env,
      });
      return { start, report, n: cap.sent.length };
    }

    {
      const env = envBase();
      const r = await reportTalk(CLIENT_CODE, env);
      if (r.report && r.report.status === 200 && r.report.data.ok && r.report.data.emailed === true && r.n === 1) {
        pass("lisa report: client talk sends one email");
      } else fail("lisa report client", JSON.stringify(r.report && r.report.data).slice(0, 240) + " n=" + r.n);
    }

    {
      const env = envBase();
      const r = await reportTalk(OWNER_CODE, env);
      if (r.report && r.report.status === 200 && r.report.data.ok && r.report.data.emailed === false && r.n === 0) {
        pass("lisa report: owner-code talk sends no email");
      } else fail("lisa report owner code", JSON.stringify(r.report && r.report.data).slice(0, 240) + " n=" + r.n);
    }

    {
      const env = envBase({ CLIENT_SESSION_SECRET: SECRET });
      const r = await reportTalk("", env, { Cookie: await adminCookie(env) });
      if (r.report && r.report.status === 200 && r.report.data.ok && r.report.data.emailed === false && r.n === 0) {
        pass("lisa report: owner-session talk sends no email");
      } else fail("lisa report owner session", JSON.stringify({ start: r.start && r.start.data, report: r.report && r.report.data, n: r.n }).slice(0, 280));
    }

    {
      const env = envBase({ NOTIFY_OWNER_EVENTS: "1" });
      const r = await reportTalk(OWNER_CODE, env);
      if (r.report && r.report.status === 200 && r.report.data.ok && r.report.data.emailed === true && r.n === 1) {
        pass("lisa report: owner talk sends when NOTIFY_OWNER_EVENTS=1");
      } else fail("lisa report owner flag on", JSON.stringify(r.report && r.report.data).slice(0, 240) + " n=" + r.n);
    }

    // Spend-cap alerts are not actor-gated: confirm addUsd still uses allowEmail
    // by raising spend past 50% via a client chat is hard without exporting addUsd.
    // Covered as a static wiring check in this file below, and in the preview suite.
  } finally {
    cap.restore();
    for (const h of injected) delete REVIEWERS[h];
  }
}

function staticWiring() {
  const lisa = fs.readFileSync(new URL("../functions/api/lisa.js", import.meta.url), "utf8");
  const pins = fs.readFileSync(new URL("../functions/api/review-pins.js", import.meta.url), "utf8");
  const guard = fs.readFileSync(new URL("../functions/_lib/preview-guard.js", import.meta.url), "utf8");

  if (guard.includes("NOTIFY_OWNER_EVENTS") && guard.includes("export function allowActorEmail") && guard.includes("Reviewing as")) {
    pass("preview-guard documents NOTIFY_OWNER_EVENTS and the Reviewing-as gap");
  } else fail("preview-guard comment/env var missing");

  if ((pins.match(/allowActorEmail\(env, me\)/g) || []).length === 2 && !pins.includes("allowEmail(")) {
    pass("review-pins box and send both use allowActorEmail; no leftover allowEmail");
  } else fail("review-pins wiring");

  if ((lisa.match(/allowActorEmail\(env, me\)/g) || []).length === 1 && (lisa.match(/allowEmail\(env\)/g) || []).length === 1 && /alerted[\s\S]{0,400}allowEmail\(env\)/.test(lisa)) {
    pass("lisa talk reports use allowActorEmail; spend-cap alerts still use allowEmail");
  } else fail("lisa wiring");
}

async function main() {
  console.log("Mute owner alerts tests");
  helperTests();
  staticWiring();
  await pinAndLisaTests();
  const failed = results.filter((r) => !r.ok);
  const passed = results.filter((r) => r.ok);
  console.log("");
  console.log("Result: " + passed.length + " passed, " + failed.length + " failed, of " + results.length);
  if (failed.length) {
    for (const f of failed) console.log("  - " + f.name + ": " + f.extra);
    process.exit(1);
  }
}

main().catch((e) => { console.error(e && e.stack || e); process.exit(1); });
