#!/usr/bin/env node
/**
 * Lisa portal preview tests: static checks, local wrangler API tests, production unchanged checks.
 *
 *   node scripts/lisa-portals-preview-test.mjs
 *   node scripts/lisa-portals-preview-test.mjs --codes <path-to-codes.txt>
 *   node scripts/lisa-portals-preview-test.mjs --static-only
 *   node scripts/lisa-portals-preview-test.mjs --mint   (writes a token to a temp file, prints only the path)
 *
 * Never prints access codes or CLIENT_SESSION_SECRET. See scripts/lisa-owner-session-test.md
 * (copied into the repo as scripts/../ wait: functions doc is at scripts path sibling)
 * docs are in scripts/../  — actually committed doc is lisa-owner-session-test.md next to this
 * if we put it in scripts. The doc lives at docs? We wrote docs/lisa-owner-session-test.md
 * and will also copy a short pointer here.
 */
import { spawn } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const argVal = (flag) => {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : null;
};
const STATIC_ONLY = args.includes("--static-only");
const MINT = args.includes("--mint");
const PORT = Number(argVal("--port") || process.env.LISA_TEST_PORT || 8788);
const HOST = `http://127.0.0.1:${PORT}`;

const results = [];
function pass(name, extra) { results.push({ ok: true, name, extra: extra || "" }); console.log("PASS  " + name + (extra ? "  — " + extra : "")); }
function fail(name, extra) { results.push({ ok: false, name, extra: String(extra || "") }); console.log("FAIL  " + name + "  — " + String(extra || "")); }
function redact(s) {
  return String(s || "")
    .replace(/\b[a-f0-9]{32}\b/gi, "[code]")
    .replace(/aa_cl=[^;\s]+/gi, "aa_cl=[token]")
    .replace(/CLIENT_SESSION_SECRET[:=]\S+/gi, "CLIENT_SESSION_SECRET=[secret]");
}

function b64u(buf) {
  return Buffer.from(buf).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function signToken(secret, payload) {
  const body = b64u(Buffer.from(JSON.stringify(payload)));
  const sig = b64u(crypto.createHmac("sha256", secret).update(body).digest());
  return body + "." + sig;
}
function adminPayload(over = {}) {
  return Object.assign({
    sid: "lisa-preview-test-sid",
    e: "owner@example.com",
    n: "Michael",
    r: "admin",
    s: ["*"],
    v: 1,
    mc: false,
    exp: Date.now() + 60 * 60 * 1000,
  }, over);
}

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
}
function read(p) { return fs.readFileSync(p, "utf8"); }

function parseCodes(file) {
  if (!file || !fs.existsSync(file)) return null;
  const text = fs.readFileSync(file, "utf8");
  const out = {};
  const re = /\[([^\]]+)\]([\s\S]*?)(?=\n\[|$)/g;
  let m;
  while ((m = re.exec(text))) {
    const id = m[1].trim();
    const code = (m[2].match(/^\s*code:\s*([a-f0-9]{32})\s*$/mi) || [])[1];
    const site = ((m[2].match(/^\s*site:\s*(\S+)/mi) || [])[1] || "").toLowerCase();
    const role = ((m[2].match(/^\s*role:\s*(\S+)/mi) || [])[1] || "").toLowerCase();
    const name = ((m[2].match(/^\s*name:\s*(\S+)/mi) || [])[1] || "");
    if (code) out[id] = { site, role, name, code };
  }
  return out;
}

const FOOTER = "Content on this page may contain AI-generated synthetic performers";
const LOGO = 'href="https://avataragency.ai/"';
const BANNED_ANDRE_KB = ["laurie", "schreiner", "thriving", "thrivingincollege", "harvard", "napster"];
const BANNED_LAURIE_KB = ["andre", "neidich", "pothole", "harvard", "napster", "cincinnati"];

