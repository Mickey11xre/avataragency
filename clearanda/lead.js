/* Clearanda: tells the team when a visitor leaves their details (Michael 2026-12-19). Both forms use HHLead.submit.
   HHLead.captured is for Linda's form: she has the name, email and phone, but the visitor hasn't pressed Send. It waits
   45 seconds (or until the call or page ends), so one visitor normally means one email. A visitor who pressed Send and will film it
   themselves is emailed their walkthrough link; submit() answers link:true only when that email really went out.
   Same service as HomeHaul; brand "clearanda" gives the email the Clearanda title and logo. */
(function () {
  "use strict";
  var URL_ = "/api/homehaul-web-lead", WAIT = 45000, timer = null, held = null, sent = {};
  function id() { return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 12); }
  function key(d) { return [d.type, d.first_name, d.email, d.phone, d.who, d.zip, d.size_label, d.check_in, d.street, d.unit, d.city].join("|"); }
  function drop() { clearTimeout(timer); timer = null; held = null; }
  function flush() {
    if (!held) return; var d = held; drop();
    if (sent[key(d)]) return; sent[key(d)] = true;
    d.id = id(); var body = JSON.stringify(d);
    try { if (navigator.sendBeacon && navigator.sendBeacon(URL_, new Blob([body], { type: "application/json" }))) return; } catch (e) {}
    fetch(URL_, { method: "POST", headers: { "Content-Type": "application/json" }, body: body, keepalive: true }).catch(function () {});
  }
  window.HHLead = {
    submit: function (data) {
      drop();
      var d = {}; for (var k in data) d[k] = data[k];
      d.type = d.type || "estimate"; d.brand = "clearanda";
      if (sent[key(d)]) return Promise.resolve({ ok: true, link: sent[key(d)] === "link" });
      d.id = id();
      var ctl = typeof AbortController === "function" ? new AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, 8000);
      return fetch(URL_, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d), signal: ctl ? ctl.signal : undefined, keepalive: true })
        .then(function (r) { clearTimeout(t); if (!r.ok) throw new Error("lead " + r.status); return r.json().catch(function () { return {}; }).then(function (j) { var link = !!(j && j.link_sent); sent[key(d)] = link ? "link" : true; return { ok: true, link: link }; }); }, function (e) { clearTimeout(t); throw e; });
    },
    captured: function (data) { var d = {}; for (var k in data) d[k] = data[k]; d.type = "captured"; d.brand = "clearanda"; clearTimeout(timer); held = d; timer = setTimeout(flush, WAIT); },
    flush: flush
  };
  window.addEventListener("pagehide", flush);
})();
