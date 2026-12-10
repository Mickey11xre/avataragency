/* Area 1 concept: Oceanview Marine Company audit simulation landing page.
 * Scripted mode only: every answer below is fixed text. Nothing on this page calls an AI or a network service.
 * Michael and Stephanie: edit any wording in SCRIPT and FACULTY freely. */
(function () {
  "use strict";
  var CFG = (window.AD_DEMO || {});
  var C = CFG.charles || { voice: true }, F = CFG.faculty || { code: "faculty2026", name: "Ellen" };
  var CAPS = C.captions !== false;   // false = no spoken-word subtitles on the stage (status lines still show)
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Charles Ward: welcome and FAQ ---------- */
  var SCRIPT = {
    welcome: {
      a: "Welcome to the team. I'm Charles Ward, engagement partner at Lilts Berger & Associates, CPAs. You're joining us as a first-year staff auditor on the audit of Oceanview Marine Company's 2024 financial statements. You're picking up where Bill Cullen left off. He's been pulled onto other engagements. Oceanview's year end was December 31, and today is February 18, 2025. Your job is to complete the audit and prepare the file for my review. Start with the permanent file to get to know the client, and ask me anything using the questions on the right."
    },
    certs: {
      q: "CPA and other certifications",
      k: ["certification", "certifications", "credential", "cisa", "cfe", "fraud examiner", "internal auditor", "cyber", "cpa exam", "get certified"],
      a: "Here are the certifications you'll hear about most in this profession. The CPA is the one every auditor works toward, and the others build on it as your career takes shape.",
      list: [
        ["CPA exam and certification", "Certified Public Accountant. You pass the four-part Uniform CPA Examination and meet your state's education and experience requirements to earn the license. Only a CPA firm can sign an audit opinion."],
        ["CISA", "Certified Information Systems Auditor. It shows you can audit information systems, IT controls and data security, which matters more every year as clients run on software."],
        ["CFE", "Certified Fraud Examiner. It covers how fraud is committed, how to detect it, and how to investigate it and report what you find."],
        ["CIA", "Certified Internal Auditor. It's the main credential for auditors who work inside an organization, reviewing its risks, controls and governance."],
        ["Cybersecurity certifications", "Credentials such as CISSP, CISM or Security+ show skill in protecting systems and data. Auditors who hold them help firms judge a client's cyber risk."]
      ],
      sample: true
    },
    proof: {
      q: "Bring Dat Proof",
      k: ["proof", "evidence", "bring that", "bring dat", "bring the proof"],
      a: "Every audit comes down to one principle: find the evidence and bring dat proof. Our opinion is only as good as the evidence behind it, so whenever you reach a conclusion, I'll ask you the same question. Where's the proof? You'll go through a separate evidence-training module that shows you how to gather evidence, judge how strong it is, and document it in the file.",
      sample: true
    },
    fraud: {
      q: "Students as fraud fighters",
      k: ["fraud fighter", "fraud fighters", "superpower", "super power", "ethica", "fraud training"],
      a: "Students, you have superpowers. Accounting is your superpower: it lets you help fight financial crime as fraud fighters. Fraud training is an integral part of how we train you here, and we're going to take you through it with Ethica, our financial fraud fighter. Click on the 'Meet Ethica, Financial Fraud Fighter' button to meet her.",
      link: ["Meet Ethica, Financial Fraud Fighter", "/ethica/thrive/new/?demo"],
      /* Live voice only (Michael 12-09: more drama): the same words, punctuated for pauses and lift, plus a delivery note. */
      /* No "..." here: the voice engine garbled the ellipses (Michael 12-09). Periods and commas give the pauses. */
      spoken: "Students. You have superpowers. Accounting is your superpower! It lets you help fight financial crime, as fraud fighters. Fraud training is an integral part of how we train you here. And we're going to take you through it with Ethica, our financial fraud fighter! Click on the 'Meet Ethica, Financial Fraud Fighter' button to meet her.",
      tone: "Deliver it with real pride and energy, like a mentor who believes in them: slow down, pause at each period, and lift your voice on 'superpowers', 'fraud fighters' and 'Ethica'.",
      sample: true
    },
    partner: {
      q: "What does an engagement partner do?",
      k: ["engagement partner", "partner do", "your role", "your job", "who are you"],
      a: "The engagement partner is the person at the firm who is responsible for the audit from start to finish. I decide whether we accept the client, I approve the plan, I review the team's work, and I sign off on the report we issue. On this engagement that's me. Herbert Lilts is our managing partner, which means he leads the firm as a whole. You'll prepare the audit file, and it comes to me for review.",
      sample: true
    },
    audit: {
      q: "What is an audit?",
      k: ["what is an audit", "audit mean", "purpose of an audit", "why audit"],
      a: "An audit is an independent examination of a company's financial statements. We gather evidence, test it, and then give our opinion on whether the statements are fairly presented under the accounting rules the company follows. For Oceanview, that's Generally Accepted Accounting Principles in the United States. People outside the company rely on that opinion, which is why our independence and our skepticism matter so much.",
      sample: true
    },
    client: {
      q: "Who is our client?",
      k: ["client", "oceanview", "ocean view", "boat", "company do", "phillips", "cynthia", "donald"],
      a: "Oceanview Marine Company sells boats, supplies and parts, runs a repair service, and rents boats. It operates from one location at 36 Clearwater Lake Road in Ocean City, Florida, and the business has been around for more than 50 years. It's a private, family-run corporation. Donald Phillips is the president, his son Arvin is vice president, and his daughter Cynthia Rathberg is the controller and our primary contact. There is also an outside investor, Southeastern Enterprises. The permanent file has the full picture, so read it before you start."
    },
    usedfor: {
      q: "Who relies on our audit report?",
      k: ["relies", "who uses", "report used", "why does oceanview", "bank", "southeastern"],
      a: "Three groups. Southeastern Enterprises, the outside investor, has required an annual audit for years. First National Bank of Ocean City requires one under the company's line of credit. And management uses the audited statements to run the business. The report is not going to the SEC, because Oceanview is private. That said, the company is thinking about raising capital, possibly through a public offering in the next two to three years, so the quality of our work matters."
    },
    private: {
      q: "Private vs. public company audits",
      k: ["private", "public", "publicly traded", "sec", "pcaob", "difference"],
      a: "Oceanview is privately held, so its shares aren't traded on a stock exchange and it doesn't file with the SEC. A publicly traded boat retailer, MarineMax for example, answers to thousands of outside shareholders, files its statements with the SEC, and is audited under the standards of a federal regulator, the PCAOB. Our audit of Oceanview follows the auditing standards for private companies. The care we take is the same. The audience and the rule book are different.",
      sample: true
    },
    cpa: {
      q: "What is a CPA firm?",
      k: ["cpa", "certified public"],
      a: "CPA stands for Certified Public Accountant. It's a state license you earn through education, a national exam, and experience. A CPA firm is a firm of those professionals that is licensed to perform audits, and it also offers services like tax work and consulting. Only a licensed CPA firm can sign an audit opinion.",
      sample: true
    },
    firm: {
      q: "Who is Lilts Berger & Associates?",
      k: ["lilts", "berger", "our firm", "the firm", "talbert", "previous auditor", "appointed", "how did we"],
      a: "We're a CPA firm in Ocean City, led by our managing partner, Herbert Lilts. Oceanview wanted a firm in its own community, so Donald and Cynthia interviewed the three largest firms in town and chose us. Their board appointed us on October 30, 2024. Before we accepted, I wrote to the previous auditors, Talbert & Johnson, and they knew of no professional reason for us to decline. We also confirmed that we're independent of Oceanview and that our team has the expertise to do this work. For Oceanview we're doing the audit, a review of their tax returns, and tax planning consultation."
    },
    process: {
      q: "How will the audit work?",
      k: ["how will", "process", "assignment", "what will i do", "what do i do", "where do i start", "start"],
      a: "The audit is organised as a series of assignments, and you'll work through them in order. It begins with the client acceptance decision, and it ends with a completed audit file on my desk. Cynthia Rathberg and her staff will help by preparing data and pulling documents and records. In return, we give them enough notice of every schedule and document we need. When something doesn't look right, don't explain it away. Bring it to me."
    },
    timeline: {
      q: "What is the audit timeline?",
      k: ["timeline", "when", "deadline", "due", "schedule", "dates"],
      a: "Interim fieldwork began in December 2024. We complete fieldwork by March 15, 2025. The management letter and the audit report are both delivered on March 22, and the tax return review follows on March 29. Today is February 18, so we have just under four weeks of fieldwork left."
    },
    about: {
      q: "Tell me about yourself, Charles",
      k: ["about yourself", "your background", "experience", "how long"],
      a: "I've spent my whole career in public accounting, most of it right here in Ocean City with small and mid-sized family businesses. I started exactly where you are, as a first-year staff auditor with a stack of workpapers and a lot of questions. My door is open. Ask the question early, and we'll both sleep better.",
      note: "Placeholder background. The case does not describe Charles, so Armond Dalton would approve his story."
    }
  };
  var ORDER = ["certs", "proof", "fraud", "partner", "audit", "client", "firm", "cpa", "private", "usedfor", "process", "timeline", "about"];
  var FALLBACK = "In this concept demo I answer the questions on the buttons. In the full simulation I would answer from Armond Dalton's approved case material only, and I would never hand you a solution.";

  var av = $("#ov-av"), log = $("#ov-log"), cap = $("#ov-cap"), talkBtn = $("#ov-talk"), soundBtn = $("#ov-sound"), chips = $("#ov-chips");
  if (!av) return;
  var soundOn = true, started = false, capTimer = null;

  function speak(text, voiceHint) {
    if (!soundOn || !C.voice || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text.replace(/&/g, "and"));
      var vs = window.speechSynthesis.getVoices();
      var want = voiceHint === "f" ? /(Aria|Jenny|Zira|Samantha|Female|Google US English)/i : /(Guy|Davis|Andrew|Christopher|Eric|David|Mark|Male|Daniel|Google UK English Male)/i;
      var v = vs.filter(function (x) { return /^en/i.test(x.lang) && want.test(x.name); })[0];
      if (v) u.voice = v;
      u.rate = 0.98; u.pitch = voiceHint === "f" ? 1.05 : 0.85;
      u.onend = function () { av.classList.remove("talking"); };
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function captions(text) {
    clearInterval(capTimer);
    var parts = text.match(/[^.!?]+[.!?]+/g) || [text], i = 0;
    av.classList.add("talking");
    function next() {
      if (i >= parts.length) { clearInterval(capTimer); cap.textContent = ""; if (!window.speechSynthesis || !window.speechSynthesis.speaking) av.classList.remove("talking"); return; }
      if (CAPS) cap.textContent = parts[i].trim(); i++;
    }
    next();
    capTimer = setInterval(next, 3400);
  }
  function add(cls, text, item) {
    var d = document.createElement("div"); d.className = "ov-msg " + cls; d.textContent = text;
    if (item && (item.sample || item.note)) {
      var s = document.createElement("small");
      s.textContent = item.note || "Sample wording, to be replaced with Armond Dalton approved language.";
      d.appendChild(s);
    }
    if (item && item.list) {
      var ul = document.createElement("ul"); ul.className = "ov-list";
      item.list.forEach(function (r) { var li = document.createElement("li"), b = document.createElement("b"); b.textContent = r[0]; li.appendChild(b); li.appendChild(document.createTextNode(r[1])); ul.appendChild(li); });
      d.insertBefore(ul, d.querySelector("small"));
    }
    if (item && item.link) {
      var a = document.createElement("a"); a.className = "ov-link"; a.href = item.link[1]; a.target = "_blank"; a.rel = "noopener"; a.textContent = item.link[0] + " →";
      d.insertBefore(a, d.querySelector("small"));
    }
    log.appendChild(d); log.scrollTop = cls === "them" ? Math.max(0, d.offsetTop - log.offsetTop - 8) : log.scrollHeight;
  }
  function say(item) { var t = item.a + (item.list ? " " + item.list.map(function (r) { return r[1]; }).join(" ") : ""); add("them", item.a, item); captions(t); speak(t); }

  /* ---------- LIVE Charles (AD_DEMO.charles.tokenEndpoint set). Ported from seger-stage.js, stage spec v1.8:
   * the poster stays on screen while connecting; the live video is revealed only on a real frame (45 s wait, then
   * the allow-the-microphone message). Chips and typed questions go to the agent as "[Charles panel]" messages.
   * Empty tokenEndpoint, or a 404/503 from it = the scripted mode above carries the demo. ---------- */
  var MEDIA_WAIT_MS = 45000, DEBUG = /[?&]debug\b/.test(location.search);
  var mount = $("#ov-mount"), live = "idle", instance = null, revealed = false, sdkLoading = null, readyTimer = null, pendingLink = null;
  var SDK_URL = C.sdkUrl || "https://cdn.jsdelivr.net/npm/@touchcastllc/napster-companion-api@1.5.0/lib/index.standalone.js";
  (function () { if (!C.tokenEndpoint || window.AvatarPopout || document.getElementById("av-popout-js")) return; var s = document.createElement("script"); s.id = "av-popout-js"; s.src = "/avatar-popout.js?v=1"; document.head.appendChild(s); })();
  var htmlBg = getComputedStyle(document.documentElement).backgroundColor, bodyBg = getComputedStyle(document.body).backgroundColor;
  function pinBg() { document.documentElement.style.setProperty("background-color", htmlBg, "important"); document.body.style.setProperty("background-color", bodyBg, "important"); }
  function setCap(t) { clearInterval(capTimer); cap.textContent = t || ""; }
  function setTalk(lbl) { var s = talkBtn.querySelector("span"); if (s) s.textContent = lbl; talkBtn.disabled = live === "connecting"; }
  function emit(text) {
    if (!instance || !instance.sendCommand) return;
    try { instance.sendCommand({ type: "send_message", data: { text: "[Charles panel] " + text, role: "system", trigger_response: true } }); } catch (e) {}
  }
  /* live captions + transcript: reply text arrives before its audio; queue per reply, advance on talk_state_changed */
  var LC = { q: [], fill: null, cur: null, idx: -1, talking: false, timer: null, clear: null, since: 0 }, LC_CPS = 17;
  function lcChunks(text) {
    var out = [];
    String(text || "").replace(/\s+/g, " ").trim().split(/(?<=[.!?]["”’]?)\s+(?=["“‘A-Z])/).forEach(function (s) {
      s = s.trim(); if (!s) return;
      while (s.length > 95) { var cut = s.lastIndexOf(",", 95); if (cut < 40) cut = s.lastIndexOf(" ", 95); if (cut < 1) cut = 95; out.push(s.slice(0, cut + 1).trim()); s = s.slice(cut + 1).trim(); }
      if (s) out.push(s);
    });
    return out;
  }
  function lcReset() { clearTimeout(LC.timer); clearTimeout(LC.clear); LC.q = []; LC.fill = null; LC.cur = null; LC.idx = -1; LC.talking = false; }
  function lcShow() { var c = LC.cur; if (CAPS && c && LC.idx >= 0 && c.chunks[LC.idx]) setCap(c.chunks[LC.idx]); }
  function lcTick() {
    clearTimeout(LC.timer); if (!LC.talking || !LC.cur) return;
    LC.timer = setTimeout(function () {
      var c = LC.cur; if (!c) return;
      if (LC.idx < 0) { if (c.chunks.length) { LC.idx = 0; LC.since = Date.now(); lcShow(); } }
      else {
        var s = c.chunks[LC.idx] || "", need = Math.max(1200, s.length / LC_CPS * 1000 + 300);
        var nextReady = LC.idx < c.chunks.length - 1 && (c.done || LC.idx < c.chunks.length - 2);
        if (nextReady && Date.now() - LC.since >= need) { LC.idx++; LC.since = Date.now(); lcShow(); }
      }
      lcTick();
    }, 150);
  }
  function lcData(e) {
    if (!e || !e.event || live === "idle") return;
    if (e.event === "message_received") {
      var m = e.data && e.data.message;
      if (!m || m.role !== "assistant" || typeof m.content !== "string" || !m.content || (m.action !== "delta" && m.action !== "completed")) return;
      if (!LC.fill) { LC.fill = { text: "", done: false, chunks: [] }; if (LC.talking && !LC.cur) { LC.cur = LC.fill; LC.idx = -1; lcTick(); } else LC.q.push(LC.fill); }
      var f = LC.fill;
      if (m.action === "completed") { f.text = m.content; f.done = true; LC.fill = null; add("them", m.content, pendingLink ? { link: pendingLink } : null); pendingLink = null; }
      else f.text = m.content.indexOf(f.text) === 0 ? m.content : f.text + m.content;
      f.chunks = lcChunks(f.text);
      if (f === LC.cur && LC.idx >= 0) lcShow();
    } else if (e.event === "talk_state_changed") {
      var st = e.data && e.data.state;
      if (st === "started") { clearTimeout(LC.clear); LC.talking = true; LC.cur = LC.q.shift() || (LC.fill && !LC.fill.claimed ? LC.fill : null); LC.idx = -1; if (LC.cur) LC.cur.claimed = true; lcTick(); }
      else if (st === "ended" || st === "canceled") {
        LC.talking = false; clearTimeout(LC.timer);
        var c = LC.cur; LC.cur = null;
        if (st === "canceled") { LC.q = []; LC.fill = null; }
        else if (c && c.done && c.chunks.length && LC.idx < c.chunks.length - 1) { LC.cur = c; LC.idx = c.chunks.length - 1; lcShow(); LC.cur = null; }
        LC.clear = setTimeout(function () { if (!LC.talking && live === "live") setCap(""); }, st === "canceled" ? 200 : 1400);
      }
    }
  }
  if (DEBUG) window.__ovCaptionTest = lcData;
  function loadSdk() {
    if (window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk) return Promise.resolve();
    if (sdkLoading) return sdkLoading;
    sdkLoading = new Promise(function (res, rej) { var s = document.createElement("script"); s.src = SDK_URL; s.onload = res; s.onerror = function () { sdkLoading = null; rej(new Error("sdk load")); }; document.head.appendChild(s); });
    return sdkLoading;
  }
  function waitForVideo(tries, cb) { var v = mount.querySelector("video"); if (v || tries <= 0) return cb(v); setTimeout(function () { waitForVideo(tries - 1, cb); }, 120); }
  function noMedia() { if (instance && !revealed) endLive("Charles couldn't start. Allow the microphone for this site (the icon in the address bar), then press Talk to Charles again.", true); }
  function onFirstFrame(v, cb) {
    var fired = false, t0 = Date.now(), go_ = function () { if (!fired) { fired = true; cb(); } };
    if (!v) return noMedia();
    (function poll() {
      if (fired || !instance || revealed) return;
      if (v.videoWidth > 0 && v.readyState >= 2) return go_();
      if (Date.now() - t0 > MEDIA_WAIT_MS) { fired = true; return noMedia(); }
      setTimeout(poll, 200);
    })();
    if ("requestVideoFrameCallback" in v) { try { v.requestVideoFrameCallback(function () { if (v.videoWidth > 0) go_(); }); } catch (e) {} }
  }
  function armReveal() { if (!revealed && instance) waitForVideo(250, function (v) { onFirstFrame(v, revealLive); }); }
  function revealLive() {
    if (revealed || !instance) return; revealed = true; live = "live";
    if (readyTimer) { clearTimeout(readyTimer); readyTimer = null; }
    av.classList.add("is-live"); av.classList.remove("talking"); setCap(""); setTalk("End conversation"); pinBg();
    if (stV) stV.pause();   // the stage loop hides under the live avatar
    try { document.cookie = "aa_charles_seen=1; Path=/api; Max-Age=31536000; Secure; SameSite=Lax"; } catch (e) {}
  }
  function endedState(msg, now) {
    instance = null; revealed = false; live = "idle"; lcReset();
    if (readyTimer) { clearTimeout(readyTimer); readyTimer = null; }
    av.classList.remove("is-live"); setTalk("Talk to Charles");
    if (now) mount.innerHTML = ""; else setTimeout(function () { if (live === "idle") mount.innerHTML = ""; }, 850);
    setCap(msg || ""); if (msg) setTimeout(function () { if (live === "idle" && cap.textContent === msg) setCap(""); }, 9000);
    pinBg(); stQuiet();   // back to the silent loop
  }
  function endLive(msg, now) { var inst = instance; instance = null; if (inst) { try { inst.destroy && inst.destroy(); } catch (e) {} } endedState(msg, now); }
  function liveError(e) {
    var st = e && e.status;
    if (!st || st === 503 || st === 404) { endLive("", true); scriptedStart(); return; }   // not live yet: the script carries the demo
    endLive(st === 403 ? "Charles's live conversation only runs on avataragency.ai." :
      st === 429 || st >= 500 ? "Charles is with another staff auditor right now. Try again in a few minutes, or use the questions on the right." :
      "I couldn't start the live conversation just now. The questions on the right still work.", true);
  }
  function startLive() {
    if (live !== "idle") return;
    live = "connecting"; started = true; if (window.speechSynthesis) window.speechSynthesis.cancel(); stStop();
    Array.prototype.forEach.call(document.querySelectorAll("video"), function (v) { if (!mount.contains(v) && !v.paused && !v.muted) v.muted = true; });   // one voice at a time
    setTalk("Connecting…"); setCap("Connecting to Charles…");
    readyTimer = setTimeout(function () { if (live === "connecting") setCap("Almost there. Allow the microphone if your browser asks."); }, 5000);
    loadSdk().then(function () { pinBg(); return fetch(C.tokenEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }); })
      .then(function (r) { if (!r.ok) { var err = new Error("token " + r.status); err.status = r.status; throw err; } return r.json(); })
      .then(function (d) {
        if (live !== "connecting") return;
        var sdk = window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk;
        if (!sdk) throw new Error("sdk missing");
        return sdk.init(d.token, {
          mountContainer: "#ov-mount", avatarStyle: { view: "rectangle", borderWidth: "0px", borderStyle: "none" }, debug: DEBUG,
          features: { showSDKLoader: { enabled: false }, screenShare: { enabled: true }, pictureInPicture: { enabled: true } },
          onAvatarReady: armReveal, onDestroy: function () { if (instance) endedState(""); },
          onScreenShareStateChange: window.AvatarPopout ? window.AvatarPopout.hook("#ov-mount", { name: "Charles" }) : undefined,
          onData: function (e) { try { lcData(e); } catch (err) {} }
        });
      })
      .then(function (inst) {
        if (!inst) return;
        if (live !== "connecting") { try { inst.destroy && inst.destroy(); } catch (e) {} return; }
        instance = inst; try { instance.showAvatar && instance.showAvatar(); } catch (e) {} pinBg();
        setTimeout(function () { if (instance) armReveal(); }, 3000);
      })
      .catch(liveError);
  }
  window.addEventListener("pagehide", function () { if (instance) endLive("", true); });

  /* ---------- Stage video (Michael 12-08, the Harrison setup) ----------
   * AD_DEMO.charles.stageVideo = Charles's office take only (straight on, talking; the scene cuts live in the hero film).
   * It loops muted; the MUTED icon replays it from 0:00 with sound and captions, then the silent loop resumes.
   * Live: the loop keeps playing through the connect and hides on the live avatar's first real frame (spec v1.8).
   * No stageVideo = the still portrait and no icon. */
  var stV = $(".ov-stage-v", av), RM = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var hasStage = !!(stV && C.stageVideo), hearing = false, stLast = 0, stCapsAuto = null;
  function stSrc() { if (hasStage && !stV.getAttribute("src")) stV.src = C.stageVideo; }
  function stQuiet() { if (!hasStage || RM || hearing || live === "live") return; stSrc(); stV.muted = true; stV.loop = true; var p = stV.play(); if (p && p.catch) p.catch(function () {}); }
  function stIcon(on) { soundBtn.setAttribute("aria-pressed", on ? "true" : "false"); var l = on ? "Mute Charles's welcome" : "Play Charles's welcome with sound"; soundBtn.setAttribute("aria-label", l); soundBtn.title = l; }
  function stStop() { if (!hearing) return; hearing = false; stV.muted = true; stV.loop = true; stIcon(false); setCap(""); av.classList.remove("talking"); if (RM) stV.pause(); }
  function stCapLines() {   // exact timings from config, else the welcome's sentences spread over the take by length
    if (C.stageCaptions && C.stageCaptions.length) return C.stageCaptions;
    if (stCapsAuto || !(stV.duration > 2)) return stCapsAuto || [];
    var parts = SCRIPT.welcome.a.match(/[^.!?]+[.!?]+/g) || [SCRIPT.welcome.a], total = 0, t = 0.4, span = stV.duration - 0.9;
    parts.forEach(function (p) { total += p.length; });
    stCapsAuto = parts.map(function (p) { var s = t; t += span * p.length / total; return [s, t, p.trim()]; });
    return stCapsAuto;
  }
  function otherVideosQuiet() {
    Array.prototype.forEach.call(document.querySelectorAll("video"), function (o) {
      if (o === stV || mount.contains(o) || o.paused || o.muted) return;
      o.muted = true; o.loop = true;
      var s = o.parentNode && o.parentNode.querySelector(".ov-film-sound"); if (s) { s.setAttribute("aria-pressed", "false"); var sp = s.querySelector("span"); if (sp) sp.textContent = "Muted"; }
    });
  }
  function stHear() {
    if (!hasStage || live !== "idle") return false;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    stSrc(); otherVideosQuiet(); hearing = true; stLast = 0;
    stV.loop = false; stV.muted = false; try { stV.currentTime = 0; } catch (e) {}
    var p = stV.play(); if (p && p.catch) p.catch(function () { stStop(); });
    stIcon(true); av.classList.add("talking");
    return true;
  }
  if (hasStage) {
    stV.hidden = false; soundBtn.hidden = false; stIcon(false);
    soundBtn.addEventListener("click", function () { if (live !== "idle") return; if (hearing) stStop(); else stHear(); });
    stV.addEventListener("timeupdate", function () {
      var t = stV.currentTime;
      if (hearing) {
        if (t + 0.3 < stLast) { stStop(); stQuiet(); }
        else { var on = stCapLines().filter(function (l) { return t >= l[0] && t < l[1]; })[0]; var txt = on && CAPS ? on[2] : ""; if (cap.textContent !== txt) cap.textContent = txt; }
      }
      stLast = t;
    });
    stV.addEventListener("ended", function () { if (hearing) { stStop(); stQuiet(); } });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { if (live === "live") return; if (es[0].isIntersecting) stQuiet(); else { stV.pause(); stStop(); } }, { threshold: 0.25 }).observe(av);
    } else stQuiet();
    document.addEventListener("visibilitychange", function () { if (live === "live") return; if (document.hidden) { stV.pause(); stStop(); } else stQuiet(); });
  }

  function start() {
    if (C.tokenEndpoint) { startLive(); return; }
    scriptedStart();
  }
  var welcomed = false;
  /* Not live (no agent yet, or the token endpoint said 404/503): Talk plays his welcome. With the stage video that is
     the video with sound, like the MUTED icon; without it, the written welcome with captions. The label never changes. */
  function scriptedStart() {
    var first = !welcomed; welcomed = true; started = true;
    if (stHear()) { if (first) add("them", SCRIPT.welcome.a); return; }
    say(SCRIPT.welcome);
  }
  talkBtn.addEventListener("click", function () {
    if (C.tokenEndpoint && live === "live") { endLive(""); return; }
    if (live === "connecting") return;
    if (C.tokenEndpoint && !welcomed) { startLive(); return; }   // after a fallback, Talk replays the welcome
    scriptedStart();
  });
  /* Chips (Michael 12-09): no "Tell me about yourself" chip (typed questions still match it). Live, a chip makes Charles
     say the page's approved answer word for word, and its link (Ethica) is attached under his reply in the panel. */
  ORDER.filter(function (key) { return key !== "about"; }).forEach(function (key) {
    var b = document.createElement("button"); b.type = "button"; b.className = "ov-chip"; b.textContent = SCRIPT[key].q;
    b.addEventListener("click", function () {
      stStop(); started = true; b.classList.add("used"); add("me", SCRIPT[key].q);
      if (live === "live") {
        var it = SCRIPT[key], full = it.a + (it.list ? " " + it.list.map(function (r) { return r[0] + ". " + r[1]; }).join(" ") : "");
        pendingLink = it.link || null;
        emit("The visitor tapped the question \"" + it.q + "\". Answer by saying this approved answer word for word, adding nothing before or after it: \"" + (it.spoken || full).replace(/"/g, "'") + "\"" + (it.tone ? " " + it.tone : ""));
        return;
      }
      setTimeout(function () { say(SCRIPT[key]); }, 350);
    });
    chips.appendChild(b);
  });
  $("#ov-type").addEventListener("submit", function (e) {
    e.preventDefault();
    var inp = $("#ov-input"), t = inp.value.trim(); if (!t) return; inp.value = ""; started = true; stStop();
    add("me", t);
    if (live === "live") { emit("The visitor typed: \"" + t.replace(/"/g, "'") + "\". Answer it."); return; }
    var low = t.toLowerCase(), hit = null;
    ORDER.some(function (key) { return SCRIPT[key].k.some(function (w) { if (low.indexOf(w) > -1) { hit = SCRIPT[key]; return true; } return false; }); });
    setTimeout(function () { if (hit) say(hit); else { add("them", FALLBACK); captions(FALLBACK); speak(FALLBACK); } }, 400);
  });
  if (window.speechSynthesis) window.speechSynthesis.getVoices();

  /* ---------- Hero welcome film (Michael 12-08, Harrison layout) ----------
   * AD_DEMO.charles.introVideo = mp4 URL. Empty = the card shows the poster still only. */
  var film = $("#ov-film"), filmV = film && $(".ov-film-v", film), filmS = film && $(".ov-film-sound", film);
  if (filmV && C.introVideo) {
    filmV.src = C.introVideo;
    filmV.autoplay = true;
    var tryPlay = function () { var p = filmV.play(); if (p && p.catch) p.catch(function () {}); };
    tryPlay();
    if (filmS) {
      filmS.hidden = false;
      filmS.addEventListener("click", function () {
        var on = filmV.muted;
        if (on) stStop();   // one voice at a time
        filmV.muted = !on;
        filmV.loop = !on ? true : false;
        if (on) { filmV.currentTime = 0; tryPlay(); }
        filmS.setAttribute("aria-pressed", on ? "true" : "false");
        filmS.setAttribute("aria-label", on ? "Mute the welcome film" : "Play the welcome film with sound"); filmS.title = filmS.getAttribute("aria-label");
      });
      filmV.addEventListener("ended", function () {
        filmV.muted = true; filmV.loop = true; tryPlay();
        filmS.setAttribute("aria-pressed", "false"); $("span", filmS).textContent = "Muted";
      });
    }
  }
  /* Stop the film's sound when the student starts talking to Charles. */
  document.addEventListener("click", function (e) {
    if (filmV && e.target.closest && e.target.closest("[data-ov-talk], #ov-talk") && !filmV.muted) {
      filmV.muted = true; filmV.loop = true;
      if (filmS) { filmS.setAttribute("aria-pressed", "false"); $("span", filmS).textContent = "Muted"; }
    }
  });

  /* ---------- Hero slideshow ---------- */
  var bgs = $$(".ov-hero-bg"), hb = 0;
  if (bgs.length > 1) setInterval(function () { bgs[hb].classList.remove("on"); hb = (hb + 1) % bgs.length; bgs[hb].classList.add("on"); }, 7000);

  /* ---------- Client carousel ---------- */
  var SLIDES = [
    { img: "assets/ov-1-marina.jpg", t: "36 Clearwater Lake Road, Ocean City, Florida", d: "One location. Sales lot, showroom, service building and docks, all on the water.", s: "The yard" },
    { img: "assets/ov-2-showroom.jpg", t: "Boat sales", d: "Oceanview is a retailer. It buys boats from its suppliers and sells them to local boat owners.", s: "Showroom" },
    { img: "assets/ov-3-service.jpg", t: "Repair service and parts", d: "A working service bay, plus the parts and supplies that keep local boats running.", s: "Service" },
    { img: "assets/ov-4-rentals.jpg", t: "Boat rentals", d: "A rental fleet at the dock rounds out the company's revenue.", s: "Rentals" },
    { img: "assets/ov-5-aerial.jpg", t: "In business for more than 50 years", d: "A family-run company with deep roots in its community. This is the inventory you will be auditing.", s: "From above" }
  ];
  var view = $("#ov-view"), thumbs = $("#ov-thumbs"), ct = $("#ov-ct"), cd = $("#ov-cd"), cur = 0, auto;
  SLIDES.forEach(function (s, i) {
    var im = document.createElement("img"); im.src = s.img; im.alt = s.t; if (i === 0) im.className = "on"; view.insertBefore(im, view.firstChild);
    s.el = im;
    var b = document.createElement("button"); b.type = "button"; b.innerHTML = '<img src="' + s.img + '" alt=""><span>' + s.s + "</span>"; if (i === 0) b.className = "on";
    b.addEventListener("click", function () { go(i, true); }); thumbs.appendChild(b); s.th = b;
  });
  function go(i, manual) {
    SLIDES[cur].el.classList.remove("on"); SLIDES[cur].th.classList.remove("on");
    cur = (i + SLIDES.length) % SLIDES.length;
    SLIDES[cur].el.classList.add("on"); SLIDES[cur].th.classList.add("on");
    ct.textContent = SLIDES[cur].t; cd.textContent = SLIDES[cur].d;
    if (manual) { clearInterval(auto); auto = setInterval(function () { go(cur + 1); }, 9000); }
  }
  go(0);
  $("#ov-prev").addEventListener("click", function () { go(cur - 1, true); });
  $("#ov-next").addEventListener("click", function () { go(cur + 1, true); });
  auto = setInterval(function () { go(cur + 1); }, 6000);

  /* ---------- Faculty Support (access code, then small talk-or-type panel) ---------- */
  var FACULTY = {
    hello: F.hello || "Hi, I'm " + (F.name || "Ellen") + " with Faculty Support. This area is hidden from students. I can walk you through the instructor resources for the Oceanview Marine Company case. What would you like to see?",
    items: [
      { q: "What's in the instructor resources?", k: ["resource", "instructor", "what's in", "video", "guide"], a: "You'll find the instructor's guide, announcements, and a library of how-to videos: creating a course, basic navigation, modifying a course, editing homework, and grading. I can point you to the right one instead of you hunting through the list." },
      { q: "How can this make grading easier?", k: ["grad", "rubric", "score", "feedback"], a: "The idea is that I help you with the routine parts: finding the right resource for each assignment, tracking where the class is, and drafting feedback for you to review. You stay in charge of every grade. No solutions or answer keys are loaded in this concept demo." },
      { q: "Can students see this?", k: ["student", "see this", "hidden", "access"], a: "No. Faculty Support sits behind an instructor access code, the same way instructor files are hidden from students today. Students only see Charles and the client materials." },
      { q: "Can I talk instead of type?", k: ["talk", "voice", "speak", "type"], a: "Yes. Every helper here offers both. Talk if you prefer, type if you're in a quiet office or a noisy classroom." }
    ],
    fallback: "In this concept demo I answer the questions on the buttons. The full version would answer from Armond Dalton's instructor materials only."
  };
  var modal = $("#ov-modal"), code = $("#ov-code"), err = $("#ov-err"), fs = $("#ov-fs"), flog = $("#ov-flog"), fchips = $("#ov-fchips"), unlocked = false, greeted = false;
  function fadd(cls, t) { var d = document.createElement("div"); d.className = cls; d.textContent = t; flog.appendChild(d); flog.scrollTop = cls === "them" ? Math.max(0, d.offsetTop - flog.offsetTop - 8) : flog.scrollHeight; }
  var faudio = null;
  function fspeak(t) {   // Lisa's own voice from the concierge endpoint; the browser voice if that fails
    if (typeof fmuted !== "undefined" && fmuted) return;
    function fallback() { var v = C.voice; C.voice = true; speak(t, "f"); C.voice = v; }
    if (!F.endpoint) { fallback(); return; }
    var h = { "Content-Type": "application/json" }; if (F.voiceCode) h["X-Demo-Code"] = F.voiceCode;
    fetch(F.endpoint, { method: "POST", headers: h, body: JSON.stringify({ action: "speak", text: t.slice(0, 900) }) })
      .then(function (r) { if (!r.ok || !/audio/.test(r.headers.get("Content-Type") || "")) throw new Error("no voice"); return r.blob(); })
      .then(function (b) { if (faudio) faudio.pause(); faudio = new Audio(URL.createObjectURL(b)); faudio.onplay = function () { fs.classList.add("speaking"); }; faudio.onended = faudio.onpause = function () { fs.classList.remove("speaking"); }; return faudio.play(); })
      .catch(fallback);
  }
  function fsay(t) { fadd("them", t); fspeak(t); }
  function openFs() { fs.classList.add("on"); if (!greeted) { greeted = true; fsay(FACULTY.hello); } }
  $("#ov-fac-btn").addEventListener("click", function () { if (unlocked) { openFs(); return; } modal.classList.add("on"); err.textContent = ""; code.value = ""; setTimeout(function () { code.focus(); }, 50); });
  $("#ov-gate").addEventListener("submit", function (e) {
    e.preventDefault();
    if (code.value.trim().toLowerCase() === String(F.code || "faculty2026").toLowerCase()) { unlocked = true; modal.classList.remove("on"); openFs(); }
    else { err.textContent = "That code is not recognised. Faculty Support is for instructors only."; }
  });
  $("#ov-cancel").addEventListener("click", function () { modal.classList.remove("on"); });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.classList.remove("on"); });
  $("#ov-fclose").addEventListener("click", function () { fs.classList.remove("on"); if (faudio) faudio.pause(); if (window.speechSynthesis) window.speechSynthesis.cancel(); });
  if (F.lineOnly) fchips.style.display = "none";   // no question buttons; the message bar stays, as on the review-page Lisa
  var fsnd = $("#ov-fsound"), fmuted = false;
  if (fsnd) fsnd.addEventListener("click", function () { fmuted = !fmuted; fsnd.classList.toggle("off", fmuted); fsnd.setAttribute("aria-label", fmuted ? "Sound off" : "Sound on"); if (fmuted) { if (faudio) faudio.pause(); if (window.speechSynthesis) window.speechSynthesis.cancel(); fs.classList.remove("speaking"); } });
  if (!F.lineOnly) FACULTY.items.forEach(function (it) {
    var b = document.createElement("button"); b.type = "button"; b.textContent = it.q;
    b.addEventListener("click", function () { fadd("me", it.q); setTimeout(function () { fsay(it.a); }, 350); }); fchips.appendChild(b);
  });
  $("#ov-fform").addEventListener("submit", function (e) {
    e.preventDefault(); var inp = $("#ov-finput"), t = inp.value.trim(); if (!t) return; inp.value = ""; fadd("me", t);
    var low = t.toLowerCase(), hit = null;
    FACULTY.items.some(function (it) { return it.k.some(function (w) { if (low.indexOf(w) > -1) { hit = it; return true; } return false; }); });
    setTimeout(function () { fsay(hit && !F.lineOnly ? hit.a : (F.lineOnly ? (F.typed || FACULTY.fallback) : FACULTY.fallback)); }, 400);
  });
  $("#ov-fmic").addEventListener("click", function () { toast("Voice is scripted in this concept demo. Use the buttons or type."); });

  /* ---------- Demo links and smooth scroll ---------- */
  var toastEl = document.createElement("div"); toastEl.className = "ov-toast"; document.body.appendChild(toastEl); var tt;
  function toast(t) { toastEl.textContent = t; toastEl.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("on"); }, 2600); }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-demo-link]"); if (a) { e.preventDefault(); toast("That page is not part of this concept demo."); return; }
    var j = e.target.closest && e.target.closest("[data-ov-go]"); if (j) { e.preventDefault(); var t = $(j.getAttribute("data-ov-go")); if (t) {   // window.scrollTo, not scrollIntoView: Divi's overflow-x:hidden on html/body makes a smooth scrollIntoView a no-op in Chrome
        var m = parseFloat(getComputedStyle(t).scrollMarginTop) || 0;
        window.scrollTo({ top: Math.max(0, t.getBoundingClientRect().top + window.pageYOffset - m), behavior: "smooth" });
      } if (j.hasAttribute("data-ov-talk")) setTimeout(start, 700); }
  });
  if (/[?&]charles=talk/.test(location.search)) setTimeout(function () { $("#ov-stage").scrollIntoView(); }, 300);
})();
