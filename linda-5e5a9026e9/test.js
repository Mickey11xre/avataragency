/* Private Linda camera test (Michael, 2026-12-15).
   UNSUPPORTED WORKAROUND: the player can only send "screen share". Phones have no screen share, so this page supplies
   getDisplayMedia itself and answers it with the phone's rear camera. Must be in place before the player loads. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var app = $("app"), cam = $("cam"), talk = $("talk"), camBtn = $("camBtn"), ask = $("ask");
  var SDK = "https://cdn.jsdelivr.net/npm/@touchcastllc/napster-companion-api@1.5.0/lib/index.standalone.js";
  var CODE = "5e5a9026e9", REAR = { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } };
  var state = "idle", run = 0, inst = null, stream = null, pcs = [], poll = null, sdkLoading = null, lock = null, sentBase = 0;

  function set(s) { state = s; app.dataset.state = s; talk.disabled = s === "connecting"; talk.textContent = s === "live" ? "End" : s === "connecting" ? "Connecting…" : "Start the walkthrough"; talk.className = s === "live" ? "sec" : "pri"; camBtn.hidden = ask.hidden = s !== "live"; }
  function say(t) { $("status").textContent = t; }
  function problem(w, e) { $("r-err").textContent = w + ": " + ((e && (e.name + " " + e.message)) || e); }

  var md = navigator.mediaDevices;
  if (md) {
    Object.defineProperty(md, "getDisplayMedia", { configurable: true, value: async function () {
      if (!stream || !stream.getVideoTracks().some(function (t) { return t.readyState === "live"; })) await openCamera();
      return new MediaStream(stream.getVideoTracks().map(function (t) { return t.clone(); }));   // the player stops its own copy; ours keeps the preview
    } });
  }
  var PC = window.RTCPeerConnection;   // kept only to count the pictures that really leave the phone
  if (PC) window.RTCPeerConnection = class extends PC { constructor() { super(...arguments); pcs.push(this); } };

  async function openCamera() {
    stream = await md.getUserMedia({ video: REAR });
    showCamera();
  }
  function showCamera() { cam.srcObject = stream; app.dataset.cam = "on"; var p = cam.play(); if (p && p.catch) p.catch(function () {}); }
  function closeCamera() { if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; cam.srcObject = null; app.dataset.cam = "off"; }

  function loadSdk() {
    if (window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk) return Promise.resolve();
    return sdkLoading = sdkLoading || new Promise(function (ok, no) { var s = document.createElement("script"); s.src = SDK; s.onload = ok; s.onerror = function () { sdkLoading = null; no(new Error("player did not load")); }; document.head.appendChild(s); });
  }
  function firstFrame(my) {   // Linda counts as live only once her video has real frames
    return new Promise(function (ok, no) { var t0 = Date.now(); (function look() {
      if (my !== run) return no(new Error("ended"));
      var v = document.querySelector("#mount video");
      if (v && v.videoWidth > 0 && v.readyState >= 2) return ok();
      if (Date.now() - t0 > 45000) return no(new Error("no video from Linda"));
      setTimeout(look, 200);
    })(); });
  }
  async function start() {
    var my = ++run, step = "camera and microphone";
    set("connecting"); $("said").textContent = ""; $("r-err").textContent = "none"; $("r-sent").textContent = "0"; $("r-size").textContent = "none yet";
    try {
      if (!md || !md.getUserMedia) throw new Error("this browser has no camera access");
      say("Allow the microphone and camera.");
      var both = await md.getUserMedia({ audio: true, video: REAR });   // one prompt, before the short-lived token is requested
      both.getAudioTracks().forEach(function (t) { t.stop(); });        // the player opens the microphone itself
      stream = new MediaStream(both.getVideoTracks()); showCamera();
      step = "player"; say("Connecting to Linda…"); await loadSdk();
      step = "session";
      var r = await fetch("/api/linda-camera-token", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: CODE }) });
      var d = await r.json().catch(function () { return {}; });
      if (!r.ok) throw new Error(r.status + " " + (d.step || d.error || ""));
      if (my !== run) return;
      var sdk = window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk;
      var i = await sdk.init(d.token, {
        mountContainer: "#mount", avatarStyle: { view: "rectangle", borderWidth: "0px", borderStyle: "none" },
        features: { showSDKLoader: { enabled: false }, screenShare: { enabled: true }, controls: { enabled: false }, disclaimer: { enabled: false } },
        onDestroy: function () { if (my === run && state !== "idle") stop("The call ended."); },
        onScreenShareStateChange: function (on) { if (my === run) sharing(on); }, onData: heard
      });
      if (my !== run) { try { i.destroy(); } catch (e) {} return; }
      inst = i; try { i.showAvatar && i.showAvatar(); } catch (e) {}
      step = "Linda's video"; await firstFrame(my);
      set("live"); keepAwake(); poll = setInterval(readout, 1000);
      step = "sending the camera"; await cameraOn();
    } catch (e) {
      if (my !== run) return;
      problem(step, e);
      if (state === "live") { say("Linda is here, but the camera didn't start. Tap Turn on camera."); return; }
      stop(e && e.name === "NotAllowedError" ? "The camera or microphone is blocked. Allow both for this site, then try again." : "That didn't connect (" + step + "). Try again in a moment.");
    }
  }
  async function cameraOn() {
    if (!inst) return;
    sentBase = (await videoStats()).sent;
    await inst.startScreenShare();
    if (!inst) return;
    if (!inst.isScreenSharing) throw new Error("the player refused the camera");
    sharing(true);
  }
  function sharing(on) {
    camBtn.textContent = on ? "Turn off camera" : "Turn on camera";
    say(on ? "Camera is on. Waiting for the first picture to go out…" : "Camera is off. Linda can't see anything.");
    if (!on) closeCamera();
  }
  function stop(msg) {
    run++; var i = inst; inst = null; clearInterval(poll);
    if (i) { try { i.stopScreenShare(); } catch (e) {} try { i.destroy(); } catch (e) {} }
    closeCamera(); $("mount").innerHTML = ""; pcs = []; if (lock) { lock.release().catch(function () {}); lock = null; }
    camBtn.textContent = "Turn on camera"; $("r-conn").textContent = "not connected"; set("idle"); say(msg || "Ended.");
  }
  async function videoStats() {
    var o = { sent: 0, w: 0, h: 0, conn: "not connected" };
    for (var p of pcs) { if (p.connectionState === "closed") continue; o.conn = p.connectionState; (await p.getStats()).forEach(function (s) { if (s.type === "outbound-rtp" && s.kind === "video") { o.sent += s.framesSent || s.framesEncoded || 0; o.w = s.frameWidth || o.w; o.h = s.frameHeight || o.h; } }); }
    return o;
  }
  async function readout() {
    var my = run, s; try { s = await videoStats(); } catch (e) { return; }
    if (my !== run || state !== "live") return;
    $("r-conn").textContent = s.conn; $("r-sent").textContent = s.sent; if (s.w) $("r-size").textContent = s.w + " × " + s.h;
    if (inst && inst.isScreenSharing && s.sent > sentBase) say("Linda is receiving your camera. Move slowly.");
  }
  function heard(e) {
    if (!e || e.event !== "message_received") return; var m = e.data && e.data.message;
    if (m && m.role === "assistant" && m.action === "completed" && m.content) $("said").textContent = "Linda: " + m.content;
  }
  async function keepAwake() { try { lock = await navigator.wakeLock.request("screen"); } catch (e) {} }

  talk.addEventListener("click", function () { if (state === "live") stop("Ended."); else if (state === "idle") start(); });
  camBtn.addEventListener("click", async function () {
    if (!inst) return; camBtn.disabled = true;
    try { if (inst.isScreenSharing) inst.stopScreenShare(); else await cameraOn(); } catch (e) { problem("camera", e); say("The camera didn't start. See the test readout."); }
    camBtn.disabled = false;
  });
  ask.addEventListener("click", function () { if (inst) inst.sendCommand({ type: "send_message", data: { text: "What can you see through my camera right now? Be specific.", role: "user", trigger_response: true } }); });
  window.addEventListener("pagehide", function () { if (state !== "idle") stop("Ended."); });
})();
