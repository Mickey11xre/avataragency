/**
 * AvatarAgency review layer v3: numbered comment pins on a client site preview, with a phone layout.
 * v3 (2026-11-28) = review.js v2 + a mobile layer under 720 px: one small comment button instead of the bar, a bottom
 * sheet menu, a slim "tap where it goes" banner, a draggable draft pin lifted above the finger, thread and compose as
 * bottom sheets that keep the pin in view above the keyboard, prev/next between pins, and a hide-pins switch.
 * Desktop behaves exactly like review.js. Use this file for projects from 2026-11-28 on; older sites keep review.js.
 *
 * Included by a site's page shell as  <script src="/clients/_review/review-v3.js" data-site="<slug>" defer></script>
 * plus <link rel="stylesheet" href="/clients/_review/review-v3.css">.
 * Inert for every visitor until the page is opened once with ?review=<code> (a reviewer link); the code is then kept in
 * localStorage and the layer appears on every page of that site. Server: /api/review-pins (functions/api/review-pins.js).
 *
 * The reviewer clicks Add comment, taps a spot on the page, types a note. Pins anchor to the element under the tap
 * (CSS path + offset inside it) with a page-coordinate fallback, so they follow the layout on any screen size.
 * Send to Michael stamps a round on the unsent notes and emails a digest. The owner replies and resolves.
 */
