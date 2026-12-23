/* HomeHaul room demo (Michael, 2026-12-15). Linda says hello, the person films, the page keeps the sharpest still from each
   moment, our AI lists the items, and Linda reads the result. Every number shown or spoken is worked out here, in one place. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var app = $("app"), cam = $("cam"), md = navigator.mediaDevices;
  var CODE = "9e1ec51200", SDK = "https://cdn.jsdelivr.net/npm/@touchcastllc/napster-companion-api@1.5.0/lib/index.standalone.js";
  var MAX_FRAMES = 24, WINDOW_MS = 1000, MAX_MS = 60000, LONG_SIDE = 1280;
  var TRUCK_YARDS = 15, NATIONAL = [400, 1150];   // full-truck price range from the pitch notes (HomeGuide, 1-800-GOT-JUNK)
  var LOW = 0.85, HIGH = 1.3;                     // an AI volume read is a range, never one number
  var items = [], frames = [], said = [], inst = null, stream = null, filming = null, lock = null, sdkLoading = null;
  var lindaRun = 0, scanRun = 0, showAll = false, opening = false, micOpen = false;
  var step = "sort", asked = false, factsTimer = 0;
  var lastShots = [], lastSaid = "", lastNotSeen = [], picsB64 = null;   // for the review file (Michael 12-17)
  var REVIEW = false; try { if (/[?&]review\b/.test(location.search)) localStorage.setItem("hh-review", "1"); REVIEW = localStorage.getItem("hh-review") === "1"; } catch (e) {}   // after the list: sort -> Done -> price estimate -> booked (Michael 12-17)

  function state(s) { app.dataset.state = s; window.scrollTo(0, 0); }
  function fail(t) { $("err").textContent = t || ""; $("err").hidden = !t; }
  function back(t) { state(inst ? "hello" : "welcome"); fail(t); if (inst) { quiet(false); tell("No list", true); } }

  // ── Linda ──
  function sdk() { return window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk; }
  function loadSdk() {
    if (sdk()) return Promise.resolve();
    return sdkLoading = sdkLoading || new Promise(function (ok, no) { var s = document.createElement("script"); s.src = SDK; s.onload = ok; s.onerror = function () { sdkLoading = null; no(new Error("player")); }; document.head.appendChild(s); });
  }
  function firstFrame(my) {   // Linda counts as live only once her video has real frames
    return new Promise(function (ok, no) { var t0 = Date.now(); (function look() {
      if (my !== lindaRun) return no(new Error("ended"));
      var v = document.querySelector("#mount video");
      if (v && v.videoWidth > 0 && v.readyState >= 2) return ok();
      if (Date.now() - t0 > 30000) return no(new Error("no video"));
      setTimeout(look, 200);
    })(); });
  }
  async function hello(from) {
    var my = ++lindaRun; fail(""); $("said").textContent = "Connecting to Linda…"; if (!filming) state("hello"); app.dataset.linda = "connecting";
    try {
      var ear = await md.getUserMedia({ audio: true });   // permission first: the session token only lives a few seconds
      ear.getTracks().forEach(function (t) { t.stop(); });
      await loadSdk();
      var r = await fetch("/api/homehaul-linda-token", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: CODE, name: $("name").value, handoff: !!from, size: (from && from.size) || "" }) });
      var d = await r.json().catch(function () { return {}; });
      if (!r.ok || !d.token) throw new Error("session " + r.status);
      if (my !== lindaRun) return;
      var i = await sdk().init(d.token, {
        mountContainer: "#mount", avatarStyle: { view: "rectangle", borderWidth: "0px", borderStyle: "none" },
        features: { showSDKLoader: { enabled: false }, controls: { enabled: false }, disclaimer: { enabled: false } },
        onDestroy: function () { if (my === lindaRun) lindaGone(); }, onData: heard
      });
      if (my !== lindaRun) { try { i.destroy(); } catch (e) {} return; }
      inst = i; mic(false); try { i.showAvatar(); } catch (e) {}
      await firstFrame(my); app.dataset.linda = "live"; if (!filming) mic(micOpen);
      if (/^Connecting/.test($("said").textContent)) $("said").textContent = "Linda is here.";
      if (from && filming) {   // her opening line is the filming cue; then sound off and microphone on, as in cue()
        var f = filming; setTimeout(function () { if (filming && filming === f) { quiet(true); mic(true); } }, 9000);
      } else if (filming) quiet(true);
      $("again").hidden = false;
    } catch (e) {
      if (my !== lindaRun) return;
      console.warn("Linda:", e && e.message); lindaGone();
    }
  }
  function lindaGone() {
    lindaRun++; micOpen = false; mic(false); var i = inst; inst = null; app.dataset.linda = "off"; $("mount").innerHTML = ""; $("again").hidden = true;
    if (i) try { i.destroy(); } catch (e) {}
    $("said").textContent = "Linda can’t join right now. You can still film the room and get your list.";
  }
  function tell(text, speak) {
    if (!inst) return;
    try { inst.sendCommand({ type: "send_message", data: { text: "[App] " + text, role: "system", trigger_response: !!speak } }); } catch (e) { console.warn("Linda:", e && e.message); }
  }
  function ask(q) {   // a tapped question goes to Linda as if the person had said it
    if (!inst) return;
    try { inst.sendCommand({ type: "send_message", data: { text: q, role: "user", trigger_response: true } }); } catch (e) { console.warn("Linda:", e && e.message); }
  }
  function quiet(on) { if (!inst) return; try { if (on) inst.muteAudio(); else inst.unmuteAudio(); } catch (e) {} }
  // Her microphone is off unless someone asked for it, so she never answers a conversation in the room.
  function mic(on) {
    if (inst) try { if (on) inst.unmuteMic(); else inst.muteMic(); } catch (e) { console.warn("Linda:", e && e.message); }
    document.querySelectorAll("[data-talk]").forEach(function (b) { b.setAttribute("aria-pressed", String(!!on)); b.textContent = on ? "Linda is listening" : "Talk to Linda"; });
  }
  function talk() {   // one tap and she listens until the call ends (Michael 12-17)
    if (!inst) return; hush();
    quiet(false); micOpen = true; mic(true);
  }
  function hush() { try { if (inst && inst.isAvatarSpeaking) inst.stopAvatarTalking(); } catch (e) {} }
  function cue() {   // Linda says how to start. Then her sound goes off and her microphone on, to catch "the piano stays"
    if (!inst) return; mic(false); quiet(false); tell("Filming", true);
    var f = filming; setTimeout(function () { if (filming && filming === f) { quiet(true); mic(true); } }, 7000);
  }
  function heard(e) {
    if (!e || e.event !== "message_received") return;
    var m = e.data && e.data.message; if (!m || m.action !== "completed" || !m.content) return;
    if (m.role === "assistant" && app.dataset.state === "hello") $("said").textContent = m.content;
    if (m.role === "user" && filming) said.push(m.content);   // "the piano stays" goes to the list maker
    else if (m.role === "user" && (app.dataset.state === "result" || app.dataset.state === "sort")) {   // "Linda, I'm done" and "yes" work by voice
      var t = String(m.content).replace(/[’‘]/g, "'");
      if (step === "sort" && DONE_RE.test(t)) done();
      else if (step === "sort" && board && app.dataset.state === "sort" && MOVE_RE.test(t)) board.tell(t);   // "the shelves go to donate"
      else if (step === "priced" && asked && YES_RE.test(t) && !NO_RE.test(t)) book();
    }
  }
  var DONE_RE = /\b(i'?m|i am|we'?re|we are|i'?ve|we'?ve|all)\s+(done|finished)\b|\b(done|finished) sorting\b|\bthat'?s (it|everything)\b/i;
  var YES_RE = /^\W*(yes|yeah|yep|yup|sure|absolutely|definitely|of course|ok|okay|let'?s (do it|go)|book it|i'?m ready|we'?re ready|ready|sounds good|go ahead|please)\b/i;
  var NO_RE = /\b(no|not|don'?t|wait|later|maybe)\b/i;
  var MOVE_RE = /\b(donat\w*|charity|give away|haul\w*|trash|toss|junk|throw (it|them) out|recycl\w*|sell|sold|sale|moving with|with me|with us|new home|undo|put (it|them) back)\b/i;

  // ── Filming: keep the sharpest still from every second (Michael 12-17; was 1.5 s) ──
  var small = document.createElement("canvas"), sctx = small.getContext("2d", { willReadFrequently: true });
  function sharpness(v) {
    small.width = 96; small.height = Math.max(1, Math.round(96 * v.videoHeight / v.videoWidth)); sctx.drawImage(v, 0, 0, small.width, small.height);
    var p = sctx.getImageData(0, 0, small.width, small.height).data, W = small.width * 4, sum = 0;
    for (var i = W; i < p.length - 4; i += 4) sum += Math.abs(p[i + 1] - p[i + 5]) + Math.abs(p[i + 1] - p[i + 1 - W]);
    return sum;
  }
  function grab(v, into) { var k = Math.min(1, LONG_SIDE / Math.max(v.videoWidth, v.videoHeight)); into.width = Math.round(v.videoWidth * k); into.height = Math.round(v.videoHeight * k); into.getContext("2d").drawImage(v, 0, 0, into.width, into.height); return into; }
  function jpeg(c) { return new Promise(function (ok) { c.toBlob(ok, "image/jpeg", 0.72); }); }
  function pick(list, n) { if (list.length <= n) return list; var out = []; for (var i = 0; i < n; i++) out.push(list[Math.round(i * (list.length - 1) / (n - 1))]); return out; }
  var TIPS = ["Stand in the center, facing the door.", "Turn slowly, all the way around.", "Say what’s staying.", "Open a closet if you can.", "Show behind the big things.", "Got it all? Tap Stop."];

  var CAMERA = { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } };
  async function film(pre, silent) {
    if (opening || filming) return; opening = true; fail("");
    try {
      if (!md || !md.getUserMedia) throw new Error("no camera");
      stream = pre instanceof MediaStream ? pre : await md.getUserMedia({ video: CAMERA });
    } catch (e) {
      opening = false;
      return fail(e && e.name === "NotAllowedError" ? "The camera is blocked. Allow it for this site, then try again." : "We couldn’t open the camera. You can use a saved video instead.");
    }
    cam.srcObject = stream; state("filming"); cam.play().catch(function () {});
    if (navigator.wakeLock) navigator.wakeLock.request("screen").then(function (l) { lock = l; }, function () {});
    said = []; $("tip").textContent = TIPS[0]; $("clock").textContent = "0:00";
    var shots = [], best = document.createElement("canvas"), score = -1, t0 = 0, winAt = 0, chain = Promise.resolve();
    function keep() {
      if (score < 0) return;
      var c = best; best = document.createElement("canvas"); score = -1;
      chain = chain.then(function () { return jpeg(c); }).then(function (b) { if (b) shots.push(b); });
    }
    filming = {
      timer: setInterval(function () {
        if (cam.readyState < 2 || !cam.videoWidth) return;
        var now = performance.now(); if (!t0) t0 = winAt = now;
        var s = sharpness(cam); if (s > score) { score = s; grab(cam, best); }
        if (now - winAt >= WINDOW_MS) { winAt = now; keep(); }
        var sec = Math.floor((now - t0) / 1000);
        $("clock").textContent = Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
        $("tip").textContent = TIPS[Math.min(TIPS.length - 1, Math.floor(sec / 6))];
        if (now - t0 >= MAX_MS) stopFilm();
      }, 250),
      end: async function () { keep(); await chain; return shots; }
    };
    opening = false; if (!silent) cue();
  }
  async function stopFilm() {
    var f = filming; if (!f) return; filming = null; clearInterval(f.timer); quiet(true); mic(false);
    if (inst) { quiet(false); tell("Read this aloud, then say nothing more until the list is ready: \"Thanks. I'm listing everything I saw. This takes about a minute.\"", true); }   // Michael 12-20
    var shots = await f.end(); closeCamera(); scan(shots);
  }
  function closeCamera() {
    if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
    stream = null; cam.srcObject = null;
    if (lock) { lock.release().catch(function () {}); lock = null; }
  }

  async function fromFile(file) {
    if (!file) return;
    fail(""); said = []; begin(); state("working"); $("workNote").textContent = "Reading your video…";
    var my = scanRun, v = document.createElement("video"), url = URL.createObjectURL(file), shots = [];
    v.muted = true; v.playsInline = true; v.preload = "auto"; v.src = url;
    try {
      await once(v, "loadeddata", 20000);
      var len = v.duration; if (!isFinite(len) || len <= 0) throw new Error("length");
      var n = Math.max(1, Math.min(MAX_FRAMES, Math.ceil(len)));
      for (var i = 0; i < n; i++) {
        var seeked = once(v, "seeked", 8000); v.currentTime = Math.min(len - 0.05, (i + 0.5) * len / n); await seeked;
        shots.push(await jpeg(grab(v, document.createElement("canvas"))));
        if (my !== scanRun) return;
      }
    } catch (e) { return back("We couldn’t read that video. Try another one, or film the room here."); }
    finally { v.removeAttribute("src"); v.load(); URL.revokeObjectURL(url); }
    scan(shots);
  }
  function once(el, ev, ms) {
    return new Promise(function (ok, no) {
      var t = setTimeout(function () { no(new Error(ev)); }, ms);
      el.addEventListener(ev, function () { clearTimeout(t); ok(); }, { once: true });
      el.addEventListener("error", function () { clearTimeout(t); no(new Error("video")); }, { once: true });
    });
  }

  // ── The list ──
  function begin() {
    scanRun++; frames.forEach(function (f) { URL.revokeObjectURL(f); }); frames = []; items = []; showAll = false;
    $("list").innerHTML = ""; $("more").hidden = true; $("listTitle").textContent = "What’s in the room"; app.dataset.list = "off";
  }
  function b64(blob) { return new Promise(function (ok, no) { var r = new FileReader(); r.onload = function () { ok(String(r.result).split(",")[1]); }; r.onerror = no; r.readAsDataURL(blob); }); }
  async function scan(shots) {
    begin(); var my = scanRun, done = null, problem = "";
    if (!shots.length) return back("The video was too short. Film for at least a few seconds.");
    state("working"); $("workNote").textContent = "Sending pictures…";
    shots = pick(shots, MAX_FRAMES); frames = shots.map(function (b) { return URL.createObjectURL(b); });
    lastShots = shots; lastSaid = said.join(" "); picsB64 = null;
    try {
      var body = JSON.stringify({ code: CODE, frames: await Promise.all(shots.map(b64)), said: said.join(" ") });
      $("workNote").textContent = "Looking at " + shots.length + " pictures of the room…";
      var r = await fetch("/api/homehaul-room-scan", { method: "POST", headers: { "Content-Type": "application/json" }, body: body });
      if (!r.ok || !r.body) throw new Error(r.status === 429 ? "busy" : "unavailable");
      var reader = r.body.getReader(), dec = new TextDecoder(), buf = "";
      for (;;) {
        var x = await reader.read(); if (x.done) break;
        if (my !== scanRun) { reader.cancel(); return; }
        buf += dec.decode(x.value, { stream: true }); var lines = buf.split("\n"); buf = lines.pop();
        lines.forEach(function (l) {
          if (!l) return; var ev = JSON.parse(l);
          if (ev.t === "item") { if (ev.item.plan === "keep") ev.item.plan = "move"; items.push(ev.item); addRow(ev.item); app.dataset.list = "on"; $("workNote").textContent = "Found " + items.length + (items.length === 1 ? " thing" : " things") + " so far…"; }
          else if (ev.t === "done") done = ev;
          else if (ev.t === "error") problem = ev.error;
        });
      }
    } catch (e) { problem = (e && e.message) || "unavailable"; }
    if (my !== scanRun) return;
    if (!done) return back(problem === "busy" ? "The AI service is busy. Try again in a minute." : "We couldn’t finish the list. Please try again.");
    if (!items.length) return back("We couldn’t make out any items. Try again with more light, and move slowly.");
    result(done.notSeen || []);
  }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ""; }
  var PLANS = ["move", "sell", "donate", "haul"];   // our suggestion; the family changes it on the list
  var LABELS = { move: "Moving with me", sell: "Sell", donate: "Donate", haul: "Haul away" };   // no "keep" (Michael 12-17)
  function addRow(it) {
    var li = document.createElement("li"), img = document.createElement("img"), d = document.createElement("div"), s = document.createElement("strong"), sm = document.createElement("small"), b = document.createElement("select");
    img.alt = ""; if (frames[it.frame - 1]) img.src = frames[it.frame - 1];
    s.textContent = cap(it.count > 1 ? it.count + " " + it.plural : it.name);
    sm.textContent = cap(it.detail) + (it.confidence === "medium" ? ". Please check this one." : "");
    PLANS.forEach(function (p) { b.add(new Option(LABELS[p], p)); });
    it.suggested = it.plan; b.value = it.plan; b.dataset.plan = it.plan; b.setAttribute("aria-label", "Plan for " + it.name);
    b.addEventListener("change", function () { it.plan = b.dataset.plan = b.value; totals(); if (step !== "sort") { clearTimeout(factsTimer); factsTimer = setTimeout(sendFacts, 1500); } });
    d.append(s, sm); li.append(img, d, b); $("list").append(li);
  }

  // ── The numbers ──
  function money(n) { var step = n < 1000 ? 25 : n < 5000 ? 50 : 100; return Math.max(step, Math.round(n / step) * step); }
  function usd(n) { return "$" + n.toLocaleString("en-US"); }
  function sums() {
    var yards = items.reduce(function (t, i) { return t + (i.plan === "move" ? 0 : i.cuft); }, 0) / 27, lo = yards * LOW, hi = yards * HIGH;
    var own = parseInt($("truck").value.replace(/\D/g, ""), 10) || 0, rate = own ? [own, own] : NATIONAL;
    var p = [money(lo / TRUCK_YARDS * rate[0]), money(hi / TRUCK_YARDS * rate[1])]; if (p[1] <= p[0]) p[1] = p[0] + 25;
    return { none: yards <= 0, yards: [Math.max(1, Math.round(lo)), Math.max(1, Math.round(hi))], price: p, trucks: (lo + hi) / 2 / TRUCK_YARDS, own: own };
  }
  function share(t) {
    if (t > 1.15) return "about " + Math.round(t * 2) / 2 + " truckloads";
    return [[0.1, "a small corner of a truck"], [0.2, "less than a quarter of a truckload"], [0.29, "about a quarter of a truckload"], [0.42, "about a third of a truckload"], [0.62, "about half a truckload"], [0.87, "about three quarters of a truckload"], [9, "about one full truckload"]].find(function (x) { return t <= x[0]; })[1];
  }
  function yardsText(s, to) { return "About " + (s.yards[0] === s.yards[1] ? s.yards[0] : s.yards[0] + to + s.yards[1]) + " cubic " + (s.yards[1] === 1 ? "yard" : "yards"); }
  function totals() {
    var s = sums();
    $("price").textContent = s.none ? "Nothing to haul" : usd(s.price[0]) + "–" + usd(s.price[1]);
    $("size").textContent = s.none ? "Everything is marked Moving with me." : yardsText(s, "–") + ", " + share(s.trucks) + ".";
    $("sort").textContent = PLANS.map(function (p) { var n = items.filter(function (i) { return i.plan === p; }).length; return n ? LABELS[p] + " " + n : ""; }).filter(Boolean).join(" · ");
    $("basis").textContent = s.none ? "" : s.own ? "Covers everything not marked Moving with me, at " + usd(s.own) + " for a full " + TRUCK_YARDS + "-yard truck." : "Covers everything not marked Moving with me, based on national averages for a full " + TRUCK_YARDS + "-yard truck. Not an Atlas price.";
  }
  var WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  function phrase(i) {
    var n = i.name.replace(/^[a-z](?=-)/, function (c) { return c.toUpperCase(); });   // "l-shaped" is said "an L-shaped"
    return i.count > 1 ? (WORDS[i.count] || i.count) + " " + i.plural : i.name === i.plural ? n : (/^([aeiou]|[AEFHILMNORSX]\b)/.test(n) ? "an " : "a ") + n;
  }
  function names(list, n) {
    var big = list.filter(function (i) { return i.size === "large"; }), pickd = (big.length ? big : list).slice(0, n).map(phrase);
    return pickd.length > 1 ? pickd.slice(0, -1).join(", ") + " and " + pickd[pickd.length - 1] : pickd[0] || "";
  }
  function sortSpeech() {   // the list is up: Linda explains the sorting step, no price yet
    var n = items.length, shown = Math.min(3, n);
    if (board && app.dataset.state === "sort") return (n === 1 ? "I found " + names(items, 1) + ". " : "I found " + (WORDS[n] || n) + " kinds of things, including " + names(items, 3) + ". ") +
      "I've sorted each one into Moving with me, Sell, Donate or Haul away. Tap items, then pick where they go, or just tell me. When you're finished, tap Done, or say, Linda, I'm done.";
    return (n === 1 ? "I found " + names(items, 1) + ". " : "I found " + (WORDS[n] || n) + " kinds of things" + (shown < n ? ", including " : ": ") + names(items, 3) + ". ") +
      "Now let's sort them. Next to each item, choose Moving with me, Sell, Donate or Haul away. I've made a first guess on each one, so change anything that isn't right. " +
      "When you're finished, tap Done, or just say, Linda, I'm done.";
  }
  function priceSpeech() {   // after Done: the range, the team confirms, then the ask
    if (board && app.dataset.state === "sort") {   // the three-line estimate (Michael 12-20)
      var e = board.estimate(), k = function (p) { return p[0].toLocaleString("en-US") + " to " + p[1].toLocaleString("en-US") + " dollars"; };
      return "Thank you. Here's your estimate. " + (e.none ? "There's nothing to haul. " : "Hauling is about " + k(e.price) + ". ") +
        (e.local ? "Moving what you keep is about " + k(e.local) + " for a local move. " : "") +
        "Sorting, selling and donating has no upfront cost. Our estate sale partner is paid from what sells" + (e.payout ? ", and the rest, about " + k(e.payout) + ", comes back to you. " : ". ") + "Our team confirms every line. Tick the services you want, then tap Ready to move forward.";
    }
    var s = sums(), moving = items.some(function (i) { return i.plan === "move"; });
    if (s.none) return "Everything is marked moving with you, so there's nothing to haul away. Our team will put together a moving quote for you and confirm the final price. Ready to move forward?";
    return "Thank you. For everything that isn't moving with you, that's " + yardsText(s, " to ").replace(/^About/, "about") + ", or " + share(s.trucks) + ". " +
      "Your price estimate is " + s.price[0].toLocaleString("en-US") + " to " + s.price[1].toLocaleString("en-US") + " dollars. " +
      (moving ? "Our team will add a moving quote for the things moving with you. " : "") +
      "A person on our team checks every estimate and confirms the final price. Ready to move forward?";
  }
  function bookedSpeech() {
    var n = $("name").value.trim(), moving = items.some(function (i) { return i.plan === "move"; });
    return "Wonderful" + (n ? ", " + n : "") + ". You're all set. Our team will call you to confirm your date and the final price" + (moving ? ", along with your moving quote" : "") + ".";
  }
  function facts() {
    var s = sums(); return items.map(function (i) { return i.count + " " + (i.count > 1 ? i.plural : i.name) + (i.detail ? " (" + i.detail + ")" : "") + " [" + i.plan + "]"; }).join("; ") +
      (step === "sort" ? ". Sorting is not finished, so there is no price estimate yet." :
       board && app.dataset.state === "sort" ? ". The estimate on screen, three lines, each confirmed by our team: " + board.estimate().lines.map(function (l) { return l.name + ": " + l.text + (l.extra ? " (" + l.extra + ")" : ""); }).join("; ") + ". Sort, sell and donate has no upfront cost and is paid from what sells, typically about 35 to 40% of sales; the rest comes back to them." :
       s.none ? ". Everything is moving with them; nothing to haul." : ". Size: " + yardsText(s, " to ") + ", " + share(s.trucks) + ". Price estimate: " + usd(s.price[0]) + " to " + usd(s.price[1]) + ". " + $("basis").textContent);
  }
  function sendFacts() { tell("Full list, for questions only: " + facts()); }
  function readAloud() {
    quiet(false); sendFacts();
    var text = step === "sort" ? sortSpeech() : step === "priced" ? priceSpeech() : bookedSpeech();
    if (step === "priced") asked = true;
    tell("Read this aloud: \"" + text + "\"", true);
  }
  function setStep(x) { step = x; app.dataset.step = x; asked = false; }
  function done() {   // Done button or "Linda, I'm done"
    if (step !== "sort" || (app.dataset.state !== "result" && app.dataset.state !== "sort")) return;
    hush(); setStep("priced"); totals();
    if (board && app.dataset.state === "sort") board.summary("the room", false); else window.scrollTo(0, 0);
    readAloud();
  }
  function book() {   // "Yes, move forward" button or a spoken yes
    if (step !== "priced") return;
    var n = $("name").value.trim(), moving = items.some(function (i) { return i.plan === "move"; });
    $("bookedTitle").textContent = n ? "Thank you, " + n + "." : "Thank you.";
    $("bookedNote").textContent = "Our team will call you to confirm your date and the final price" + (moving ? ", along with a moving quote for the things moving with you." : ".");
    if (board && app.dataset.state === "sort") board.booked(["You'll get a confirmation email, and a HomeHaul representative will call you to confirm your appointment and your final price.", "This is a preview, so nothing is sent yet."], null);
    hush(); setStep("booked"); window.scrollTo(0, 0); readAloud();
  }
  function result(notSeen) {
    totals(); fold(); $("listTitle").textContent = items.length === 1 ? "One thing in the room" : items.length + " kinds of things in the room";
    $("unseen").innerHTML = ""; notSeen.forEach(function (t) { var li = document.createElement("li"); li.textContent = cap(t); $("unseen").append(li); });
    $("unseenBox").hidden = !notSeen.length; lastNotSeen = notSeen;
    if (REVIEW) { $("report").hidden = false; picsB64 = Promise.all(lastShots.map(b64)); }
    setStep("sort"); if (!openBoard(notSeen)) state("result"); readAloud();
    micOpen = true; mic(true);   // after the scan she keeps listening, no tap needed (Michael 12-17)
  }
  // ── The sorting screen (Michael 12-20): the same four lanes as Linda's live walkthrough (sort.js), with the frames from this
  //    video. If it can't open, the list above is still there, so the walkthrough always ends with a list and an estimate.
  var board = null;
  function openBoard(notSeen) {
    if (!window.HHSort || !$("sorter")) return false;
    try {
      if (!board) board = window.HHSort($("sorter"), {
        move: function () { clearTimeout(factsTimer); factsTimer = setTimeout(sendFacts, 1200); },
        touch: function () {}, another: function () {},
        done: done, book: function () { book(); },
        back: function () { setStep("sort"); sendFacts(); },
        over: function () { location.href = "/homehaul/"; }   // Done: back to the HomeHaul home page (Michael 12-20)
      });
      items.forEach(function (it, k) { it.id = k + 1; it.room = 1; it.img = frames[it.frame - 1] || ""; });
      board.show(items, { title: items.length === 1 ? "Here's what I found in the room" : "Here's what I found: " + items.length + " kinds of things", rooms: 1,
        missed: notSeen && notSeen.length ? "What we couldn't see: " + notSeen.join("; ") + "." : "" });
      board.listening(!!inst); state("sort"); return true;
    } catch (e) { console.warn("sorting:", e && e.message); return false; }
  }
  function fold() {
    var rows = [].slice.call($("list").children), extra = rows.length - 8, hide = !showAll && extra > 2;
    rows.forEach(function (r, i) { r.hidden = hide && i >= 8; });
    $("more").hidden = !hide; $("more").textContent = "Show " + extra + " more";
  }

  // ── Buttons ──
  $("hi").addEventListener("click", function () { micOpen = true; hello(); });   // she listens from the first tap (Michael 12-17)
  document.querySelectorAll("[data-film]").forEach(function (b) { b.addEventListener("click", film); });
  document.querySelectorAll("[data-talk]").forEach(function (b) { b.addEventListener("click", talk); });
  $("chips").addEventListener("click", function (e) { if (e.target.tagName === "BUTTON") ask(e.target.textContent); });
  $("done").addEventListener("click", done);
  $("report").addEventListener("click", saveReport);
  $("book").addEventListener("click", book);
  $("stop").addEventListener("click", stopFilm);
  $("again").addEventListener("click", readAloud);
  $("more").addEventListener("click", function () { showAll = true; fold(); });
  $("saved").addEventListener("click", function () { $("file").click(); });
  $("file").addEventListener("change", function () { var f = this.files[0]; this.value = ""; fromFile(f); });
  $("truck").addEventListener("input", function () { var n = this.value.replace(/\D/g, ""); this.value = n ? Number(n).toLocaleString("en-US") : ""; totals(); });
  // ── Review file (Michael 12-17): every picture the scan used, each item with its picture, the AI's first guess and the
  //    final label, and the price estimate. Saved on the phone only (share sheet or download); nothing is stored on a server.
  //    Shown only on a phone that opened this page once with ?review.
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function reportHtml(pics) {
    var s = sums(), when = new Date(), img = function (k) { return pics[k - 1] ? "<img src='data:image/jpeg;base64," + pics[k - 1] + "' alt=''>" : ""; };
    var rows = items.map(function (i, k) {
      return "<tr><td>" + (k + 1) + "</td><td class=p>" + img(i.frame) + "<small>Picture " + i.frame + "</small></td><td><b>" + esc(cap(i.count > 1 ? i.count + " " + i.plural : i.name)) + "</b><br>" + esc(cap(i.detail)) +
        "</td><td>" + esc(i.size) + "</td><td>" + esc(i.confidence) + "</td><td>" + esc(i.cuft) + "</td><td>" + esc(LABELS[i.suggested] || i.suggested) + "</td><td>" + esc(LABELS[i.plan]) + "</td></tr>";
    }).join("");
    var grid = pics.map(function (p, k) { return "<figure>" + img(k + 1) + "<figcaption>Picture " + (k + 1) + "</figcaption></figure>"; }).join("");
    return "<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><title>HomeHaul scan " + when.toLocaleString("en-US") + "</title>" +
      "<style>body{font:16px/1.45 -apple-system,Segoe UI,Arial,sans-serif;margin:20px;color:#16221f}h1{font-size:24px}table{border-collapse:collapse;width:100%}td,th{border-top:1px solid #ddd;padding:8px;text-align:left;vertical-align:top}" +
      "td.p img{width:160px;border-radius:6px;display:block}small,figcaption{color:#4a5a55;font-size:13px}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}.g img{width:100%;border-radius:6px}figure{margin:0}</style>" +
      "<h1>HomeHaul room scan, " + esc(when.toLocaleString("en-US")) + "</h1>" +
      "<p><b>" + items.length + " kinds of things.</b> " + (s.none ? "Everything marked Moving with me." : esc(yardsText(s, "–")) + ", " + esc(share(s.trucks)) + ". Price estimate " + usd(s.price[0]) + "–" + usd(s.price[1]) + ". " + esc($("basis").textContent)) + "</p>" +
      "<p><b>Step reached:</b> " + esc(step) + ". <b>Labels:</b> " + esc($("sort").textContent) + "</p>" +
      (lastSaid ? "<p><b>Said while filming:</b> " + esc(lastSaid) + "</p>" : "") +
      (lastNotSeen.length ? "<p><b>What the scan couldn't see:</b> " + esc(lastNotSeen.join("; ")) + "</p>" : "") +
      "<h2>Items</h2><table><tr><th>#</th><th>Picture</th><th>Item</th><th>Size</th><th>Confidence</th><th>Cu ft</th><th>AI's first guess</th><th>Final label</th></tr>" + rows + "</table>" +
      "<h2>All " + pics.length + " pictures the scan used</h2><div class=g>" + grid + "</div></html>";
  }
  async function saveReport() {
    var btn = $("report"); if (!picsB64) return; btn.disabled = true;
    try {
      var html = reportHtml(await picsB64), d = new Date(), pad = function (n) { return String(n).padStart(2, "0"); };
      var name = "homehaul-scan-" + d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "-" + pad(d.getHours()) + pad(d.getMinutes()) + ".html";
      var file = new File([html], name, { type: "text/html" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: name });
      else { var a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = name; document.body.append(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 5000); }
    } catch (e) { if (!(e && e.name === "AbortError")) console.warn("report:", e && e.message); }
    btn.disabled = false;
  }

  // ── Arriving from Linda on the HomeHaul page (Michael 12-17): no welcome screen. Straight to the camera, and Linda
  //    picks up by name. People who open the link on their own (from the email) still get the welcome screen.
  (function arrive() {
    var h = null;
    try { h = JSON.parse(sessionStorage.getItem("hh-handoff") || "null"); sessionStorage.removeItem("hh-handoff"); } catch (e) {}
    if (!h || !(Date.now() - h.at < 10 * 60000)) return;
    var from = { size: String(h.size || "").slice(0, 40) };
    $("name").value = String(h.name || "").slice(0, 20);
    state("hello"); $("said").textContent = "Opening your camera…";
    // One prompt for camera and microphone. While the camera is on, the phone lets Linda's voice play without another tap.
    (md && md.getUserMedia ? md.getUserMedia({ video: CAMERA, audio: true }) : Promise.reject(new Error("no camera"))).then(function (s) {
      s.getAudioTracks().forEach(function (t) { t.stop(); });
      return film(new MediaStream(s.getVideoTracks()), true);
    }).catch(function () {
      $("said").textContent = "Tap “Film the room” to open your camera.";
    }).then(function () { hello(from); });
  })();

  window.addEventListener("pagehide", function () { if (filming) { clearInterval(filming.timer); filming = null; } closeCamera(); if (inst) lindaGone(); });
})();
