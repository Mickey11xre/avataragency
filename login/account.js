/* Forgot password, reset and the owner's "Who's been here" page (2026-12-12). Talks to /api/client-auth. */
(function () {
  var API = "/api/client-auth";
  var qs = new URLSearchParams(location.search);
  function $(s) { return document.querySelector(s); }
  function show(el, text, kind) { el.textContent = text; el.className = "msg " + (kind || "err"); el.hidden = !text; }
  function post(body) {
    return fetch(API, { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, error: "Something went wrong. Try again." }; }); })
      .catch(function () { return { ok: false, error: "Couldn't reach the server. Check your connection and try again." }; });
  }
  function when(iso) { if (!iso) return "—"; var d = new Date(iso); return d.toLocaleString("en-US", { timeZone: "America/Los_Angeles", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " PT"; }

  var f = $("#forgot-form");
  if (f) f.addEventListener("submit", function (e) {
    e.preventDefault(); var m = $("#forgot-msg"), b = $("#forgot-btn"); b.disabled = true; show(m, "");
    post({ action: "forgot", email: $("#email").value }).then(function (r) {
      b.disabled = false; show(m, r.ok ? r.message : (r.error || "Couldn't send the link."), r.ok ? "ok" : "err");
    });
  });

  var rf = $("#reset-form");
  if (rf) {
    var t = qs.get("t") || "", rm = $("#reset-msg");
    if (t) history.replaceState(null, "", location.pathname);   // keep the token out of the address bar and history
    fetch(API + "?action=reset-check&t=" + encodeURIComponent(t), { credentials: "same-origin" }).then(function (r) { return r.json(); }).then(function (r) {
      if (!r.ok) { show(rm, "This reset link has expired or was already used. Ask for a new one."); $("#reset-btn").disabled = true; }
      else if (r.email) $("#username").value = r.email;   // lets a password manager save the new password against the right account
    }).catch(function () {});
    rf.addEventListener("submit", function (e) {
      e.preventDefault(); var pw = $("#new").value;
      if (pw.length < 10) { show(rm, "Use at least 10 characters."); return; }
      if (pw !== $("#confirm").value) { show(rm, "The two new passwords don't match."); return; }
      var b = $("#reset-btn"); b.disabled = true;
      post({ action: "reset", token: t, password: pw }).then(function (r) {
        b.disabled = false;
        if (r.ok) { show(rm, "Password saved. Opening your portal…", "ok"); setTimeout(function () { location.href = r.next || "/login/"; }, 600); return; }
        show(rm, r.error || "Couldn't save your password.");
      });
    });
  }

  var act = $("#activity");
  if (act) {
    var sel = $("#act-slug"), body = $("#act-table tbody"), am = $("#act-msg");
    function load() {
      fetch(API + "?action=activity&slug=" + encodeURIComponent(sel.value), { credentials: "same-origin" }).then(function (r) { return r.json(); }).then(function (r) {
        body.textContent = "";
        if (!r.ok) { show(am, r.error === "owner only" ? "This page is only for Michael." : (r.error || "Couldn't load.")); return; }
        show(am, r.people.length ? "" : "Nobody has signed in yet.", "ok");
        r.people.forEach(function (p) {
          var tr = document.createElement("tr");
          var seen = Object.keys(p.seen || {}).map(function (k) { return k + ": " + when(p.seen[k]); }).join(" · ") || "—";
          [p.name || p.email, p.role + (p.disabled ? " (disabled)" : ""), when(p.last_signin), String(p.signin_count), seen].forEach(function (v, i) {
            var td = document.createElement("td"); td.textContent = v; td.style.padding = "8px 6px"; td.style.borderTop = "1px solid #26262f"; if (i === 3) td.style.textAlign = "right"; tr.appendChild(td);
          });
          body.appendChild(tr);
        });
      }).catch(function () { show(am, "Couldn't load. Check your connection."); });
    }
    sel.addEventListener("change", load);
    // Ask who is signed in first, so a visitor who isn't the owner gets a plain message and no red 403 in the console (Deming n4).
    fetch(API + "?action=me", { credentials: "same-origin" }).then(function (r) { return r.json(); }).then(function (m) {
      function hideAll() { sel.parentNode.hidden = true; $("#act-table").parentNode.hidden = true; }
      if (!m || !m.ok) { hideAll(); show(am, "Sign in as the owner to see this page."); return; }
      if (m.role !== "admin") { hideAll(); show(am, "This page is only for Michael."); return; }
      load();
    }).catch(function () { show(am, "Couldn't load. Check your connection."); });
  }
})();
