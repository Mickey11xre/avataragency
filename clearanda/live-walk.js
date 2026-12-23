/* Clearanda (separate copy of HomeHaul's, 2026-12-22): send a visitor to Linda's live (Gemini) walkthrough when it is running (Michael 2026-12-17).
   The walkthrough runs on Michael's laptop at a fixed address. When it answers, the avatar stage and the estimate form
   hand the visitor over: a phone goes straight there, a computer shows a QR code to scan with the phone. First name,
   email, the kind of space and the property address go with them (in the request body, never in a URL). When the laptop is off, nothing changes. */
(function () {
  "use strict";
  var BASE = "https://clearanda-live.avataragency.ai";
  var UA = navigator.userAgent;
  var ON_PHONE = /iPhone|iPod|Android.*Mobile|Mobile Safari/i.test(UA) || (/iPad|Android/i.test(UA) && "ontouchend" in document) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
  function post(path, body, ms) {
    var ctl = typeof AbortController === "function" ? new AbortController() : null, t = ctl && setTimeout(function () { ctl.abort(); }, ms);
    return fetch(BASE + path, { method: "POST", mode: "cors", credentials: "omit", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { clearTimeout(t); if (!r.ok) throw new Error("live " + r.status); return r.json(); });
  }
  var api = {
    up: false,
    isPhone: ON_PHONE,
    ready: null,
    // { url, svg } for this visitor; rejects when the walkthrough isn't running
    handoff: function (d) { d = d || {}; return post("/site/handoff", { name: d.name || "", email: d.email || "", space: d.space || "", zip: d.zip || "", street: d.street || "", unit: d.unit || "", city: d.city || "" }, 6000); },
    // Calls cb once, when the phone has opened this visitor's code, so only one Linda is ever talking (Michael 12-19).
    onPickup: function (d, cb) {
      if (!d || !d.id) return;   // an older walkthrough doesn't report it: nothing changes
      var until = Date.now() + 30 * 60000, misses = 0;
      (function ask() {
        post("/site/handoff-status", { id: d.id }, 5000).then(function (r) {
          misses = 0;
          if (r.claimed) return cb();
          if (r.known && Date.now() < until) setTimeout(ask, 1000);
        }, function () { if (++misses < 10 && Date.now() < until) setTimeout(ask, 2000); });
      })();
    },
    qrHtml: function (svg) {
      return '<div class="hh-qr" style="width:200px;height:200px;margin:12px auto;background:#fff;border-radius:8px" role="img" aria-label="QR code that opens the walkthrough on your phone">' + svg.replace(/<svg /, '<svg style="width:100%;height:100%;display:block" ') + "</div>";
    }
  };
  // Asked when the page loads and again whenever a code is needed, so starting the walkthrough after the page is open works too (Michael 12-19).
  var asking = null;
  api.check = function () {
    if (!asking) asking = post("/site/ping", {}, 3500).then(function () { return true; }, function () { return false; }).then(function (up) { api.up = up; asking = null; return up; });
    return asking;
  };
  api.ready = api.check();
  window.hhLive = api;
})();
