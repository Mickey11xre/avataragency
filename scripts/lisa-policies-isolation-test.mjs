#!/usr/bin/env node
/**
 * Local checks for Lisa's shared policies + per-site knowledge drafts.
 * No network, no access codes, no secrets. Safe to run on any checkout of this branch.
 *
 *   node scripts/lisa-policies-isolation-test.mjs
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { lisaSystemPrompt } from "../functions/_lib/lisa-prompt.js";
import { LISA_KB_DRAFTS, LISA_STATUS_DRAFTS } from "../functions/_lib/lisa-kb-drafts.js";
import { LISA_POLICIES, lisaPoliciesFor } from "../functions/_lib/lisa-policies.js";
import { SITES, REVIEWERS, findReviewer } from "../functions/_lib/reviewers.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const results = [];
function pass(name, extra) {
  results.push({ ok: true, name });
  console.log("PASS  " + name + (extra ? "  — " + extra : ""));
}
function fail(name, extra) {
  results.push({ ok: false, name });
  console.log("FAIL  " + name + "  — " + String(extra || ""));
}

const FORBIDDEN = /napster/i;
const OTHER = {
  cullen: [/Andre/i, /Neidich/i, /Pothole Heroes/i, /Laurie/i, /Schreiner/i, /Thriving Project/i, /thrivingincollege/i, /Adele/i, /Lady Belle/i],
  schreiner: [/Andre/i, /Neidich/i, /Pothole Heroes/i, /\bGreg\b/, /Cullen/i, /Harvard Investment/i, /harvardinvestmentgroup/i, /Adele/i, /Lady Belle/i],
  aneidich: [/Laurie/i, /Schreiner/i, /Thriving Project/i, /thrivingincollege/i, /\bGreg\b/, /Cullen/i, /Harvard Investment/i, /harvardinvestmentgroup/i, /Adele/i, /Lady Belle/i],
  aharrison: [/Andre/i, /Neidich/i, /Pothole Heroes/i, /Laurie/i, /Schreiner/i, /Thriving Project/i, /thrivingincollege/i, /\bGreg\b/, /Cullen/i, /Harvard Investment/i, /harvardinvestmentgroup/i],
};

function build(siteId, clientName) {
  const site = SITES[siteId];
  return lisaSystemPrompt({
    clientName,
    siteName: site.name,
    kb: LISA_KB_DRAFTS[siteId],
    status: LISA_STATUS_DRAFTS[siteId],
    page: { title: "test", path: site.base + "/" },
    comments: "",
    minutesLeft: 10,
    portal: !!site.portal,
    policies: lisaPoliciesFor(siteId),
  });
}

// --- policies file ---
const policySrc = readFileSync(path.join(ROOT, "functions/_lib/lisa-policies.js"), "utf8");
if (!FORBIDDEN.test(policySrc) && !FORBIDDEN.test(LISA_POLICIES)) pass("policies file has no forbidden vendor/client name");
else fail("policies file has no forbidden vendor/client name", "name present");
if (LISA_POLICIES.includes("avataragency.ai/terms") && LISA_POLICIES.includes("avataragency.ai/privacy") && LISA_POLICIES.includes("avataragency.ai/protection") && /NY law/.test(LISA_POLICIES)) {
  pass("policies cite terms, privacy, likeness protection, and the AI disclosure");
} else fail("policies cite public sources");
if (lisaPoliciesFor("cullen") === LISA_POLICIES && lisaPoliciesFor("schreiner") === LISA_POLICIES && lisaPoliciesFor("aneidich") === LISA_POLICIES && lisaPoliciesFor("hig") === LISA_POLICIES && lisaPoliciesFor("aharrison") === LISA_POLICIES) {
  pass("lisaPoliciesFor returns the same shared block for every site");
} else fail("lisaPoliciesFor returns the same shared block for every site");

// --- sites / reviewers registry ---
if (SITES.cullen && SITES.cullen.lisa === "on" && SITES.cullen.portal === true && SITES.cullen.base === "/clients/cullen") {
  pass("SITES.cullen is a portal with Lisa on");
} else fail("SITES.cullen is a portal with Lisa on", JSON.stringify(SITES.cullen || null));
// 2026-12-12 standard client portal (Michael): Lisa is off on every standard portal; aharrison now follows it.
if (SITES.aharrison && SITES.aharrison.lisa === "off" && SITES.aharrison.portal === true && SITES.aharrison.identity === true && SITES.aharrison.base === "/clients/aharrison") {
  pass("SITES.aharrison is a standard portal with Lisa off and identity on");
} else fail("SITES.aharrison is a standard portal with Lisa off and identity on", JSON.stringify(SITES.aharrison || null));
const adele = Object.values(REVIEWERS).filter((r) => r.name === "Adele");
if (adele.length === 1 && adele[0].site === "aharrison" && adele[0].role === "client") pass("Adele's reviewer record is allowed on aharrison only");
else fail("Adele's reviewer record is allowed on aharrison only", JSON.stringify(adele));
// staff (Stephanie, added 2026-12-05) may also review aharrison; the check is about other clients' reviewers
const otherOnAh = Object.values(REVIEWERS).filter((r) => r.site !== "*" && r.name !== "Adele" && r.role === "client" && (r.site === "aharrison" || (Array.isArray(r.site) && r.site.includes("aharrison"))));
if (!otherOnAh.length) pass("no other client reviewer is allowed on aharrison");
else fail("no other client reviewer is allowed on aharrison", otherOnAh.map((r) => r.name).join(","));
if (SITES.hig && SITES.aneidich && SITES.schreiner) pass("existing hig, aneidich, and schreiner site records still present");
else fail("existing site records still present");

const greg = Object.values(REVIEWERS).find((r) => r.name === "Greg");
if (greg && Array.isArray(greg.site) && greg.site.includes("hig") && greg.site.includes("cullen") && !greg.site.includes("*")) {
  pass("Greg's existing reviewer record is allowed on hig and cullen only");
} else fail("Greg's existing reviewer record is allowed on hig and cullen only", JSON.stringify(greg || null));

// findReviewer still rejects a well-formed unknown code (does not throw)
const unknown = await findReviewer("0123456789abcdef0123456789abcdef", "cullen");
if (unknown === null) pass("findReviewer returns null for an unknown code on cullen");
else fail("findReviewer returns null for an unknown code on cullen", JSON.stringify(unknown));
const badSite = await findReviewer("0123456789abcdef0123456789abcdef", "no-such-site");
if (badSite === null) pass("findReviewer returns null for an unknown site");
else fail("findReviewer returns null for an unknown site");

// owner wildcard still registered
const owners = Object.values(REVIEWERS).filter((r) => r.role === "owner" && r.site === "*");
if (owners.length >= 1 && owners.every((r) => r.name === "Michael")) pass("owner reviewer still has site wildcard");
else fail("owner reviewer still has site wildcard");

// --- prompt isolation ---
for (const [siteId, clientName, mustHave] of [
  ["cullen", "Greg", [/Harvard Investment Group/i, /AI Referral Audit/i, /harvardinvestmentgroup\.com/i, /\/clients\/harvard\//]],
  ["schreiner", "Laurie", [/Thriving Project/i, /thrivingincollege\.org/i]],
  ["aneidich", "Andre", [/Pothole Heroes/i, /Digital Twin Test Run/i]],
  // aharrison has no committed draft yet: notes must still never name another client.
  ["aharrison", "Adele", LISA_KB_DRAFTS.aharrison ? [/Lady Belle/i] : []],
]) {
  const prompt = build(siteId, clientName);
  const policiesAt = prompt.indexOf("AVATARAGENCY POLICIES");
  const notesAt = prompt.indexOf("PROJECT NOTES");
  if (policiesAt >= 0 && notesAt > policiesAt) pass(`${siteId}: policies section appears ahead of project notes`);
  else fail(`${siteId}: policies section appears ahead of project notes`, `policiesAt=${policiesAt} notesAt=${notesAt}`);
  if (prompt.includes(LISA_POLICIES.slice(0, 120))) pass(`${siteId}: shared policies text is in the prompt`);
  else fail(`${siteId}: shared policies text is in the prompt`);
  if (new RegExp(`Only ${clientName}`).test(prompt) && /Never mention or discuss other clients/i.test(prompt)) {
    pass(`${siteId}: prompt tells Lisa to serve only ${clientName}`);
  } else fail(`${siteId}: prompt tells Lisa to serve only ${clientName}`);
  if (!FORBIDDEN.test(prompt)) pass(`${siteId}: prompt has no forbidden vendor/client name`);
  else fail(`${siteId}: prompt has no forbidden vendor/client name`);
  const notes = prompt.slice(notesAt);
  const statusAt = prompt.indexOf("PROJECT STATUS SUMMARY");
  const statusBlock = statusAt >= 0 ? prompt.slice(statusAt, notesAt) : "";
  let leaked = [];
  for (const re of OTHER[siteId]) {
    if (re.test(notes) || re.test(statusBlock)) leaked.push(String(re));
  }
  if (!leaked.length) pass(`${siteId}: project notes and status name only this client`);
  else fail(`${siteId}: project notes and status name only this client`, leaked.join(", "));
  const missing = mustHave.filter((re) => !re.test(notes) && !re.test(statusBlock));
  if (!missing.length) pass(`${siteId}: project notes include this client's expected facts`);
  else fail(`${siteId}: project notes include this client's expected facts`, missing.map(String).join(", "));
}

// --- portal page wiring (static) ---
const cullenHtml = readFileSync(path.join(ROOT, "clients/cullen/index.html"), "utf8");
if (/<script src="\/clients\/_review\/review\.js\?v=11" data-site="cullen" data-mode="portal" defer><\/script>/.test(cullenHtml)) {
  pass("cullen portal loads review.js v11 with data-site=cullen and data-mode=portal");
} else fail("cullen portal loads review.js v11 with data-site=cullen and data-mode=portal");
if (/<a class="brand" href="https:\/\/avataragency\.ai\/"/.test(cullenHtml)) pass("cullen logo links to avataragency.ai");
else fail("cullen logo links to avataragency.ai");
if (/Content on this page may contain AI-generated synthetic performers/.test(cullenHtml) && /NY law/.test(cullenHtml)) {
  pass("cullen footer has the standard AI disclosure");
} else fail("cullen footer has the standard AI disclosure");
if (/harvardinvestmentgroup\.com/.test(cullenHtml) === false && /href="\/clients\/harvard\/"/.test(cullenHtml)) {
  // existing preview links kept; live domain was not previously on this page
  pass("cullen keeps existing /clients/harvard/ preview links");
} else if (/href="\/clients\/harvard\/"/.test(cullenHtml)) {
  pass("cullen keeps existing /clients/harvard/ preview links");
} else fail("cullen keeps existing /clients/harvard/ preview links");
if (/Book a Call/.test(cullenHtml) && /Email Michael/.test(cullenHtml)) pass("cullen keeps Book a Call and Email Michael");
else fail("cullen keeps Book a Call and Email Michael");

// --- aharrison portal wiring (static) ---
const ahHtml = readFileSync(path.join(ROOT, "clients/aharrison/index.html"), "utf8");
// standard portal: no floating review bar / Lisa script on the portal page (comments live in the page boards)
if (!/clients\/_review\/review\.js/.test(ahHtml)) pass("aharrison standard portal does not load the review bar script");
else fail("aharrison standard portal does not load the review bar script");
if (/<a class="brand" href="https:\/\/avataragency\.ai\/"/.test(ahHtml) && /Content on this page may contain AI-generated synthetic performers/.test(ahHtml)) pass("aharrison logo link and AI disclosure footer");
else fail("aharrison logo link and AI disclosure footer");
{ const tabs = [...ahHtml.matchAll(/<a class="tab"[^>]*href="#([^"]+)"/g)].map((m) => m[1]);
  if (JSON.stringify(tabs) === JSON.stringify(["project", "phase1", "phase2"]) && /Active Projects/.test(ahHtml)) pass("aharrison standard tabs: Active Projects, PHASE 1, PHASE 2");
  else fail("aharrison standard tabs: Active Projects, PHASE 1, PHASE 2", tabs.join(",")); }
if (!FORBIDDEN.test(ahHtml)) pass("aharrison page has no forbidden vendor name"); else fail("aharrison page has no forbidden vendor name");
// schreiner is the standard portal: it must not load the review bar at all; aneidich and cullen keep v11 without frame pins
{
  const h = readFileSync(path.join(ROOT, "clients/schreiner/index.html"), "utf8");
  if (!h.includes("/clients/_review/review.js")) pass("clients/schreiner/index.html (standard portal) loads no review bar script");
  else fail("clients/schreiner/index.html (standard portal) loads no review bar script");
}
for (const rel of ["clients/aneidich/index.html", "clients/cullen/index.html"]) {
  const h = readFileSync(path.join(ROOT, rel), "utf8");
  if (h.includes("review.js?v=11") && !h.includes("data-pin-frames")) pass(rel + " stays on review.js v11 without frame pins");
  else fail(rel + " stays on review.js v11 without frame pins");
}

// Lisa must not be added to harvard pages or the live HIG domain via this change
const harvardPages = [
  "clients/harvard/index.html",
  "clients/harvard/about/index.html",
  "clients/harvard/faq/index.html",
];
let higOk = true;
for (const rel of harvardPages) {
  const html = readFileSync(path.join(ROOT, rel), "utf8");
  if (/data-site="cullen"/.test(html) || /data-mode="portal"/.test(html)) higOk = false;
}
if (higOk) pass("Harvard review pages were not given the cullen portal Lisa tag");
else fail("Harvard review pages were not given the cullen portal Lisa tag");

const failed = results.filter((r) => !r.ok);
console.log("\n" + results.filter((r) => r.ok).length + " passed, " + failed.length + " failed, " + results.length + " total");
process.exit(failed.length ? 1 : 0);
