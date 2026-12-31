/* Clearanda: Linda's live stage (/clearanda/, #guide). A separate copy of homehaul/linda-stage.js v17 (Michael 2026-12-22), so
   neither page can change the other. She clears any space, so the form takes a kind of space, not only bedrooms.
   At rest a short silent loop shows her waiting (linda-waiting-v1.mp4, Michael 12-22).
   "Talk to Linda" starts the live conversation (Napster SDK pinned @1.5.0, loaded in the background after the page settles). Her words appear
   in the panel on the right. Chips and typed questions go to her as "[Clearanda page]" turns while she is live.
   The token endpoint answers 503 until her agent exists: then the page keeps its scripted answers and says so. */
(function () {
  "use strict";
  var CFG = {
    tokenEndpoint: "/api/clearanda-linda-nv2-token",
    sdkUrl: "https://cdn.jsdelivr.net/npm/@touchcastllc/napster-companion-api@1.5.0/lib/index.standalone.js",
    walkthrough: true      // Clearanda's own live walkthrough (live-walk.js). When it isn't running, everything works as if this were false
  };
  var stage = document.getElementById("guide"); if (!stage) return;
  var av = stage.querySelector(".gv"), cap = stage.querySelector(".gcap"), talkBtn = document.getElementById("gtalk"),
      mount = document.getElementById("gmount"), clip = stage.querySelector(".gclip");
  var MEDIA_WAIT_MS = 45000, CAP_S = 600;
  var DEBUG = /[?&]debug\b/.test(location.search);
  /* ---- speed (Michael 2026-12-17: "it has to load faster") ----
     1. The player loads in the background once the page has settled, not on the tap.
     2. On the tap, the microphone question and the session token run side by side. A token only connects within about
        15 s of being made, so one older than 8 s is replaced before use (memory: napster-token-15s-lifetime).
     3. Desktop: hovering or tabbing onto Talk to Linda makes the token early (at most once every 30 s).
     4. PRESTART (test switch ?prestart, off by default): when the visitor reaches her section, Linda connects quietly behind
        the intro loop, sound off, with a silent stand-in microphone (no mic prompt, no mic light). The tap swaps in the real
        microphone, reveals her and she greets. Ends by itself after 90 s without a tap. About $0.01 a minute on Napster. */
  var PRESTART_ON = false;   // the one switch: true = early start for every visitor (?noprestart turns it off for a visit)
  var PRESTART = /[?&]prestart\b/.test(location.search) || (PRESTART_ON && !/[?&]noprestart\b/.test(location.search)), TOKEN_FRESH_MS = 8000, PRESTART_IDLE_MS = 90000, PRESTART_MAX = 3;
  var T0 = 0, timing = {};
  function mark(k) { if (!(k in timing)) timing[k] = Math.round(performance.now() - T0); if (DEBUG) console.log("[linda] " + k + " +" + timing[k] + "ms"); }
  if (DEBUG) window.__lindaTiming = timing;
  var HH = window.HHGuide || { say: function () {} };   // the panel log lives in index.html

  // The screen-share popout (shared by every AvatarAgency stage).
  (function () { if (window.AvatarPopout || document.getElementById("av-popout-js")) return; var s = document.createElement("script"); s.id = "av-popout-js"; s.src = "/avatar-popout.js?v=1"; document.head.appendChild(s); })();

  function setCap(t) { if (!cap) return; if (!t) { cap.innerHTML = ""; return; } if (cap.textContent === t) return; cap.innerHTML = "<span></span>"; cap.firstChild.textContent = t; }

  /* ---- at rest: a short silent loop of Linda waiting. No recording, no Muted button (Greg via Michael 12-22: confusing) ---- */
  var visible = true, noteOn = false;   // noteOn: a status message owns the caption line
  if (clip) { clip.muted = true; clip.loop = true; clip.playsInline = true; }
  function playQuiet() { if (!clip || live !== "idle" || !visible) return; clip.muted = true; var p = clip.play(); if (p && p.catch) p.catch(function () {}); }

  /* ---- live hand-off (spec v1.8: never a blank stage) ---- */
  var live = "idle", instance = null, revealed = false, sdkLoading = null, readyTimer = null, capTimer = null, pending = [];
  var htmlBg = getComputedStyle(document.documentElement).backgroundColor, bodyBg = getComputedStyle(document.body).backgroundColor;
  // The player injects `body,html{background:transparent}` the moment its script loads: re-assert the page colors.
  function pinBg() { document.documentElement.style.setProperty("background-color", htmlBg, "important"); document.body.style.setProperty("background-color", bodyBg, "important"); }
  function setTalk(lbl) { var s = talkBtn.querySelector("span"); if (s) s.textContent = lbl; talkBtn.disabled = live === "connecting"; }
  function rememberSeen() { try { document.cookie = "aa_clearanda_seen=1; Path=/api; Max-Age=31536000; Secure; SameSite=Lax"; } catch (e) {} }
  function emit(text) {
    if (!instance || !instance.sendCommand) return false;
    try { instance.sendCommand({ type: "send_message", data: { text: "[Clearanda page] " + text, role: "system", trigger_response: true } }); return true; } catch (e) { return false; }
  }
  var askedCode = false;   // the visitor said or typed "QR", "code" or "scan" in this call
  // Michael 12-20: a question is never a yes. The walkthrough (and the QR code) starts only after a clear yes, so
  // "How much does a Scout cost?" gets an answer and "Any other questions?", not the code.
  var lastUser = "";
  var ASKING = /\?|^\s*(how|what|what's|whats|when|where|why|who|which|will|would|does|do|did|is|are|can|could|should|may|and how|so how|but how|wait)\b/i;
  var YES = /\b(yes|yeah|yep|yup|sure|ready|let'?s|ok|okay|go ahead|start|do it|sounds good|absolutely|of course|i'?ll film|film it|go for it)\b/i;
  function clearYes() { return !lastUser || (YES.test(lastUser) && !ASKING.test(lastUser)); }
  function hearCode(t) { if (/\b(q\.?\s?r\.?|code|codes|scan|barcode)\b/i.test(String(t).replace(/zip\s*codes?|postal\s*codes?|area\s*codes?/gi, ""))) askedCode = true; }
  function askLive(q) { hearCode(q); return emit("The visitor asked: \"" + String(q).replace(/"/g, "'") + "\". Answer it."); }
  /* Short answers (Michael 12-19: "Mike" went unheard twice). Her normal setting (0.8) skips soft, short words so a TV or a
     door doesn't set her off. While the form is open and she is waiting for an answer she listens more closely; while she
     talks it goes back to normal, so her own voice from the speakers can't interrupt her. If nothing comes through, she
     says so and asks again, instead of standing there smiling. */
  var closeListen = false, missTimer = 0, missed = 0;
  function listenClosely(on) {
    if (closeListen === on || live !== "live" || !instance || !instance.sendCommand) return; closeListen = on;
    try { instance.sendCommand({ type: "set_settings", data: { turn_detection: { threshold: on ? 0.5 : 0.8, prefix_padding_ms: 500, silence_duration_ms: 800 } } }); } catch (e) {}
  }
  function stopMiss() { clearInterval(missTimer); missTimer = 0; }
  function micLevel() {   // how loud the microphone is right now, 0 to 1 (null when the browser can't say)
    return Promise.all(pcs.filter(function (pc) { return pc.connectionState === "connected"; }).map(function (pc) {
      return pc.getStats().then(function (r) { var v = null; r.forEach(function (x) { if (x.type === "media-source" && x.kind === "audio" && typeof x.audioLevel === "number") v = Math.max(v || 0, x.audioLevel); }); return v; }, function () { return null; });
    })).then(function (l) { l = l.filter(function (v) { return v !== null; }); return l.length ? Math.max.apply(null, l) : null; });
  }
  // Never over someone who is talking: she asks again 3 s after a sound that brought no words, or after 12 s of silence.
  function waitForAnswer() {
    stopMiss(); if (!lead || lead.hidden || leadSent || missed >= 2) return;
    var from = Date.now(), lastSound = 0, loud = 0, known = false, floor = 0.005, mine = missTimer = setInterval(function () {
      micLevel().then(function (v) {
        if (mine !== missTimer) return;
        if (live !== "live" || !lead || lead.hidden || leadSent) return stopMiss();
        var now = Date.now();
        if (v !== null) {   // a steady hum raises the floor, so only a voice counts as a sound
          known = true; if (v > Math.max(0.02, floor * 3)) { loud++; lastSound = now; }
          floor += (v - floor) * (v < floor ? 0.3 : 0.01);
        }
        if (lead.contains(document.activeElement)) { from = now; loud = 0; return; }   // they are typing it in
        if (!known ? now - from < 15000 : loud >= 2 ? now - lastSound < 3000 : now - from < 12000) return;
        stopMiss(); missed++; if (DEBUG) console.log("[linda] asked again", loud ? "after a sound" : "after silence");
        tell("Nothing came through after your last question. They may have answered and not been heard. In one short sentence, say sorry, you didn't catch that, and ask the same question again" + (missed > 1 ? ", and say they can also type it in the box on the screen" : "") + ". If every detail is filled in, remind them to press Send instead.", true);
      });
    }, 100);
  }
  function onData(e) {
    if (!e || !e.event || live !== "live") return;
    if (e.event === "talk_state_changed") { var st = e.data && (e.data.state || e.data.status); if (st === "ended" || st === "canceled") { if (lead && !lead.hidden && !leadSent) listenClosely(true); waitForAnswer(); } else { stopMiss(); listenClosely(false); } return; }
    if (e.event !== "message_received") return;
    var m = e.data && e.data.message;
    if (!m || m.action !== "completed" || typeof m.content !== "string" || !m.content.trim()) return;
    if (m.role === "assistant") HH.say(m.content.trim(), "them");
    else if (m.role === "user" && m.content.indexOf("[") !== 0) { missed = 0; stopMiss(); hearCode(m.content); hearSpace(m.content); hearZip(m.content); lastUser = m.content.trim(); HH.say(lastUser, "me"); }
  }
  if (DEBUG) window.__lindaData = onData;
  function loadSdk() {
    if (window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk) return Promise.resolve();
    if (sdkLoading) return sdkLoading;
    sdkLoading = new Promise(function (res, rej) { var s = document.createElement("script"); s.src = CFG.sdkUrl; s.onload = res; s.onerror = function () { sdkLoading = null; rej(new Error("sdk load")); }; document.head.appendChild(s); });
    return sdkLoading;
  }
  function waitForVideo(tries, cb) { var v = mount.querySelector("video"); if (v || tries <= 0) return cb(v); setTimeout(function () { waitForVideo(tries - 1, cb); }, 120); }
  function noMedia() { if (instance && !revealed) endLive("Linda couldn't start. Allow the microphone for this site (the icon in the address bar), then press Talk to Linda again.", true); }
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
    stage.classList.add("live"); av.classList.add("is-live"); setCap(""); setTalk("End conversation"); pinBg(); rememberSeen();
    setTimeout(function () { if (live === "live" && clip) clip.pause(); }, 900);   // the loop stops only once she is on screen
    capTimer = setTimeout(function () { if (live === "live") endLive("That's the ten-minute limit. Press Talk to Linda to keep going."); }, CAP_S * 1000);
    toldLive = false; askedCode = false; lastUser = ""; heardSize = heardZip = ""; closeListen = false; missed = 0; stopMiss(); setTimeout(checkWalk, 16000);   // after her introduction (about 15 s)
    var q = pending; pending = [];
    if (q.length) setTimeout(function () { q.forEach(askLive); }, 4500);   // after her opening line
  }
  function endedState(msg, now) {
    instance = null; revealed = false; live = "idle"; pending = []; releaseMic(); stopMiss();
    if (window.HHLead && window.HHLead.flush) window.HHLead.flush();   // the call ended without Send
    if (realMic) { try { realMic.stop(); } catch (e) {} realMic = null; }
    if (readyTimer) { clearTimeout(readyTimer); readyTimer = null; }
    if (capTimer) { clearTimeout(capTimer); capTimer = null; }
    stage.classList.remove("live"); av.classList.remove("is-live"); setTalk("Talk to Linda");
    if (now) mount.innerHTML = ""; else setTimeout(function () { if (live === "idle") mount.innerHTML = ""; }, 850);   // after the .8 s fade
    setCap(msg || ""); noteOn = !!msg; if (msg) setTimeout(function () { noteOn = false; if (live === "idle" && cap && cap.textContent === msg) setCap(""); }, 9000);
    pinBg(); playQuiet();
  }
  function endLive(msg, now) { var inst = instance; instance = null; if (inst) { try { inst.destroy && inst.destroy(); } catch (e) {} } endedState(msg, now); }
  /* ---- microphone and token ---- */
  var micState = "prompt", realMic = null, heldMic = null;
  try { navigator.permissions.query({ name: "microphone" }).then(function (p) { micState = p.state; p.onchange = function () { micState = p.state; }; }, function () {}); } catch (e) {}
  function askMic() {   // the question comes first, so a slow "Allow" can't outlive the token
    if (micState === "granted") return Promise.resolve();
    mark("mic_asked");
    // Kept open until she connects: Safari then hands the player the mic without asking a second time.
    return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) { heldMic = s; micState = "granted"; mark("mic_ok"); },
      function (e) { var err = new Error("mic"); err.status = "mic"; throw err; });
  }
  function releaseMic() { if (heldMic) { heldMic.getTracks().forEach(function (t) { t.stop(); }); heldMic = null; } }
  var tok = null, lastPrefetch = 0;
  function mint(body) {
    var at = Date.now();
    var p = fetch(CFG.tokenEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) })
      .then(function (r) { if (!r.ok) { var err = new Error("token " + r.status); err.status = r.status; throw err; } return r.json(); });
    p.catch(function () {});
    return { p: p, at: at };
  }
  // Asked once on load: is she live? If not (503, before her agent exists), the tap replays her intro with no mic question.
  var liveCheck = null;
  function checkLive() {
    return liveCheck = liveCheck || fetch(CFG.tokenEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: '{"probe":true}' })
      .then(function (r) { mark("probe_" + r.status); return r.ok ? true : { status: r.status }; }, function () { return true; });   // a network blip: just try the tap
  }
  // A question typed before she is connected gets a short hello, not the full introduction: askLive sends the question right after it.
  function mintNow() { return mint(pending.length ? { asked: true } : null); }
  function takeToken() { var t = !pending.length && tok && Date.now() - tok.at < TOKEN_FRESH_MS ? tok : mintNow(); tok = null; return t; }
  function prefetch() {
    if (live !== "idle" || pre || tok || Date.now() - lastPrefetch < 30000) return;
    lastPrefetch = Date.now();
    checkLive().then(function (ok) {
      if (ok !== true || live !== "idle" || pre || tok) return;
      tok = mint(); var mine = tok;
      mine.p.catch(function () { if (tok === mine) tok = null; });
    });
  }
  function notLive(ok) { var err = new Error("not live"); err.status = ok.status; return err; }
  function initOpts(prestarting) {
    return {
      // The player's default 4px border stays off on every stage (AVATAR-STAGE-SPEC section 8).
      mountContainer: "#gmount", avatarStyle: { view: "rectangle", borderWidth: "0px", borderStyle: "none" }, debug: DEBUG,
      features: { showSDKLoader: { enabled: false }, screenShare: { enabled: true }, pictureInPicture: { enabled: true } },
      onAvatarReady: function () { if (prestarting && pre) { pre.avatarReady = true; mark("pre_avatar_ready"); } armReveal(); },
      onDestroy: function () { if (prestarting && pre && !instance) { pre = null; return; } if (instance) endedState(""); },
      onScreenShareStateChange: window.AvatarPopout ? window.AvatarPopout.hook("#gmount", { name: "Linda" }) : undefined,
      onData: function (e) { try { onData(e); } catch (err) {} }
    };
  }

  /* ---- PRESTART: connect quietly before the tap (test switch ?prestart) ---- */
  var pre = null, prestarts = 0, pcs = [], silent = null;
  if (window.RTCPeerConnection && !window.RTCPeerConnection.__hh) {   // keep the player's connections: to swap the microphone in later, and to see whether an answer made a sound
    var PC = window.RTCPeerConnection, Wrapped = function (a, b) { var pc = new PC(a, b); pcs.push(pc); return pc; };
    Wrapped.prototype = PC.prototype; Object.setPrototypeOf(Wrapped, PC); Wrapped.__hh = true; window.RTCPeerConnection = Wrapped;
    if (DEBUG) window.__lindaPcs = pcs;
  }
  function silentTrack() {
    if (silent && silent.readyState === "live") return silent;
    var AC = window.AudioContext || window.webkitAudioContext, ac = new AC(), d = ac.createMediaStreamDestination();
    return (silent = d.stream.getAudioTracks()[0]);
  }
  function withStandInMic(run) {   // while the player starts, it gets a silent microphone: no prompt and no mic light
    var md = navigator.mediaDevices, orig = md.getUserMedia;
    md.getUserMedia = function (c) { return c && c.audio && !c.video ? Promise.resolve(new MediaStream([silentTrack()])) : orig.call(md, c); };
    var done = function () { md.getUserMedia = orig; };
    return Promise.resolve().then(run).then(function (v) { done(); return v; }, function (e) { done(); throw e; });
  }
  function prestart() {
    if (!PRESTART || live !== "idle" || pre || !visible || document.visibilityState !== "visible" || prestarts >= PRESTART_MAX) return;
    prestarts++; T0 = performance.now(); timing = {}; if (DEBUG) window.__lindaTiming = timing; mark("pre_start");
    var my = pre = { at: Date.now() };
    my.ready = Promise.all([loadSdk(), checkLive()]).then(function (res) { if (res[1] !== true) throw notLive(res[1]); pinBg(); return mint({ warm: true }).p; })
      .then(function (d) {
        mark("pre_token");
        if (pre !== my) throw new Error("dropped");
        my.greet = d.greet; var sdk = window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk;
        return withStandInMic(function () { return sdk.init(d.token, initOpts(true)); });
      })
      .then(function (inst) {
        if (pre !== my) { try { inst.destroy(); } catch (e) {} throw new Error("dropped"); }
        my.inst = inst; mark("pre_connected");
        try { inst.muteAudio(); } catch (e) {} try { inst.showAvatar && inst.showAvatar(); } catch (e) {} pinBg();
        my.timer = setTimeout(function () { if (pre === my) endPrestart(); }, PRESTART_IDLE_MS);
        return my;
      });
    my.ready.catch(function (e) { if (DEBUG) console.log("[linda] prestart:", e && e.message); if (pre === my) { pre = null; if (e && e.status) prestarts = PRESTART_MAX; } });
  }
  function endPrestart() {
    var my = pre; pre = null; if (!my) return;
    clearTimeout(my.timer); if (my.inst) try { my.inst.destroy(); } catch (e) {}
    if (live === "idle") mount.innerHTML = "";
  }
  function fromPrestart(my) {   // the tap: real microphone in, sound on, greet, reveal
    mark("tap");
    return my.ready.then(function () {
      return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } })
        .catch(function () { var err = new Error("mic"); err.status = "mic"; throw err; });
    }).then(function (s) {
      mark("mic_ok"); realMic = s.getAudioTracks()[0];
      return Promise.all(pcs.map(function (pc) {
        if (pc.connectionState === "closed") return null;
        return Promise.all(pc.getSenders().filter(function (x) { return x.track && x.track.kind === "audio"; }).map(function (x) { return x.replaceTrack(realMic); }));
      }));
    }).then(function () {
      if (pre !== my || live !== "connecting") throw new Error("dropped");
      clearTimeout(my.timer); pre = null; instance = my.inst; mark("swapped");
      try { instance.unmuteAudio(); } catch (e) {}
      var hi = my.greet;
      if (hi && pending.length) {   // they asked something before the tap: a short hello, then the answer, so nothing cuts off her introduction
        var asked = pending; pending = []; asked.forEach(hearCode);
        hi = "The visitor just pressed Talk to Linda and already asked: \"" + asked.join(" ").replace(/"/g, "'") + "\". Speak now, in English. Say: Hi, I'm Linda, Clearanda's AI agent. Then answer it.";
      }
      if (hi) try { instance.sendCommand({ type: "send_message", data: { text: "[Clearanda page] " + hi, role: "system", trigger_response: true } }); } catch (e) {}
      armReveal(); setTimeout(function () { if (instance) armReveal(); }, 1500);
    });
  }

  function liveError(e) {
    if (e && e.status === "mic") { endLive("Linda needs your microphone. Allow it for this site (the icon in the address bar), then press Talk to Linda again.", true); return; }
    var st = e && e.status, had = pending.length; pending = [];
    if (!st || st === 503 || st === 404) {   // not live yet, or no network: say so
      endLive(had ? "" : "Linda can't talk live just now. Tap a question, or call us at (626) 645-9140.", true);
      if (had) HH.say("I can't talk live just now. Try one of the questions below, or call us at (626) 645-9140.", "them");
      return;
    }
    endLive(st === 403 ? "Linda's live conversation only runs on avataragency.ai." :
      st === 429 || st >= 500 ? "Linda is talking with other visitors right now. Try again in a few minutes." :
      "I couldn't start the live conversation just now. Please try again in a moment.", true);
  }
  function startLive(firstQuestion) {
    if (live !== "idle") return;
    if (firstQuestion) pending.push(firstQuestion);
    live = "connecting";
    Array.prototype.forEach.call(document.querySelectorAll("video"), function (v) { if (v !== clip && !v.paused && !v.muted) v.pause(); });   // one voice at a time
    setTalk("Connecting…"); setCap("Connecting to Linda…"); playQuiet();
    readyTimer = setTimeout(function () { if (live === "connecting") setCap("Almost there. Allow the microphone if your browser asks."); }, 5000);
    if (pre) { fromPrestart(pre).catch(function (e) { endPrestart(); liveError(e); }); return; }
    T0 = performance.now(); timing = {}; if (DEBUG) window.__lindaTiming = timing; mark("tap");
    var t = null;
    checkLive().then(function (ok) {   // answered on page load, so normally instant
      if (ok !== true) throw notLive(ok);
      t = takeToken();   // the token, the microphone question and the player all start now, side by side
      return Promise.all([loadSdk(), askMic(), t.p]);
    })
      .then(function (res) {
        mark("token_mic_sdk"); pinBg();
        if (Date.now() - t.at > TOKEN_FRESH_MS) { mark("token_remade"); t = mintNow(); return t.p; }   // a slow "Allow": make a fresh one
        return res[2];
      })
      .then(function (d) {
        if (live !== "connecting") return;
        var sdk = window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk;
        if (!sdk) throw new Error("sdk missing");
        return sdk.init(d.token, initOpts(false));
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
    startLive();
  });
  var preTimer = null;
  if ("IntersectionObserver" in window && clip) {
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting; if (live !== "idle") return;
      if (visible) { playQuiet(); clearTimeout(preTimer); preTimer = setTimeout(prestart, 800); } else { clip.pause(); clearTimeout(preTimer); }
    }, { threshold: 0.3 }).observe(stage);
  }
  ["pointerenter", "focus"].forEach(function (ev) { talkBtn.addEventListener(ev, prefetch); });
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden" && pre) endPrestart(); });
  window.addEventListener("pagehide", function () { if (instance) endLive("", true); endPrestart(); });
  // The player loads in the background once the page has settled, so the tap doesn't wait for it.
  (function () {
    var go = function () { checkLive(); loadSdk().then(pinBg, function () {}); };
    var idle = function () { if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 3000 }); else setTimeout(go, 1500); };
    if (document.readyState === "complete") idle(); else window.addEventListener("load", idle);
  })();
  playQuiet();

  /* ---- the estimate form inside the stage (Michael 2026-12-16) ----
     When the conversation reaches "let's get started", Linda calls show_estimate_form and the right side of the stage
     (chat + chips) turns into the SAME fields as the estimate form further down the page. The page never scrolls.
     She fills what she hears (fill_estimate_details); the visitor checks it and presses Send themselves.
     Sending: window.HHLead.submit(data) is the ONE sender both forms share (built by the website agent; team email to
     Michael + the visitor's confirmation). Until it exists, the stage says plainly that this preview sends nothing. */
  var panel = stage.querySelector(".gpanel"), glog = document.getElementById("glog"), gchips = document.getElementById("gchips");
  // The same kinds of space, keys and groups as "What are we clearing?" in index.html. Homes get an estimate; the rest get a quote.
  var HOMES = [["studio", "Studio or 1-bedroom"], ["2bd", "2-bedroom"], ["3bd", "3-bedroom"], ["4bd", "4-bedroom"], ["5bd", "5 or more bedrooms"]];
  var OTHERS = [["building", "Apartment building or several units"], ["office-s", "Office, up to 10 people"], ["office-l", "Office, more than 10 people"], ["store", "Store or restaurant"], ["storage", "Storage unit, workshop or garage"], ["other", "Something else"]];
  var SIZES = HOMES.concat(OTHERS), SPACE_KEYS = SIZES.map(function (s) { return s[0]; });
  function isHome(k) { return HOMES.some(function (s) { return s[0] === k; }); }
  function spaceOptions(l) { return l.map(function (s) { return '<option value="' + s[0] + '">' + s[1] + "</option>"; }).join(""); }
  var lead = null, leadSent = false, lastLead = null, lastLeadReal = false;
  function escH(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function tell(text, speak) {
    if (!instance || !instance.sendCommand || live !== "live") return;
    try { instance.sendCommand({ type: "send_message", data: { text: "[Clearanda page] " + text, role: "system", trigger_response: !!speak } }); } catch (e) {}
  }
  /* ---- the property address (Michael 2026-12-23) ----
     Asked only for a Scout visit or a building or business. A home filmed with Linda is asked at the end of the walkthrough.
     The visitor types it: street names are easy to mishear, so Linda never fills it in. */
  function needsAddr(d) { return d.who === "scout" || (!!d.size && !isHome(d.size)); }
  function addrOk(d) { return d.street.length >= 4 && d.city.length >= 2; }
  function addrWhy(k) { return "We ask for the address so we can give you an accurate " + (!k || isHome(k) ? "estimate." : "quote."); }
  function addrHtml(k) {
    return '<div class="addr" role="group" aria-label="Property address"><span class="legend">What\'s the property address?</span>' +
      '<label class="f"><span>Street address</span><input type="text" name="street" autocomplete="address-line1" maxlength="100" placeholder="e.g. 214 Maple Avenue"></label>' +
      '<label class="f"><span>Unit or suite (optional)</span><input type="text" name="unit" autocomplete="address-line2" maxlength="30" placeholder="e.g. Suite 200"></label>' +
      '<label class="f"><span>City</span><input type="text" name="city" autocomplete="address-level2" maxlength="60" placeholder="e.g. Torrance"></label>' +
      '<p class="help addr-why">' + addrWhy(k) + "</p></div>";
  }
  var ADDR_ASK = "For property_address, say: \"What's the property address? You can type it in the box on your screen.\" Then wait. The visitor types it themselves, so never take it down by voice and never read it back. If they say it out loud, thank them and ask them to type it, because street names are easy to mishear. If they ask why, say it's so we can give them an accurate estimate (for a business, say quote). If they ask who sees it or whether it's shared, say that's one for our team, and never guess. The page tells you when it's filled in.";
  var addrTold = false;
  function syncAddr() {
    var d = readLead(), box = lead.querySelector(".addr"); if (!box) return;
    box.hidden = !needsAddr(d);
    box.querySelector(".addr-why").textContent = addrWhy(d.size);
  }
  function addrTyped() {   // she hears that it's done, never the address itself
    var d = readLead(), m; if (addrTold || leadSent || !needsAddr(d) || !addrOk(d)) return; addrTold = true; m = missing(d);
    tell("The visitor typed the property address, so don't ask for it again and don't read it back. " + (m.length ? "Still needed: " + m.join(", ") + ". Thank them and ask for the next one." : "The form is complete. Thank them and ask them to check it and press Send."), true);
  }
  function needs() { var m = missing(readLead()), r = { still_needed: m, zip_on_form: field("zip").value || "empty" }; if (m.indexOf("property_address") >= 0) { r.note = ADDR_ASK; if (m.length === 1) flash(field("street")); } return r; }
  function buildLead() {
    if (lead) return lead;
    lead = document.createElement("form");
    lead.className = "glead"; lead.id = "glead"; lead.noValidate = true; lead.hidden = true;
    lead.setAttribute("aria-label", "Get your estimate");
    lead.innerHTML =
      '<div class="gl-head"><b>Get your estimate</b><button type="button" class="gl-back">Back to chat</button></div>' +
      '<div class="gl-body">' +
      '<label class="f"><span>ZIP code of the space</span><input type="text" name="zip" inputmode="numeric" maxlength="5" placeholder="e.g. 90503" autocomplete="postal-code"></label>' +
      '<label class="f"><span>What are we clearing?</span><select name="size"><option value="">Choose one</option><optgroup label="House, apartment or condo">' + spaceOptions(HOMES) +
        '</optgroup><optgroup label="Building or business">' + spaceOptions(OTHERS) + "</optgroup></select></label>" +
      '<span class="legend">Who will film the walkthrough?</span>' +
      '<div class="opts gl-opts">' +
      '<label class="opt"><input type="radio" name="who" value="me" checked><b>I\'ll film it with Linda</b>Linda guides you on your phone. About 10 minutes for a home.</label>' +
      '<label class="opt"><input type="radio" name="who" value="scout"><b>Schedule a Clearanda Scout</b>A certified Scout films it for you within a few business days.</label>' +
      "</div>" + addrHtml() +
      '<label class="f"><span>First name</span><input type="text" name="name" autocomplete="given-name" placeholder="e.g. Margaret"></label>' +
      '<label class="f"><span>Mobile number</span><input type="tel" name="phone" autocomplete="tel" placeholder="(555) 555-0142"></label>' +
      '<label class="f"><span>Email</span><input type="email" name="email" autocomplete="email" placeholder="you@email.com"></label>' +
      '<p class="err" hidden></p>' +
      '<p class="help">We\'ll use these to follow up about your price. No sales calls.</p>' +
      '<button class="btn pri" type="submit">Send</button>' +
      "</div>";
    panel.insertBefore(lead, glog);
    lead.querySelector(".gl-back").addEventListener("click", function () { closeLead(); });
    lead.addEventListener("submit", function (e) { e.preventDefault(); sendLead(); });
    field("zip").addEventListener("input", function () { heardZip = /^\d{5}$/.test(field("zip").value) ? field("zip").value : ""; });
    lead.addEventListener("change", function (e) { syncAddr(); if (/^(street|city)$/.test(e.target.name)) addrTyped(); });
    addrTold = false; syncAddr();
    return lead;
  }
  function field(n) { return lead.elements[n]; }
  function readLead() {
    var who = lead.querySelector("input[name=who]:checked");
    return { zip: field("zip").value.trim(), size: field("size").value, who: who ? who.value : "me",
             street: field("street").value.trim(), unit: field("unit").value.trim(), city: field("city").value.trim(),
             name: field("name").value.trim(), phone: field("phone").value.trim(), email: field("email").value.trim() };
  }
  function missing(d) {
    var m = [];
    if (!/^\d{5}$/.test(d.zip)) m.push("zip");
    if (!d.size) m.push("space");
    if (!d.name) m.push("first_name");
    if (d.phone.replace(/\D/g, "").length < 10) m.push("phone");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) m.push("email");
    if (needsAddr(d) && !addrOk(d)) m.push("property_address");   // last, once they've said who they are
    return m;
  }
  function openLead() {
    if (later && !later.hidden) closeLater();
    buildLead();
    if (leadSent) resetLead();
    lead.hidden = false; panel.classList.add("gl-on"); glog.hidden = true; gchips.hidden = true;
    lead.querySelector(".gl-body").scrollTop = 0;
  }
  function closeLead() { if (!lead) return; lead.hidden = true; panel.classList.remove("gl-on"); glog.hidden = false; gchips.hidden = false; glog.scrollTop = glog.scrollHeight; }
  function resetLead() {
    leadSent = false; var old = lead; lead = null; old.remove(); buildLead(); lead.hidden = false;
  }
  // The form follows Linda (Michael 12-20): each field she fills scrolls into view inside the form, never the page or her video,
  // and glows for about a second, so a room watching the big screen sees phone and email go in too.
  var hlTimers = new Map();
  function flash(el) {
    el.classList.remove("gl-flash"); void el.offsetWidth; el.classList.add("gl-flash");
    el.classList.add("gl-hl"); clearTimeout(hlTimers.get(el)); hlTimers.set(el, setTimeout(function () { el.classList.remove("gl-hl"); }, 1100));
    reveal(el);
  }
  function reveal(el) {
    var box = el.closest(".gl-body"); if (!box || getComputedStyle(box).overflowY === "visible" || box.scrollHeight <= box.clientHeight + 2) return;
    var t = el.closest("label") || el, r = t.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (r.top >= b.top + 8 && r.bottom <= b.bottom - 8) return;
    box.scrollTo({ top: Math.max(0, box.scrollTop + r.top - b.top - Math.max(8, (b.height - r.height) / 2)), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  function fillLead(a) {
    buildLead(); if (leadSent) resetLead();
    var done = [];
    function set(n, v) { if (v == null || v === "") return; field(n).value = String(v).trim(); flash(field(n)); done.push(n); }
    if (a.zip) set("zip", heardZip || String(a.zip).replace(/\D/g, "").slice(0, 5));   // the visitor's own words win over what Linda thought she heard
    else if (heardZip && !field("zip").value) set("zip", heardZip);
    set("name", a.first_name); set("phone", a.phone); set("email", a.email && String(a.email).replace(/\s+/g, "").toLowerCase());
    var k = SPACE_KEYS.indexOf(a.space) >= 0 ? a.space : "", beds = Math.round(+a.bedrooms);
    if (beds >= 0 && a.bedrooms != null && a.bedrooms !== "" && (!k || isHome(k))) k = HOMES[Math.max(1, Math.min(5, beds)) - 1][0];
    if (k) { field("size").value = heardSize = k; flash(field("size")); done.push("space"); }
    else if (heardSize && !field("size").value) { field("size").value = heardSize; flash(field("size")); done.push("space"); }
    if (a.who_films === "me" || a.who_films === "scout") { var r = lead.querySelector('input[name=who][value="' + a.who_films + '"]'); r.checked = true; flash(r.parentNode); done.push("who_films"); }
    syncAddr(); var d = readLead(), m = missing(d);
    if (done.length && window.HHLead && window.HHLead.captured && d.name && m.indexOf("phone") < 0 && m.indexOf("email") < 0) window.HHLead.captured(leadData(d));
    return done;
  }
  // The visitor's own words set the ZIP code too, and a correction replaces it (Michael 12-30: she typed 91267 for 91367 and
  // ignored "you got the ZIP code wrong"). A number counts when it's about a ZIP, a correction, or nearly all they said, so a
  // house number or phone number never does. Typing in the box always wins over what was heard before.
  var heardZip = "", DIGIT = { zero: 0, oh: 0, o: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9 };
  function zipFrom(text) {
    var t = " " + String(text).toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ") + " ";
    t = t.replace(/\b(zero|oh|o|one|two|three|four|five|six|seven|eight|nine)\b/g, function (w) { return DIGIT[w]; });
    t = t.replace(/\b\d(?: \d)+\b/g, function (s) { return s.replace(/ /g, ""); }).replace(/\b(\d{3}) (\d{2})\b(?! \d)/g, "$1$2").replace(/\b(\d{2}) (\d{3})\b(?! \d)/g, "$1$2");
    var about = /\b(zip|postal)\b/.test(t), fix = /\b(wrong|no|not|nope|incorrect|actually|correct|correction|change|meant|mistake|should be|it's|its|i said)\b/.test(t);
    var good = "", re = /\b\d{5}\b/g, m;
    while ((m = re.exec(t))) {
      if (/\b(not|isn't|instead of|you (?:put|typed|have|wrote|said|entered)(?: in| down)?)(?: (?:the|zip|code|as|a))* $/.test(t.slice(0, m.index))) continue;   // the wrong one being pointed out
      if (!about && /^ [a-z]+ (?:[a-z]+ )?(?:st|street|ave|avenue|blvd|boulevard|dr|drive|rd|road|ln|lane|way|ct|court|pl|place|pkwy)\b/.test(t.slice(m.index + 5))) continue;   // a house number
      good = m[0];
    }
    var words = t.replace(/\d{5}/g, "").trim().split(" ").filter(Boolean).length;
    return good && (about || fix || words <= 4) ? good : "";
  }
  function hearZip(text) {
    var z = zipFrom(text), was; if (!z) return;
    was = heardZip || (lead && !leadSent ? field("zip").value : ""); heardZip = z;
    if (!lead || leadSent) return;
    if (field("zip").value !== z) { field("zip").value = z; flash(field("zip")); }
    if (was && was !== z) tell("The visitor corrected the ZIP code. It is " + z.split("").join(" ") + ", and the form now shows it. Before anything else, thank them and say the new ZIP code back once. Never use " + was + " again.");
  }
  // The visitor's own words set the kind of space even if Linda doesn't fill it. Bedrooms and an office headcount are exact, so
  // they always win. A place named in passing ("there's a garage too") only counts while nothing is set.
  var NUMS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, forty: 40, fifty: 50, hundred: 100 };
  var heardSize = "";
  function hearSpace(t) {
    t = " " + String(t).toLowerCase().replace(/[^a-z0-9' -]+/g, " ").replace(/\s+/g, " ") + " ";
    var num = "(\\d{1,3}|" + Object.keys(NUMS).join("|") + ")", m, k = "", set = heardSize || (lead && !leadSent ? field("size").value : "");   // after Send the boxes are gone
    var office = /\boffices?\b/.test(t.replace(/\b(home|post) offices?\b/g, ""));
    if ((m = t.match(new RegExp("\\b" + num + "[\\s-]*(?:bed(?:room)?s?|br|bd)\\b")))) k = HOMES[Math.max(1, Math.min(5, NUMS[m[1]] || +m[1])) - 1][0];
    else if (/\bstudio apartment\b|\b(a|my|the|our) studio\b/.test(t)) k = "studio";
    else if ((office || /^office/.test(set)) && (m = t.match(new RegExp("\\b" + num + "\\s+(?:\\w+\\s+)?(?:people|employees|staff|desks|workstations)\\b")))) k = (NUMS[m[1]] || +m[1]) > 10 ? "office-l" : "office-s";
    else if (!set) {
      if (/\b(apartment|whole|entire|office) (building|complex)\b|\b(several|multiple) (units|apartments)\b/.test(t)) k = "building";
      else if (/\b(restaurant|cafe|storefront|salon|boutique|(a|my|our|the|retail|\w+) (store|shop))\b/.test(t) && !/\b(to|we|can|you|they|i) (store|shop)\b/.test(t)) k = "store";
      else if (/\b(storage (unit|locker)|workshop|warehouse|(a|my|our|the) garage)\b/.test(t)) k = "storage";
    }
    if (!k) return; heardSize = k;
    if (lead && !leadSent) { field("size").value = k; syncAddr(); flash(field("size")); }
  }
  function leadData(d) {
    var o = { zip: d.zip, size: d.size, size_label: (SIZES.filter(function (s) { return s[0] === d.size; })[0] || ["", ""])[1], who: d.who,
              first_name: d.name, phone: d.phone, email: d.email, source: "linda-stage", live: live === "live" };
    if (needsAddr(d)) { o.street = d.street; o.unit = d.unit; o.city = d.city; }
    return o;
  }
  function sentView(d, really, link) {
    leadSent = true; heardZip = heardSize = "";   // the next place they mention starts fresh
    var body = lead.querySelector(".gl-body"), first = escH(d.name), mail = escH(d.email);
    // link = their walkthrough link really was emailed (Michael 2026-12-30). Otherwise this never says one was sent.
    var home = isHome(d.size), line = d.who === "scout" ? "Our team will reach out to schedule your Scout visit."
      : link ? "We emailed your walkthrough link to <b>" + mail + "</b>. " + (liveUp() ? "You can also film with Linda now." : "Open it on your phone when you're ready to film.")
      : liveUp() ? "Next, film your walkthrough with Linda. " + (home ? "Your price estimate" : "Our team's quote") + " will go to <b>" + mail + "</b>."
      : "Our team has your details and will follow up at <b>" + mail + "</b> about filming your walkthrough and " + (home ? "your price estimate." : "your quote.");
    body.innerHTML = '<div class="gl-done"><span class="badge t">' + (d.who === "scout" ? "Scout visit requested" : "Details received") + "</span>" +
      "<h3>Thanks, " + first + ".</h3><p>" + (really ? line : "In this preview nothing is sent yet. Our team will follow up.") + "</p>" +
      '<button type="button" class="btn sec gl-back2">Back to chat</button></div>';
    body.querySelector(".gl-back2").addEventListener("click", function () { closeLead(); });
  }
  function sendLead() {
    var d = readLead(), m = missing(d), err = lead.querySelector(".err");
    if (m.length) {
      err.textContent = m.indexOf("zip") >= 0 ? "Please enter a 5-digit ZIP code." : !d.size ? "Please choose what we're clearing." : m.indexOf("property_address") >= 0 ? "Please add the street address and city." : !d.name ? "Please add your first name." : "Please add your email and a mobile number so we can reach you.";
      err.hidden = false; return;
    }
    err.hidden = true;
    var btn = lead.querySelector("button[type=submit]"); btn.disabled = true; btn.textContent = "Sending…";
    var data = leadData(d);
    var sender = window.HHLead && typeof window.HHLead.submit === "function" ? window.HHLead.submit : null;
    if (!sender) {
      sentView(d, false); lastLead = data; lastLeadReal = false;
      tell(d.who === "scout" ? "The visitor pressed Send on the estimate form and asked for a Scout visit. This preview does not send anything yet. Thank them by name and say our team will follow up to schedule it. Do not say an email was sent."
        : "The visitor pressed Send on the estimate form. This preview does not send anything yet, so never say an email or link was sent. " + NEXT_STEP(d), true);
      return;
    }
    Promise.resolve().then(function () { return sender(data); }).then(function (r) {
      if (r && r.ok === false) throw new Error(r.error || "send failed");
      var link = !!(r && r.link);
      sentView(d, true, link); lastLead = data; lastLeadReal = true;   // the team has it
      tell(d.who === "scout" ? "The visitor sent the estimate form and asked for a Scout visit. Thank them by name and say our team will reach out to schedule it."
        : link ? "The visitor sent the estimate form and our team has it. Their walkthrough link was just emailed to them. " + NEXT_STEP(d, true)
        : "The visitor sent the estimate form and our team has it. No email or link went to the visitor, so never say one was sent. " + NEXT_STEP(d), true);
    }).catch(function () {
      if (d.who === "me" && liveUp()) {   // the team alert failed, but the walkthrough still works: don't stop the visitor
        sentView(d, true); lastLead = data; lastLeadReal = false;
        tell("The visitor pressed Send on the estimate form. Never say an email or link was sent. " + NEXT_STEP(d), true);
        return;
      }
      btn.disabled = false; btn.textContent = "Send";
      err.textContent = "That didn't go through. Please try again, or call us at (626) 645-9140."; err.hidden = false;
      tell("The estimate form did not go through. Apologize briefly and give the phone number.", true);
    });
  }
  /* ---- after Send: the next step, not a goodbye (Michael 2026-12-17) ----
     Linda offers to guide the walkthrough now. Yes = start_walkthrough (ends this call, opens the room walkthrough).
     Rather not film = she offers a Scout; request_scout shows a card the visitor presses themselves.
     Wait = the walkthrough link is in their email (only said when the sender is live). Warm, one offer, never pushy. */
  var WALK_URL = "#estimate";   // set with CFG.walkthrough
  var ON_PHONE = /iPhone|iPod|Android.*Mobile|Mobile Safari/i.test(navigator.userAgent) || (/iPad|Android/i.test(navigator.userAgent) && "ontouchend" in document);
  function NEXT_STEP(d, link) {
    var scout = "If they would rather not film it themselves, offer a certified Clearanda Scout to film it for them, and if they want one, call request_scout. ";
    if (!liveUp() && link) return "Thank them by name, briefly. Then say: \"I've emailed your walkthrough link. Open it on your phone when you're ready to film, and I'll guide you.\" " +
      (isHome(d.size) ? "" : "This is not a home, so never promise a price: after filming, our team sends a quote. ") +
      "Do not offer to guide the filming right now, and never mention a code. Then ask: \"Any other questions?\" " + scout + "Stay warm, and accept a no without pushing.";
    if (!liveUp()) return "Thank them by name, briefly. Say our team will follow up about filming the walkthrough, and that " +
      (isHome(d.size) ? "a home gets its price estimate the same day it's filmed. " : "our team then sends a quote with a firm date. Never say the same day or within a week for this space. ") +
      "Never offer to guide the filming now, and never mention a code or a link. Then ask: \"Any other questions?\" " + scout + "Stay warm, and accept a no without pushing.";
    var home = isHome(d.size), waitLine = link ? "No problem. Your walkthrough link is in your email, so you can film whenever it suits you." : "No problem. Our team will follow up with you about filming.";
    return "Thank them by name, briefly. Do not end the conversation. Offer the next step in these words: \"Would you like to do the walkthrough yourself now? I can guide you through it, room by room.\" " +
      (ON_PHONE ? "They are on a phone. If they say yes, call start_walkthrough. "
                : "They are on a computer, which can't film, so the page shows a code for their phone. If they say yes, call start_walkthrough, then say: \"Scan the code on your screen with your phone, and I'll guide you through it there.\" ") +
      (home ? "" : "This is not a home, so never promise a price: after filming, our team reviews the video and sends a quote with a firm date. ") +
      "If they ask a question instead, answer it in one or two short sentences, then ask: \"Any other questions?\" Keep doing that until they give a clear yes to the walkthrough, like \"Yes, let's film\" or \"I'm ready\". A question is never a yes, so never call start_walkthrough right after a question. " +
      scout +
      "If they would rather wait, say: \"" + waitLine + " I'm here whenever you're ready.\" " + (link ? "" : "Never say you will email a link. ") +
      "Offer once, stay warm, and accept a no without pushing.";
  }
  function liveUp() { return CFG.walkthrough && !!(window.hhLive && window.hhLive.up); }   // Linda's live walkthrough is running (Michael 12-17)
  // A returning visitor may ask for the code before any form is sent, so she hears how it works early in every call (Michael 12-19).
  var toldLive = false;
  // Michael 12-19: a visitor describing their space must get the questions, not the code.
  var DETAILS_FIRST = "Take their details first, as always. When they tell you about a space or want help, a price or to get started, call show_estimate_form and ask, one question at a time, for the kind of space, ZIP code, first name, mobile number and email. Every time you learn the kind of space, call fill_estimate_details with space. For a Scout visit, or any space that is not a home, the form also asks for the property address, which the visitor types themselves. Offer the walkthrough only after they press Send. ";
  function checkWalk() {
    if (!CFG.walkthrough || !window.hhLive || !window.hhLive.check) return Promise.resolve(liveUp());
    return window.hhLive.check().then(function (up) {
      if (up && !toldLive && live === "live") {
        toldLive = true;
        tell(ON_PHONE ? "The guided walkthrough is open now, and they are on a phone. " + DETAILS_FIRST + "The only exception: if they say they already sent their details and want to continue the walkthrough, call start_walkthrough with asked_for_code true. Say nothing about this message."
          : "The guided walkthrough is open now, and they are on a computer, so start_walkthrough shows a QR code on the panel beside you. " + DETAILS_FIRST + "The only exception: if they ask for the QR code by name, or ask to see it again, call start_walkthrough right away with asked_for_code true, even if no form was sent. Then say: \"Scan the code on your screen with your phone, and I'll guide you through it there.\" Do not offer to email the code or a link instead. Say nothing about this message.");
      }
      return up;
    });
  }
  function leadInfo() { return { name: (lastLead && lastLead.first_name) || "", email: (lastLead && lastLead.email) || "", space: (lastLead && lastLead.size) || "",
    zip: (lastLead && lastLead.zip) || "", street: (lastLead && lastLead.street) || "", unit: (lastLead && lastLead.unit) || "", city: (lastLead && lastLead.city) || "" }; }
  var nextCard = null;
  function showCard(html) {
    if (lead && !lead.hidden) closeLead();
    if (later && !later.hidden) closeLater();
    if (nextCard) nextCard.remove();
    nextCard = document.createElement("div");
    nextCard.className = "glead"; nextCard.id = "gnext";
    nextCard.innerHTML = '<div class="gl-head"><b>Next step</b><button type="button" class="gl-back">Back to chat</button></div><div class="gl-body">' + html + "</div>";
    panel.insertBefore(nextCard, glog);
    panel.classList.add("gl-on"); glog.hidden = true; gchips.hidden = true;
    nextCard.querySelector(".gl-back").addEventListener("click", closeCard);
    return nextCard;
  }
  function closeCard() { if (!nextCard) return; nextCard.remove(); nextCard = null; panel.classList.remove("gl-on"); glog.hidden = false; gchips.hidden = false; glog.scrollTop = glog.scrollHeight; }
  var walkTimer = 0;
  function goWalk() { checkWalk().then(goWalkNow); }
  function goWalkNow() {
    clearTimeout(walkTimer);
    // Michael 12-17: skip the walkthrough's welcome screen. First name + kind of space only, in this tab's sessionStorage (never the URL).
    try { sessionStorage.setItem("cl-handoff", JSON.stringify({ at: Date.now(), name: (lastLead && lastLead.first_name) || "", size: (lastLead && lastLead.size_label) || "" })); } catch (e) {}
    if (liveUp()) {   // phone: straight to the live walkthrough, name and email with it
      window.hhLive.handoff(leadInfo()).then(function (d) { if (instance) endLive("", true); location.href = d.url; },
        function () { if (instance) endLive("", true); location.href = WALK_URL; });
      return;
    }
    if (instance) endLive("", true); location.href = WALK_URL;
  }
  // Their phone has opened the code: the Linda here stops talking and listening, because Linda is on the phone now.
  function onPhoneNow() {
    if (live !== "idle") endLive("", true);
    showCard('<div class="gl-done"><span class="badge t">Guided walkthrough</span><h3>Linda is on your phone now</h3>' +
      "<p>She'll guide you room by room there. To talk with her here again, press Talk to Linda.</p></div>");
  }
  function startWalkthrough(a) {
    a = a || {};
    if (!ON_PHONE) {   // a computer can't film: a QR code for their phone, and the chat stays open
      var q = showCard('<div class="gl-done"><span class="badge t">Guided walkthrough</span><h3>Film on your phone</h3>' +
        "<p>Scan this with your phone to film your walkthrough with Linda.</p><div class=\"gl-qr\" style=\"justify-self:stretch;text-align:center\"><p class=\"help\">Getting your code…</p></div></div>");
      var box = q.querySelector(".gl-qr");
      var who = leadInfo(); who.name = who.name || String(a.first_name || "").trim(); who.email = who.email || String(a.email || "").replace(/\s+/g, "").toLowerCase();
      return checkWalk().then(function (up) { if (!up) throw new Error("off"); return window.hhLive.handoff(who); }).then(function (d) {
        box.innerHTML = window.hhLive.qrHtml(d.svg) + (who.name || who.email ? '<p class="help">Linda will remember your ' + (who.name && who.email ? "name and email" : who.name ? "name" : "email") + " on your phone.</p>" : "");
        window.hhLive.onPickup(d, onPhoneNow);
        return { ok: true, shows: "qr_code", say: "Scan the code on your screen with your phone, and I'll guide you through it there." };
      }).catch(function () {
        box.innerHTML = '<p class="help">The code isn\'t available right now. Our team will follow up with you about filming.</p>';
        return { ok: true, shows: "no_code", note: "The code can't be shown right now. Never say a code is on the screen. Say our team will follow up about filming." };
      });
    }
    if (!liveUp()) return { ok: false, shows: "nothing", note: "The guided walkthrough isn't open right now. Say our team will follow up with them about filming." };
    var c = showCard('<div class="gl-done"><span class="badge t">Guided walkthrough</span><h3>Opening your walkthrough…</h3>' +
      "<p>Linda will guide you room by room on the next screen. Stand in the center of the first room and point your camera at the door.</p>" +
      '<button type="button" class="btn pri gl-go">Start now</button></div>');
    c.querySelector(".gl-go").addEventListener("click", goWalk);
    clearTimeout(walkTimer); walkTimer = setTimeout(goWalk, 6000);   // time for her short "let's go" line
    return { ok: true, opening_in_seconds: 6 };
  }
  function requestScout() {
    if (!lastLead) {   // no details yet: the team needs a name and number before a Scout can visit
      openLead(); fillLead({ who_films: "scout" });
      return { ok: false, shows: "estimate_form", still_needed: missing(readLead()), note: "The form is open with Scout chosen, because our team needs their details first. Ask for what is still needed, one question at a time, then ask them to check the form and press Send. That sends the Scout request. " + ADDR_ASK };
    }
    var askAddr = !lastLead.street;
    var c = showCard('<div class="gl-done"><span class="badge t">Clearanda Scout</span><h3>Have a Scout film it for you</h3>' +
      "<p>A certified Clearanda Scout films the walkthrough, usually within a few business days. " + (isHome(lastLead.size) ? "There's a small visit fee, credited back in full when you book your cleanout." : "Our team confirms the visit fee with you.") + "</p>" +
      (askAddr ? '<div class="gl-addr" style="justify-self:stretch">' + addrHtml(lastLead.size) + "</div>" : "") +
      '<p class="err" hidden></p><button type="button" class="btn pri gl-scout">Request a Scout visit</button></div>');
    var btn = c.querySelector(".gl-scout"), err = c.querySelector(".err"), cardTold = false;
    function val(n) { var i = c.querySelector("input[name=" + n + "]"); return i ? i.value.trim() : ""; }
    if (askAddr) c.addEventListener("change", function () {
      if (cardTold || !addrOk({ street: val("street"), city: val("city") })) return; cardTold = true;
      tell("The visitor typed the property address, so don't ask for it again and don't read it back. Thank them and ask them to press Request a Scout visit.", true);
    });
    btn.addEventListener("click", function () {
      if (askAddr) {
        var a = { street: val("street"), unit: val("unit"), city: val("city") };
        if (!addrOk(a)) { err.textContent = "Please add the street address and city."; err.hidden = false; return; }
        err.hidden = true; lastLead.street = a.street; lastLead.unit = a.unit; lastLead.city = a.city;
      }
      var sender = window.HHLead && typeof window.HHLead.submit === "function" ? window.HHLead.submit : null;
      function done(really) {
        c.querySelector(".gl-body").innerHTML = '<div class="gl-done"><span class="badge t">Scout visit requested</span><h3>Thank you.</h3><p>' +
          (really ? "Our team will reach out to schedule your Scout visit." : "In this preview nothing is sent yet. Our team will follow up.") +
          '</p><button type="button" class="btn sec gl-back2">Back to chat</button></div>';
        c.querySelector(".gl-back2").addEventListener("click", closeCard);
      }
      if (!sender || !lastLead) { done(false); tell("The visitor asked for a Scout visit. This preview does not send anything yet. Thank them and say our team will follow up to schedule it. Do not say anything was sent or booked.", true); return; }
      btn.disabled = true; btn.textContent = "Sending…";
      var data = {}; for (var k in lastLead) data[k] = lastLead[k];
      data.who = "scout"; data.type = "scout_request";
      Promise.resolve().then(function () { return sender(data); }).then(function (r) {
        if (r && r.ok === false) throw new Error(r.error || "send failed");
        done(true); tell("The visitor asked for a Scout visit. Thank them and say our team will reach out to schedule it. Never give a date or time.", true);
      }).catch(function () {
        btn.disabled = false; btn.textContent = "Request a Scout visit";
        err.textContent = "That didn't go through. Please try again, or call us at (626) 645-9140."; err.hidden = false;
        tell("The Scout request did not go through. Apologize briefly and give the phone number.", true);
      });
    });
    return { ok: true, note: "The Scout card is showing. " + (askAddr ? ADDR_ASK + " After that, the" : "The") + " visitor presses Request a Scout visit themselves. Never say it is booked." };
  }

  /* ---- "not ready yet": the softer check-in form (Michael 2026-12-16, for Monday's demo) ----
     Name + email + when to check in. Same sender (HHLead.submit) with type "check_in", so the website agent can send the
     gentler "whenever you're ready" email and flag the lead as not ready. */
  var WHEN = [["2w", "In about two weeks"], ["1m", "In about a month"], ["3m", "In a few months"]];
  var later = null;
  function buildLater() {
    if (later) return later;
    later = document.createElement("form");
    later.className = "glead"; later.id = "glater"; later.noValidate = true; later.hidden = true;
    later.setAttribute("aria-label", "Check in later");
    later.innerHTML =
      '<div class="gl-head"><b>Check in later</b><button type="button" class="gl-back">Back to chat</button></div>' +
      '<div class="gl-body">' +
      '<p class="help" style="margin:0 0 14px">Not ready yet? No problem. Leave your name and email and our team will check in when it suits you. No sales calls.</p>' +
      '<label class="f"><span>First name</span><input type="text" name="name" autocomplete="given-name" placeholder="e.g. Margaret"></label>' +
      '<label class="f"><span>Email</span><input type="email" name="email" autocomplete="email" placeholder="you@email.com"></label>' +
      '<label class="f"><span>When should we check in?</span><select name="when">' + WHEN.map(function (w) { return '<option value="' + w[0] + '"' + (w[0] === "1m" ? " selected" : "") + ">" + w[1] + "</option>"; }).join("") + "</select></label>" +
      '<p class="err" hidden></p>' +
      '<button class="btn pri" type="submit">Check in with me later</button>' +
      "</div>";
    panel.insertBefore(later, glog);
    later.querySelector(".gl-back").addEventListener("click", function () { closeLater(); });
    later.addEventListener("submit", function (e) { e.preventDefault(); sendLater(); });
    return later;
  }
  function openLater() {
    if (lead && !lead.hidden) closeLead();
    if (later && later.dataset.sent) { var o = later; later = null; o.remove(); }
    buildLater(); later.hidden = false; panel.classList.add("gl-on"); glog.hidden = true; gchips.hidden = true;
  }
  function closeLater() { if (!later) return; later.hidden = true; panel.classList.remove("gl-on"); glog.hidden = false; gchips.hidden = false; glog.scrollTop = glog.scrollHeight; }
  function fillLater(a) {
    buildLater(); var done = [];
    if (a.first_name) { later.elements.name.value = String(a.first_name).trim(); flash(later.elements.name); done.push("first_name"); }
    if (a.email) { later.elements.email.value = String(a.email).replace(/\s+/g, "").toLowerCase(); flash(later.elements.email); done.push("email"); }
    if (a.when && WHEN.some(function (w) { return w[0] === a.when; })) { later.elements.when.value = a.when; flash(later.elements.when); done.push("when"); }
    return done;
  }
  function laterMissing() { var m = []; if (!later.elements.name.value.trim()) m.push("first_name"); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(later.elements.email.value.trim())) m.push("email"); return m; }
  function sendLater() {
    var err = later.querySelector(".err"), m = laterMissing();
    if (m.length) { err.textContent = m[0] === "first_name" ? "Please add your first name." : "Please add your email so we can check in."; err.hidden = false; return; }
    err.hidden = true;
    var name = later.elements.name.value.trim(), email = later.elements.email.value.trim(), when = later.elements.when.value;
    var whenLabel = WHEN.filter(function (w) { return w[0] === when; })[0][1];
    var btn = later.querySelector("button[type=submit]"); btn.disabled = true; btn.textContent = "Sending…";
    var data = { type: "check_in", first_name: name, email: email, check_in: when, check_in_label: whenLabel, source: "linda-stage", live: live === "live" };
    function done(really) {
      later.dataset.sent = "1";
      var body = later.querySelector(".gl-body");
      body.innerHTML = '<div class="gl-done"><span class="badge t">We\'ll be in touch</span><h3>Thanks, ' + escH(name) + ".</h3><p>" +
        (really ? "Our team will be in touch " + escH(whenLabel.toLowerCase()) + ". Whenever you're ready, I'm right here." : "In this preview nothing is sent yet. Our team will follow up.") +
        '</p><button type="button" class="btn sec gl-back2">Back to chat</button></div>';
      body.querySelector(".gl-back2").addEventListener("click", function () { closeLater(); });
    }
    var sender = window.HHLead && typeof window.HHLead.submit === "function" ? window.HHLead.submit : null;
    if (!sender) { done(false); tell("The visitor left their details to be checked in with later. This preview does not send anything yet. Thank them warmly by name and say our team will follow up. Do not say an email was sent.", true); return; }
    Promise.resolve().then(function () { return sender(data); }).then(function (r) {
      if (r && r.ok === false) throw new Error(r.error || "send failed");
      done(true);
      tell("The visitor asked our team to be in touch " + whenLabel.toLowerCase() + ". Thank them warmly by name, say there is no rush, and that you are here whenever they are ready.", true);
    }).catch(function () {
      btn.disabled = false; btn.textContent = "Check in with me later";
      err.textContent = "That didn't go through. Please try again, or call us at (626) 645-9140."; err.hidden = false;
      tell("The check-in form did not go through. Apologize briefly and give the phone number.", true);
    });
  }

  // Page tools: registered on document.modelContext BEFORE sdk.init() (AVATAR-STAGE-SPEC section 8; ava-nv2/PANEL-INTEGRATION-SPEC section 4).
  var SPACE_DESC = "The kind of space. studio = studio or 1-bedroom home, 2bd to 5bd = homes by bedrooms (5bd = 5 or more), building = apartment building or several units, office-s = office for up to 10 people, office-l = office for more than 10 people, store = store or restaurant, storage = storage unit, workshop or garage, other = anything else. A home office is a room in a home, not an office.";
  var TOOLS = [
    { name: "show_estimate_form",
      description: "Open the estimate form on the panel beside you, which the visitor can see. Call it as soon as the visitor wants to get started, get a price or a quote, book, or have someone follow up. Pass any details you already know. The visitor checks the form and presses Send themselves.",
      inputSchema: { type: "object", properties: { first_name: { type: "string" }, phone: { type: "string" }, email: { type: "string" }, zip: { type: "string" }, space: { type: "string", enum: SPACE_KEYS, description: SPACE_DESC }, bedrooms: { type: "number", description: "Homes only: 1 for a studio or 1-bedroom, up to 5 for 5 or more" }, who_films: { type: "string", enum: ["me", "scout"] } } },
      run: function (a) { checkWalk(); openLead(); var f = fillLead(a || {}); return Object.assign({ ok: true, filled: f }, needs()); } },
    { name: "fill_estimate_details",
      description: "Fill in the estimate form on the panel each time you learn a detail: first name, mobile number, email, ZIP code of the space, the kind of space, or who films (me = the visitor films it, scout = a Clearanda Scout films it). Only include what you just learned. Read each detail back and spell the email back. If the visitor corrects something, that comes first: call this again with the corrected detail, thank them and say the new one back before you ask anything else. The result's zip_on_form is the ZIP code the form shows, taken from the visitor's own words, so say that one.",
      inputSchema: { type: "object", properties: { first_name: { type: "string" }, phone: { type: "string" }, email: { type: "string" }, zip: { type: "string" }, space: { type: "string", enum: SPACE_KEYS, description: SPACE_DESC }, bedrooms: { type: "number", description: "Homes only: 1 for a studio or 1-bedroom, up to 5 for 5 or more" }, who_films: { type: "string", enum: ["me", "scout"] } } },
      run: function (a) { openLead(); var f = fillLead(a || {}); return Object.assign({ ok: true, filled: f }, needs()); } },
    { name: "show_checkin_form",
      description: "Open the short check-in form on the panel beside you, for a visitor who likes the idea but is not ready yet and said yes to the team checking in later. It asks only for first name, email and when to check in (2w = about two weeks, 1m = about a month, 3m = a few months). Pass any of those you already know; call it again as you learn more. The visitor presses the button themselves.",
      inputSchema: { type: "object", properties: { first_name: { type: "string" }, email: { type: "string" }, when: { type: "string", enum: ["2w", "1m", "3m"] } } },
      run: function (a) { openLater(); var f = fillLater(a || {}); return { ok: true, filled: f, still_needed: laterMissing() }; } }
    ,{ name: "start_walkthrough",
      description: "Open the guided walkthrough, where you guide the visitor room by room on their phone. Call it only after the visitor has pressed Send on the estimate form and given a clear yes to doing the walkthrough now, like Yes, let's film or I'm ready. If they ask a question, answer it and ask Any other questions? first: a question is never a yes. The one exception is a visitor who asks for the QR code in those words, or asks to see it again: then call it right away with asked_for_code true. Someone describing their space or asking for help has not asked for the code: call show_estimate_form for them instead. On a phone the page ends this conversation and opens the walkthrough a few seconds later, so say one short warm line, such as: Wonderful, let's start in the center of the first room. On a computer the page shows a QR code for their phone on the panel beside you and the conversation stays open; say the line the result gives you. Pass their first name and email if you know them.",
      inputSchema: { type: "object", properties: { first_name: { type: "string" }, email: { type: "string" }, asked_for_code: { type: "boolean", description: "true only if the visitor themselves asked for the QR code, or to continue a walkthrough they already started" } } },
      run: function (a) {
        a = a || {};
        if ((lastLead || askedCode || a.asked_for_code === true) && !askedCode && a.asked_for_code !== true && !clearYes())
          return { ok: false, shows: "nothing", note: "Not yet: their last words were a question or not a clear yes, so nothing changed on the screen. Answer their question in one or two short sentences, then ask: \"Any other questions?\" Call start_walkthrough only after a clear yes to doing the walkthrough now, like \"Yes, let's film\" or \"I'm ready\". Never mention a code until then." };
        if (lastLead || askedCode || a.asked_for_code === true) return startWalkthrough(a);
        openLead(); fillLead({ first_name: a.first_name, email: a.email });
        return { ok: false, shows: "estimate_form", still_needed: missing(readLead()), note: "Not yet: no code is on the screen, so do not mention one. The estimate form is open beside you. Take their details first, one question at a time, starting with the kind of space and its ZIP code, then first name, mobile number and email. Fill each one with fill_estimate_details, then ask them to check the form and press Send. Offer the walkthrough after that." };
      } },
    { name: "request_scout",
      description: "Show the Clearanda Scout card on the panel beside you, for a visitor who would rather not film it themselves and wants a certified Scout to film it. The visitor presses Request a Scout visit themselves. Never say the visit is booked, and never give a date or time.",
      inputSchema: { type: "object", properties: {} },
      run: function () { return requestScout(); } }
  ];
  if (!CFG.walkthrough) TOOLS = TOOLS.filter(function (t) { return t.name !== "start_walkthrough"; });
  (function () {
    var mc = new EventTarget();
    mc.getTools = function () { return Promise.resolve(TOOLS.map(function (t) { return { name: t.name, description: t.description, inputSchema: t.inputSchema }; })); };
    mc.executeTool = function (tool, json) {
      var name = tool && tool.name ? tool.name : tool, args = {};
      try { args = typeof json === "string" ? JSON.parse(json || "{}") : (json || {}); } catch (e) {}
      var t = TOOLS.filter(function (x) { return x.name === name; })[0];
      if (!t) return Promise.resolve({ ok: false, error: "Unknown tool " + name });
      try { return Promise.resolve(t.run(args)); } catch (e) { return Promise.resolve({ ok: false, error: String(e && e.message || e) }); }
    };
    if (!document.modelContext) { try { Object.defineProperty(document, "modelContext", { value: mc, configurable: true }); } catch (e) {} }
  })();
  if (DEBUG) window.__lindaTools = TOOLS;

  /* The panel (index.html) asks: is she live? If so the question goes to her. Typed questions start her when idle. */
  window.LindaStage = {
    isLive: function () { return live === "live"; },
    ask: function (q) { return live === "live" && askLive(q); },
    start: function (q) { if (live === "idle") { startLive(q); return true; } if (live === "connecting") { pending.push(q); return true; } return false; },
    end: function () { endLive("", true); },
    onPhone: onPhoneNow
  };
})();
