/* Service Agreement Proposal loader (2026-12-05; 2026-12-12: opens as a tab-less #proposal panel from a staff-only
   link in Active Projects, standard portal format).
   This file holds no proposal copy, prices or staff tools. It asks /api/proposal (with the portal review code)
   whether this visitor may see the proposal. Visitors without access, and the client while the hide flag is
   off, get nothing: no tab is added. Owner/staff responses also carry the internal comment module. */
(function () {
  "use strict";
  var SITE = "aharrison", KEY = "aa_review:" + SITE;
  var q = new URLSearchParams(location.search), given = q.get("review");
  var code = given && /^[a-f0-9]{32}$/i.test(given) ? given.toLowerCase() : null;
  if (!code) { try { code = localStorage.getItem(KEY); } catch (e) {} }
  var API = "/api/proposal?site=" + SITE;
  function hdr(extra) { var h = extra || {}; if (code) h["X-Review-Code"] = code; return h; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function money(n) { return "$" + Number(n).toLocaleString("en-US"); }
  function para(p, block) {
    var e = el("p"); if (block) e.setAttribute("data-block", block);
    var t = String(p.text || ""), lead = p.lead || "";
    if (lead && t.indexOf(lead) === 0) { e.appendChild(el("strong", null, lead)); t = t.slice(lead.length); }
    t.split("\n").forEach(function (line, i) { if (i) e.appendChild(document.createElement("br")); e.appendChild(document.createTextNode(line)); });
    return e;
  }

  var state = { content: null, me: null, picked: {}, saved: null, saving: 0 };

  function render(root) {
    var C = state.content, me = state.me;
    root.innerHTML = "";
    var wrap = el("div", "wrap sap");
    root.appendChild(wrap);

    var head = el("header", "sap-head"); head.setAttribute("data-block", "header");
    head.appendChild(el("div", "eyebrow", C.header.eyebrow));
    var h = el("h1", "sap-title", C.header.title); h.id = "sap-title"; h.tabIndex = -1; head.appendChild(h);
    var meta = el("dl", "sap-meta");
    [["Prepared for", C.header.preparedFor], ["Prepared by", C.header.preparedBy], ["Agreement Date", C.header.agreementDate.replace(/^Agreement Date:\s*/, "")], ["Website", C.header.site]].forEach(function (r) {
      var d = el("div"); d.appendChild(el("dt", null, r[0])); d.appendChild(el("dd", null, r[1])); meta.appendChild(d);
    });
    head.appendChild(meta);
    wrap.appendChild(head);

    var ov = el("section", "sap-sec sap-overview"); ov.setAttribute("aria-labelledby", "sap-ov-h"); ov.setAttribute("data-block", "overview");
    var oh = el("h2", "sap-h2", "Overview"); oh.id = "sap-ov-h"; ov.appendChild(oh);
    C.overview.paragraphs.forEach(function (p, i) { ov.appendChild(para(p, "overview:" + (i + 1))); });
    wrap.appendChild(ov);

    var opts = el("section", "sap-sec sap-options"); opts.setAttribute("aria-labelledby", "sap-opt-h");
    var opth = el("h2", "sap-h2", "Your options"); opth.id = "sap-opt-h"; opts.appendChild(opth);
    var layout = el("div", "sap-layout"); opts.appendChild(layout);
    var groups = el("div", "sap-groups"); layout.appendChild(groups);
    C.groups.forEach(function (g) {
      var letter = g.heading.charAt(0);
      var gs = el("div", "sap-group"); gs.setAttribute("role", "group"); gs.setAttribute("aria-labelledby", "sap-g-" + letter);
      var gh = el("h3", "sap-group-h", g.heading); gh.id = "sap-g-" + letter; gh.setAttribute("data-block", "group:" + letter); gs.appendChild(gh);
      if (g.subtitle) { var gp = el("p", "sap-group-sub", g.subtitle); gp.setAttribute("data-block", "group:" + letter + ":subtitle"); gs.appendChild(gp); }
      var lastSub = null;
      g.items.forEach(function (it) {
        if (it.subgroup && it.subgroup !== lastSub) { lastSub = it.subgroup; gs.appendChild(el("h4", "sap-subgroup", it.subgroup)); }
        gs.appendChild(card(it));
      });
      groups.appendChild(gs);
    });
    if (C.closing && C.closing.length) { var cl = el("div", "sap-closing"); cl.setAttribute("data-block", "closing"); C.closing.forEach(function (p) { cl.appendChild(para(p)); }); groups.appendChild(cl); }
    layout.appendChild(totalsBox());
    wrap.appendChild(opts);

    var ts = el("section", "sap-sec sap-terms"); ts.setAttribute("aria-labelledby", "sap-terms-h");
    var th = el("h2", "sap-h2", C.terms.heading); th.id = "sap-terms-h"; ts.appendChild(th);
    C.terms.sections.concat([C.terms.signing]).forEach(function (s, si) {
      var sec = el("div", "sap-term"); sec.setAttribute("data-block", "terms:" + (si + 2));
      sec.appendChild(el("h3", "sap-term-h", s.heading));
      s.paragraphs.forEach(function (p) { sec.appendChild(para(p)); });
      ts.appendChild(sec);
    });
    wrap.appendChild(ts);

    var dl = el("section", "sap-sec sap-downloads"); dl.setAttribute("aria-labelledby", "sap-dl-h"); dl.setAttribute("data-block", "downloads");
    var dh = el("h2", "sap-h2", C.downloads.heading); dh.id = "sap-dl-h"; dl.appendChild(dh);
    var row = el("div", "sap-dl-row");
    C.downloads.files.forEach(function (f) {
      var b = el("button", "sap-btn", f.label); b.type = "button";
      b.addEventListener("click", function () { download(f, b); });
      row.appendChild(b);
    });
    dl.appendChild(row); wrap.appendChild(dl);

    var qs = el("section", "sap-sec sap-questions"); qs.setAttribute("aria-labelledby", "sap-q-h"); qs.setAttribute("data-block", "questions");
    var qh = el("h2", "sap-h2", C.questions.heading); qh.id = "sap-q-h"; qs.appendChild(qh);
    qs.appendChild(el("p", null, C.questions.text));
    var qb = el("button", "sap-btn sap-btn-gold", C.questions.button); qb.type = "button";
    qb.addEventListener("click", function () {
      var R = window.AAReview;
      if (R && R.box && R.setBoxOpen) { R.setBoxOpen(true); R.box.scrollIntoView({ behavior: "smooth", block: "center" }); var ta = R.box.querySelector("textarea"); if (ta) setTimeout(function () { ta.focus(); }, 300); }
      else location.href = "mailto:michael@avataragency.ai?subject=" + encodeURIComponent("Question about the Tales of Lady Belle proposal");
    });
    qs.appendChild(qb); wrap.appendChild(qs);
    updateTotals();
  }

  function card(it) {
    var c = el("article", "sap-card"); c.id = "sap-" + it.code; c.setAttribute("data-code", it.code);
    var top = el("div", "sap-card-top");
    var cbw = el("div", "sap-check");
    var cb = el("input"); cb.type = "checkbox"; cb.id = "sap-cb-" + it.code; cb.value = it.code;
    cb.checked = !!state.picked[it.code];
    cb.setAttribute("aria-describedby", "sap-price-" + it.code);
    cb.addEventListener("change", function () { state.picked[it.code] = cb.checked; c.classList.toggle("is-picked", cb.checked); updateTotals(); save(); });
    var lab = el("label", "sap-card-h"); lab.htmlFor = cb.id; lab.setAttribute("data-block", it.code + ":heading");
    lab.appendChild(el("span", "sap-code", it.code)); lab.appendChild(el("span", "sap-dash", " — ")); lab.appendChild(el("span", "sap-name", it.heading.replace(/^[A-F]\d+ — /, "")));
    cbw.appendChild(cb); top.appendChild(cbw); top.appendChild(lab);
    var price = el("div", "sap-price"); price.id = "sap-price-" + it.code; price.setAttribute("data-block", it.code + ":price");
    price.appendChild(el("span", "sap-amt", it.priceText));
    if (it.priceNote) price.appendChild(el("span", "sap-pnote", it.priceNote));
    top.appendChild(price);
    c.appendChild(top);
    c.classList.toggle("is-picked", cb.checked);
    var desc = el("div", "sap-desc"); desc.setAttribute("data-block", it.code + ":description");
    var ps = it.paragraphs || [], SHOW = 1;
    ps.forEach(function (p, i) { var pe = para(p); if (i >= SHOW) { pe.hidden = true; pe.className = "sap-more"; } desc.appendChild(pe); });
    c.appendChild(desc);
    if (ps.length > SHOW) {
      var mb = el("button", "sap-readmore", "Read more"); mb.type = "button"; mb.setAttribute("aria-expanded", "false");
      var mid = "sap-desc-" + it.code; desc.id = mid; mb.setAttribute("aria-controls", mid);
      mb.addEventListener("click", function () {
        var open = mb.getAttribute("aria-expanded") !== "true";
        mb.setAttribute("aria-expanded", open ? "true" : "false"); mb.textContent = open ? "Show less" : "Read more";
        desc.querySelectorAll(".sap-more").forEach(function (x) { x.hidden = !open; });
      });
      c.appendChild(mb);
    }
    return c;
  }

  function totalsBox() {
    var T = state.content.totals;
    var box = el("aside", "sap-totals"); box.setAttribute("aria-labelledby", "sap-tot-h"); box.setAttribute("data-block", "totals");
    var h = el("h3", "sap-tot-h", T.label); h.id = "sap-tot-h"; box.appendChild(h);
    var amt = el("div", "sap-tot-amt"); amt.id = "sap-tot-amt"; amt.setAttribute("aria-live", "polite"); box.appendChild(amt);
    var cnt = el("div", "sap-tot-count"); cnt.id = "sap-tot-count"; box.appendChild(cnt);
    var mon = el("div", "sap-tot-list"); mon.id = "sap-tot-monthly"; box.appendChild(mon);
    var sep = el("div", "sap-tot-list"); sep.id = "sap-tot-separate"; box.appendChild(sep);
    box.appendChild(el("p", "sap-tot-note", T.note));
    var st = el("p", "sap-save"); st.id = "sap-save"; st.setAttribute("role", "status"); box.appendChild(st);
    return box;
  }

  function items() { var a = []; state.content.groups.forEach(function (g) { g.items.forEach(function (it) { a.push(it); }); }); return a; }
  function updateTotals() {
    var T = state.content.totals, sum = 0, n = 0, monthly = [], separate = [];
    items().forEach(function (it) {
      if (!state.picked[it.code]) return;
      n++;
      var p = it.pricing || {};
      if (p.type === "one-time" && typeof p.amount === "number") sum += p.amount;
      else if (p.type === "monthly") monthly.push(it);
      else separate.push(it);
    });
    var amt = document.getElementById("sap-tot-amt"); if (!amt) return;
    amt.textContent = money(sum);
    document.getElementById("sap-tot-count").textContent = n === 1 ? "1 item selected" : n + " items selected";
    function list(id, title, arr, fmt) {
      var box = document.getElementById(id); box.innerHTML = "";
      if (!arr.length) { box.hidden = true; return; }
      box.hidden = false; box.appendChild(el("div", "sap-tot-sub", title));
      var ul = el("ul"); arr.forEach(function (it) { ul.appendChild(el("li", null, it.code + " · " + fmt(it))); }); box.appendChild(ul);
    }
    list("sap-tot-monthly", T.monthlyLabel, monthly, function (it) { return it.priceText; });
    list("sap-tot-separate", T.separateLabel, separate, function () { return T.separateLabel.toLowerCase(); });
  }

  var saveTimer = 0;
  function save() {
    var st = document.getElementById("sap-save");
    if (state.me.staff) { if (st) st.textContent = "Staff view: your ticks here are not saved."; return; }
    clearTimeout(saveTimer);
    if (st) st.textContent = "Saving…";
    saveTimer = setTimeout(function () {
      var picked = Object.keys(state.picked).filter(function (k) { return state.picked[k]; });
      fetch(API, { method: "POST", credentials: "same-origin", headers: hdr({ "Content-Type": "application/json" }), body: JSON.stringify({ action: "select", items: picked }) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || r.status); return j; }); })
        .then(function () { if (st) st.textContent = "Your selections are saved."; })
        .catch(function () { if (st) st.textContent = "Could not save just now. Please try again."; });
    }, 400);
  }

  function download(f, btn) {
    var old = btn.textContent; btn.disabled = true; btn.textContent = "Preparing…";
    fetch(API + "&file=" + encodeURIComponent(f.key), { credentials: "same-origin", headers: hdr() })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.blob(); })
      .then(function (b) { var u = URL.createObjectURL(b), a = el("a"); a.href = u; a.download = f.filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); })
      .catch(function () { alert("The file could not be downloaded just now."); })
      .then(function () { btn.disabled = false; btn.textContent = old; });
  }

  function addTab(label) {
    var bar = document.querySelector(".tabs[role=tablist]"), panel = document.getElementById("panel-proposal");
    if (!bar || !panel || document.getElementById("tab-proposal")) return;
    var t = el("a", "tab", label); t.id = "tab-proposal"; t.href = "#proposal";
    t.setAttribute("role", "tab"); t.setAttribute("aria-controls", "panel-proposal"); t.setAttribute("aria-selected", "false"); t.tabIndex = -1;
    bar.appendChild(t);
    panel.setAttribute("aria-labelledby", "tab-proposal");
    if (window.aaHarrisonRegisterTab) window.aaHarrisonRegisterTab(t);
  }

  function boot(j) {
    state.content = j.content; state.me = j.me; state.saved = j.selections || { items: [] };
    (state.saved.items || []).forEach(function (c) { state.picked[c] = true; });
    var root = document.getElementById("proposal-root") || document.getElementById("panel-proposal");
    if (!root) return;
    render(root);
    if (j.me.staff) {
      var st = document.getElementById("sap-save");
      if (st) st.textContent = "Staff view: shows the client's saved selections" + (state.saved.updatedAt ? " (last saved " + new Date(state.saved.updatedAt).toLocaleString() + ")" : " (none saved yet)") + ". Your ticks here are not saved.";
    }
    if (j.staffModule) { try { new Function("P", j.staffModule)({ root: root, code: code, me: j.me, site: SITE, visibleToClient: j.visibleToClient, hdr: hdr, el: el }); } catch (e) { console.log("proposal staff tools: " + e.message); } }
    if (document.getElementById("staff-proposal")) {
      document.getElementById("staff-proposal").hidden = false;
      if (location.hash === "#proposal" && window.aaHarrisonApplyTabs) window.aaHarrisonApplyTabs("proposal", true);
    } else addTab(j.content.tabLabel);
  }

  function start() {
    // No portal code is fine: the server also accepts a client-login admin session (Michael). Otherwise 401, and nothing shows.
    fetch(API, { credentials: "same-origin", headers: hdr() })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(boot)
      .catch(function () { /* no access, or hidden from this visitor: show nothing */ });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
