/* Area 1 concept: Oceanview Marine Company audit simulation landing page.
 * Scripted mode only: every answer below is fixed text. Nothing on this page calls an AI or a network service.
 * Michael and Stephanie: edit any wording in SCRIPT and FACULTY freely. */
(function () {
  "use strict";
  var CFG = (window.AD_DEMO || {});
  var C = CFG.charles || { voice: true }, F = CFG.faculty || { code: "faculty2026", name: "Ellen" };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Charles Ward: welcome and FAQ ---------- */
  var SCRIPT = {
    welcome: {
      a: "Welcome to the team. I'm Charles Ward, engagement partner at Lilts Berger & Associates, CPAs. You're joining us as a first-year staff auditor on the audit of Oceanview Marine Company's 2024 financial statements. You're picking up where Bill Cullen left off. He's been pulled onto other engagements. Oceanview's year end was December 31, and today is February 18, 2025. Your job is to complete the audit and prepare the file for my review. Start with the permanent file to get to know the client, and ask me anything using the questions on the right."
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
      a: "An audit is an independent examination of a company's financial statements. We gather evidence, test it, and then give our opinion on whether the statements are fairly presented under the accounting rules the company follows. For Oceanview, that's generally accepted accounting principles in the United States. People outside the company rely on that opinion, which is why our independence and our skepticism matter so much.",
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
  var ORDER = ["partner", "audit", "client", "firm", "cpa", "private", "usedfor", "process", "timeline", "about"];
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
      cap.textContent = parts[i].trim(); i++;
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
    log.appendChild(d); log.scrollTop = cls === "them" ? Math.max(0, d.offsetTop - log.offsetTop - 8) : log.scrollHeight;
  }
  function say(item) { add("them", item.a, item); captions(item.a); speak(item.a); }
  function start() {
    if (started) return; started = true;
    talkBtn.querySelector("span").textContent = "Hear the welcome again";
    say(SCRIPT.welcome);
  }
  talkBtn.addEventListener("click", function () { if (!started) start(); else say(SCRIPT.welcome); });
  soundBtn.addEventListener("click", function () {
    soundOn = !soundOn; soundBtn.classList.toggle("off", !soundOn);
    soundBtn.setAttribute("aria-label", soundOn ? "Sound on" : "Sound off");
    soundBtn.title = soundOn ? "Sound on" : "Sound off";
    if (!soundOn && window.speechSynthesis) window.speechSynthesis.cancel();
  });
  ORDER.forEach(function (key) {
    var b = document.createElement("button"); b.type = "button"; b.className = "ov-chip"; b.textContent = SCRIPT[key].q;
    b.addEventListener("click", function () { started = true; b.classList.add("used"); add("me", SCRIPT[key].q); setTimeout(function () { say(SCRIPT[key]); }, 350); });
    chips.appendChild(b);
  });
  $("#ov-type").addEventListener("submit", function (e) {
    e.preventDefault();
    var inp = $("#ov-input"), t = inp.value.trim(); if (!t) return; inp.value = ""; started = true;
    add("me", t);
    var low = t.toLowerCase(), hit = null;
    ORDER.some(function (key) { return SCRIPT[key].k.some(function (w) { if (low.indexOf(w) > -1) { hit = SCRIPT[key]; return true; } return false; }); });
    setTimeout(function () { if (hit) say(hit); else { add("them", FALLBACK); captions(FALLBACK); speak(FALLBACK); } }, 400);
  });
  if (window.speechSynthesis) window.speechSynthesis.getVoices();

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
    hello: "Hi, I'm " + (F.name || "Ellen") + " with Faculty Support. This area is hidden from students. I can walk you through the instructor resources for the Oceanview Marine Company case. What would you like to see?",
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
  function fsay(t) { fadd("them", t); speak(t, "f"); }
  function openFs() { fs.classList.add("on"); if (!greeted) { greeted = true; fsay(FACULTY.hello); } }
  $("#ov-fac-btn").addEventListener("click", function () { if (unlocked) { openFs(); return; } modal.classList.add("on"); err.textContent = ""; code.value = ""; setTimeout(function () { code.focus(); }, 50); });
  $("#ov-gate").addEventListener("submit", function (e) {
    e.preventDefault();
    if (code.value.trim().toLowerCase() === String(F.code || "faculty2026").toLowerCase()) { unlocked = true; modal.classList.remove("on"); openFs(); }
    else { err.textContent = "That code is not recognised. Faculty Support is for instructors only."; }
  });
  $("#ov-cancel").addEventListener("click", function () { modal.classList.remove("on"); });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.classList.remove("on"); });
  $("#ov-fclose").addEventListener("click", function () { fs.classList.remove("on"); if (window.speechSynthesis) window.speechSynthesis.cancel(); });
  FACULTY.items.forEach(function (it) {
    var b = document.createElement("button"); b.type = "button"; b.textContent = it.q;
    b.addEventListener("click", function () { fadd("me", it.q); setTimeout(function () { fsay(it.a); }, 350); }); fchips.appendChild(b);
  });
  $("#ov-fform").addEventListener("submit", function (e) {
    e.preventDefault(); var inp = $("#ov-finput"), t = inp.value.trim(); if (!t) return; inp.value = ""; fadd("me", t);
    var low = t.toLowerCase(), hit = null;
    FACULTY.items.some(function (it) { return it.k.some(function (w) { if (low.indexOf(w) > -1) { hit = it; return true; } return false; }); });
    setTimeout(function () { fsay(hit ? hit.a : FACULTY.fallback); }, 400);
  });
  $("#ov-fmic").addEventListener("click", function () { toast("Voice is scripted in this concept demo. Use the buttons or type."); });

  /* ---------- Demo links and smooth scroll ---------- */
  var toastEl = document.createElement("div"); toastEl.className = "ov-toast"; document.body.appendChild(toastEl); var tt;
  function toast(t) { toastEl.textContent = t; toastEl.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("on"); }, 2600); }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-demo-link]"); if (a) { e.preventDefault(); toast("That page is not part of this concept demo."); return; }
    var j = e.target.closest && e.target.closest("[data-ov-go]"); if (j) { e.preventDefault(); var t = $(j.getAttribute("data-ov-go")); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); if (j.hasAttribute("data-ov-talk")) setTimeout(start, 700); }
  });
  if (/[?&]charles=talk/.test(location.search)) setTimeout(function () { $("#ov-charles").scrollIntoView(); }, 300);
})();
