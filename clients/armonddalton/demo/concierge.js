/* Lisa, the Armond Dalton site concierge. Concept demo by AvatarAgency for the Dec 10, 2026 meeting.
 *
 * Two brains, same widget:
 *   1. LIVE  - set AD_DEMO.lisa.endpoint (see demo/config.js). The widget POSTs
 *                { action: "chat", messages: [{role, content}], page }  ->  { ok, reply }
 *                { action: "speak", text }                              ->  audio/mpeg   (Lisa's Grok voice)
 *              to that endpoint. functions/api/ad-demo-lisa.js in this folder's "server" directory is that endpoint.
 *   2. LOCAL - no endpoint: answers come from the small knowledge base below (public armonddalton.com facts only)
 *              and the voice is the browser's own. Works from a file on the desktop with no network.
 *
 * Nothing here reads Armond Dalton's course content, work papers or solutions. Public website facts only.
 */
(function () {
  "use strict";
  var CFG = (window.AD_DEMO && window.AD_DEMO.lisa) || {};
  var NAME = CFG.name || "Lisa", FULL = CFG.fullName || NAME;
  var FACE = CFG.face || "assets/lisa-288.webp";
  var PAGE = /our-team/.test(location.pathname) ? "team" : "home";

  var GREETING = CFG.greeting ||
    "Hi, I'm " + NAME + ", Armond Dalton's site concierge. This is a family-owned publisher of accounting and auditing practice sets. I can help students, professors, and bookstores find the right material, the price, and the right page. What are you looking for?";

  var CHIPS = [
    "I'm a student. How do I get access?",
    "Which title fits an auditing course?",
    "I'm a professor. Can I review a text?",
    "How do I reach your team?"
  ];

  /* ---- local knowledge base: public website facts only ---- */
  var CONTACT = "You can reach the team at 517.351.8520, Monday to Friday, 8:00 to 4:00 Eastern, or by email at adpub@armonddalton.com.";
  var KB = [
    { k: ["section code", "register", "registration", "student access", "get access", "sign up", "enroll", "redeem", "bookstore code", "access code", "i'm a student", "im a student", "student"],
      a: "Happy to help you get in. Under Student Access, open Student Instructions for the step-by-step guide. In short: go to Purchase Access or Redeem Bookstore Code, buy access or enter the code from your bookstore, then enter the section code your professor gave you so you land in the right class. If your section code isn't working, check it with your professor first, since each section has its own. " + CONTACT },
    { k: ["audit", "auditing"],
      a: "For an auditing course there are three good fits. The Integrated Audit Practice Case, 8th edition, walks students through a full audit of one company from planning to reporting. The Comprehensive Audit Case, 13th edition, is a second full audit case. And Data Analytics for Auditing using ACL, 4th edition, adds hands-on audit analytics. Many instructors pair a practice case with the ACL text. Would you like to request a review copy?" },
    { k: ["systems understanding", "sua", "ais", "accounting information", "esua", "cloud version"],
      a: "The Systems Understanding Aid, now in its 11th edition, is our signature practice set. Students work through the documents, records and internal controls of a sports supply company. It comes in print and as an Electronic Cloud Version, and it's used in AIS, financial, auditing and capstone courses." },
    { k: ["quickbooks", "qbo"],
      a: "Computerized Accounting using QuickBooks Online, 2nd edition, is a practice set built around QuickBooks Online, so students learn in the software they'll meet on the job." },
    { k: ["managerial", "excel", "gatsby", "cost accounting"],
      a: "For managerial accounting we have Excel-Based Decisions in Managerial Accounting, 2nd edition, and Gatsby Manufacturing, a managerial accounting practice case. For a broader business course there's Using Excel for Business Decisions." },
    { k: ["product", "publication", "catalog", "titles", "books", "what do you publish", "what do you offer", "which title", "recommend"],
      a: "We publish nine titles across AIS, financial accounting, auditing, managerial accounting and general business: the Systems Understanding Aid in print and cloud versions, Computerized Accounting using QuickBooks Online, the Integrated Audit Practice Case, the Comprehensive Audit Case, Data Analytics for Auditing using ACL, Excel-Based Decisions in Managerial Accounting, Gatsby Manufacturing, and Using Excel for Business Decisions. Tell me what you teach or study and I'll point you to the right one." },
    { k: ["professor", "instructor", "faculty", "review copy", "desk copy", "review a text", "adopt", "exam copy", "teach"],
      a: "Welcome, professor. Under Professor Access, choose Request Access to Review Text(s) and tell us which titles you'd like to look at. Once you're approved, My Account takes you to your instructor materials. If you're setting up sections for a new term, " + CONTACT.charAt(0).toLowerCase() + CONTACT.slice(1) },
    { k: ["bookstore", "book store", "store order", "purchase order"],
      a: "For bookstores, everything is under Bookstore Information: Bookstore Orders to place an order and Bookstore Return Policy for returns. For a return question you can also email returns@armonddalton.com." },
    { k: ["return", "refund", "money back"],
      a: "Returns depend on who you are. Students will find the Student Return Policy under Student Access, and bookstores have their own Bookstore Return Policy under Bookstore Information. For a specific return, email returns@armonddalton.com and the team will take care of you." },
    { k: ["ship", "shipping", "delivery", "deliver"],
      a: "Shipping details are on the Shipping Policy page under Student Access. If you need something by a certain date, call 517.351.8520 during office hours and the team will tell you what's possible." },
    { k: ["contact", "phone", "call", "email", "hours", "address", "reach", "talk to a person", "human", "support", "help desk", "where are you"],
      a: CONTACT + " The office is at 2867 Jolly Road, Okemos, Michigan. Returns go to returns@armonddalton.com." },
    { k: ["seger", "dog", "therapist", "puppy", "mascot"],
      a: "That's Seger Leverett, our Office Therapist. He's the calmest member of the team and he has excellent listening skills. You can meet him on the <a href=\"our-team.html#seger\">Our Team</a> page. He's taking visitors today." },
    { k: ["team", "who works", "staff", "elder", "dewey", "carol", "jennifer", "tina", "about", "history", "family", "founded", "how long", "who are you guys", "company"],
      a: "Armond Dalton is a family-owned publisher founded in Michigan more than 45 years ago. It's a small team with a big reach: Dewey Ward, President; Randal Elder, Vice-President; Carol Sohn, Director of Operations; Jennifer Leverett, Project and Office Manager; and Tina Hawkins, who supports professors, students and bookstores. And Seger, the Office Therapist. You can meet everyone on the <a href=\"our-team.html\">Our Team</a> page." },
    { k: ["login", "log in", "sign in", "my account", "password", "can't get in", "cant get in", "locked out"],
      a: "Students sign in through My Account under Student Access, and professors through My Account under Professor Access. If your password isn't working, use the reset link on the sign-in page. If you're still stuck, " + CONTACT.charAt(0).toLowerCase() + CONTACT.slice(1) },
    { k: ["price", "cost", "how much", "pricing"],
      a: "Prices are shown on each title's page when you choose Learn More, and at checkout. I'd rather send you to the exact figure than guess. Which title are you looking at?" },
    { k: ["who are you", "are you real", "are you ai", "are you a bot", "what are you", "avatar agency", "avataragency", "robot"],
      a: "I'm " + FULL + ", an AI concierge. This page is a concept demo built by AvatarAgency to show how a concierge could greet visitors on armonddalton.com. I only know what's on the public website, and I always offer a way to reach a person." },
    { k: ["thank", "thanks", "appreciate", "great", "perfect", "awesome"],
      a: "You're very welcome. Is there anything else I can help you find?" },
    { k: ["bye", "goodbye", "that's all", "thats all", "no thanks", "nothing else"],
      a: "Thanks for stopping by. Good luck this term, and come back any time." },
    { k: ["hello", "hi ", "hey", "good morning", "good afternoon"],
      a: "Hello! Are you a student, a professor, or with a bookstore? Tell me which, and I'll get you to the right place." }
  ];
  var FALLBACK = "I don't want to guess on that one. I only know what's on the public Armond Dalton website. " + CONTACT + " Is there something about our publications, student access or professor access I can help with?";

  function localAnswer(q) {
    var s = " " + q.toLowerCase().replace(/[^a-z0-9' ]+/g, " ") + " ", best = null, score = 0;
    KB.forEach(function (e, idx) {
      var sc = 0;
      e.k.forEach(function (k) { if (s.indexOf(k) > -1) sc += k.length + (k.indexOf(" ") > -1 ? 6 : 0); });
      if (sc > score || (sc === score && sc > 0 && idx < KB.indexOf(best))) { score = sc; best = e; }
    });
    return best ? best.a : FALLBACK;
  }

  /* ---- DOM ---- */
  var IC = {
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 10v4M9.5 7v10M14.5 9v6M19 11v2"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }

  var root = el("div", "adl-root");
  root.setAttribute("aria-live", "polite");
  root.innerHTML =
    '<div class="adl-nudge">Hi, I\'m <b>' + FULL + '</b>. Need help finding a title or getting registered? Talk or type to me.</div>' +
    '<button type="button" class="adl-pill" aria-label="Talk to ' + NAME + ', the Armond Dalton concierge"><img src="' + FACE + '" alt=""><span>Talk to ' + NAME + '</span><span class="adl-dot" aria-hidden="true"></span></button>' +
    '<div class="adl-panel" role="dialog" aria-label="' + FULL + ', Armond Dalton concierge">' +
      '<div class="adl-head">' +
        '<div class="adl-face"><svg viewBox="0 0 96 96"><circle class="trk" cx="48" cy="48" r="46"/><circle class="val" cx="48" cy="48" r="46" stroke-dasharray="289" stroke-dashoffset="0"/></svg><img src="' + FACE + '" alt="' + FULL + '"></div>' +
        '<div class="adl-id"><i aria-hidden="true"></i><b>' + FULL + '</b><span>Armond Dalton concierge</span></div>' +
        '<div class="adl-tools"><button type="button" class="adl-ic" data-act="close" aria-label="Close">' + IC.close + '</button></div>' +
      '</div>' +
      '<div class="adl-log"></div>' +
      '<form class="adl-bar" autocomplete="off">' +
        '<input type="text" name="q" placeholder="Message ' + NAME + '" aria-label="Message ' + NAME + '" maxlength="500">' +
        '<button type="button" class="adl-ic adl-mic" data-act="mic" aria-label="Speak one question to ' + NAME + '" title="Speak one question">' + IC.mic + '</button>' +
        '<button type="button" class="adl-ic adl-talk on" data-act="talk" aria-pressed="true" aria-label="Talk mode on: ' + NAME + ' speaks and listens. Tap to turn off" title="Talk mode on">' + IC.wave + '</button>' +
      '</form>' +
      '<div class="adl-foot">AI concierge · concept demo · public website information only</div>' +
    '</div>';
  document.body.appendChild(root);
  // Dec 3 decision: the concierge sits on the home page only. Our Team belongs to Seger.
  if (PAGE === "team" && !/[?&]lisa=/.test(location.search)) root.style.display = "none";

  var tag = el("div", "ad-demo-tag", "<b>Concept demo</b> by AvatarAgency · not the live Armond Dalton site");
  document.body.appendChild(tag);
  var toast = el("div", "ad-demo-toast"); document.body.appendChild(toast);
  var toastT;
  function showToast(t) { toast.textContent = t; toast.classList.add("is-in"); clearTimeout(toastT); toastT = setTimeout(function () { toast.classList.remove("is-in"); }, 2600); }
  window.adDemoToast = showToast;

  var panel = root.querySelector(".adl-panel"), log = root.querySelector(".adl-log"), form = root.querySelector(".adl-bar"),
      input = form.querySelector("input"), micBtn = root.querySelector(".adl-mic"), voiceBtn = root.querySelector(".adl-talk"),
      nudge = root.querySelector(".adl-nudge"), pill = root.querySelector(".adl-pill");
  var history = [], voiceOn = true, greeted = false, busy = false;

  function add(role, html, noScroll) {
    var m = el("div", "adl-msg " + role, html); log.appendChild(m);
    if (!noScroll) log.scrollTop = log.scrollHeight; return m;
  }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
  function plain(html) { var d = document.createElement("div"); d.innerHTML = html; return d.textContent || ""; }

  /* ---- voice out ---- */
  var audio = new Audio(), speakSeq = 0;
  /* Talk mode (default on, Michael 12-09): she speaks every reply, then listens on her own, so the visitor just talks. */
  function spoke(seq) { if (seq !== speakSeq) return; setTimeout(function () { if (seq === speakSeq && voiceOn && !busy && !listening && root.classList.contains("is-open")) startListening(true); }, 350); }
  function stopSpeaking() { speakSeq++; try { audio.pause(); } catch (e) {} if (window.speechSynthesis) window.speechSynthesis.cancel(); panel.classList.remove("is-speaking"); }
  function pickVoice() {
    var vs = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    var want = [/Microsoft (Aria|Jenny|Ava|Emma) Online/i, /Google US English/i, /Samantha/i, /Microsoft Zira/i, /en-US/i];
    for (var i = 0; i < want.length; i++) for (var j = 0; j < vs.length; j++) if (want[i].test(vs[j].name) || want[i].test(vs[j].lang)) return vs[j];
    return vs[0] || null;
  }
  function speakBrowser(text, seq) {
    if (!window.speechSynthesis) return;
    var u = new SpeechSynthesisUtterance(text), v = pickVoice();
    if (v) u.voice = v; u.rate = 1.02; u.pitch = 1.05;
    u.onstart = function () { if (seq === speakSeq) panel.classList.add("is-speaking"); };
    u.onend = u.onerror = function () { if (seq === speakSeq) { panel.classList.remove("is-speaking"); spoke(seq); } };
    window.speechSynthesis.speak(u);
  }
  function tts(text) {
    return fetch(CFG.endpoint, { method: "POST", headers: headers(), body: JSON.stringify({ action: "speak", text: text.slice(0, 900) }) })
      .then(function (r) { if (!r.ok || !/audio/.test(r.headers.get("Content-Type") || "")) throw new Error("no voice"); return r.blob(); });
  }
  /* 12-09 speed-up: the first sentence and the rest are voiced at the same time, and she starts on the first
     sentence as soon as it is ready instead of waiting for the whole answer. */
  function splitFirst(text) {
    var m = /^(.{30,220}?[.!?])\s+(\S[\s\S]*)$/.exec(text);
    return m ? [m[1], m[2]] : [text];
  }
  function speak(text) {
    stopSpeaking(); if (!voiceOn || !text) return;
    var seq = speakSeq;
    if (!CFG.endpoint) { speakBrowser(text, seq); return; }
    var parts = splitFirst(text), jobs = parts.map(function (t) { return tts(t); }), started = false;
    function playPart(i) {
      if (seq !== speakSeq) return;
      if (i >= jobs.length) { panel.classList.remove("is-speaking"); spoke(seq); return; }
      jobs[i].then(function (b) {
        if (seq !== speakSeq) return;
        started = true;
        audio.src = URL.createObjectURL(b);
        audio.onplay = function () { panel.classList.add("is-speaking"); };
        audio.onpause = function () { if (audio.ended) return; panel.classList.remove("is-speaking"); };
        audio.onended = function () { playPart(i + 1); };
        return audio.play();
      }).catch(function () {
        if (seq !== speakSeq) return;
        speakBrowser(started ? parts.slice(i).join(" ") : text, seq);   // the browser voice finishes what is left
      });
    }
    playPart(0);
  }
  if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = function () {};

  /* "One moment": fetched once in her voice when the panel opens, so it can play instantly later. */
  var HOLD_TEXT = CFG.holdText || "One moment.", HOLD_AFTER = CFG.holdAfterMs || 3000, holdUrl = null, holdAsked = false;
  function prepareHold() {
    if (holdAsked || !CFG.endpoint) return; holdAsked = true;
    fetch(CFG.endpoint, { method: "POST", headers: headers(), body: JSON.stringify({ action: "speak", text: HOLD_TEXT }) })
      .then(function (r) { if (!r.ok || !/audio/.test(r.headers.get("Content-Type") || "")) throw new Error("no voice"); return r.blob(); })
      .then(function (b) { holdUrl = URL.createObjectURL(b); })
      .catch(function () { holdAsked = false; });
  }
  function sayHold() {
    return new Promise(function (done) {
      if (!voiceOn || !holdUrl) return done();   // only ever in her own voice; stay quiet if it is not ready
      var finished = false;
      function end() { if (finished) return; finished = true; panel.classList.remove("is-speaking"); done(); }
      audio.src = holdUrl;
      audio.onplay = function () { panel.classList.add("is-speaking"); };
      audio.onended = audio.onpause = audio.onerror = end;
      var p = audio.play(); if (p && p.catch) p.catch(end);
      setTimeout(end, 2500);
    });
  }

  /* ---- brain ---- */
  function headers() { var h = { "Content-Type": "application/json" }; if (CFG.code) h["X-Demo-Code"] = CFG.code; return h; }
  /* Live replies may end with one page address. Show it as a button-like link; never read it aloud. */
  function linkify(t) {
    return t.replace(/\s*\(?(https:\/\/new\.armonddalton\.com\/[^\s<)"']*)\)?[.,]?/g, function (m, u) {
      u = u.replace(/[.,;:!?]+$/, "");
      return ' <a class="adl-link" data-nospeak href="' + u + '" target="_blank" rel="noopener">Open that page</a>';
    });
  }
  function spoken(html) {
    var d = document.createElement("div"); d.innerHTML = html;
    [].forEach.call(d.querySelectorAll("[data-nospeak]"), function (n) { n.remove(); });
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  }
  function think(q) {
    if (!CFG.endpoint) return new Promise(function (res) { setTimeout(function () { res(localAnswer(q)); }, 550 + Math.random() * 500); });
    return fetch(CFG.endpoint, { method: "POST", headers: headers(), body: JSON.stringify({ action: "chat", page: PAGE, messages: history.slice(-16) }) })
      .then(function (r) { return r.json(); })
      .then(function (d) { if (!d || !d.ok || !d.reply) throw new Error("no reply"); return linkify(esc(d.reply)); })
      .catch(function () { return localAnswer(q); });   // the demo never dead-ends: fall back to the local answers
  }
  function ask(q) {
    q = (q || "").trim(); if (!q || busy) return;
    busy = true; stopSpeaking(); if (listening) stopListening();
    var chips = log.querySelector(".adl-chips"); if (chips) chips.remove();
    add("me", esc(q)); history.push({ role: "user", content: q });
    var wait = add("lisa", '<span class="adl-dots"><i></i><i></i><i></i></span>');
    /* A few seconds into a live lookup she says "One moment" in her own voice, then answers. */
    var holdDone = Promise.resolve(), holdTimer = null;
    if (CFG.endpoint) holdTimer = setTimeout(function () { holdTimer = null; holdDone = sayHold(); }, HOLD_AFTER);
    think(q).then(function (a) {
      if (holdTimer) clearTimeout(holdTimer);
      wait.innerHTML = a; log.scrollTop = log.scrollHeight;
      history.push({ role: "assistant", content: plain(a) });
      busy = false;
      var seq = speakSeq;
      holdDone.then(function () { if (seq === speakSeq) speak(spoken(a)); });
    });
  }

  /* ---- voice in ---- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, listening = false;
  function stopListening() { clearTimeout(quietT); clearTimeout(idleT); listening = false; micBtn.classList.remove("on"); input.placeholder = "Message " + NAME; try { rec && rec.stop(); } catch (e) {} }
  var quietT = null, idleT = null;
  function startListening(auto) {
    if (!SR) { if (!auto) showToast("Voice input needs Chrome or Edge. You can still type to " + NAME + "."); return; }
    if (listening) return;
    if (!auto) stopSpeaking();
    rec = new SR(); rec.lang = "en-US"; rec.interimResults = true; rec.continuous = true;
    var finalText = "", sent = false;
    function finish() { if (sent) return; sent = true; clearTimeout(quietT); clearTimeout(idleT); try { rec.stop(); } catch (e) {} }
    rec.onresult = function (e) {
      var interim = ""; finalText = "";
      for (var i = 0; i < e.results.length; i++) { if (e.results[i].isFinal) finalText += e.results[i][0].transcript; else interim += e.results[i][0].transcript; }
      input.value = (finalText + " " + interim).trim();
      clearTimeout(idleT); clearTimeout(quietT); quietT = setTimeout(finish, 1200);   // a pause of 1.2 s ends the question
    };
    rec.onerror = function (e) {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") { showToast("Allow the microphone for this page to talk to " + NAME + ". You can still type."); }
      stopListening();
    };
    rec.onend = function () { clearTimeout(quietT); clearTimeout(idleT); var said = input.value.trim(); stopListening(); if (said) { input.value = ""; ask(said); } };
    idleT = setTimeout(finish, 12000);   // nobody spoke: stop listening quietly; the mic or Talk button starts it again
    listening = true; micBtn.classList.add("on"); input.value = ""; input.placeholder = "Listening…";
    try { rec.start(); } catch (e) { stopListening(); }
  }

  /* ---- open / close ---- */
  function open() {
    root.classList.add("is-open");
    if (!greeted) {
      greeted = true;
      add("lisa", esc(GREETING)); history.push({ role: "assistant", content: GREETING });
      var chips = el("div", "adl-chips");
      CHIPS.forEach(function (c) { var b = el("button", "adl-chip", esc(c)); b.type = "button"; b.addEventListener("click", function () { ask(c); }); chips.appendChild(b); });
      log.appendChild(chips);
      speak(GREETING); prepareHold();
    }
    setTimeout(function () { input.focus(); }, 60);
  }
  function close() { root.classList.remove("is-open"); stopSpeaking(); stopListening(); }
  pill.addEventListener("click", open);
  nudge.addEventListener("click", open);
  root.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b) return;
    var act = b.getAttribute("data-act");
    if (act === "close") close();
    if (act === "mic") { listening ? stopListening() : startListening(); }
    if (act === "talk") {
      voiceOn = !voiceOn; b.classList.toggle("on", voiceOn); b.setAttribute("aria-pressed", voiceOn ? "true" : "false");
      b.title = voiceOn ? "Talk mode on" : "Talk mode off";
      b.setAttribute("aria-label", voiceOn ? "Talk mode on: " + NAME + " speaks and listens. Tap to turn off" : "Talk mode off: type to " + NAME + ". Tap to turn on");
      if (voiceOn) startListening(); else { stopSpeaking(); stopListening(); }
    }
  });
  form.addEventListener("submit", function (e) { e.preventDefault(); var q = input.value; input.value = ""; ask(q); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && root.classList.contains("is-open")) close(); });
  setTimeout(function () { nudge.classList.add("is-in"); }, 1800);
  if (/[?&]lisa=open\b/.test(location.search)) setTimeout(open, 400);

  /* ---- the rest of the mock page ---- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-demo-link]"); if (!a) return;
    e.preventDefault(); showToast("This is a concept demo. Only Home and Our Team are wired up. Ask " + NAME + " instead.");
  });
  // dropdown menus (the live site's menu script is not loaded here)
  Array.prototype.forEach.call(document.querySelectorAll(".et-menu li.menu-item-has-children"), function (li) {
    var t;
    li.addEventListener("mouseenter", function () { clearTimeout(t); li.classList.add("et-hover", "et-show-dropdown"); });
    li.addEventListener("mouseleave", function () { t = setTimeout(function () { li.classList.remove("et-hover", "et-show-dropdown"); }, 180); });
  });

  window.ADLisa = { open: open, close: close, ask: ask, kb: KB };
})();
