/* Seger Leverett, Office Therapist. Large avatar stage for the Armond Dalton concept demo (Our Team page).
 *
 * LIVE mode   : AD_DEMO.seger.tokenEndpoint is set (demo/config.js). Talk fetches { token } from it and starts the
 *               Napster companion in #sg-mount with the pinned 1.5.0 player, exactly like the other Avatar Agency stages.
 *               The poster or intro clip keeps playing through the whole connect and the live video is revealed only
 *               when it has a real frame (stage spec v1.8: never a blank stage).
 * SCRIPT mode : no token endpoint. Talk and the option cards play Seger's scripted lines as captions, spoken with the
 *               browser's voice when sound is on. Good for rehearsal and as a fallback if the connection drops.
 */
(function () {
  "use strict";
  var CFG = (window.AD_DEMO && window.AD_DEMO.seger) || {};
  var stage = document.getElementById("seger"); if (!stage) return;
  var av = stage.querySelector(".sg-av"), cap = stage.querySelector(".sg-cap"), talkBtn = stage.querySelector(".sg-talk"),
      soundBtn = stage.querySelector(".sg-sound"), mount = stage.querySelector(".sg-mount"), opts = stage.querySelectorAll(".sg-opt");
  var MEDIA_WAIT_MS = 45000;

  /* Seger's script. Draft by Claude for Michael and Stephanie to edit. Keep each line under about 12 seconds. */
  var LINES = {
    intro: [
      "Hello. I'm Seger Leverett, Office Therapist here at Armond Dalton.",
      "Yes, I'm a dog. No, that has never once come up in a session.",
      "Have a seat. Tell me where it hurts. Is it the accounts receivable?"
    ],
    audit: [
      "An audit due this week. I see. Let's breathe together. In... and out.",
      "Now repeat after me: the workpapers do not control me. I control the workpapers.",
      "Good. That's real progress. Most people need three sessions to get there."
    ],
    tie: [
      "Your balances won't tie. I hear you, and your feelings are valid.",
      "In my experience, when things don't tie, it is rarely about the numbers. It's usually a sign error.",
      "Check your debits. Then come back and we'll talk about how that made you feel."
    ],
    pep: [
      "Look at me. You are prepared. You are capable.",
      "You are, in my professional opinion, a very good auditor. Yes you are. Yes you are.",
      "Now go get that evidence. Bring it back. I'll wait right here."
    ],
    creds: [
      "My qualifications? I trained under Jennifer Leverett, one of the best in the business.",
      "I'm certified in sit, stay, and professional skepticism.",
      "I can smell a material misstatement from across the office. Mostly it smells like ham."
    ],
    book: [
      "I do have openings. My rates are competitive: one treat per session.",
      "Belly rubs are billed separately. Carol handles my invoicing.",
      "Remember what we stand for here: quality, value, and service. And snacks."
    ]
  };

  var soundOn = false, seq = 0, timers = [];
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function setCap(t) { cap.innerHTML = t ? "<span></span>" : ""; if (t) cap.firstChild.textContent = t; }
  function pickVoice() {
    var vs = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    var want = [/Microsoft (Guy|Andrew|Brian|Christopher|Davis) Online/i, /Google UK English Male/i, /Microsoft David/i, /Daniel/i, /en-US/i];
    for (var i = 0; i < want.length; i++) for (var j = 0; j < vs.length; j++) if (want[i].test(vs[j].name) || want[i].test(vs[j].lang)) return vs[j];
    return vs[0] || null;
  }
  function stop() { seq++; clearTimers(); if (window.speechSynthesis) window.speechSynthesis.cancel(); av.classList.remove("is-talking"); }
  function play(key) {
    stop(); var my = seq, lines = LINES[key] || LINES.intro, i = 0;
    Array.prototype.forEach.call(opts, function (o) { o.classList.toggle("is-on", o.getAttribute("data-line") === key); });
    av.classList.add("is-talking");
    (function next() {
      if (my !== seq) return;
      if (i >= lines.length) { av.classList.remove("is-talking"); timers.push(setTimeout(function () { if (my === seq) setCap(""); }, 2200)); return; }
      var line = lines[i++]; setCap(line);
      var fallback = Math.max(2600, line.length * 62);
      if (soundOn && window.speechSynthesis) {
        var u = new SpeechSynthesisUtterance(line), v = pickVoice(), done = false;
        if (v) u.voice = v; u.rate = .94; u.pitch = .82;
        var go = function () { if (done) return; done = true; timers.push(setTimeout(next, 420)); };
        u.onend = go; u.onerror = go; timers.push(setTimeout(go, fallback + 4000));
        window.speechSynthesis.speak(u);
      } else timers.push(setTimeout(next, fallback));
    })();
  }

  /* ---- live Napster hand-off ---- */
  var live = "idle", instance = null;
  function loadSdk() {
    if (window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk) return Promise.resolve();
    return new Promise(function (res, rej) { var s = document.createElement("script"); s.src = CFG.sdkUrl; s.onload = res; s.onerror = function () { rej(new Error("sdk")); }; document.head.appendChild(s); });
  }
  function waitForFrame(started, cb) {
    var v = mount.querySelector("video");
    if (v && v.videoWidth > 0 && v.readyState >= 2) return cb(true);
    if (Date.now() - started > MEDIA_WAIT_MS) return cb(false);
    setTimeout(function () { waitForFrame(started, cb); }, 200);
  }
  function endLive(msg) {
    live = "idle"; av.classList.remove("is-live");
    try { instance && instance.destroy && instance.destroy(); } catch (e) {}
    instance = null; setTimeout(function () { if (live === "idle") mount.innerHTML = ""; }, 850);
    talkBtn.disabled = false; talkBtn.lastChild.textContent = "Talk to Seger"; if (msg) setCap(msg);
  }
  function startLive() {
    if (live !== "idle") return;
    live = "connecting"; stop(); talkBtn.disabled = true; talkBtn.lastChild.textContent = "Connecting…"; setCap("Seger is on his way over…");
    loadSdk().then(function () { return fetch(CFG.tokenEndpoint, { method: "POST" }); })
      .then(function (r) { if (!r.ok) throw new Error("token " + r.status); return r.json(); })
      .then(function (d) {
        if (live !== "connecting") return;
        var sdk = window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk;
        return sdk.init(d.token, { mountContainer: "#sg-mount", avatarStyle: { view: "rectangle", borderWidth: "0px", borderStyle: "none" } });
      })
      .then(function (inst) {
        instance = inst || null;
        waitForFrame(Date.now(), function (ok) {
          if (live !== "connecting") return;
          if (!ok) return endLive("Seger couldn't start. Allow the microphone for this site, then press Talk to Seger again.");
          live = "live"; setCap(""); av.classList.add("is-live");
        });
      })
      .catch(function () { endLive(""); play("intro"); });   // never dead-end in front of a client: fall back to the script
  }

  talkBtn.addEventListener("click", function () {
    if (!soundOn) setSound(true);
    if (CFG.tokenEndpoint) startLive(); else play("intro");
  });
  function setSound(on) {
    soundOn = on; soundBtn.classList.toggle("on", on);
    soundBtn.setAttribute("aria-label", on ? "Mute Seger" : "Unmute Seger");
    soundBtn.querySelector("svg").innerHTML = on
      ? '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'
      : '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/>';
    if (!on && window.speechSynthesis) window.speechSynthesis.cancel();
  }
  soundBtn.addEventListener("click", function () { setSound(!soundOn); if (soundOn && live === "idle") play("intro"); });
  Array.prototype.forEach.call(opts, function (o) {
    o.addEventListener("click", function () { if (live !== "idle") return; if (!soundOn) setSound(true); play(o.getAttribute("data-line")); });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-goto-seger]"), function (b) {
    b.addEventListener("click", function (e) { e.preventDefault(); stage.scrollIntoView({ behavior: "smooth", block: "center" }); });
  });
  if (CFG.introVideo) {
    var clip = document.createElement("video"); clip.className = "sg-clip"; clip.src = CFG.introVideo; clip.muted = true; clip.loop = true; clip.playsInline = true; clip.autoplay = true;
    av.insertBefore(clip, av.firstChild); var p = av.querySelector(".sg-poster"); if (p) p.style.display = "none";
  }
  if (window.speechSynthesis) window.speechSynthesis.getVoices();
  if (location.hash === "#seger") setTimeout(function () { stage.scrollIntoView({ block: "center" }); }, 300);
  window.SegerStage = { play: play, stop: stop, lines: LINES };
})();
