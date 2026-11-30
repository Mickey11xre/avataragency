/**
 * AvatarAgency review layer: numbered comment pins on a client site preview.
 *
 * Included by a site's page shell as  <script src="/clients/_review/review.js" data-site="<slug>" defer></script>.
 * This script injects /clients/_review/review.css (same ?v=) if the page has not already linked it, so every host
 * that loads review.js gets the toolbar and Lisa styles (fixed in the corner), including client portals.
 * Inert for every visitor until the page is opened once with ?review=<code> (a reviewer link); the code is then kept in
 * localStorage and the layer appears on every page of that site. Server: /api/review-pins (functions/api/review-pins.js).
 *
 * The reviewer clicks Add comment, taps a spot on the page, types a note. Pins anchor to the element under the tap
 * (CSS path + offset inside it) with a page-coordinate fallback, so they follow the layout on any screen size.
 * On a client portal (data-mode=portal / site.portal), Add comment only appears when the page has reviewable assets
 * (images, videos, illustrations, script cards, or [data-review-asset]); pins on a video also store the current time.
 * data-pin-frames="1" (opt-in, aharrison only) also scans same-origin iframe.docframe documents for those assets
 * so pins can sit on illustrations inside a tab frame. Without the attribute, iframe contents are ignored, as before.
 * Send to Michael stamps a round on the unsent notes and emails a digest. The owner replies and resolves.
 *
 * Lisa (client portal page agent): when the site has lisa "on" in _lib/reviewers.js SITES, or "preview" and this browser
 * opened a page once with &lisa=1 (&lisa=0 turns it off again), the layer loads lisa.js + lisa.css. With Lisa active the
 * revision box and Send go to Charles (copy to Michael), and window.AAReview lets lisa.js ask for pins.
 */