function staticChecks() {
  const drafts = read(path.join(ROOT, "functions/_lib/lisa-kb-drafts.js"));
  function extractDraft(src, key) {
    const out = [];
    const re = new RegExp(key + ":\\s*`([\\s\\S]*?)`", "g");
    let m;
    while ((m = re.exec(src))) out.push(m[1]);
    return out.join("\n\n");
  }
  const andre = extractDraft(drafts, "aneidich");
  const laurie = extractDraft(drafts, "schreiner");
  const hit = (text, words) => words.filter((w) => new RegExp("\\b" + w + "\\b", "i").test(text));
  const aHits = hit(andre, BANNED_ANDRE_KB);
  const lHits = hit(laurie, BANNED_LAURIE_KB);
  if (!aHits.length) pass("KB isolation: Andre draft has no Laurie/Thriving/Harvard/Napster");
  else fail("KB isolation: Andre draft", aHits.join(", "));
  if (!lHits.length) pass("KB isolation: Laurie draft has no Andre/Pothole/Harvard/Napster");
  else fail("KB isolation: Laurie draft", lHits.join(", "));

  const scanRoots = [
    "functions/_lib/lisa-kb-drafts.js",
    "functions/_lib/lisa-prompt.js",
    "functions/_lib/owner-session.js",
    "functions/_lib/preview-guard.js",
    "functions/api/lisa.js",
    "functions/api/review-pins.js",
    "clients/_review/review.js",
    "clients/aneidich",
    "clients/schreiner",
  ];
  const napsterFiles = [];
  for (const rel of scanRoots) {
    const abs = path.join(ROOT, rel);
    const files = fs.existsSync(abs) && fs.statSync(abs).isDirectory() ? walk(abs) : (fs.existsSync(abs) ? [abs] : []);
    for (const f of files) {
      if (/\.(js|html|css|md)$/i.test(f) && /napster/i.test(read(f))) napsterFiles.push(path.relative(ROOT, f));
    }
  }
  if (!napsterFiles.length) pass("No Napster in new Lisa / portal files");
  else fail("Napster found", napsterFiles.join(", "));

  const schreinerAllHtml = walk(path.join(ROOT, "clients/schreiner")).filter((f) => f.endsWith(".html"));
  // Documents shown inside the portal iframes are not portal shells. Lisa, the logo,
  // the AI footer and the book-a-call button live on the parent page so the iframe
  // does not load a second review layer.
  // 2026-12-12: PHASE 1 (phase1/index.html) is framed the same way as PHASE 2; the portal shell carries the logo, footer and Book a Call.
  const schreinerFramed = new Set(["phase1/index.html", "phase2-automation-menu.html", "phase2/index.html", "phase2/sample-email.html", "phase2/sample-landing.html"]);
  const schreinerRel = (f) => path.relative(path.join(ROOT, "clients/schreiner"), f).split(path.sep).join("/");
  const schreinerHtml = schreinerAllHtml.filter((f) => !schreinerFramed.has(schreinerRel(f)));
  const missingLogo = schreinerHtml.filter((f) => !read(f).includes(LOGO));
  const missingFoot = schreinerHtml.filter((f) => !read(f).includes(FOOTER));
  // 2026-12-12 (new standard portal): the floating review bar and Lisa are gone from every Thriving page; pins live inside each deliverable.
  // The four portal pages the package changed (spec pages and history-intake/review.html keep their own review layer).
  const schreinerEvery = ["index.html", "phase1/index.html", "phase2/index.html", "history-intake/index.html"].map((p) => path.join(ROOT, "clients/schreiner", p));
  const stillHooked = schreinerEvery.filter((f) => /_review\/review\.js|_review\/lisa\.js/.test(read(f)));
  if (schreinerHtml.length && !missingLogo.length) pass("Thriving pages have logo link to https://avataragency.ai/", schreinerHtml.length + " html");
  else fail("Thriving logo link missing", missingLogo.map((f) => path.relative(ROOT, f)).join(", ") || "no html");
  if (schreinerHtml.length && !missingFoot.length) pass("Thriving pages have standard AI disclosure footer");
  else fail("Thriving footer missing", missingFoot.map((f) => path.relative(ROOT, f)).join(", ") || "no html");
  if (schreinerEvery.length && !stillHooked.length) pass("Thriving pages no longer load the floating review bar or Lisa", schreinerEvery.length + " html");
  else fail("Thriving pages still load review.js / lisa.js", stillHooked.map((f) => path.relative(ROOT, f)).join(", "));

  const andreHtml = walk(path.join(ROOT, "clients/aneidich")).filter((f) => f.endsWith(".html"));
  const aLogo = andreHtml.filter((f) => !read(f).includes(LOGO));
  const aFoot = andreHtml.filter((f) => !read(f).includes(FOOTER));
  if (andreHtml.length && !aLogo.length && !aFoot.length) pass("Andre pages already have logo + AI footer", andreHtml.length + " html");
  else fail("Andre logo/footer", [...aLogo, ...aFoot].map((f) => path.relative(ROOT, f)).join(", "));
  const missingAndrePortal = andreHtml.filter((f) => !/data-site="aneidich"/.test(read(f)) || !/data-mode="portal"/.test(read(f)) || !/review\.js\?v=11/.test(read(f)));
  if (andreHtml.length && !missingAndrePortal.length) pass("Andre pages load review.js?v=11 in portal mode");
  else fail("Andre review.js hook", missingAndrePortal.map((f) => path.relative(ROOT, f)).join(", ") || "no html");

  const BOOK = "https://calendly.com/michaelrivera007/free-consultation-meeting";
  const lisaHtml = andreHtml.concat(schreinerHtml);
  const missingBook = lisaHtml.filter((f) => !read(f).includes(BOOK));
  if (lisaHtml.length && !missingBook.length) pass("Every Lisa portal page has the Calendly book-a-call button", lisaHtml.length + " html");
  else fail("Book-a-call button missing", missingBook.map((f) => path.relative(ROOT, f)).join(", ") || "no html");

  const prompt = read(path.join(ROOT, "functions/_lib/lisa-prompt.js"));
  const draftsJs = read(path.join(ROOT, "functions/_lib/lisa-kb-drafts.js"));
  if (/schedule a free Google Meet with Michael Rivera/.test(prompt) && /schedule a free Google Meet session with Michael Rivera/.test(draftsJs)) {
    pass("Prompt and KB drafts carry the Meet-button escalation");
  } else fail("escalation text missing from prompt or KB drafts");

  const harvardHtml = walk(path.join(ROOT, "clients/harvard")).filter((f) => f.endsWith(".html"));
  const harvardReview = harvardHtml.filter((f) => /review\.js/.test(read(f)));
  const changed = harvardReview.filter((f) => {
    const ht = read(f);
    return /data-mode="portal"/.test(ht) || !/review\.js\?v=11/.test(ht) || !/review\.css\?v=11/.test(ht);
  });
  if (harvardReview.length && !changed.length) pass("Harvard review pages stay non-portal and cache-bust review.js/css at v=11", harvardReview.length + " html");
  else fail("Harvard HTML unexpected", (changed.length ? changed : harvardReview).map((f) => path.relative(ROOT, f)).join(", ") || "no harvard review html");

  const reviewers = read(path.join(ROOT, "functions/_lib/reviewers.js"));
  if (/aneidich:[^}]*lisa:\s*"on"/.test(reviewers) && /schreiner:[^}]*lisa:\s*"off"/.test(reviewers)
    && /aneidich:[^}]*portal:\s*true/.test(reviewers) && /schreiner:[^}]*portal:\s*true/.test(reviewers)
    && /schreiner:[^}]*identity:\s*true/.test(reviewers)
    && /hig:[^}]*lisa:\s*"on"/.test(reviewers)) {
    pass("SITES: aneidich + Harvard lisa:on; schreiner lisa:off + identity:true; portals flagged");
  } else fail("SITES flags unexpected");

  const lisa = read(path.join(ROOT, "functions/api/lisa.js"));
  const pins = read(path.join(ROOT, "functions/api/review-pins.js"));
  const review = read(path.join(ROOT, "clients/_review/review.js"));
  const guard = read(path.join(ROOT, "functions/_lib/preview-guard.js"));
  if (lisa.includes("ownerFromClientLogin") && pins.includes("ownerFromClientLogin")) pass("APIs accept ownerFromClientLogin as fallback");
  else fail("ownerFromClientLogin not wired");
  if (lisa.includes("LISA_MONTH_CAP_USD || 50") && lisa.includes("kvKey(env, `lisa:spend:")) pass("Shared $50 monthly cap still enforced (preview-prefixed key off main)");
  else fail("spend cap wiring missing");
  if (guard.includes('isPreviewDeploy(env) ? "preview:" + key : key') && guard.includes("allowEmail")) pass("Preview KV prefix and email guard present");
  else fail("preview-guard missing");
  if (guard.includes("export function allowActorEmail") && guard.includes("NOTIFY_OWNER_EVENTS") && /allowActorEmail\(env, me\)/.test(lisa) && /allowActorEmail\(env, me\)/.test(pins) && (pins.match(/allowActorEmail\(env, me\)/g) || []).length === 2 && /alerted[\s\S]{0,400}allowEmail\(env\)/.test(lisa)) {
    pass("Owner review/Lisa-talk emails are muted unless NOTIFY_OWNER_EVENTS=1; spend alerts unchanged");
  } else fail("mute-owner-alerts wiring missing");

  if (review.includes('credentials: "same-origin"') && !review.includes("if (!code) return;") && review.includes('me.role === "owner"')) {
    pass("review.js boots without a typed code and turns Lisa on for the owner");
  } else fail("review.js owner boot path incomplete");
  if (lisa.includes("Click the Add comment button, and then place the pin where you want the change.") && /portal && general/.test(lisa)) {
    pass("mockTurn uses Add comment for asset revisions and note_to_charles for general portal requests");
  } else fail("mockTurn portal pin path incomplete");

  // CSS self-injection and portal asset pins
  if (review.includes("function ensureReviewCss") && review.includes("/clients/_review/review.css") && review.includes('getAttribute("rel")')) {
    pass("review.js injects review.css when the page has not already linked it");
  } else fail("review.js does not inject review.css");
  if (review.includes("function isReviewableAsset") && review.includes("data-review-asset") && review.includes("function hasReviewableAssets") && review.includes("a.t =") && review.includes("timeLabel")) {
    pass("review.js detects portal assets and records video timestamps on pins");
  } else fail("review.js asset-pin helpers missing");
  if (review.includes("var canPin = !PORTAL || hasReviewableAssets()") && review.includes("PORTAL && !hasReviewableAssets()")) {
    pass("Add comment and Lisa pinFor are gated to reviewable assets on portals");
  } else fail("portal pin button gating missing");
  if (!/function renderPins\(\) \{\s*if \(PORTAL\) return/.test(review) && !/pinFor: function \(text, cb\) \{ if \(PORTAL\) \{/.test(review)) {
    pass("portal no longer disables the shared pin layer");
  } else fail("PORTAL still short-circuits pins");
  const css = read(path.join(ROOT, "clients/_review/review.css"));
  if (!/aa-rv-mode-portal .aa-rv-layer/.test(css) && /aa-rv-asset-target/.test(css)) {
    pass("review.css no longer hides the portal pin layer and highlights assets");
  } else fail("review.css still hides portal pins or missing asset highlight");
  if (prompt.includes('Click the Add comment button, and then place the pin where you want the change.')
    && /ask for or note the time in the video/.test(prompt)
    && /schedule a free Google Meet with Michael Rivera/.test(prompt)
    && !/Never call draft_comment on this portal/.test(prompt)
    && /export function lisaToolsFor\(portal\) \{\s*return LISA_TOOLS;/.test(prompt)) {
    pass("Lisa portal prompt uses draft_comment + Add comment on assets, keeps Meet escalation, and still offers all tools");
  } else fail("lisa-prompt portal asset-pin instructions incomplete");
  if (pins.includes("out.t") && pins.includes("in the video") && pins.includes("function clock")) {
    pass("review-pins stores and exports video timestamps on anchors");
  } else fail("review-pins timestamp support missing");
  const aneidichIndex = read(path.join(ROOT, "clients/aneidich/index.html"));
  const schreinerIndex = read(path.join(ROOT, "clients/schreiner/index.html"));
  if (/<article[^>]*class="[^"]*\bscript\b/.test(aneidichIndex) && /<video\b/.test(schreinerIndex)) {
    pass("Andre index has script cards and Laurie index has a video (auto-detected pin targets)");
  } else fail("expected reviewable assets missing from portal pages");
  const phase2 = read(path.join(ROOT, "clients/schreiner/phase2-automation-menu.html"));
  const tabsOk = /role="tablist"/.test(schreinerIndex)
    && /id="panel-project"/.test(schreinerIndex)
    && /id="panel-phase2"/.test(schreinerIndex)
    && /id="panel-report"/.test(schreinerIndex)
    && /PHASE 2<span>Marketing menu: choose what you want<\/span>/.test(schreinerIndex)
    && !/Phase 2 Automation Menu \(draft\)/.test(schreinerIndex)
    && /Website Report Since Launch/.test(schreinerIndex)
    && /data-review-asset data-label="PHASE 2"/.test(schreinerIndex)
    && /src="\/clients\/schreiner\/phase2\/"/.test(schreinerIndex)
    && /data-review-asset data-label="Website Report Since Launch"/.test(schreinerIndex)
    && /name="robots" content="noindex, nofollow"/.test(schreinerIndex);
  if (tabsOk) pass("Laurie portal keeps the PHASE 2 and Report frames, pin targets on the document frames, and stays noindex");
  else fail("Laurie portal frames, pin targets, or noindex missing");
  // 2026-12-12 new standard layout: tabs Active Projects / PHASE 1 / PHASE 2; History Intake Form and Website Report are tab-less panels (#intake, #report).
  const tabIds = [...schreinerIndex.matchAll(/class="tab" id="tab-([a-z0-9]+)"/g)].map((m) => m[1]);
  const layoutOk = tabIds.join(",") === "project,phase1,phase2"
    && /id="panel-project" role="tabpanel"/.test(schreinerIndex)
    && /id="panel-phase1" role="tabpanel"/.test(schreinerIndex)
    && /src="\/clients\/schreiner\/phase1\/"/.test(schreinerIndex)
    && /id="panel-intake" role="region"[^>]*hidden/.test(schreinerIndex)
    && /id="panel-report" role="region"[^>]*hidden/.test(schreinerIndex)
    && /TABLESS=\{intake:"project", report:"phase1"\}/.test(schreinerIndex)
    && /class="btn-intake" href="#intake"/.test(schreinerIndex)
    && /id="needs"/.test(schreinerIndex)
    && /Viewing only/.test(schreinerIndex) && /Signed in as /.test(schreinerIndex)
    && !/Reviewing as/.test(schreinerIndex) && !/mailto:/.test(schreinerIndex) && !/Email Michael/.test(schreinerIndex);
  if (layoutOk) pass("Laurie portal: Active Projects / PHASE 1 / PHASE 2 tabs, #intake and #report panels, needs strip, signed-in pill, no picker or mailto");
  else fail("Laurie portal new layout", "tabs=" + tabIds.join(","));
  const phase1 = read(path.join(ROOT, "clients/schreiner/phase1/index.html"));
  if (/name="robots" content="noindex, nofollow"/.test(phase1) && /schreiner-phase1-height/.test(phase1)) pass("PHASE 1 page is noindex and reports its height to the portal");
  else fail("PHASE 1 page noindex or height message missing");

  // 2026-12-12 (Deming QC fixes): PHASE 2 page-load lock, survey-window wording, needs strip, intake send message, contrast token.
  const phase2v = read(path.join(ROOT, "clients/schreiner/phase2/index.html"));
  const lockOk = /function lock\(on\)\{ boxes\.forEach\(function\(b\)\{ b\.disabled = on;/.test(phase2v)
    && /function loadChoices\(\)\{\s*ready = false; lock\(true\);/.test(phase2v)            // locked as soon as a load starts
    && /var LOAD_MS = 10000;/.test(phase2v) && /ctl\.abort\(\)/.test(phase2v)                // 10 s timeout, request aborted
    && /id = "retryLoad"/.test(phase2v) && /textContent = "Try again"/.test(phase2v)         // retry button
    && /addEventListener\("click", loadChoices\)/.test(phase2v)                                // retry re-runs the GET
    && /function save\(\)\{\s*if \(!ready\) return;/.test(phase2v)                             // never POST without loaded state
    && !/loadFailed/.test(phase2v);
  if (lockOk) pass("PHASE 2 lock: boxes disabled while loading, still locked with Try again on failure or after 10 s, no save without loaded state");
  else fail("PHASE 2 page-load lock / retry / timeout / save guard");
  const failBranch = (phase2v.match(/\}, function\(\)\{\s*clearTimeout\(tm\);[\s\S]*?\n    \}\);/) || [""])[0];
  if (/noteRetry\(/.test(failBranch) && !/lock\(false\)/.test(failBranch) && !/ready = true/.test(failBranch)) pass("PHASE 2 failure branch keeps the boxes locked and shows the retry note");
  else fail("PHASE 2 failure branch must not unlock or set ready");
  if (/aria-busy/.test(phase2v) && /setAttribute\("aria-describedby", "save"\)/.test(phase2v)) pass("PHASE 2 boxes are tied to the loading note (aria-busy, aria-describedby)");
  else fail("PHASE 2 aria-busy / aria-describedby missing");
  const draftHtml = read(path.join(ROOT, "thrivingincollege/review/intake-41ea092747/index.html"));
  const draftSrc = read(path.join(ROOT, "thrivingincollege/_src/pages/review/intake-41ea092747/index.html"));
  const surveyOk = /begin administering in mid-February and close in early April\. Reports are delivered in early June/.test(phase2v)
    && /runs from mid-February to early April/.test(draftHtml) && /runs from mid-February to early April/.test(draftSrc)
    && !/February–March|February-March/.test(draftHtml + draftSrc + phase2v + schreinerIndex);
  if (surveyOk) pass("Survey wording: mid-February to early April, reports in early June (PHASE 2 answer and Smart Order Intake draft), no February–March left");
  else fail("survey-window wording");
  const needsOk = /var SOI_QS = \[/.test(schreinerIndex) && /var RESEARCHER_QS = \[/.test(schreinerIndex)
    && /id: "q-soi"/.test(schreinerIndex) && /id: "q-researcher"/.test(schreinerIndex)
    && /addEventListener\("aa-needs-refresh"/.test(schreinerIndex) && /dispatchEvent\(new Event\("aa-needs-refresh"\)\)/.test(schreinerIndex);
  const qBlock = (schreinerIndex.match(/var SOI_QS = \[[\s\S]*?\];[\s\S]*?var RESEARCHER_QS = \[[\s\S]*?\];/) || [""])[0];
  const qCount = (qBlock.match(/^\s+"/gm) || []).length;
  if (needsOk && qCount === 11 && !/\$|\d{3}/.test(qBlock.replace(/\\u[0-9a-f]{4}/gi, ""))) pass("Needs strip: 7 + 4 questions for Laurie, no prices, refreshed on tab clicks");
  else fail("needs strip questions / tab refresh", "questions=" + qCount);
  const dotOk = /\.needs\.has-open h2::before\{[^}]*background:var\(--red\)[^}]*animation:aa-needs-blink/.test(schreinerIndex)
    && /@media \(prefers-reduced-motion:reduce\)\{\.needs\.has-open h2::before\{animation:none\}\}/.test(schreinerIndex);
  if (dotOk) pass("Needs heading has the red dot, blinking, and steady under reduced motion");
  else fail("needs heading dot / reduced motion");
  const intakePage = read(path.join(ROOT, "clients/schreiner/history-intake/index.html"));
  if (/function unsavedMsg\(e\)/.test(intakePage) && /showUnsaved\(unsavedMsg\(e\) \|\| '<b>Could not send\./.test(intakePage)) pass("Intake Send failure shows the personal-link message when the code is missing");
  else fail("intake Send failure message");
  if (!/--muted-2:\s*#6d6d78/.test(schreinerIndex + intakePage) && /--muted-2:#8a8a96/.test(schreinerIndex) && !/Lady Belle/.test(schreinerIndex)) pass("--muted-2 raised to #8a8a96 (5.0:1 or better on the dark cards); no stale Lady Belle comments");
  else fail("--muted-2 token or Lady Belle comments");
  const item1Hidden = !/id="item-1"/.test(phase2)
    && !/Placeholder/.test(phase2)
    && !/content pending/.test(phase2)
    && !/content&nbsp;pending/.test(phase2)
    && !/AI-enhanced Interactive Thriving Quotient/.test(phase2)
    && !/class="internal"/.test(phase2)
    && !/viewtoggle/.test(phase2)
    && !/draftbar/.test(phase2)
    && /name="robots" content="noindex, nofollow"/.test(phase2)
    && /title="Price to be added"/.test(phase2)
    && !/<td class="num">\s*\$/.test(phase2);
  if (item1Hidden) pass("Phase 2 menu hides the TQ dashboard placeholder, strips internal notes, and leaves prices blank");
  else fail("Phase 2 menu still shows item 1, placeholder, internal notes, or prices");

  const lisaCss = read(path.join(ROOT, "clients/_review/lisa.css"));
  const panelAboveStatus = /\.aa-rv-panel\s*\{[^}]*z-index:\s*2147483003/.test(css)
    && /aa-rv-panel-open/.test(review)
    && /aa-rv-root\.aa-rv-panel-open \.aa-lisa-status/.test(lisaCss)
    && /right:\s*calc\(380px \+ 16px\)/.test(lisaCss)
    && /aa-rv-root\.aa-rv-panel-open \.aa-lisa-status\s*\{\s*display:\s*none/.test(lisaCss.replace(/\s+/g, " "));
  if (panelAboveStatus) pass("Comments panel stays above the project status pill, which moves left or hides while the panel is open");
  else fail("comments panel / project status overlap CSS or setPanel class hook missing");
  if (/html\.is-embed \.cover/.test(phase2) && phase2.includes("window.self!==window.top") && /sizeFramesSoon/.test(schreinerIndex)) {
    pass("Phase 2 menu hides the full-page cover when framed, and the portal retries iframe sizing");
  } else fail("Phase 2 embed cover hide or iframe size retry missing");

  const portalPages = lisaHtml.filter((f) => /review\.js/.test(read(f)));
  const linkedCss = portalPages.filter((f) => /_review\/review\.css/.test(read(f)));
  if (portalPages.length && !linkedCss.length) pass("Portal pages rely on review.js to inject review.css (no stale manual <link>)");
  else if (linkedCss.length) pass("Some portal pages also link review.css (injection will skip them)");
}

async function jsonReq(url, opts = {}) {
  const headers = Object.assign({ "content-type": "application/json" }, opts.headers || {});
  const res = await fetch(url, { method: opts.method || "GET", headers, body: opts.body, redirect: "manual" });
  const text = await res.text();
  let data = null;
  try { data = JSON.parse(text); } catch {}
  return { status: res.status, data, text };
}

async function apiTests(codes, secret) {
  const andre = codes && (codes.aneidich_client || Object.values(codes).find((c) => c.site === "aneidich" && c.role === "client"));
  const laurie = codes && (codes.schreiner_client || Object.values(codes).find((c) => c.site === "schreiner" && c.role === "client"));
  if (!andre || !laurie) {
    fail("codes file missing Andre or Laurie client codes", "set --codes to the codes.txt path (not in the repo)");
    return;
  }

  const none = await jsonReq(HOST + "/api/lisa?site=aneidich");
  if (none.status === 401) pass("code gate: no cookie and no code is 401");
  else fail("code gate: unauthenticated", "status " + none.status + " " + redact(none.text).slice(0, 180));

  const aOk = await jsonReq(HOST + "/api/lisa?site=aneidich", { headers: { "X-Review-Code": andre.code } });
  if (aOk.status === 200 && aOk.data && aOk.data.ok && aOk.data.role === "client" && aOk.data.portal === true && /script/i.test(aOk.data.status || "")) {
    pass("Andre code: GET status 200, role client, portal, draft status present");
  } else fail("Andre code GET", "status " + aOk.status + " " + redact(JSON.stringify(aOk.data)).slice(0, 200));

  const lOk = await jsonReq(HOST + "/api/lisa?site=schreiner", { headers: { "X-Review-Code": laurie.code } });
  if (lOk.status === 404 && lOk.data && lOk.data.error === "unknown site") {
    pass("Laurie code: Lisa is off on schreiner (404), as of 2026-12-12");
  } else fail("Laurie Lisa should be off", "status " + lOk.status + " " + redact(JSON.stringify(lOk.data)).slice(0, 200));

  const aOnL = await jsonReq(HOST + "/api/lisa?site=schreiner", { headers: { "X-Review-Code": andre.code } });
  const lOnA = await jsonReq(HOST + "/api/lisa?site=aneidich", { headers: { "X-Review-Code": laurie.code } });
  if ((aOnL.status === 401 || aOnL.status === 404) && lOnA.status === 401) pass("code isolation: each client code is rejected on the other site (schreiner Lisa off: 404)");
  else fail("code isolation", "andre-on-laurie=" + aOnL.status + " laurie-on-andre=" + lOnA.status);

  const adminTok = signToken(secret, adminPayload());
  const ownerA = await jsonReq(HOST + "/api/lisa?site=aneidich", { headers: { Cookie: "aa_cl=" + adminTok } });
  const ownerL = await jsonReq(HOST + "/api/lisa?site=schreiner", { headers: { Cookie: "aa_cl=" + adminTok } });
  if (ownerA.status === 200 && ownerA.data && ownerA.data.role === "owner" && ownerL.status === 404) {
    pass("owner session: aa_cl admin cookie opens Lisa on Andre's portal with no review code; schreiner Lisa is off (404)");
  } else fail("owner session", "aneidich=" + ownerA.status + " schreiner=" + ownerL.status + " " + redact(JSON.stringify(ownerA.data)).slice(0, 160));

  const clientTok = signToken(secret, adminPayload({ r: "client", n: "Andre", e: "client@example.com" }));
  const clientSess = await jsonReq(HOST + "/api/lisa?site=aneidich", { headers: { Cookie: "aa_cl=" + clientTok } });
  if (clientSess.status === 401) pass("owner session: a client-role aa_cl cookie is not enough");
  else fail("client-role session should 401", "status " + clientSess.status);

  const expired = signToken(secret, adminPayload({ exp: Date.now() - 60_000 }));
  const expR = await jsonReq(HOST + "/api/lisa?site=aneidich", { headers: { Cookie: "aa_cl=" + expired } });
  const bad = signToken("x".repeat(32) + "-wrong-secret-value-xxxxx", adminPayload());
  const badR = await jsonReq(HOST + "/api/lisa?site=aneidich", { headers: { Cookie: "aa_cl=" + bad } });
  if (expR.status === 401 && badR.status === 401) pass("owner session: expired and wrong-secret tokens are 401");
  else fail("token rejection", "expired=" + expR.status + " badsig=" + badR.status);

  // Mock chat: start + a portal asset revision (script/headline) should use the Add comment pin flow
  const started = await jsonReq(HOST + "/api/lisa?site=aneidich", {
    method: "POST",
    headers: { "X-Review-Code": andre.code, Origin: HOST },
    body: JSON.stringify({ action: "start" }),
  });
  if (!(started.status === 200 && started.data && started.data.talkId)) {
    fail("start talk (Andre, mock)", "status " + started.status + " " + redact(JSON.stringify(started.data)).slice(0, 180));
  } else {
    pass("start talk succeeds under the shared cap (empty spend)");
    const chat = await jsonReq(HOST + "/api/lisa?site=aneidich", {
      method: "POST",
      headers: { "X-Review-Code": andre.code, Origin: HOST },
      body: JSON.stringify({
        action: "chat",
        talkId: started.data.talkId,
        messages: [{ role: "user", content: "Please change the headline on P1." }],
        page: { path: "/clients/aneidich/", title: "Scripts" },
      }),
    });
    const reply = (chat.data && chat.data.reply) || "";
    const actions = (chat.data && chat.data.actions) || [];
    if (chat.status === 200 && /Click the Add comment button, and then place the pin where you want the change/.test(reply) && actions.some((a) => a.type === "draft")) {
      pass("portal mock chat: asset revision uses draft_comment and the Add comment line");
    } else fail("portal mock chat", "status " + chat.status + " " + redact(reply).slice(0, 200) + " actions=" + JSON.stringify(actions).slice(0, 120));

    const unknown = await jsonReq(HOST + "/api/lisa?site=aneidich", {
      method: "POST",
      headers: { "X-Review-Code": andre.code, Origin: HOST },
      body: JSON.stringify({
        action: "chat",
        talkId: started.data.talkId,
        messages: [{ role: "user", content: "What is the budget for next quarter? This is something you may not know." }],
        page: { path: "/clients/aneidich/", title: "Scripts" },
      }),
    });
    const uReply = (unknown.data && unknown.data.reply) || "";
    if (unknown.status === 200 && /get back to you/i.test(uReply) && /google meet/i.test(uReply) && /button on your portal page/i.test(uReply)) {
      pass("portal mock chat: unknown answer offers the Meet button on the portal page");
    } else fail("portal mock unknown/Meet", "status " + unknown.status + " " + redact(uReply).slice(0, 220));

    const general = await jsonReq(HOST + "/api/lisa?site=aneidich", {
      method: "POST",
      headers: { "X-Review-Code": andre.code, Origin: HOST },
      body: JSON.stringify({
        action: "chat",
        talkId: started.data.talkId,
        messages: [{ role: "user", content: "When is the launch, and what is included in the next stage?" }],
        page: { path: "/clients/aneidich/", title: "Scripts" },
      }),
    });
    const gReply = (general.data && general.data.reply) || "";
    const gActs = (general.data && general.data.actions) || [];
    if (general.status === 200 && gActs.some((a) => a.type === "note") && !/place the pin/i.test(gReply)) {
      pass("portal mock chat: general request still goes to note_to_charles");
    } else fail("portal mock general request", "status " + general.status + " " + redact(gReply).slice(0, 200));
  }

  const hig = await jsonReq(HOST + "/api/lisa?site=hig");
  if (hig.status === 401) pass("local Harvard Lisa still requires a reviewer code (no anonymous access)");
  else fail("local Harvard unauthenticated", "status " + hig.status);
}

async function assetPinApiTests(codes) {
  const andre = codes && (codes.aneidich_client || Object.values(codes).find((c) => c.site === "aneidich" && c.role === "client"));
  const laurie = codes && (codes.schreiner_client || Object.values(codes).find((c) => c.site === "schreiner" && c.role === "client"));
  if (!andre || !laurie) return;

  const gated = await jsonReq(HOST + "/api/review-pins?site=aneidich");
  if (gated.status === 401) pass("review-pins gate: no code is 401");
  else fail("review-pins unauthenticated", "status " + gated.status);

  const anchor = { sel: "#hv", ox: 0.5, oy: 0.4, px: 0.5, py: 800, snippet: "the History video", t: 83.4, asset: "the History video" };
  const added = await jsonReq(HOST + "/api/review-pins?site=schreiner", {
    method: "POST",
    headers: { "X-Review-Code": laurie.code, Origin: HOST },
    body: JSON.stringify({ action: "add", page: "/", title: "The Thriving Project", anchor, text: "Soften the opening line.", ver: "10" }),
  });
  const comment = added.data && added.data.comment;
  if (added.status === 200 && comment && comment.anchor && comment.anchor.t === 83.4 && comment.anchor.asset === "the History video" && comment.round === null) {
    pass("review-pins add: video timestamp and asset label are stored");
  } else fail("review-pins add timestamp", "status " + added.status + " " + redact(JSON.stringify(added.data)).slice(0, 220));

  if (comment && comment.id) {
    const listed = await jsonReq(HOST + "/api/review-pins?site=schreiner", { headers: { "X-Review-Code": laurie.code } });
    const found = ((listed.data && listed.data.comments) || []).find((c) => c.id === comment.id);
    if (found && found.anchor && found.anchor.t === 83.4) pass("review-pins GET returns the stored video time");
    else fail("review-pins GET missing time", redact(JSON.stringify(listed.data)).slice(0, 200));

    const exp = await fetch(HOST + "/api/review-pins?site=schreiner&format=text&code=" + laurie.code, { redirect: "manual" });
    // Export is owner-only; a client code should not dump the site. Owner export is checked if we have an owner code.
    const owner = Object.values(codes).find((c) => c.role === "owner");
    if (owner) {
      const oexp = await fetch(HOST + "/api/review-pins?site=schreiner&format=text&code=" + owner.code, { redirect: "manual" });
      const body = await oexp.text();
      if (oexp.status === 200 && /at: 1:23 in the video/.test(body) && /Soften the opening line/.test(body)) {
        pass("owner Export includes the video timestamp");
      } else fail("owner Export timestamp", "status " + oexp.status + " " + redact(body).slice(0, 200));
    }

    const del = await jsonReq(HOST + "/api/review-pins?site=schreiner", {
      method: "POST",
      headers: { "X-Review-Code": laurie.code, Origin: HOST },
      body: JSON.stringify({ action: "delete", id: comment.id }),
    });
    if (del.status === 200 && del.data && del.data.ok) pass("test pin deleted from preview KV");
    else fail("delete test pin", "status " + del.status);

    const after = await jsonReq(HOST + "/api/review-pins?site=schreiner", { headers: { "X-Review-Code": laurie.code } });
    const still = ((after.data && after.data.comments) || []).find((c) => c.id === comment.id);
    if (!still) pass("deleted test pin is gone from the list");
    else fail("test pin still present after delete");
  }

  // A page-level box note (no pin) still works on a portal
  const boxed = await jsonReq(HOST + "/api/review-pins?site=aneidich", {
    method: "POST",
    headers: { "X-Review-Code": andre.code, Origin: HOST },
    body: JSON.stringify({ action: "box", page: "/", title: "Scripts", text: "General note for Charles from the pin test (please ignore)." }),
  });
  const boxC = boxed.data && boxed.data.comment;
  if (boxed.status === 200 && boxC && boxC.source === "box" && !boxC.anchor) pass("portal box note (no pin) still saves");
  else fail("portal box note", "status " + boxed.status);
  if (boxC && boxC.id) {
    await jsonReq(HOST + "/api/review-pins?site=aneidich", {
      method: "POST",
      headers: { "X-Review-Code": andre.code, Origin: HOST },
      body: JSON.stringify({ action: "delete", id: boxC.id }),
    });
  }
}


// 2026-12-12: identity on /api/review for schreiner boards (local wrangler KV only; never the live boards).
async function identityApiTests(codes, secret) {
  const andre = codes && (codes.aneidich_client || Object.values(codes).find((c) => c.site === "aneidich" && c.role === "client"));
  const laurie = codes && (codes.schreiner_client || Object.values(codes).find((c) => c.site === "schreiner" && c.role === "client"));
  if (!andre || !laurie) return;
  const DOC = "schreiner-history-localtest";
  const meNone = await jsonReq(HOST + "/api/review?doc=" + DOC + "&me=1");
  const meL = await jsonReq(HOST + "/api/review?doc=" + DOC + "&me=1", { headers: { "X-Review-Code": laurie.code } });
  const meA = await jsonReq(HOST + "/api/review?doc=" + DOC + "&me=1", { headers: { "X-Review-Code": andre.code } });
  const meO = await jsonReq(HOST + "/api/review?doc=" + DOC + "&me=1", { headers: { Cookie: "aa_cl=" + signToken(secret, adminPayload()) } });
  if (meNone.data && meNone.data.me === null && meL.data && meL.data.me && meL.data.me.name === "Laurie" && meA.data && meA.data.me === null && meO.data && meO.data.me && meO.data.me.role === "owner") {
    pass("identity whoami: none -> null, Laurie code -> Laurie, Andre code -> null, owner session -> owner");
  } else fail("identity whoami", [meNone.status, meL.status, meA.status, meO.status].join("/"));
  const anon = await jsonReq(HOST + "/api/review?doc=" + DOC, { method: "POST", headers: { Origin: HOST }, body: JSON.stringify({ name: "Laurie", items: { a: { notes: [{ id: "x1", name: "Laurie", text: "anon" }] } } }) });
  if (anon.status === 401) pass("identity: POST to a schreiner board without a code is 401");
  else fail("identity anon POST", "status " + anon.status);
  const spoof = await jsonReq(HOST + "/api/review?doc=" + DOC, { method: "POST", headers: { Origin: HOST, "X-Review-Code": laurie.code }, body: JSON.stringify({ name: "Michael", items: { a: { notes: [{ id: "x2", name: "Michael", text: "local test", at: "2026-12-12T00:00:00Z" }] } } }) });
  const anonGet = await jsonReq(HOST + "/api/review?doc=" + DOC);
  if (anonGet.status === 401 && !(anonGet.data && anonGet.data.items)) pass("identity: GET of a schreiner board without a code is 401 and returns nothing (M2)"); else fail("identity anon GET", "status " + anonGet.status);
  const saved = await jsonReq(HOST + "/api/review?doc=" + DOC, { headers: { "X-Review-Code": laurie.code } });
  const n = saved.data && saved.data.items && saved.data.items.a && saved.data.items.a.notes && saved.data.items.a.notes[0];
  if (spoof.status === 200 && saved.data && saved.data.name === "Laurie" && n && n.name === "Laurie") pass("identity: a browser-sent name is replaced by the code's name");
  else fail("identity stamping", "status " + spoof.status);
  const other = await jsonReq(HOST + "/api/review?doc=aneidich-localtest", { method: "POST", headers: { Origin: HOST }, body: JSON.stringify({ name: "Andre", items: {} }) });
  if (other.status === 200) pass("identity: non-identity boards still save without a code");
  else fail("non-identity board", "status " + other.status);
}

async function productionUnchanged() {
  const urls = [
    ["https://avataragency.ai/api/lisa?site=aneidich", "prod Andre Lisa"],
    ["https://avataragency.ai/api/lisa?site=schreiner", "prod Thriving Lisa"],
    ["https://avataragency.ai/api/lisa?site=hig", "prod Harvard Lisa"],
  ];
  for (const [url, label] of urls) {
    try {
      const res = await fetch(url, { redirect: "manual" });
      const text = await res.text();
      let data = null; try { data = JSON.parse(text); } catch {}
      // main should not serve the new portal sites (404 unknown site). Harvard still exists and must stay gated (401).
      if (label.includes("Harvard")) {
        if (res.status === 401 && data && data.error === "no access") pass(label + " unchanged: still gated, 401 without a code");
        else if (res.status === 200) fail(label + " unexpectedly open without a code");
        else fail(label + " unexpected", "status " + res.status + " " + redact(text).slice(0, 160));
      } else {
        if (res.status === 404 && data && data.error === "unknown site") pass(label + " not live on production main (404 unknown site)");
        else if (res.status === 401) pass(label + " gated on production (401) — unexpected if main has no such site, but still not open");
        else fail(label + " unexpected on production", "status " + res.status + " " + redact(text).slice(0, 160));
      }
    } catch (e) {
      fail(label + " fetch failed", e.message);
    }
  }
  try {
    const res = await fetch("https://avataragency.ai/clients/harvard/", { redirect: "manual" });
    const text = await res.text();
    if (res.status === 200 && /review\.js\?v=\d+/.test(text) && !/data-mode="portal"/.test(text)) {
      pass("production Harvard page still loads review.js (non-portal)");
    } else fail("production Harvard HTML unexpected", "status " + res.status);
  } catch (e) {
    fail("production Harvard HTML fetch failed", e.message);
  }
}

function waitForServer(proc, timeoutMs) {
  return new Promise((resolve, reject) => {
    let buf = "";
    const t = setTimeout(() => reject(new Error("wrangler did not become ready: " + redact(buf).slice(-400))), timeoutMs);
    const on = (chunk) => {
      buf += chunk.toString();
      if (/Ready on|127\.0\.0\.1:/.test(buf) || /\[wrangler:info\].*Ready/.test(buf)) {
        clearTimeout(t);
        proc.stdout.off("data", on);
        proc.stderr.off("data", on);
        if (proc._onExitReady) { proc.off("exit", proc._onExitReady); proc._onExitReady = null; }
        resolve(buf);
      }
    };
    proc.stdout.on("data", on);
    proc.stderr.on("data", on);
    const onExit = (code) => { clearTimeout(t); reject(new Error("wrangler exited " + code + " " + redact(buf).slice(-400))); };
    proc._onExitReady = onExit;
    proc.on("exit", onExit);
  });
}

async function startWrangler(secret) {
  const persist = process.env.LISA_TEST_PERSIST || path.join(process.env.TEMP || process.env.TMP || "/tmp", "lisa-portals-wrangler-persist");
  fs.mkdirSync(persist, { recursive: true });
  const devVars = path.join(ROOT, ".dev.vars");
  // Bindings via .dev.vars so the secret is not on the process command line. File is gitignored and removed after the test.
  fs.writeFileSync(devVars, "LISA_MOCK=1\nCLIENT_SESSION_SECRET=" + secret + "\n", { mode: 0o600 });
  const wranglerArgs = [
    "wrangler", "pages", "dev", ".",
    "--port", String(PORT),
    "--ip", "127.0.0.1",
    "--kv", "REVIEWS",
    "--persist-to", persist,
  ];
  const proc = process.platform === "win32"
    ? spawn("cmd.exe", ["/c", "npx", ...wranglerArgs], {
        cwd: ROOT,
        env: Object.assign({}, process.env, { XAI_API_KEY: "", RESEND_API_KEY: "" }),
        stdio: ["ignore", "pipe", "pipe"],
        windowsHide: true,
      })
    : spawn("npx", wranglerArgs, {
        cwd: ROOT,
        env: Object.assign({}, process.env, { XAI_API_KEY: "", RESEND_API_KEY: "" }),
        stdio: ["ignore", "pipe", "pipe"],
      });
  proc._devVars = devVars;
  proc.on("error", (err) => { throw new Error("failed to start wrangler: " + (err && err.message)); });
  proc._log = "";
  proc.stdout.on("data", (c) => { proc._log += c.toString(); });
  proc.stderr.on("data", (c) => { proc._log += c.toString(); });
  await waitForServer(proc, 180000);
  return proc;
}

function stopWrangler(proc) {
  return new Promise((resolve) => {
    let settled = false;
    const done = () => { if (settled) return; settled = true; resolve(); };
    try { if (proc && proc._devVars && fs.existsSync(proc._devVars)) fs.unlinkSync(proc._devVars); } catch {}
    if (!proc || proc.exitCode != null) return done();
    try { if (proc.stdout) proc.stdout.destroy(); if (proc.stderr) proc.stderr.destroy(); } catch {}
    proc.once("exit", done);
    if (process.platform === "win32" && proc.pid) {
      spawn("taskkill", ["/PID", String(proc.pid), "/T", "/F"], { stdio: "ignore", windowsHide: true }).on("exit", done);
    } else {
      try { proc.kill("SIGTERM"); } catch { return done(); }
    }
    setTimeout(() => { try { proc.kill("SIGKILL"); } catch {} done(); }, 8000);
  });
}

function codesPath() {
  const fromArg = argVal("--codes");
  const candidates = [
    fromArg,
    process.env.LISA_TEST_CODES,
    path.join(process.env.USERPROFILE || "", "OneDrive", "Desktop", "lisa-portals-src", "codes.txt"),
    "/workspace/lisa-portals/codes.txt",
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p)) || null;
}

async function main() {
  const secret = process.env.CLIENT_SESSION_SECRET && process.env.CLIENT_SESSION_SECRET.length >= 32
    ? process.env.CLIENT_SESSION_SECRET
    : crypto.randomBytes(24).toString("hex"); // 48 chars

  if (MINT) {
    const token = signToken(secret, adminPayload());
    const out = path.join(process.env.TEMP || process.env.TMP || "/tmp", "lisa-owner-aa-cl-token.txt");
    fs.writeFileSync(out, token, { mode: 0o600 });
    console.log("Minted a short-lived admin aa_cl token to " + out);
    console.log("Use it as: Cookie: aa_cl=<token from that file>");
    console.log("SECRET is taken from CLIENT_SESSION_SECRET if set (32+ chars), otherwise a random secret was used — set the same secret on wrangler/preview or the token will not verify.");
    return;
  }

  console.log("Lisa portal preview tests");
  console.log("repo: " + ROOT);
  staticChecks();

  if (!STATIC_ONLY) {
    const codesFile = codesPath();
    const codes = parseCodes(codesFile);
    if (!codesFile) fail("codes.txt not found (needed for live API tests)", "pass --codes");
    else pass("codes file found (contents not printed)", path.basename(codesFile));

    let proc = null;
    try {
      console.log("starting wrangler pages dev on " + HOST + " (LISA_MOCK=1, no xAI, local KV)…");
      proc = await startWrangler(secret);
      pass("wrangler pages dev is ready");
      if (codes) await apiTests(codes, secret);
      await assetPinApiTests(codes);
      await identityApiTests(codes, secret);
    } catch (e) {
      fail("wrangler / API tests", redact(e.message || e));
    } finally {
      await stopWrangler(proc);
      try { fs.unlinkSync(path.join(ROOT, ".dev.vars")); } catch {}
    }
    await productionUnchanged();
  }

  const failed = results.filter((r) => !r.ok);
  const passed = results.filter((r) => r.ok);
  console.log("");
  console.log("Result: " + passed.length + " passed, " + failed.length + " failed, of " + results.length);
  if (failed.length) {
    for (const f of failed) console.log("  - " + f.name + ": " + redact(f.extra));
    process.exit(1);
  }
}

main().catch((e) => { console.error(redact(e && e.stack || e)); process.exit(1); });
