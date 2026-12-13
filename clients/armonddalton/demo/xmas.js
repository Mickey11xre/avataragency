/* Christmas greeting page: keep the sound button's label true. seger-stage.js mutes the clip when the greeting is over or
 * a live conversation ends, but leaves the button switched on; switch it back so one click always replays the greeting. */
(function () {
  "use strict";
  var av = document.querySelector(".sg-av"), btn = av && av.querySelector(".sg-sound"), clip = av && av.querySelector(".sg-clip"),
      talk = av && av.querySelector(".sg-talk span");
  if (!btn || !clip || !talk) return;
  function sync() {
    if (talk.textContent === "Talk to Seger" && clip.muted && btn.classList.contains("on")) btn.click();
    btn.setAttribute("aria-label", btn.classList.contains("on") ? "Mute Seger" : "Hear Seger's greeting");
  }
  btn.addEventListener("click", function () { setTimeout(sync, 0); });
  clip.addEventListener("volumechange", sync);
  new MutationObserver(sync).observe(talk, { childList: true, characterData: true, subtree: true });
  sync();
})();

/* Jingle bells: play once, softly, when the page opens. Browsers block sound until the visitor interacts with a page they
 * have not used before, so when that happens the bells wait for the first click, tap or key press. They fade out before
 * Seger speaks (greeting or live) and never play twice. */
(function () {
  "use strict";
  var av = document.querySelector(".sg-av"), clip = av && av.querySelector(".sg-clip");
  var bells = new Audio("assets/xmas/bells.mp3"), GESTURES = ["click", "touchend", "keydown"], done = false, fading = null;
  bells.preload = "auto";
  function disarm() { GESTURES.forEach(function (g) { document.removeEventListener(g, ring, true); }); }
  function ring() {
    if (done) return;
    var p = bells.play();
    if (p && p.then) p.then(function () { done = true; disarm(); hush(); }, function () {});
  }
  // Seger is about to speak (his line starts 1.5 s into the greeting): gone within 1.2 s.
  function hush() {
    if (fading || bells.paused || !((clip && !clip.muted) || av.classList.contains("is-live"))) return;
    var from = bells.volume, t0 = Date.now();
    fading = setInterval(function () {
      var k = 1 - (Date.now() - t0) / 1200;
      if (k <= 0) { clearInterval(fading); bells.pause(); } else bells.volume = from * k;
    }, 50);
  }
  if (clip) clip.addEventListener("volumechange", hush);
  if (av) new MutationObserver(hush).observe(av, { attributes: true, attributeFilter: ["class"] });
  GESTURES.forEach(function (g) { document.addEventListener(g, ring, true); });
  window.XmasBells = bells;
  ring();
})();

/* Session cap, same protocol as Lady Belle's stage: a live conversation with Seger ends after five minutes with a note
 * (endLive message), and the visitor can press Talk to Seger to start again. The token endpoint keeps its per-IP limit. */
(function () {
  "use strict";
  var CAP_S = 300;   // five-minute session cap
  var av = document.querySelector(".sg-av"), cap = av && av.querySelector(".sg-cap");
  if (!av) return;
  var capTimer = null, wasLive = false;
  function check() {
    var live = av.classList.contains("is-live");
    if (live && !wasLive) {
      clearTimeout(capTimer);
      capTimer = setTimeout(function () {
        if (!av.classList.contains("is-live")) return;
        if (window.SegerStage && window.SegerStage.end) window.SegerStage.end();
        var msg = "That's the five-minute limit \u2014 press Talk to Seger to keep going.";
        if (cap) { cap.textContent = msg; setTimeout(function () { if (cap.textContent === msg) cap.textContent = ""; }, 9000); }
      }, CAP_S * 1000);
    } else if (!live && wasLive) { clearTimeout(capTimer); capTimer = null; }
    wasLive = live;
  }
  new MutationObserver(check).observe(av, { attributes: true, attributeFilter: ["class"] });
})();