(function () {
  "use strict";
  var S = document.currentScript, SITE = S && S.dataset.site;
  if (!SITE) return;
  // Load review.css from this script's URL (same ?v=) unless the page already links it.
  // Portal pages historically omitted the stylesheet, which left the bar and Lisa unstyled at the page bottom.
  (function ensureReviewCss() {
    var src = (S && S.getAttribute && S.getAttribute("src")) || "/clients/_review/review.js";
    var v = (/[?&]v=([\w.-]+)/.exec(src) || [])[1];
    var href = src.replace(/review\.js(?:\?[^#]*)?$/, "review.css" + (v ? "?v=" + v : ""));
    if (href === src) href = "/clients/_review/review.css" + (v ? "?v=" + v : "");
    var links = document.getElementsByTagName("link");
    for (var i = 0; i < links.length; i++) {
      if ((links[i].getAttribute("rel") || "").toLowerCase() === "stylesheet" &&
          (links[i].getAttribute("href") || "").indexOf("/clients/_review/review.css") !== -1) return;
    }
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = href;
    (document.head || document.documentElement).appendChild(l);
  })();
  var PORTAL = S && S.dataset.mode === "portal";
  var PIN_FRAMES = !!(S && S.dataset.pinFrames === "1");
  var API = (S.dataset.api || "/api/review-pins") + "?site=" + encodeURIComponent(SITE);
  var KEY = "aa_review:" + SITE;

  var q = new URLSearchParams(location.search), given = q.get("review");
  if (given && /^[a-f0-9]{32}$/i.test(given)) {
    try { localStorage.setItem(KEY, given.toLowerCase()); } catch (e) {}
    q.delete("review");
    history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash);
  }
  var LKEY = "aa_lisa:" + SITE, lq = q.get("lisa");
  if (lq === "1" || lq === "0") {
    try { if (lq === "1") localStorage.setItem(LKEY, "1"); else localStorage.removeItem(LKEY); } catch (e) {}
    q.delete("lisa");
    history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash);
  }
  var code = null; try { code = localStorage.getItem(KEY); } catch (e) {}
  // No review code is fine for a signed-in owner (aa_cl admin session). Visitors without either stay inert.

  // ---- state ----
  var me = null, site = null, comments = [], rounds = [], lastSeen = null, newIds = [], panelMode = "all", openId = null, composing = null, pinMode = false, panelOpen = false, hidden = false;
  var root, bar, layer, pop, panel, cap, toastEl, raf = 0, pinEls = {};
  var isMobile = function () { return innerWidth < 720; };
  var lisaOn = false, lisaPin = null; // lisaPin = { text, cb } while Lisa waits for the reviewer to tap a spot
  var lisaDraft = ""; // Lisa's wording for the next Add comment box (the reviewer checks it and saves)
  function sendTo() { return lisaOn ? "Charles" : "Michael"; }

  // Reviewable assets on a portal: images, illustrations, videos, and script cards.
  // Mark any element with data-review-asset (or data-review-asset="off" to opt out). Future portals inherit this automatically.
  function isReviewableAsset(e) {
    if (!e || !e.closest) return null;
    if (e.closest(".aa-rv")) return null;
    var marked = e.closest("[data-review-asset]");
    if (marked) {
      var flag = (marked.getAttribute("data-review-asset") || "").toLowerCase();
      if (flag === "off" || flag === "false" || flag === "0") return null;
      return marked;
    }
    var media = e.closest("video, audio, picture, img, canvas");
    if (media) {
      if (media.closest("header, nav, footer, button, .logo, a.logo")) {
        if (!media.closest("main, article, section, figure, .video-block, [data-label]")) return null;
      }
      if (media.tagName === "IMG" || media.tagName === "CANVAS") {
        var r = media.getBoundingClientRect();
        if ((r.width < 80 || r.height < 80) && !media.closest("figure, .video-block, article.script, [data-label]")) return null;
      }
      return (media.tagName === "PICTURE" && media.querySelector("img")) ? media.querySelector("img") : media;
    }
    return e.closest("article.script, article.sp.script, .script[data-id], .video-block, article[data-label]") || null;
  }
  function frameDocs() {
    var out = [];
    if (!PIN_FRAMES) return out;
    var frames = document.querySelectorAll("iframe.docframe");
    for (var i = 0; i < frames.length; i++) {
      try {
        var d = frames[i].contentDocument;
        if (d && d.documentElement) out.push({ iframe: frames[i], doc: d });
      } catch (e) {}
    }
    return out;
  }
  function frameOf(el) {
    if (!PIN_FRAMES || !el) return null;
    var doc = el.ownerDocument;
    if (!doc || doc === document) return null;
    var list = frameDocs();
    for (var i = 0; i < list.length; i++) if (list[i].doc === doc) return list[i].iframe;
    return null;
  }
  function frameKey(iframe) {
    return (iframe && (iframe.getAttribute("src") || iframe.id)) || "";
  }
  function iframeByKey(key) {
    if (!key) return null;
    var list = frameDocs();
    for (var i = 0; i < list.length; i++) if (frameKey(list[i].iframe) === key) return list[i].iframe;
    return null;
  }
  function frameVisible(iframe) {
    if (!iframe) return false;
    if (iframe.closest && iframe.closest("[hidden]")) return false;
    var r = iframe.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function ensureFramePinStyle(doc) {
    if (!doc || doc.getElementById("aa-rv-frame-pin-css")) return;
    var s = doc.createElement("style");
    s.id = "aa-rv-frame-pin-css";
    s.textContent = "html.aa-rv-pinning-portal .aa-rv-asset-target{outline:3px solid rgba(184,151,90,.95);outline-offset:4px;box-shadow:0 0 0 6px rgba(184,151,90,.22);}";
    (doc.head || doc.documentElement).appendChild(s);
  }
  function reviewableAssets() {
    var sel = "img, video, picture, canvas, article.script, article.sp.script, .script[data-id], .video-block, [data-review-asset], article[data-label]";
    var seen = [];
    function collect(root) {
      if (!root || !root.querySelectorAll) return;
      var nodes = root.querySelectorAll(sel);
      for (var i = 0; i < nodes.length; i++) {
        var a = isReviewableAsset(nodes[i]);
        if (a && seen.indexOf(a) < 0) seen.push(a);
      }
    }
    collect(document);
    if (PIN_FRAMES) {
      var list = frameDocs();
      for (var f = 0; f < list.length; f++) collect(list[f].doc);
    }
    return seen;
  }
  function hasReviewableAssets() { return reviewableAssets().length > 0; }
  function clock(sec) {
    sec = Math.max(0, Math.floor(Number(sec) || 0));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  function timeLabel(anchor) {
    if (!anchor || anchor.t == null || anchor.t === "") return "";
    return "at " + clock(anchor.t) + " in the video";
  }
  function videoEl(e) {
    if (!e) return null;
    if (e.tagName === "VIDEO") return e;
    return (e.querySelector && e.querySelector("video")) || (e.closest && e.closest("video")) || null;
  }
  function markAssets(on) {
    function clearDoc(doc) {
      if (!doc) return;
      var all = doc.querySelectorAll(".aa-rv-asset-target");
      for (var i = 0; i < all.length; i++) all[i].classList.remove("aa-rv-asset-target");
      if (doc.documentElement) doc.documentElement.classList.toggle("aa-rv-pinning-portal", !!(on && PORTAL));
    }
    clearDoc(document);
    if (PIN_FRAMES) {
      var frames = frameDocs();
      for (var f = 0; f < frames.length; f++) {
        ensureFramePinStyle(frames[f].doc);
        clearDoc(frames[f].doc);
      }
    }
    if (on && PORTAL) {
      var list = reviewableAssets();
      for (var j = 0; j < list.length; j++) list[j].classList.add("aa-rv-asset-target");
    }
  }

  // ---- helpers ----
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function when(iso) { try { return new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); } catch (e) { return ""; } }
  function api(body) {
    var o = { method: body ? "POST" : "GET", credentials: "same-origin", headers: {} };
    if (code) o.headers["X-Review-Code"] = code;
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
    var rootBody = (e && e.ownerDocument && e.ownerDocument.body) || document.body;
    while (e && e.nodeType === 1 && e !== rootBody && parts.length < 10) {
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
      if (PIN_FRAMES && e.tagName === "IFRAME" && e.classList && e.classList.contains("docframe")) {
        try {
          var fr = e.getBoundingClientRect();
          var inner = e.contentDocument && e.contentDocument.elementsFromPoint(x - fr.left, y - fr.top);
          if (inner && inner.length) {
            for (var j = 0; j < inner.length; j++) {
              var ie = inner[j];
              if (ie === e.contentDocument.documentElement || ie === e.contentDocument.body) continue;
              return ie;
            }
          }
        } catch (err) {}
      }
      if (e === document.documentElement || e === document.body) continue;
      return e;
    }
    return document.body;
  }
  function makeAnchor(x, y, asset) {
    var t = asset || targetAt(x, y), r = t.getBoundingClientRect();
    var f = PIN_FRAMES ? frameOf(t) : null;
    var left = r.left, top = r.top;
    if (f) {
      var fr = f.getBoundingClientRect();
      left = fr.left + r.left;
      top = fr.top + r.top;
    }
    var ox = r.width ? (x - left) / r.width : 0.5, oy = r.height ? (y - top) / r.height : 0.5;
    var a = { sel: cssPath(t), ox: Math.min(1, Math.max(0, ox)), oy: Math.min(1, Math.max(0, oy)),
      px: x / document.documentElement.clientWidth, py: y + scrollY, snippet: snippetOf(t) };
    var v = videoEl(asset || t);
    if (v && isFinite(v.currentTime)) a.t = Math.round(v.currentTime * 10) / 10;
    if (asset && asset.getAttribute) {
      var label = asset.getAttribute("data-label") || asset.getAttribute("aria-label") || asset.id || "";
      if (label) a.asset = String(label).slice(0, 80);
    }
    if (f) a.frame = frameKey(f);
    return a;
  }
  function resolvePos(a) {
    if (!a) return null;
    var e = null, origin = null;
    if (PIN_FRAMES && a.frame) {
      var f = iframeByKey(a.frame);
      if (!f || !frameVisible(f)) return null;
      try { e = a.sel && f.contentDocument ? f.contentDocument.querySelector(a.sel) : null; } catch (err) {}
      origin = f.getBoundingClientRect();
    } else {
      try { e = a.sel ? document.querySelector(a.sel) : null; } catch (err) {}
    }
    if (e) {
      var r = e.getBoundingClientRect();
      if (r.width > 0 || r.height > 0) {
        var x = r.left + a.ox * r.width, y = r.top + a.oy * r.height;
        if (origin) { x += origin.left; y += origin.top; }
        return { x: x, y: y, ok: true };
      }
      return null;
    }
    if (PIN_FRAMES && a.frame) return null;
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
  function closePop() { if (pop) { pop.remove(); pop = null; } openId = null; composing = null; renderPins(); }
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
      (c.anchor && timeLabel(c.anchor) ? '<div class="aa-rv-near aa-rv-time">' + esc(timeLabel(c.anchor)) + '</div>' : "") +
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
  }
  function compose(anchor) {
    closePop(); composing = { anchor: anchor };
    pop = el("div", "aa-rv aa-rv-pop");
    pop.innerHTML = '<div class="aa-rv-ph"><span class="aa-rv-n">+</span><span class="aa-rv-meta">New comment' + (timeLabel(anchor) ? ' · ' + esc(timeLabel(anchor)) : "") + (anchor.snippet ? ' · near “' + esc(anchor.snippet) + '”' : "") + '</span><button type="button" class="aa-rv-x" data-act="close" aria-label="Close">&times;</button></div>' +
      '<textarea class="aa-rv-ta" data-new rows="4" placeholder="What should change here?">' + esc(lisaDraft) + '</textarea>' +
      (lisaDraft ? '<p class="aa-rv-draft-note">Written by Lisa from your conversation. Edit it if you like, then save.</p>' : "") +
      '<div class="aa-rv-acts"><button type="button" class="aa-rv-b gold" data-act="save">Save comment</button><button type="button" class="aa-rv-b" data-act="close">Cancel</button></div>';
    pop.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-act]"); if (!b) return;
      if (b.dataset.act === "close") return closePop();
      if (b.dataset.act === "save") {
        var t = pop.querySelector("[data-new]").value.trim(); if (!t) return; b.disabled = true;
        api({ action: "add", page: pagePath(), title: document.title.replace(/\s+[|·–-]\s+.*$/, "").slice(0, 120), anchor: anchor, text: t, ver: siteVer() })
          .then(function (j) { lisaDraft = ""; comments.push(j.comment); closePop(); renderAll(); toast("Comment #" + j.comment.n + " saved." + (me.role === "owner" ? "" : " Add more, then Send to " + sendTo() + "."));
            if (window.AAReview && window.AAReview.onComment) { try { window.AAReview.onComment(j.comment); } catch (x) {} } })
          .catch(fail(b));
      }
    });
    root.appendChild(pop);
    var pos = resolvePos(anchor); if (pos && !isMobile()) placePop(pos);
    pop.querySelector("textarea").focus();
  }
  function fail(b) { return function (e) { if (b) b.disabled = false; toast("Could not save (" + e.message + "). Try again."); }; }
  function replace(c) { for (var i = 0; i < comments.length; i++) if (comments[i].id === c.id) comments[i] = c; }

  // ---- pin mode ----
  function setPinMode(on) {
    pinMode = on; bar.classList.toggle("pinning", on); cap.hidden = !on; document.documentElement.classList.toggle("aa-rv-pinning", on);
    markAssets(on);
    if (on) { closePop(); setPanel(false); if (!lisaPin) toast(PORTAL ? "Tap the image, video, or script you want to comment on" : "Tap the spot you want to comment on", 2200); }
    else if (lisaPin) { var lp = lisaPin; lisaPin = null; lp.cb(null); }
  }
  function capClick(ev) {
    ev.preventDefault(); ev.stopPropagation();
    var x = ev.clientX, y = ev.clientY;
    cap.hidden = true;
    var asset = PORTAL ? isReviewableAsset(targetAt(x, y)) : null;
    if (PORTAL && !asset) {
      cap.hidden = !pinMode;
      toast("Tap an image, video, or script to place the pin.", 2400);
      return;
    }
    var anchor = makeAnchor(x, y, asset); cap.hidden = !pinMode;
    if (lisaPin) { var lp = lisaPin; lisaPin = null; setPinMode(false); return lisaSave(anchor, lp); }
    setPinMode(false); compose(anchor);
  }
  // Lisa wrote the comment; the reviewer chose the spot. Save it at once, then show it so they can edit or delete it.
  function lisaSave(anchor, lp) {
    api({ action: "add", page: pagePath(), title: pageTitle(), anchor: anchor, text: lp.text, ver: siteVer(), via: "lisa" })
      .then(function (j) { comments.push(j.comment); renderAll(); if (isMobile()) toast("Pin #" + j.comment.n + " saved. Tap it to edit."); else openPin(j.comment.id); lp.cb(j.comment); })
      .catch(function (e) { toast("Could not save the pin (" + e.message + "). Try again."); lp.cb(null); });
  }

  // ---- panel (all comments) ----
  function setPanel(on, mode) {
    panelOpen = on; panel.hidden = !on; bar.classList.toggle("listing", on);
    if (root) root.classList.toggle("aa-rv-panel-open", !!on);
    if (on) {
      panelMode = mode || "all";
      if (panelMode === "new") { newView = { base: lastSeen, ids: newIds.slice() }; markSeen(); }
      renderPanel();
    }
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
          '<span class="aa-rv-itm">' + esc(c.by) + ' · ' + when(c.at) + (timeLabel(c.anchor) ? " · " + esc(timeLabel(c.anchor)) : "") + (c.round === null ? " · not sent" : "") + (c.replies.length ? " · " + c.replies.length + " repl" + (c.replies.length === 1 ? "y" : "ies") : "") + (c.status !== "open" ? " · " + STATUS[c.status].toLowerCase() + (c.status === "resolved" && c.fixedIn ? " in V " + esc(c.fixedIn) : "") : "") + '</span></span></button>';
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
  function revealAnchor(a) {
    if (!PIN_FRAMES || !a || !a.frame) return;
    var f = iframeByKey(a.frame);
    if (!f) return;
    var panel = f.closest && f.closest(".panel");
    if (panel && panel.hidden) {
      var tab = document.querySelector('.tabs .tab[aria-controls="' + panel.id + '"]');
      if (tab && tab.getAttribute("href")) {
        var id = tab.getAttribute("href").slice(1);
        if ((location.hash || "").replace("#", "") !== id) location.hash = id;
      }
    }
  }
  function goTo(c) {
    if (!c.anchor) { setPanel(false); openPin(c.id); return; }
    revealAnchor(c.anchor);
    var attempts = 0;
    function jump() {
      var pos = resolvePos(c.anchor);
      if (pos) {
        scrollTo({ top: Math.max(0, scrollY + pos.y - innerHeight / 2), behavior: "smooth" });
        setTimeout(function () { openPin(c.id); }, 450);
        return;
      }
      if (attempts++ < 12) return setTimeout(jump, 80);
      setTimeout(function () { openPin(c.id); }, 450);
    }
    if (PIN_FRAMES && c.anchor.frame) setTimeout(jump, 50);
    else {
      var pos = resolvePos(c.anchor);
      if (pos) scrollTo({ top: Math.max(0, scrollY + pos.y - innerHeight / 2), behavior: "smooth" });
      setTimeout(function () { openPin(c.id); }, 450);
    }
  }

  // ---- bar ----
  function renderBar() {
    var unsent = unsentMine().length, owner = me.role === "owner";
    bar.classList.toggle("aa-rv-bar-portal", !!PORTAL);
    var canPin = !PORTAL || hasReviewableAssets();
    bar.innerHTML =
      '<span class="aa-rv-who"><b>Review</b> · ' + esc(me.name) + '</span>' +
      (canPin ? '<button type="button" class="aa-rv-b gold" data-act="pin"><i>+</i><span>Add comment</span></button>' : "") +
      (newIds.length ? '<button type="button" class="aa-rv-b news" data-act="news"><span>What’s new</span> <u>' + newIds.length + '</u></button>' : "") +
      '<button type="button" class="aa-rv-b" data-act="list"><span>Comments</span> <u>' + comments.length + '</u></button>' +
      (owner ? '<a class="aa-rv-b" href="' + API + '&format=text&code=' + code + '" target="_blank" rel="noopener">Export</a>'
             : '<button type="button" class="aa-rv-b send" data-act="send"' + (unsent ? "" : " disabled") + '><span>Send<span class="aa-rv-to"> to ' + sendTo() + '</span></span>' + (unsent ? ' <u>' + unsent + '</u>' : "") + '</button>') +
      '<button type="button" class="aa-rv-b min" data-act="hide" title="Hide review bar">&ndash;</button>';
  }
  function barClick(ev) {
    var b = ev.target.closest("[data-act]"); if (!b) return;
    var act = b.dataset.act;
    if (act === "pin") return setPinMode(!pinMode);
    if (act === "list") return setPanel(!(panelOpen && panelMode === "all"), "all");
    if (act === "news") return setPanel(true, "new");
    if (act === "hide") { hidden = true; bar.hidden = true; show.hidden = false; if (root) root.classList.add("is-bar-hidden"); return; }
    if (act === "send") {
      var n = unsentMine().length; if (!n) return;
      if (!confirm("Send " + n + " comment" + (n === 1 ? "" : "s") + " to " + sendTo() + " now?")) return;
      b.disabled = true;
      sendRound(false).then(function (j) {
        toast(j.emailed ? "Sent. " + sendTo() + " has been emailed " + j.count + " comment" + (j.count === 1 ? "" : "s") + "." : "Sent (" + j.count + "). " + sendTo() + " will see them on the next visit.", 4000);
      }).catch(fail(b));
    }
  }
  // Stamp a round on my unsent comments and email them (to Charles when Lisa is on), then reload the list.
  function sendRound(viaLisa) {
    var body = { action: "send" };
    if (lisaOn) { body.route = "charles"; if (viaLisa) body.via = "lisa"; }
    return api(body).then(function (j) { return api().then(function (d) { comments = d.comments; rounds = d.rounds; computeNew(); renderAll(); return j; }); });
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
  function boxBody(t, viaLisa) {
    var b = { action: "box", page: pagePath(), title: pageTitle(), text: t, ver: siteVer() };
    if (lisaOn) { b.route = "charles"; if (viaLisa) b.via = "lisa"; }
    return b;
  }
  function buildBox() {
    boxEl = el("div", "aa-rv aa-rv-box");
    boxEl.innerHTML =
      '<button type="button" class="aa-rv-box-toggle" aria-expanded="false" aria-controls="aa-rv-box-form">Request a revision</button>' +
      '<form id="aa-rv-box-form" hidden>' +
      '<h2 class="aa-rv-box-title" id="aa-rv-box-heading">Request a revision</h2>' +
      '<label class="aa-rv-sr" for="aa-rv-box-text">Your comment on this page</label>' +
      '<textarea id="aa-rv-box-text" name="comment" rows="5" required maxlength="2000" placeholder="What should change? Name the script or the time in the video if you can."></textarea>' +
      '<div class="aa-rv-box-acts">' +
      '<button type="submit" class="aa-rv-box-send">Send</button>' +
      '<button type="button" class="aa-rv-box-cancel" data-act="cancel">Cancel</button>' +
      '</div>' +
      '<p class="aa-rv-box-note">' + (lisaOn ? "Sends this note to Charles." : "Sends this note to Michael and emails him.") + '</p>' +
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
      api(boxBody(t, false))
        .then(function (j) {
          comments.push(j.comment);
          computeNew();
          renderAll();
          ta.value = "";
          var conf = boxEl.querySelector(".aa-rv-box-confirm");
          conf.hidden = false;
          conf.textContent = j.emailed
            ? "Sent. " + sendTo() + " has your comment (#" + j.comment.n + ")."
            : "Sent. Your comment (#" + j.comment.n + ") is in the review list; " + sendTo() + " will see it on the next visit.";
          send.disabled = false;
          toast(conf.textContent, 4000);
        })
        .catch(function (e) { send.disabled = false; toast("Could not send (" + e.message + "). Try again."); });
    });
    root.appendChild(boxEl);
  }

  function renderAll() { renderPins(); renderBar(); if (panelOpen) renderPanel(); if (root) root.classList.toggle("is-bar-hidden", hidden); }

  // ---- boot ----
  function boot(d) {
    me = d.me; site = d.site; comments = d.comments; rounds = d.rounds; lastSeen = d.lastSeen || null; computeNew();
    root = el("div", "aa-rv aa-rv-root"); if (SITE === "hig") root.classList.add("aa-rv-site-hig"); if (PORTAL || (site && site.portal)) { PORTAL = true; root.classList.add("aa-rv-mode-portal"); } document.body.appendChild(root);
    layer = el("div", "aa-rv aa-rv-layer"); root.appendChild(layer);
    cap = el("div", "aa-rv aa-rv-cap"); cap.hidden = true; cap.addEventListener("click", capClick); root.appendChild(cap);
    panel = el("aside", "aa-rv aa-rv-panel"); panel.hidden = true; panel.addEventListener("click", panelClick); root.appendChild(panel);
    bar = el("div", "aa-rv aa-rv-bar"); bar.addEventListener("click", barClick); root.appendChild(bar);
    show = el("button", "aa-rv aa-rv-show"); show.type = "button"; show.textContent = "Review"; show.hidden = true;
    show.addEventListener("click", function () { hidden = false; bar.hidden = false; show.hidden = true; if (root) root.classList.remove("is-bar-hidden"); }); root.appendChild(show);
    lisaOn = !!(site && site.lisa && site.lisa !== "off" && (site.lisa === "on" || me.role === "owner" || (function () { try { return localStorage.getItem(LKEY) === "1"; } catch (e) { return false; } })()));
    buildBox();
    renderAll();
    if (lisaOn) { root.classList.add("aa-lisa-active"); loadLisa(); }
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") { if (pinMode) setPinMode(false); else if (boxOpen) setBoxOpen(false); else if (pop) closePop(); else if (panelOpen) setPanel(false); } });
    raf = requestAnimationFrame(tick);
    if (PIN_FRAMES) {
      var hookFrame = function (f) {
        var run = function () {
          try {
            var d = f.contentDocument;
            if (!d) return;
            ensureFramePinStyle(d);
            if (pinMode && PORTAL) markAssets(true);
          } catch (e) {}
        };
        f.addEventListener("load", run);
        run();
      };
      var frames = document.querySelectorAll("iframe.docframe");
      for (var i = 0; i < frames.length; i++) hookFrame(frames[i]);
    }
    var m = /aa-pin=([a-z0-9]+)/.exec(location.hash);
    if (m) { var c = byId(m[1]); if (c && onThisPage(c)) setTimeout(function () { goTo(c); }, 900); }
  }
  // ---- Lisa hooks (clients/_review/lisa.js) ----
  function loadLisa() {
    window.AAReview = {
      code: code, site: SITE, me: me, siteInfo: site, root: root, box: boxEl, toast: toast,
      setBoxOpen: setBoxOpen,
      pagePath: pagePath, pageTitle: pageTitle,
      comments: function () { return comments; },
      unsent: function () { return unsentMine(); },
      // Ask the reviewer to tap a spot; Lisa's text becomes the comment. cb(comment) once saved, cb(null) if cancelled.
      pinFor: function (text, cb) { if (PORTAL && !hasReviewableAssets()) { if (cb) cb(null); return; } closePop(); setPanel(false); lisaPin = { text: text, cb: cb || function () {} }; setPinMode(true); },
      cancelPin: function () { if (pinMode) setPinMode(false); },
      setDraft: function (t) { lisaDraft = String(t || "").slice(0, 2000); },
      noteToCharles: function (t) { return api(boxBody(t, true)).then(function (j) { comments.push(j.comment); computeNew(); renderAll(); return j; }); },
      sendRound: function () { return sendRound(true); },
    };
    var base = S.src.replace(/review\.js.*$/, ""), v = (/[?&]v=([\w.-]+)/.exec(S.src) || [])[1] || "1";
    var l = document.createElement("link"); l.rel = "stylesheet"; l.href = base + "lisa.css?v=" + v; document.head.appendChild(l);
    var sc = document.createElement("script"); sc.src = base + "lisa.js?v=" + v; sc.defer = true; document.body.appendChild(sc);
  }
  function start() {
    api().then(boot).catch(function (e) {
      if (String(e.message) === "no access" || String(e.message) === "401") { try { localStorage.removeItem(KEY); } catch (x) {} }
      console.log("review layer: " + e.message);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
