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
