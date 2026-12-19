/* AvatarAgency holiday greeting: Santa stage (/santa/). */
(function () {
  "use strict";
  var CFG = window.SANTA_CFG || {};
  var CAPS = CFG.captions !== false;   // false = no spoken-word subtitles (status lines still show)
  var stage = document.getElementById("santa"); if (!stage) return;
  var av = stage.querySelector(".sg-av"), cap = stage.querySelector(".sg-cap"), talkBtn = stage.querySelector(".sg-talk"),
      soundBtn = stage.querySelector(".sg-sound"), mount = stage.querySelector(".sg-mount"), opts = stage.querySelectorAll(".sg-opt");
  var MEDIA_WAIT_MS = 45000;
  var DEBUG = /[?&]debug\b/.test(location.search);
  /* ---- faster start (Michael 2026-12-19, the same one Linda has on /homehaul/) ----
     1. The player loads in the background once the page has settled, not on the tap.
     2. On the tap, the microphone question and the session token run side by side. A token only connects within about
        15 s of being made, so one older than 8 s is replaced before use (memory: napster-token-15s-lifetime).
     3. Desktop: hovering or tabbing onto Talk to Santa makes the token early (at most once every 30 s). */
  var TOKEN_FRESH_MS = 8000, T0 = 0, timing = {};
  function mark(k) { if (!(k in timing)) timing[k] = Math.round(performance.now() - T0); if (DEBUG) console.log("[santa] " + k + " +" + timing[k] + "ms"); }

  // The screen-share popout (shared by every AvatarAgency stage).
  (function () { if (window.AvatarPopout || document.getElementById("av-popout-js")) return; var s = document.createElement("script"); s.id = "av-popout-js"; s.src = "/avatar-popout.js?v=1"; document.head.appendChild(s); })();

  var LINES = {
    intro: [
      "Ho, ho, ho. Merry Christmas. Santa here, straight from the North Pole.",
      "My friends at AvatarAgency asked me for a little favor, and I was happy to help."
    ]
  };
  var CARD_MSG = {};   // this page has no option cards

  var soundOn = false, seq = 0, timers = [];
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }
  function setCap(t) { cap.innerHTML = t ? "<span></span>" : ""; if (t) cap.firstChild.textContent = t; }
  function pickVoice() {
    var vs = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    var want = [/Microsoft (Guy|Andrew|Brian|Christopher|Davis) Online/i, /Google UK English Male/i, /Microsoft David/i, /Daniel/i, /en-US/i];
    for (var i = 0; i < want.length; i++) for (var j = 0; j < vs.length; j++) if (want[i].test(vs[j].name) || want[i].test(vs[j].lang)) return vs[j];
    return vs[0] || null;
  }
  function markCard(key) { Array.prototype.forEach.call(opts, function (o) { o.classList.toggle("is-on", !!key && o.getAttribute("data-line") === key); }); }
  function stop() { seq++; clearTimers(); if (window.speechSynthesis) window.speechSynthesis.cancel(); av.classList.remove("is-talking"); }
  function play(key) {
    stop(); stopHearing(); var my = seq, lines = LINES[key] || LINES.intro, i = 0;
    markCard(key);
    av.classList.add("is-talking");
    (function next() {
      if (my !== seq) return;
      if (i >= lines.length) { av.classList.remove("is-talking"); timers.push(setTimeout(function () { if (my === seq) setCap(""); }, 2200)); return; }
      var line = lines[i++]; if (CAPS) setCap(line);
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

  /* ---- the intro clip: muted loop; the sound icon replays it from the start with sound and captions ---- */
  var clip = null, hearing = false, lastT = 0, visible = true;
  var INTRO_CAPS = CFG.introCaptions || [];
  if (CFG.introVideo) {
    clip = document.createElement("video"); clip.className = "sg-clip"; clip.src = CFG.introVideo; clip.muted = true; clip.loop = true;
    clip.playsInline = true; clip.autoplay = true; clip.setAttribute("playsinline", ""); clip.preload = "auto";
    if (CFG.poster) clip.poster = CFG.poster;
    av.insertBefore(clip, av.firstChild); var p0 = av.querySelector(".sg-poster"); if (p0) p0.style.display = "none";
    clip.addEventListener("timeupdate", function () {
      var t = clip.currentTime;
      if (hearing) {
        if (t + 0.3 < lastT) stopHearing();             // looped back to the start: the introduction is over
        else { var on = INTRO_CAPS.filter(function (l) { return t >= l[0] && t < l[1]; })[0]; setCap(on && CAPS ? on[2] : ""); }
      }
      lastT = t;
    });
  }
  function playQuiet() { if (!clip || hearing || live !== "idle" || !visible) return; clip.muted = true; var p = clip.play(); if (p && p.catch) p.catch(function () {}); }
  function stopHearing() { if (!hearing) return; hearing = false; if (clip) clip.muted = true; setCap(""); }
  function hearIntro() {
    stop(); markCard("");
    hearing = true; lastT = 0; clip.currentTime = 0; clip.muted = false;
    var p = clip.play(); if (p && p.catch) p.catch(function () { stopHearing(); });
  }

  /* ---- live captions: the player hands every data message to onData. Each reply's text arrives well before its
     audio, so replies queue as their text arrives and each talk "started" takes the next one off the queue; inside a
     reply the caption advances one sentence at a time on a reading clock (Lady Belle stage, measured 10-21). ---- */
  var LC = { q: [], fill: null, cur: null, idx: -1, talking: false, timer: null, clear: null, since: 0 };
  var LC_CPS = 17;   // he speaks slowly
  function lcChunks(text) {
    var clean = String(text || "").replace(/\bJeter\b/g, "Geter").replace(/\bAvatar Agency\b/g, "AvatarAgency").replace(/\s*(\.\.\.|…)\s*/g, " ").replace(/\s+/g, " ").trim(), out = [];
    clean.split(/(?<=[.!?]["”’]?)\s+(?=["“‘A-Z])/).forEach(function (s) {
      s = s.trim(); if (!s) return;
      while (s.length > 95) { var cut = s.lastIndexOf(",", 95); if (cut < 40) cut = s.lastIndexOf(" ", 95); if (cut < 1) cut = 95; out.push(s.slice(0, cut + 1).trim()); s = s.slice(cut + 1).trim(); }
      if (s) out.push(s);
    });
    return out;
  }
  function lcReset() { clearTimeout(LC.timer); clearTimeout(LC.clear); LC.q = []; LC.fill = null; LC.cur = null; LC.idx = -1; LC.talking = false; }
  function lcShow() { var c = LC.cur; if (!CAPS || !c || LC.idx < 0 || !c.chunks[LC.idx]) return; setCap(c.chunks[LC.idx]); }
  function lcTick() {
    clearTimeout(LC.timer);
    if (!LC.talking || !LC.cur) return;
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
    if (!e || !e.event || live !== "live") return;
    if (e.event === "message_received") {
      var m = e.data && e.data.message;
      if (!m || m.role !== "assistant" || typeof m.content !== "string" || (m.action !== "delta" && m.action !== "completed")) return;
      if (!m.content) return;
      if (!LC.fill) {
        LC.fill = { text: "", done: false, chunks: [] };
        if (LC.talking && !LC.cur) { LC.cur = LC.fill; LC.idx = -1; lcTick(); } else LC.q.push(LC.fill);
      }
      var f = LC.fill;
      if (m.action === "completed") { f.text = m.content; f.done = true; LC.fill = null; }
      else f.text = m.content.indexOf(f.text) === 0 ? m.content : f.text + m.content;
      f.chunks = lcChunks(f.text);
      if (f === LC.cur && LC.idx >= 0) lcShow();
    } else if (e.event === "talk_state_changed") {
      var st = e.data && e.data.state;
      if (st === "started") {
        clearTimeout(LC.clear); LC.talking = true;
        LC.cur = LC.q.shift() || (LC.fill && !LC.fill.claimed ? LC.fill : null); LC.idx = -1;
        if (LC.cur) LC.cur.claimed = true;
        lcTick();
      } else if (st === "ended" || st === "canceled") {
        LC.talking = false; clearTimeout(LC.timer);
        var c = LC.cur; LC.cur = null;
        if (st === "canceled") { LC.q = []; LC.fill = null; }
        else if (c && c.done && c.chunks.length && LC.idx < c.chunks.length - 1) { LC.cur = c; LC.idx = c.chunks.length - 1; lcShow(); LC.cur = null; }
        clearTimeout(LC.clear);
        LC.clear = setTimeout(function () { if (!LC.talking && live === "live") setCap(""); }, st === "canceled" ? 200 : 1400);
      }
    }
  }
  if (DEBUG) window.__sgCaptionTest = lcData;

  /* ---- live hand-off ---- */
  var live = "idle", instance = null, revealed = false, sdkLoading = null, readyTimer = null;
  var htmlBg = getComputedStyle(document.documentElement).backgroundColor, bodyBg = getComputedStyle(document.body).backgroundColor;
  // The player injects `body,html{background:transparent}` the moment its script loads: re-assert the page colors.
  function pinBg() { document.documentElement.style.setProperty("background-color", htmlBg, "important"); document.body.style.setProperty("background-color", bodyBg, "important"); }
  function setTalk(lbl) { var s = talkBtn.querySelector("span"); if (s) s.textContent = lbl; talkBtn.disabled = live === "connecting"; }
  function rememberSeen() { try { document.cookie = "aa_santa_seen=1; Path=/api; Max-Age=31536000; Secure; SameSite=Lax"; } catch (e) {} }
  function emit(text, speak) {
    if (!instance || !instance.sendCommand) return;
    try { instance.sendCommand({ type: "send_message", data: { text: "[Santa panel] " + text, role: "system", trigger_response: !!speak } }); } catch (e) {}
  }
  function loadSdk() {
    if (window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk) return Promise.resolve();
    if (sdkLoading) return sdkLoading;
    sdkLoading = new Promise(function (res, rej) { var s = document.createElement("script"); s.src = CFG.sdkUrl; s.onload = res; s.onerror = function () { sdkLoading = null; rej(new Error("sdk load")); }; document.head.appendChild(s); });
    return sdkLoading;
  }
  function waitForVideo(tries, cb) { var v = mount.querySelector("video"); if (v || tries <= 0) return cb(v); setTimeout(function () { waitForVideo(tries - 1, cb); }, 120); }
  /* ---- microphone and token ---- */
  var micState = "prompt", heldMic = null, tok = null, lastPrefetch = 0;
  try { navigator.permissions.query({ name: "microphone" }).then(function (p) { micState = p.state; p.onchange = function () { micState = p.state; }; }, function () {}); } catch (e) {}
  function micError() { var err = new Error("mic"); err.status = "mic"; return err; }
  function askMic() {   // the question comes first, so a slow "Allow" can't outlive the token
    if (micState === "granted") return Promise.resolve();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return Promise.reject(micError());
    mark("mic_asked");
    // Kept open until he connects: Safari then hands the player the mic without asking a second time.
    return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
      heldMic = s; micState = "granted"; mark("mic_ok"); if (live !== "connecting") releaseMic();
    }, function () { throw micError(); });
  }
  function releaseMic() { if (heldMic) { heldMic.getTracks().forEach(function (t) { t.stop(); }); heldMic = null; } }
  function mint() {
    var p = fetch(CFG.tokenEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" })
      .then(function (r) { if (!r.ok) { var err = new Error("token " + r.status); err.status = r.status; throw err; } return r.json(); });
    p.catch(function () {});
    return { p: p, at: Date.now() };
  }
  function takeToken() { var t = tok && Date.now() - tok.at < TOKEN_FRESH_MS ? tok : mint(); tok = null; return t; }
  function prefetch() {
    if (!CFG.tokenEndpoint || live !== "idle" || Date.now() - lastPrefetch < 30000) return;
    lastPrefetch = Date.now(); tok = mint(); var mine = tok;
    mine.p.catch(function () { if (tok === mine) tok = null; });
  }
  /* Reveal ONLY when the live video really has frames (an empty player <video> before the mic is allowed = a black stage). */
  function noMedia() { if (instance && !revealed) endLive("Santa couldn't start. Allow the microphone for this site (the icon in the address bar), then press Talk to Santa again.", true); }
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
    if (revealed || !instance) return; revealed = true; live = "live"; mark("on_screen");
    if (readyTimer) { clearTimeout(readyTimer); readyTimer = null; }
    av.classList.add("is-live"); setCap(""); setTalk("End conversation"); pinBg(); rememberSeen();
    setTimeout(function () { if (live === "live" && clip) clip.pause(); }, 900);   // the loop stops only once he is on screen
  }
  function endedState(msg, now) {
    instance = null; revealed = false; live = "idle"; lcReset(); releaseMic();
    if (readyTimer) { clearTimeout(readyTimer); readyTimer = null; }
    av.classList.remove("is-live"); setTalk("Talk to Santa"); markCard("");
    if (now) mount.innerHTML = ""; else setTimeout(function () { if (live === "idle") mount.innerHTML = ""; }, 850);   // after the .8 s fade
    setCap(msg || ""); if (msg) timers.push(setTimeout(function () { if (live === "idle" && cap.textContent === msg) setCap(""); }, 9000));
    pinBg(); playQuiet();
  }
  function endLive(msg, now) { var inst = instance; instance = null; if (inst) { try { inst.destroy && inst.destroy(); } catch (e) {} } endedState(msg, now); }
  function liveError(e) {
    if (e && e.status === "mic") { endLive("Santa needs your microphone. Allow it for this site (the icon in the address bar), then press Talk to Santa again.", true); return; }
    var st = e && e.status;
    if (!st || st === 503 || st === 404) { endLive("", true); if (clip) hearIntro(); else play("intro"); return; }   // not live yet or no network: the script carries the demo
    endLive(st === 403 ? "Santa's live conversation only runs on avataragency.ai." :
      st === 429 || st >= 500 ? "Santa is with another visitor right now. Try again in a few minutes." :
      "I couldn't start the live conversation just now. Please try again in a moment.", true);
  }
  function startLive() {
    if (live !== "idle") return;
    live = "connecting"; stop(); stopHearing(); markCard("");
    Array.prototype.forEach.call(document.querySelectorAll("video"), function (v) { if (v !== clip && !v.paused && !v.muted) v.pause(); });   // one voice at a time
    setTalk("Connecting…"); setCap("Connecting to Santa…"); playQuiet();
    readyTimer = setTimeout(function () { if (live === "connecting") setCap("Almost there. Allow the microphone if your browser asks."); }, 5000);
    T0 = performance.now(); timing = {}; if (DEBUG) window.__santaTiming = timing; mark("tap");
    var t = takeToken();   // the token, the microphone question and the player all start now, side by side
    Promise.all([loadSdk(), askMic(), t.p])
      .then(function (res) {
        mark("token_mic_sdk"); pinBg();
        if (live === "connecting" && Date.now() - t.at > TOKEN_FRESH_MS) { mark("token_remade"); t = mint(); return t.p; }   // a slow "Allow": make a fresh one
        return res[2];
      })
      .then(function (d) {
        if (live !== "connecting") return;
        var sdk = window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk;
        if (!sdk) throw new Error("sdk missing");
        return sdk.init(d.token, {
          // The player's default 4px border stays off on every stage (AVATAR-STAGE-SPEC section 8).
          mountContainer: "#sg-mount", avatarStyle: { view: "rectangle", borderWidth: "0px", borderStyle: "none" }, debug: DEBUG,
          features: { showSDKLoader: { enabled: false }, screenShare: { enabled: true }, pictureInPicture: { enabled: true } },
          onAvatarReady: armReveal, onDestroy: function () { if (instance) endedState(""); },
          onScreenShareStateChange: window.AvatarPopout ? window.AvatarPopout.hook("#sg-mount", { name: "Santa" }) : undefined,
          onData: function (e) { try { lcData(e); } catch (err) {} }
        });
      })
      .then(function (inst) {
        if (!inst) return;
        if (live !== "connecting") { try { inst.destroy && inst.destroy(); } catch (e) {} return; }
        mark("connected"); releaseMic();
        instance = inst; try { instance.showAvatar && instance.showAvatar(); } catch (e) {} pinBg();
        setTimeout(function () { if (instance) armReveal(); }, 3000);
      })
      .catch(liveError);
  }

  talkBtn.addEventListener("click", function () {
    if (live === "live") { endLive(""); return; }
    if (live === "connecting") return;
    if (!soundOn) setSound(true);
    if (CFG.tokenEndpoint) startLive(); else play("intro");
  });
  function setSound(on) {
    soundOn = on; soundBtn.classList.toggle("on", on);
    soundBtn.setAttribute("aria-label", on ? "Mute Santa" : "Unmute Santa");
    soundBtn.querySelector("svg").innerHTML = on
      ? '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'
      : '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/>';
    if (!on) { if (window.speechSynthesis) window.speechSynthesis.cancel(); stopHearing(); }
  }
  soundBtn.addEventListener("click", function () {
    if (live !== "idle") return;
    setSound(!soundOn);
    if (soundOn) { if (clip) hearIntro(); else play("intro"); }
  });
  Array.prototype.forEach.call(opts, function (o) {
    o.addEventListener("click", function () {
      var key = o.getAttribute("data-line");
      if (live === "live") { markCard(key); emit(CARD_MSG[key] || "", true); return; }
      if (live === "connecting") return;
      if (!soundOn) setSound(true);
      play(key);
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-goto-santa]"), function (b) {
    b.addEventListener("click", function (e) { e.preventDefault(); stage.scrollIntoView({ behavior: "smooth", block: "center" }); });
  });
  // Any other page video starting with sound silences the intro.
  document.addEventListener("play", function (e) { var v = e.target; if (hearing && v && v.tagName === "VIDEO" && v !== clip && !v.muted && !mount.contains(v)) stopHearing(); }, true);
  if ("IntersectionObserver" in window && clip) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (live !== "idle") return; if (visible) playQuiet(); else { clip.pause(); stopHearing(); } }, { threshold: 0.3 }).observe(stage);
  }
  ["pointerenter", "focus"].forEach(function (ev) { talkBtn.addEventListener(ev, prefetch); });
  // The player loads in the background once the page has settled, so the tap doesn't wait for it.
  (function () {
    if (!CFG.tokenEndpoint) return;
    var go = function () { loadSdk().then(pinBg, function () {}); };
    var idle = function () { if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 3000 }); else setTimeout(go, 1500); };
    if (document.readyState === "complete") idle(); else window.addEventListener("load", idle);
  })();
  window.addEventListener("pagehide", function () { if (instance) endLive("", true); });
  if (window.speechSynthesis) window.speechSynthesis.getVoices();
  if (location.hash === "#santa") setTimeout(function () { stage.scrollIntoView({ block: "center" }); }, 300);
  window.SantaStage = { play: play, stop: stop, lines: LINES, end: function () { endLive("", true); }, tell: emit };
})();