(function () {
  "use strict";
  var S = document.currentScript, SITE = S && S.dataset.site;
  if (!SITE) return;
  var API = (S.dataset.api || "/api/review-pins") + "?site=" + encodeURIComponent(SITE);
  var KEY = "aa_review:" + SITE;

  var q = new URLSearchParams(location.search), given = q.get("review");
  if (given && /^[a-f0-9]{32}$/i.test(given)) {
    try { localStorage.setItem(KEY, given.toLowerCase()); } catch (e) {}
    q.delete("review");
    history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash);
  }
  var code = null; try { code = localStorage.getItem(KEY); } catch (e) {}
  if (!code) return;

  // ---- state ----
  var me = null, site = null, comments = [], rounds = [], lastSeen = null, newIds = [], panelMode = "all", openId = null, composing = null, pinMode = false, panelOpen = false, hidden = false;
  var root, bar, layer, pop, panel, cap, toastEl, raf = 0, pinEls = {};
  var isMobile = function () { return innerWidth < 720; };
  // mobile layer state
  var fab, banner, sheet, scrim, draftPin, pinsOff = false, LIFT = 44;

  // ---- helpers ----
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function when(iso) { try { return new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); } catch (e) { return ""; } }
  function api(body) {
    var o = { method: body ? "POST" : "GET", headers: { "X-Review-Code": code } };
    if (body) { o.headers["Content-Type"] = "application/json"; o.body = JSON.stringify(body); }
    return fetch(API, o).then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.ok) throw new Error(j.error || r.status); return j; }); });
  }
  function toast(msg, ms) {
    if (!toastEl) { toastEl = el("div", "aa-rv aa-rv-toast"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("on");
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove("on"); }, ms || 2600);
  }
  function pagePath() {
    var base = (site && site.base) || document.body.dataset.root || "";
    var p = location.pathname;
    if (base && p.indexOf(base) === 0) p = p.slice(base.length);
    if (!p) p = "/";
    if (p.slice(-1) !== "/") p += "/";
    return p.replace(/\/index\.html\/$/, "/");
  }
  function byId(id) { for (var i = 0; i < comments.length; i++) if (comments[i].id === id) return comments[i]; return null; }
  function mine(c) { return me && c.by === me.name && c.role === me.role; }
  function unsentMine() { return comments.filter(function (c) { return c.round === null && mine(c); }); }
  function onThisPage(c) { return c.page === pagePath(); }
  // The site version the reviewer is looking at: data-ver on this script, else the ?v= on the site's own stylesheet.
  function siteVer() {
    if (S.dataset.ver) return S.dataset.ver;
    var links = document.querySelectorAll('link[rel="stylesheet"][href*="?v="]');
    for (var i = 0; i < links.length; i++) { var h = links[i].getAttribute("href"); if (h.indexOf("/_review/") < 0) { var m = /[?&]v=([\w.\-]+)/.exec(h); if (m) return m[1]; } }
    return null;
  }
  var STATUS = { open: "Open", resolved: "Done", confirmed: "Confirmed" };
  // What changed since this reviewer last looked: things OTHER people did (a fix, a reply, a confirm or a reopen).
  function lastNews(c) {
    var t = "", note = "";
    var later = function (at, what) { if (at && (!lastSeen || at > lastSeen) && at > t) { t = at; note = what; } };
    (c.replies || []).forEach(function (r) { if (!(me && r.by === me.name && r.role === me.role)) later(r.at, r.kind === "fix" ? "Changed" + (r.ver ? " in V " + r.ver : "") + ": " + r.text : r.by + " replied: " + r.text); });
    if (me.role !== "owner") later(c.status === "resolved" ? c.resolvedAt : null, "Marked done" + (c.fixedIn ? " in V " + c.fixedIn : ""));
    if (c.confirmedBy && c.confirmedBy !== me.name) later(c.confirmedAt, c.confirmedBy + " confirmed it");
    if (c.reopenedBy && c.reopenedBy !== me.name) later(c.reopenedAt, c.reopenedBy + " reopened it");
    return t ? { at: t, note: note } : null;
  }
  function computeNew() { newIds = comments.filter(function (c) { return !!lastNews(c); }).map(function (c) { return c.id; }); }

  // ---- anchors ----
  function cssPath(e) {
    var parts = [];
    while (e && e.nodeType === 1 && e !== document.body && parts.length < 10) {
      if (e.id && /^[A-Za-z][\w-]*$/.test(e.id)) { parts.unshift("#" + e.id); return parts.join(">"); }
      var tag = e.tagName.toLowerCase(), i = 1, s = e;
      while ((s = s.previousElementSibling)) if (s.tagName === e.tagName) i++;
      parts.unshift(tag + ":nth-of-type(" + i + ")");
      e = e.parentElement;
    }
    return "body>" + parts.join(">");
  }
  function snippetOf(e) {
    var t = (e.getAttribute && (e.getAttribute("alt") || e.getAttribute("aria-label"))) || "";
    if (!t) t = (e.innerText || e.textContent || "").replace(/\s+/g, " ").trim();
    if (!t) t = e.tagName === "IMG" ? "image" : e.tagName === "VIDEO" ? "video" : e.tagName.toLowerCase();
    return t.slice(0, 80);
  }
  function targetAt(x, y) {
    var list = document.elementsFromPoint(x, y);
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      if (e.closest && e.closest(".aa-rv")) continue;
      if (e === document.documentElement || e === document.body) continue;
      return e;
    }
    return document.body;
  }
  function makeAnchor(x, y) {
    var t = targetAt(x, y), r = t.getBoundingClientRect();
    var ox = r.width ? (x - r.left) / r.width : 0.5, oy = r.height ? (y - r.top) / r.height : 0.5;
    return { sel: cssPath(t), ox: Math.min(1, Math.max(0, ox)), oy: Math.min(1, Math.max(0, oy)),
      px: x / document.documentElement.clientWidth, py: y + scrollY, snippet: snippetOf(t) };
  }
  function resolvePos(a) {
    if (!a) return null;
    var e = null;
    try { e = a.sel ? document.querySelector(a.sel) : null; } catch (err) {}
    if (e) {
      var r = e.getBoundingClientRect();
      if (r.width > 0 || r.height > 0) return { x: r.left + a.ox * r.width, y: r.top + a.oy * r.height, ok: true };
      return null;
    }
    return { x: a.px * document.documentElement.clientWidth, y: a.py - scrollY, ok: false };
  }

  // ---- pins ----
  function renderPins() {
    var seen = {};
    comments.forEach(function (c) {
      if (!onThisPage(c) || !c.anchor) return;
      seen[c.id] = 1;
      var p = pinEls[c.id];
      if (!p) {
        p = el("button", "aa-rv aa-rv-pin"); p.type = "button"; p.dataset.id = c.id;
        p.addEventListener("click", function (ev) { ev.stopPropagation(); openPin(c.id); });
        layer.appendChild(p); pinEls[c.id] = p;
      }
      p.textContent = c.n; p.title = c.text.slice(0, 120);
      p.classList.toggle("done", c.status === "resolved");
      p.classList.toggle("confirmed", c.status === "confirmed");
      p.classList.toggle("unsent", c.round === null);
      p.classList.toggle("active", c.id === openId);
    });
    Object.keys(pinEls).forEach(function (id) { if (!seen[id]) { pinEls[id].remove(); delete pinEls[id]; } });
  }
  function tick() {
    for (var id in pinEls) {
      var c = byId(id), p = pinEls[id]; if (!c) continue;
      var pos = resolvePos(c.anchor);
      if (!pos) { p.style.display = "none"; continue; }
      p.style.display = ""; p.classList.toggle("moved", !pos.ok && !!c.anchor.sel); p.style.transform = "translate(" + Math.round(pos.x) + "px," + Math.round(pos.y) + "px)";
      if (id === openId && pop && !isMobile()) placePop(pos);
    }
    if (composing && composing.anchor && pop && !isMobile()) { var cp = resolvePos(composing.anchor); if (cp) placePop(cp); }
    if (draftPin && composing && composing.anchor && !draftPin._drag) { var dp = resolvePos(composing.anchor); if (dp) draftPin.style.transform = "translate(" + Math.round(dp.x) + "px," + Math.round(dp.y) + "px)"; }
    raf = requestAnimationFrame(tick);
  }
  function placePop(pos) {
    var w = pop.offsetWidth, h = pop.offsetHeight, x = pos.x + 20, y = pos.y - 12;
    if (x + w > innerWidth - 10) x = pos.x - w - 20;
    if (x < 10) x = 10;
    if (y + h > innerHeight - 10) y = innerHeight - h - 10;
    if (y < 10) y = 10;
    pop.style.transform = "translate(" + Math.round(x) + "px," + Math.round(y) + "px)";
  }

  // ---- popover (thread / compose) ----
  function closePop() { if (pop) { pop.remove(); pop = null; } if (draftPin) { draftPin.remove(); draftPin = null; } openId = null; composing = null; renderPins(); syncFab(); }
  function openPin(id) {
    var c = byId(id); if (!c) return;
    closePop(); openId = id; renderPins();
    pop = el("div", "aa-rv aa-rv-pop");
    var owner = me.role === "owner", canEdit = owner || (mine(c) && c.round === null), done = c.status === "resolved", confirmed = c.status === "confirmed";
    var pos0 = resolvePos(c.anchor), moved = !!(c.anchor && pos0 && !pos0.ok && c.anchor.sel);
    var stateBtns = owner
      ? (c.status === "open" ? '<button type="button" class="aa-rv-b" data-act="done">Mark done</button>' : '<button type="button" class="aa-rv-b" data-act="reopen">Reopen</button>')
      : (done ? '<button type="button" class="aa-rv-b ok" data-act="confirm">Confirm, looks good</button><button type="button" class="aa-rv-b" data-act="reopen">Reopen</button>'
        : confirmed ? '<button type="button" class="aa-rv-b" data-act="reopen">Reopen</button>' : "");
    pop.innerHTML =
      '<div class="aa-rv-ph"><span class="aa-rv-n">' + c.n + '</span><span class="aa-rv-meta">' + esc(c.by) + ' · ' + when(c.at) +
      (c.round ? ' · sent round ' + c.round : ' · <em>not sent yet</em>') + (c.ver ? ' · on V ' + esc(c.ver) : "") + '</span><span class="aa-rv-st ' + c.status + '">' + (STATUS[c.status] || c.status) + (done && c.fixedIn ? " · V " + esc(c.fixedIn) : "") + '</span><button type="button" class="aa-rv-x" data-act="close" aria-label="Close">&times;</button></div>' +
      (c.anchor && c.anchor.snippet ? '<div class="aa-rv-near">near “' + esc(c.anchor.snippet) + '”</div>' : (c.source === "box" ? '<div class="aa-rv-near">page comment</div>' : "")) +
      (moved ? '<div class="aa-rv-moved">This part of the page has changed since the comment was made, so the pin sits at its saved position.</div>' : "") +
      '<div class="aa-rv-text" data-text>' + esc(c.text) + '</div>' +
      '<div class="aa-rv-replies">' + c.replies.map(function (r) { return '<div class="aa-rv-reply' + (r.kind === "fix" ? " fix" : "") + '"><b>' + (r.kind === "fix" ? "What changed" + (r.ver ? " · V " + esc(r.ver) : "") : esc(r.by)) + '</b> <span>' + when(r.at) + '</span><div>' + esc(r.text) + '</div></div>'; }).join("") +
      (confirmed ? '<div class="aa-rv-reply ok"><b>' + esc(c.confirmedBy || "") + ' confirmed</b> <span>' + when(c.confirmedAt) + '</span></div>' : "") + '</div>' +
      '<div data-donebox hidden><textarea class="aa-rv-ta" data-note placeholder="What changed? (Greg sees this)" rows="3"></textarea>' +
      '<div class="aa-rv-acts"><button type="button" class="aa-rv-b gold" data-act="savedone">Save as done' + (siteVer() ? " in V " + esc(siteVer()) : "") + '</button><button type="button" class="aa-rv-b" data-act="canceldone">Cancel</button></div></div>' +
      '<div data-main><textarea class="aa-rv-ta" data-reply placeholder="Reply…" rows="2"></textarea>' +
      '<div class="aa-rv-acts"><button type="button" class="aa-rv-b gold" data-act="reply">Reply</button>' + stateBtns +
      (canEdit ? '<button type="button" class="aa-rv-b" data-act="edit">Edit</button><button type="button" class="aa-rv-b danger" data-act="delete">Delete</button>' : "") + '</div></div>';
    pop.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-act]"); if (!b) return;
      var act = b.dataset.act;
      if (act === "close") return closePop();
      if (act === "reply") { var t = pop.querySelector("[data-reply]").value.trim(); if (!t) return; b.disabled = true; return api({ action: "reply", id: c.id, text: t }).then(function (j) { replace(j.comment); openPin(c.id); toast("Reply saved"); }).catch(fail(b)); }
      if (act === "done") { pop.querySelector("[data-main]").hidden = true; pop.querySelector("[data-donebox]").hidden = false; pop.querySelector("[data-note]").focus(); return; }
      if (act === "canceldone") return openPin(c.id);
      if (act === "savedone") { b.disabled = true; return api({ action: "resolve", id: c.id, note: pop.querySelector("[data-note]").value.trim(), ver: siteVer() }).then(function (j) { replace(j.comment); openPin(c.id); toast("Marked done"); }).catch(fail(b)); }
      if (act === "confirm" || act === "reopen") { b.disabled = true; return api({ action: act, id: c.id }).then(function (j) { replace(j.comment); computeNew(); renderAll(); openPin(c.id); toast(act === "confirm" ? "Confirmed. Thank you." : "Reopened"); }).catch(fail(b)); }
      if (act === "delete") { if (!confirm("Delete comment #" + c.n + "?")) return; b.disabled = true; return api({ action: "delete", id: c.id }).then(function () { comments = comments.filter(function (x) { return x.id !== c.id; }); closePop(); renderAll(); toast("Deleted"); }).catch(fail(b)); }
      if (act === "edit") {
        var box = pop.querySelector("[data-text]"); box.innerHTML = '<textarea class="aa-rv-ta" rows="4">' + esc(c.text) + '</textarea><div class="aa-rv-acts"><button type="button" class="aa-rv-b gold" data-act="save">Save</button><button type="button" class="aa-rv-b" data-act="cancel">Cancel</button></div>'; box.querySelector("textarea").focus(); return;
      }
      if (act === "cancel") return openPin(c.id);
      if (act === "save") { var nt = pop.querySelector("[data-text] textarea").value.trim(); if (!nt) return; b.disabled = true; return api({ action: "edit", id: c.id, text: nt }).then(function (j) { replace(j.comment); openPin(c.id); toast("Saved"); }).catch(fail(b)); }
    });
    root.appendChild(pop);
    if (c.anchor) { var pos = resolvePos(c.anchor); if (pos && !isMobile()) placePop(pos); }
    else pop.classList.add("is-page-comment");
    if (isMobile()) {
      mobileSheet(pop);
      var seq = pagePins(), k = seq.indexOf(c);
      if (seq.length > 1 && k >= 0) {
        var nav = el("div", "aa-rv-nav");
        nav.innerHTML = '<button type="button" class="aa-rv-b" data-step="-1" aria-label="Previous comment">&lsaquo;</button><button type="button" class="aa-rv-b" data-step="1" aria-label="Next comment">&rsaquo;</button>';
        nav.addEventListener("click", function (ev) { var s = ev.target.closest("[data-step]"); if (!s) return; var nx = seq[(k + +s.dataset.step + seq.length) % seq.length]; goTo(nx); });
        var ph = pop.querySelector(".aa-rv-ph"); ph.insertBefore(nav, ph.querySelector(".aa-rv-x"));
      }
      if (c.anchor) keepInView(c.anchor);
    }
  }
  // Pins on this page in number order (prev/next on phones).
  function pagePins() { return comments.filter(function (x) { return onThisPage(x) && x.anchor; }).sort(function (a, b) { return a.n - b.n; }); }
  function compose(anchor) {
    closePop(); composing = { anchor: anchor };
    pop = el("div", "aa-rv aa-rv-pop");
    pop.innerHTML = '<div class="aa-rv-ph"><span class="aa-rv-n">+</span><span class="aa-rv-meta" data-near>New comment' + (anchor.snippet ? ' · near “' + esc(anchor.snippet) + '”' : "") + '</span><button type="button" class="aa-rv-x" data-act="close" aria-label="Close">&times;</button></div>' +
      (isMobile() ? '<p class="aa-rv-hint">Hold and drag the pin to move it.</p>' : "") +
      '<textarea class="aa-rv-ta" data-new rows="' + (isMobile() ? 3 : 4) + '" placeholder="What should change here?"></textarea>' +
      '<div class="aa-rv-acts"><button type="button" class="aa-rv-b gold" data-act="save">Save comment</button><button type="button" class="aa-rv-b" data-act="close">Cancel</button></div>';
    pop.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-act]"); if (!b) return;
      if (b.dataset.act === "close") return closePop();
      if (b.dataset.act === "save") {
        var t = pop.querySelector("[data-new]").value.trim(); if (!t) return; b.disabled = true;
        api({ action: "add", page: pagePath(), title: document.title.replace(/\s+[|·–-]\s+.*$/, "").slice(0, 120), anchor: (composing && composing.anchor) || anchor, text: t, ver: siteVer() })
          .then(function (j) { comments.push(j.comment); closePop(); renderAll(); toast("Comment #" + j.comment.n + " saved." + (me.role === "owner" ? "" : " Add more, then Send to Michael.")); })
          .catch(fail(b));
      }
    });
    root.appendChild(pop);
    var pos = resolvePos(anchor); if (pos && !isMobile()) placePop(pos);
    if (isMobile()) { mobileSheet(pop); makeDraftPin(); keepInView(anchor); }
    if (isMobile()) pop.querySelector("textarea").focus({ preventScroll: true }); else pop.querySelector("textarea").focus();
  }

  // ---- mobile layer (under 720 px) ----
  // A sheet's bottom follows the on-screen keyboard (visualViewport), so the text box and the pin stay visible.
  function kbInset() {
    var vv = window.visualViewport; if (!vv || !root) return;
    var kb = Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop));
    root.style.setProperty("--aa-kb", kb + "px");
  }
  // Scroll so a pin sits in the top third, above any sheet.
  function keepInView(anchor) {
    var p = resolvePos(anchor); if (!p) return;
    var lo = 64, hi = innerHeight * 0.42;
    if (p.y < lo || p.y > hi) scrollTo({ top: Math.max(0, scrollY + p.y - innerHeight * 0.28), behavior: "smooth" });
  }
  // Grab handle + swipe down to close on any bottom sheet.
  function mobileSheet(node, onClose) {
    node.classList.add("is-sheet");
    var g = el("button", "aa-rv-grab"); g.type = "button"; g.setAttribute("aria-label", "Close"); node.insertBefore(g, node.firstChild);
    var y0 = null, dy = 0;
    g.addEventListener("click", function () { (onClose || closePop)(); });
    node.addEventListener("touchstart", function (ev) { if (!ev.target.closest(".aa-rv-grab, .aa-rv-ph, .aa-rv-mhead")) return; y0 = ev.touches[0].clientY; dy = 0; node.style.transition = "none"; }, { passive: true });
    node.addEventListener("touchmove", function (ev) { if (y0 === null) return; dy = Math.max(0, ev.touches[0].clientY - y0); node.style.translate = "0 " + dy + "px"; }, { passive: true });
    node.addEventListener("touchend", function () { if (y0 === null) return; y0 = null; node.style.transition = ""; node.style.translate = ""; if (dy > 70) (onClose || closePop)(); });
  }
  // The new pin can be dragged; while dragging it rides LIFT px above the finger so the finger never hides it.
  function makeDraftPin() {
    draftPin = el("button", "aa-rv aa-rv-pin draft"); draftPin.type = "button"; draftPin.textContent = "+"; draftPin.setAttribute("aria-label", "New comment pin, drag to move");
    layer.appendChild(draftPin);
    var at = function (ev) { return { x: ev.clientX, y: Math.max(8, ev.clientY - LIFT) }; };
    draftPin.addEventListener("pointerdown", function (ev) {
      ev.preventDefault(); draftPin.setPointerCapture(ev.pointerId); draftPin._drag = true; draftPin.classList.add("lift");
      var a = document.activeElement; if (a && a.blur && a.tagName === "TEXTAREA") a.blur();
      var p = at(ev); draftPin.style.transform = "translate(" + p.x + "px," + p.y + "px)";
    });
    draftPin.addEventListener("pointermove", function (ev) { if (!draftPin._drag) return; var p = at(ev); draftPin.style.transform = "translate(" + p.x + "px," + p.y + "px)"; });
    var end = function (ev) {
      if (!draftPin || !draftPin._drag) return; draftPin._drag = false; draftPin.classList.remove("lift");
      var p = at(ev); if (!composing) return;
      composing.anchor = makeAnchor(p.x, p.y);
      var m = pop && pop.querySelector("[data-near]"); if (m) m.textContent = "New comment" + (composing.anchor.snippet ? " · near “" + composing.anchor.snippet + "”" : "");
    };
    draftPin.addEventListener("pointerup", end); draftPin.addEventListener("pointercancel", end);
  }
  function syncFab() {
    if (!fab || !me) return;
    var owner = me.role === "owner", n = owner ? comments.filter(function (c) { return c.status === "open"; }).length : unsentMine().length;
    fab.querySelector("u").textContent = n || ""; fab.querySelector("u").hidden = !n;
    fab.classList.toggle("news", newIds.length > 0);
    fab.setAttribute("aria-label", "Review comments" + (n ? ", " + n + (owner ? " open" : " not sent") : ""));
    fab.hidden = !!(pop || sheet || pinMode || panelOpen);
  }
  function closeSheet() { if (sheet) { sheet.remove(); sheet = null; } if (scrim) { scrim.remove(); scrim = null; } syncFab(); }
  function openMenu() {
    closePop(); setPanel(false);
    var owner = me.role === "owner", unsent = unsentMine().length, here = pagePins().length;
    scrim = el("div", "aa-rv aa-rv-scrim"); scrim.addEventListener("click", closeSheet); root.appendChild(scrim);
    sheet = el("div", "aa-rv aa-rv-menu");
    var I = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; };
    sheet.innerHTML =
      '<div class="aa-rv-mhead"><b>Review</b> · ' + esc(me.name) + '</div>' +
      '<button type="button" class="aa-rv-mi" data-m="pin">' + I("M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z M12 11.5a1.8 1.8 0 1 0 0-.01") + 'Pin a comment</button>' +
      '<button type="button" class="aa-rv-mi" data-m="page">' + I("M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h6") + 'Comment on this page</button>' +
      (newIds.length ? '<button type="button" class="aa-rv-mi news" data-m="news">' + I("M12 3v2 M5 12a7 7 0 0 1 14 0v4l2 2H3l2-2z M10 21h4") + 'What’s new<span class="c">' + newIds.length + '</span></button>' : "") +
      '<button type="button" class="aa-rv-mi" data-m="list">' + I("M8 6h12 M8 12h12 M8 18h12 M4 6h.01 M4 12h.01 M4 18h.01") + 'All comments<span class="c">' + comments.length + '</span></button>' +
      (here ? '<button type="button" class="aa-rv-mi" data-m="pins">' + I(pinsOff ? "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5" : "M3 3l18 18 M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8 M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6") + (pinsOff ? "Show pins" : "Hide pins") + '<span class="c">' + here + ' on this page</span></button>' : "") +
      (owner ? '<a class="aa-rv-mi" href="' + API + '&format=text&code=' + code + '" target="_blank" rel="noopener">' + I("M12 4v11 M7 10l5 5 5-5 M5 20h14") + 'Export all comments</a>'
             : '<button type="button" class="aa-rv-mi send" data-m="send"' + (unsent ? "" : " disabled") + '>' + I("M4 12l16-8-6 16-2.5-6.5z M11.5 13.5L20 4") + 'Send to Michael<span class="c">' + (unsent ? unsent + " ready" : comments.length ? "all sent" : "nothing yet") + '</span></button>');
    mobileSheet(sheet, closeSheet);
    sheet.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-m]"); if (!b) return;
      var m = b.dataset.m; closeSheet();
      if (m === "pin") return setPinMode(true);
      if (m === "page") return composePage();
      if (m === "list") return setPanel(true, "all");
      if (m === "news") return setPanel(true, "new");
      if (m === "pins") { pinsOff = !pinsOff; layer.classList.toggle("off", pinsOff); toast(pinsOff ? "Pins hidden" : "Pins shown", 1400); return; }
      if (m === "send") return doSend(null);
    });
    root.appendChild(sheet); syncFab();
  }
  // Phone version of "Request a revision": same API action as the desktop box (it emails Michael at once).
  function composePage() {
    closePop(); composing = { anchor: null };
    pop = el("div", "aa-rv aa-rv-pop");
    pop.innerHTML = '<div class="aa-rv-ph"><span class="aa-rv-n">+</span><span class="aa-rv-meta">Comment on this page</span><button type="button" class="aa-rv-x" data-act="close" aria-label="Close">&times;</button></div>' +
      '<textarea class="aa-rv-ta" data-new rows="4" maxlength="2000" placeholder="What should change on this page?"></textarea>' +
      '<div class="aa-rv-acts"><button type="button" class="aa-rv-b gold" data-act="send">Send</button><button type="button" class="aa-rv-b" data-act="close">Cancel</button></div>' +
      '<p class="aa-rv-hint" style="margin:8px 0 0">Sends this note to Michael and emails him.</p>';
    pop.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-act]"); if (!b) return;
      if (b.dataset.act === "close") return closePop();
      var t = pop.querySelector("[data-new]").value.trim(); if (!t) return pop.querySelector("[data-new]").focus(); b.disabled = true;
      api({ action: "box", page: pagePath(), title: pageTitle(), text: t, ver: siteVer() })
        .then(function (j) { comments.push(j.comment); computeNew(); closePop(); renderAll(); toast(j.emailed ? "Sent. Michael has been emailed your comment (#" + j.comment.n + ")." : "Sent. Your comment (#" + j.comment.n + ") is in the review list.", 4000); })
        .catch(fail(b));
    });
    root.appendChild(pop); mobileSheet(pop); syncFab();
    pop.querySelector("textarea").focus({ preventScroll: true });
  }
  // Hide the comment button while the reader scrolls down; bring it back when they stop or scroll up.
  function watchScroll() {
    var lastY = scrollY, t = 0;
    addEventListener("scroll", function () {
      if (!fab || !isMobile()) return;
      var y = scrollY;
      if (y > lastY + 6) fab.classList.add("away"); else if (y < lastY - 6) fab.classList.remove("away");
      lastY = y; clearTimeout(t); t = setTimeout(function () { fab.classList.remove("away"); }, 700);
    }, { passive: true });
  }
  function fail(b) { return function (e) { if (b) b.disabled = false; toast("Could not save (" + e.message + "). Try again."); }; }
  function replace(c) { for (var i = 0; i < comments.length; i++) if (comments[i].id === c.id) comments[i] = c; }

  // ---- pin mode ----
  function setPinMode(on) {
    pinMode = on; bar.classList.toggle("pinning", on); cap.hidden = !on; document.documentElement.classList.toggle("aa-rv-pinning", on);
    if (banner) banner.hidden = !(on && isMobile());
    if (on && pinsOff) { pinsOff = false; layer.classList.remove("off"); }
    if (on) { closePop(); setPanel(false); if (!isMobile()) toast("Tap the spot you want to comment on", 2200); }
    syncFab();
  }
  function capClick(ev) {
    ev.preventDefault(); ev.stopPropagation();
    var x = ev.clientX, y = ev.clientY;
    cap.hidden = true; var anchor = makeAnchor(x, y); cap.hidden = !pinMode;
    setPinMode(false); compose(anchor);
  }

  // ---- panel (all comments) ----
  function setPanel(on, mode) {
    panelOpen = on; panel.hidden = !on; bar.classList.toggle("listing", on);
    if (on) {
      panelMode = mode || "all";
      if (panelMode === "new") { newView = { base: lastSeen, ids: newIds.slice() }; markSeen(); }
      renderPanel();
    }
    syncFab();
  }
  // Opening What's new stamps "last seen" on the server; the list stays on screen (newView) and the badge clears.
  var newView = { base: null, ids: [] };
  function markSeen() { api({ action: "seen" }).then(function (j) { lastSeen = j.lastSeen; computeNew(); renderBar(); }).catch(function () {}); }
  function renderPanel() {
    var news = panelMode === "new", list = news ? comments.filter(function (c) { return newView.ids.indexOf(c.id) >= 0; }) : comments;
    var groups = {}, order = [];
    list.forEach(function (c) { if (!groups[c.page]) { groups[c.page] = []; order.push(c.page); } groups[c.page].push(c); });
    var open = comments.filter(function (c) { return c.status === "open"; }).length, doneN = comments.filter(function (c) { return c.status === "resolved"; }).length, conf = comments.filter(function (c) { return c.status === "confirmed"; }).length;
    var html = '<div class="aa-rv-pnh"><b>' + (news ? "What’s new" : "Comments") + '</b> <span>' + (news ? list.length + " changed since your last visit" : comments.length + ' total · ' + open + ' open · ' + doneN + ' done · ' + conf + ' confirmed') + '</span><button type="button" class="aa-rv-x" data-close aria-label="Close">&times;</button></div>';
    if (news) html += '<div class="aa-rv-tabs"><button type="button" data-mode="all">All comments</button></div>';
    if (!list.length) html += '<p class="aa-rv-empty">' + (news ? "Nothing new since your last visit." : 'No comments yet. Press <b>Add comment</b>, then tap anything on the page.') + '</p>';
    order.forEach(function (pg) {
      html += '<div class="aa-rv-pg">' + esc(pg === "/" ? "Home" : pg.replace(/\//g, "")) + (pg === pagePath() ? ' <em>this page</em>' : "") + '</div>';
      groups[pg].forEach(function (c) {
        var nw = news ? lastNewsAny(c) : null;
        html += '<button type="button" class="aa-rv-item ' + c.status + (c.round === null ? " unsent" : "") + '" data-id="' + c.id + '"><span class="aa-rv-n">' + c.n + '</span><span class="aa-rv-it"><span class="aa-rv-itt">' + esc(c.text.slice(0, 110)) + (c.text.length > 110 ? "…" : "") + '</span>' +
          (nw ? '<span class="aa-rv-itn">' + esc(nw.note.slice(0, 160)) + (nw.note.length > 160 ? "…" : "") + '</span>' : "") +
          '<span class="aa-rv-itm">' + esc(c.by) + ' · ' + when(c.at) + (c.round === null ? " · not sent" : "") + (c.replies.length ? " · " + c.replies.length + " repl" + (c.replies.length === 1 ? "y" : "ies") : "") + (c.status !== "open" ? " · " + STATUS[c.status].toLowerCase() + (c.status === "resolved" && c.fixedIn ? " in V " + esc(c.fixedIn) : "") : "") + '</span></span></button>';
      });
    });
    panel.innerHTML = html;
  }
  // In the What's new list, describe the news against the "last seen" from when the list was opened.
  function lastNewsAny(c) { var keep = lastSeen; lastSeen = newView.base; var n = lastNews(c); lastSeen = keep; return n; }
  function panelClick(ev) {
    if (ev.target.closest("[data-close]")) return setPanel(false);
    var md = ev.target.closest("[data-mode]"); if (md) { panelMode = md.dataset.mode; return renderPanel(); }
    var it = ev.target.closest("[data-id]"); if (!it) return;
    var c = byId(it.dataset.id); if (!c) return;
    if (onThisPage(c)) { setPanel(false); goTo(c); }
    else location.href = site.base + c.page + "#aa-pin=" + c.id;
  }
  function goTo(c) {
    if (!c.anchor) { setPanel(false); openPin(c.id); return; }
    var pos = resolvePos(c.anchor);
    if (pos) scrollTo({ top: Math.max(0, scrollY + pos.y - innerHeight * (isMobile() ? 0.28 : 0.5)), behavior: "smooth" });
    setTimeout(function () { openPin(c.id); }, 450);
  }

  // ---- bar ----
  function renderBar() {
    var unsent = unsentMine().length, owner = me.role === "owner";
    bar.innerHTML =
      '<span class="aa-rv-who"><b>Review</b> · ' + esc(me.name) + '</span>' +
      '<button type="button" class="aa-rv-b gold" data-act="pin"><i>+</i><span>Add comment</span></button>' +
      (newIds.length ? '<button type="button" class="aa-rv-b news" data-act="news"><span>What’s new</span> <u>' + newIds.length + '</u></button>' : "") +
      '<button type="button" class="aa-rv-b" data-act="list"><span>Comments</span> <u>' + comments.length + '</u></button>' +
      (owner ? '<a class="aa-rv-b" href="' + API + '&format=text&code=' + code + '" target="_blank" rel="noopener">Export</a>'
             : '<button type="button" class="aa-rv-b send" data-act="send"' + (unsent ? "" : " disabled") + '><span>Send to Michael</span>' + (unsent ? ' <u>' + unsent + '</u>' : "") + '</button>') +
      '<button type="button" class="aa-rv-b min" data-act="hide" title="Hide review bar">&ndash;</button>';
  }
  function barClick(ev) {
    var b = ev.target.closest("[data-act]"); if (!b) return;
    var act = b.dataset.act;
    if (act === "pin") return setPinMode(!pinMode);
    if (act === "list") return setPanel(!(panelOpen && panelMode === "all"), "all");
    if (act === "news") return setPanel(true, "new");
    if (act === "hide") { hidden = true; bar.hidden = true; show.hidden = false; if (root) root.classList.add("is-bar-hidden"); return; }
    if (act === "send") return doSend(b);
  }
  function doSend(b) {
    var n = unsentMine().length; if (!n) return;
    if (!confirm("Send " + n + " comment" + (n === 1 ? "" : "s") + " to Michael now?")) return;
    if (b) b.disabled = true;
    api({ action: "send" }).then(function (j) {
      return api().then(function (d) { comments = d.comments; rounds = d.rounds; computeNew(); renderAll(); toast(j.emailed ? "Sent. Michael has been emailed " + j.count + " comment" + (j.count === 1 ? "" : "s") + "." : "Sent (" + j.count + "). Michael will see them on his next visit.", 4000); });
    }).catch(fail(b));
  }
  var show, boxEl, boxOpen = false;

  function pageTitle() { return document.title.replace(/\s+[|·–-]\s+.*$/, "").slice(0, 120); }
  function setBoxOpen(on) {
    boxOpen = !!on;
    if (!boxEl) return;
    var form = boxEl.querySelector("form");
    var btn = boxEl.querySelector(".aa-rv-box-toggle");
    var conf = boxEl.querySelector(".aa-rv-box-confirm");
    form.hidden = !boxOpen;
    btn.setAttribute("aria-expanded", boxOpen ? "true" : "false");
    if (boxOpen) {
      if (conf) { conf.hidden = true; conf.textContent = ""; }
      var ta = form.querySelector("textarea");
      ta.value = ta.value; // keep draft
      setTimeout(function () { ta.focus(); }, 0);
    }
  }
  function buildBox() {
    boxEl = el("div", "aa-rv aa-rv-box");
    boxEl.innerHTML =
      '<button type="button" class="aa-rv-box-toggle" aria-expanded="false" aria-controls="aa-rv-box-form">Request a revision</button>' +
      '<form id="aa-rv-box-form" hidden>' +
      '<h2 class="aa-rv-box-title" id="aa-rv-box-heading">Request a revision</h2>' +
      '<label class="aa-rv-sr" for="aa-rv-box-text">Your comment on this page</label>' +
      '<textarea id="aa-rv-box-text" name="comment" rows="5" required maxlength="2000" placeholder="What should change on this page?"></textarea>' +
      '<div class="aa-rv-box-acts">' +
      '<button type="submit" class="aa-rv-box-send">Send</button>' +
      '<button type="button" class="aa-rv-box-cancel" data-act="cancel">Cancel</button>' +
      '</div>' +
      '<p class="aa-rv-box-note">Sends this note to Michael and emails him.</p>' +
      '<p class="aa-rv-box-confirm" hidden role="status"></p>' +
      '</form>';
    boxEl.querySelector(".aa-rv-box-toggle").addEventListener("click", function () { setBoxOpen(!boxOpen); });
    boxEl.querySelector("[data-act=cancel]").addEventListener("click", function () { setBoxOpen(false); });
    boxEl.querySelector("form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var ta = boxEl.querySelector("textarea");
      var t = ta.value.trim();
      if (!t) { ta.focus(); return; }
      var send = boxEl.querySelector(".aa-rv-box-send");
      send.disabled = true;
      api({ action: "box", page: pagePath(), title: pageTitle(), text: t, ver: siteVer() })
        .then(function (j) {
          comments.push(j.comment);
          computeNew();
          renderAll();
          ta.value = "";
          var conf = boxEl.querySelector(".aa-rv-box-confirm");
          conf.hidden = false;
          conf.textContent = j.emailed
            ? "Sent. Michael has been emailed your comment (#" + j.comment.n + ")."
            : "Sent. Your comment (#" + j.comment.n + ") is in the review list; Michael will see it on his next visit.";
          send.disabled = false;
          toast(conf.textContent, 4000);
        })
        .catch(function (e) { send.disabled = false; toast("Could not send (" + e.message + "). Try again."); });
    });
    root.appendChild(boxEl);
  }

  function renderAll() { renderPins(); renderBar(); if (panelOpen) renderPanel(); if (root) root.classList.toggle("is-bar-hidden", hidden); syncFab(); }

  // ---- boot ----
  function boot(d) {
    me = d.me; site = d.site; comments = d.comments; rounds = d.rounds; lastSeen = d.lastSeen || null; computeNew();
    root = el("div", "aa-rv aa-rv-root"); if (SITE === "hig") root.classList.add("aa-rv-site-hig"); document.body.appendChild(root);
    layer = el("div", "aa-rv aa-rv-layer"); root.appendChild(layer);
    cap = el("div", "aa-rv aa-rv-cap"); cap.hidden = true; cap.addEventListener("click", capClick); root.appendChild(cap);
    panel = el("aside", "aa-rv aa-rv-panel"); panel.hidden = true; panel.addEventListener("click", panelClick); root.appendChild(panel);
    bar = el("div", "aa-rv aa-rv-bar"); bar.addEventListener("click", barClick); root.appendChild(bar);
    show = el("button", "aa-rv aa-rv-show"); show.type = "button"; show.textContent = "Review"; show.hidden = true;
    show.addEventListener("click", function () { hidden = false; bar.hidden = false; show.hidden = true; if (root) root.classList.remove("is-bar-hidden"); }); root.appendChild(show);
    buildBox();
    // mobile layer: the comment button and the pin-mode banner (CSS shows them only under 720 px)
    fab = el("button", "aa-rv aa-rv-fab"); fab.type = "button";
    fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z M12 8v5 M9.5 10.5h5"/></svg><u hidden></u>';
    fab.addEventListener("click", openMenu); root.appendChild(fab);
    banner = el("div", "aa-rv aa-rv-banner"); banner.hidden = true; banner.setAttribute("role", "status");
    banner.innerHTML = '<span>Tap where your comment goes</span><button type="button">Cancel</button>';
    banner.querySelector("button").addEventListener("click", function () { setPinMode(false); }); root.appendChild(banner);
    watchScroll();
    if (window.visualViewport) { visualViewport.addEventListener("resize", kbInset); visualViewport.addEventListener("scroll", kbInset); }
    renderAll();
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") { if (pinMode) setPinMode(false); else if (sheet) closeSheet(); else if (boxOpen) setBoxOpen(false); else if (pop) closePop(); else if (panelOpen) setPanel(false); } });
    raf = requestAnimationFrame(tick);
    var m = /aa-pin=([a-z0-9]+)/.exec(location.hash);
    if (m) { var c = byId(m[1]); if (c && onThisPage(c)) setTimeout(function () { goTo(c); }, 900); }
  }
  function start() {
    api().then(boot).catch(function (e) {
      if (String(e.message) === "no access" || String(e.message) === "401") { try { localStorage.removeItem(KEY); } catch (x) {} }
      console.log("review layer: " + e.message);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
