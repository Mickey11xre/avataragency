/* HomeHaul: Linda's live stage (/homehaul/, #guide). Built from santa-stage.js (stage spec v1.9), Michael 2026-12-16.
   At rest her intro video loops silently; "Hear Linda" replays it from 0:00 with sound and captions.
   "Talk to Linda" starts the live conversation (Napster SDK pinned @1.5.0, loaded on the first tap). Her words appear
   in the panel on the right. Chips and typed questions go to her as "[HomeHaul page]" turns while she is live.
   The token endpoint answers 503 until her agent exists: then the page keeps its scripted answers and replays the intro. */
(function () {
  "use strict";
  var CFG = {
    tokenEndpoint: "/api/homehaul-linda-nv2-token",
    sdkUrl: "https://cdn.jsdelivr.net/npm/@touchcastllc/napster-companion-api@1.5.0/lib/index.standalone.js",
    introCaptions: [
      [0.2, 2.95, "Hi, I'm Linda, HomeHaul's AI agent."],
      [3.3, 5.6, "We're here to make your move-out quick and easy."],
      [5.95, 8.75, "Show me a room, and I'll give you an estimated price range."],
      [9.1, 12.45, "Once you're ready, we can typically start within 24 hours."],
      [12.7, 14.3, "How can I help?"]
    ]
  };
  var stage = document.getElementById("guide"); if (!stage) return;
  var av = stage.querySelector(".gv"), cap = stage.querySelector(".gcap"), talkBtn = document.getElementById("gtalk"),
      soundBtn = stage.querySelector(".gsnd"), mount = document.getElementById("gmount"), clip = stage.querySelector(".gclip");
  var MEDIA_WAIT_MS = 45000, CAP_S = 600;
  var DEBUG = /[?&]debug\b/.test(location.search);
  var HH = window.HHGuide || { say: function () {} };   // the panel log lives in index.html

  // The screen-share popout (shared by every AvatarAgency stage).
  (function () { if (window.AvatarPopout || document.getElementById("av-popout-js")) return; var s = document.createElement("script"); s.id = "av-popout-js"; s.src = "/avatar-popout.js?v=1"; document.head.appendChild(s); })();

  function setCap(t) { if (!cap) return; if (!t) { cap.innerHTML = ""; return; } if (cap.textContent === t) return; cap.innerHTML = "<span></span>"; cap.firstChild.textContent = t; }

  /* ---- the intro clip: muted loop; "Hear Linda" replays it from the start with sound and captions ---- */
  var hearing = false, lastT = 0, visible = true;
  if (clip) {
    clip.muted = true; clip.loop = true; clip.playsInline = true;
    clip.addEventListener("timeupdate", function () {
      var t = clip.currentTime;
      if (hearing) {
        if (t + 0.3 < lastT) stopHearing();             // looped back to the start: the introduction is over
        else { var on = CFG.introCaptions.filter(function (l) { return t >= l[0] && t < l[1]; })[0]; setCap(on ? on[2] : ""); }
      }
      lastT = t;
    });
  }
  function playQuiet() { if (!clip || hearing || live !== "idle" || !visible) return; clip.muted = true; var p = clip.play(); if (p && p.catch) p.catch(function () {}); }
  function stopHearing() { if (!hearing) return; hearing = false; if (clip) clip.muted = true; setCap(""); soundBtn && soundBtn.classList.remove("on"); }
  function hearIntro() {
    if (!clip) return;
    hearing = true; lastT = 0; clip.currentTime = 0; clip.muted = false; soundBtn && soundBtn.classList.add("on");
    var p = clip.play(); if (p && p.catch) p.catch(function () { stopHearing(); });
  }

  /* ---- live hand-off (spec v1.8: never a blank stage) ---- */
  var live = "idle", instance = null, revealed = false, sdkLoading = null, readyTimer = null, capTimer = null, pending = [];
  var htmlBg = getComputedStyle(document.documentElement).backgroundColor, bodyBg = getComputedStyle(document.body).backgroundColor;
  // The player injects `body,html{background:transparent}` the moment its script loads: re-assert the page colors.
  function pinBg() { document.documentElement.style.setProperty("background-color", htmlBg, "important"); document.body.style.setProperty("background-color", bodyBg, "important"); }
  function setTalk(lbl) { var s = talkBtn.querySelector("span"); if (s) s.textContent = lbl; talkBtn.disabled = live === "connecting"; }
  function rememberSeen() { try { document.cookie = "aa_linda_seen=1; Path=/api; Max-Age=31536000; Secure; SameSite=Lax"; } catch (e) {} }
  function emit(text) {
    if (!instance || !instance.sendCommand) return false;
    try { instance.sendCommand({ type: "send_message", data: { text: "[HomeHaul page] " + text, role: "system", trigger_response: true } }); return true; } catch (e) { return false; }
  }
  function askLive(q) { return emit("The visitor asked: \"" + String(q).replace(/"/g, "'") + "\". Answer it."); }
  function onData(e) {
    if (!e || !e.event || live !== "live") return;
    if (e.event !== "message_received") return;
    var m = e.data && e.data.message;
    if (!m || m.action !== "completed" || typeof m.content !== "string" || !m.content.trim()) return;
    if (m.role === "assistant") HH.say(m.content.trim(), "them");
    else if (m.role === "user" && m.content.indexOf("[") !== 0) HH.say(m.content.trim(), "me");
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
    if (revealed || !instance) return; revealed = true; live = "live";
    if (readyTimer) { clearTimeout(readyTimer); readyTimer = null; }
    stage.classList.add("live"); av.classList.add("is-live"); setCap(""); setTalk("End conversation"); pinBg(); rememberSeen();
    setTimeout(function () { if (live === "live" && clip) clip.pause(); }, 900);   // the loop stops only once she is on screen
    capTimer = setTimeout(function () { if (live === "live") endLive("That's the ten-minute limit. Press Talk to Linda to keep going."); }, CAP_S * 1000);
    var q = pending; pending = [];
    if (q.length) setTimeout(function () { q.forEach(askLive); }, 4500);   // after her opening line
  }
  function endedState(msg, now) {
    instance = null; revealed = false; live = "idle"; pending = [];
    if (readyTimer) { clearTimeout(readyTimer); readyTimer = null; }
    if (capTimer) { clearTimeout(capTimer); capTimer = null; }
    stage.classList.remove("live"); av.classList.remove("is-live"); setTalk("Talk to Linda");
    if (now) mount.innerHTML = ""; else setTimeout(function () { if (live === "idle") mount.innerHTML = ""; }, 850);   // after the .8 s fade
    setCap(msg || ""); if (msg) setTimeout(function () { if (live === "idle" && cap && cap.textContent === msg) setCap(""); }, 9000);
    pinBg(); playQuiet();
  }
  function endLive(msg, now) { var inst = instance; instance = null; if (inst) { try { inst.destroy && inst.destroy(); } catch (e) {} } endedState(msg, now); }
  function liveError(e) {
    var st = e && e.status, had = pending.length; pending = [];
    if (!st || st === 503 || st === 404) {   // not live yet, or no network: her recorded intro carries the demo
      endLive("", true);
      if (had) HH.say("I can't talk live just now. Try one of the questions below, or call us at (626) 645-9140.", "them");
      else hearIntro();
      return;
    }
    endLive(st === 403 ? "Linda's live conversation only runs on avataragency.ai." :
      st === 429 || st >= 500 ? "Linda is talking with other visitors right now. Try again in a few minutes." :
      "I couldn't start the live conversation just now. Please try again in a moment.", true);
  }
  function startLive(firstQuestion) {
    if (live !== "idle") return;
    if (firstQuestion) pending.push(firstQuestion);
    live = "connecting"; stopHearing();
    Array.prototype.forEach.call(document.querySelectorAll("video"), function (v) { if (v !== clip && !v.paused && !v.muted) v.pause(); });   // one voice at a time
    setTalk("Connecting…"); setCap("Connecting to Linda…"); playQuiet();
    readyTimer = setTimeout(function () { if (live === "connecting") setCap("Almost there. Allow the microphone if your browser asks."); }, 5000);
    loadSdk().then(function () { pinBg(); return fetch(CFG.tokenEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }); })
      .then(function (r) { if (!r.ok) { var err = new Error("token " + r.status); err.status = r.status; throw err; } return r.json(); })
      .then(function (d) {
        if (live !== "connecting") return;
        var sdk = window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk;
        if (!sdk) throw new Error("sdk missing");
        return sdk.init(d.token, {
          // The player's default 4px border stays off on every stage (AVATAR-STAGE-SPEC section 8).
          mountContainer: "#gmount", avatarStyle: { view: "rectangle", borderWidth: "0px", borderStyle: "none" }, debug: DEBUG,
          features: { showSDKLoader: { enabled: false }, screenShare: { enabled: true }, pictureInPicture: { enabled: true } },
          onAvatarReady: armReveal, onDestroy: function () { if (instance) endedState(""); },
          onScreenShareStateChange: window.AvatarPopout ? window.AvatarPopout.hook("#gmount", { name: "Linda" }) : undefined,
          onData: function (e) { try { onData(e); } catch (err) {} }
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

  talkBtn.addEventListener("click", function () {
    if (live === "live") { endLive(""); return; }
    if (live === "connecting") return;
    startLive();
  });
  if (soundBtn) soundBtn.addEventListener("click", function () {
    if (live !== "idle") return;
    if (hearing) stopHearing(); else hearIntro();
  });
  // Any other page video starting with sound silences the intro.
  document.addEventListener("play", function (e) { var v = e.target; if (hearing && v && v.tagName === "VIDEO" && v !== clip && !v.muted && !mount.contains(v)) stopHearing(); }, true);
  if ("IntersectionObserver" in window && clip) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (live !== "idle") return; if (visible) playQuiet(); else { clip.pause(); stopHearing(); } }, { threshold: 0.3 }).observe(stage);
  }
  window.addEventListener("pagehide", function () { if (instance) endLive("", true); });
  playQuiet();

  /* The panel (index.html) asks: is she live? If so the question goes to her. Typed questions start her when idle. */
  window.LindaStage = {
    isLive: function () { return live === "live"; },
    ask: function (q) { return live === "live" && askLive(q); },
    start: function (q) { if (live === "idle") { startLive(q); return true; } if (live === "connecting") { pending.push(q); return true; } return false; },
    end: function () { endLive("", true); }
  };
})();
