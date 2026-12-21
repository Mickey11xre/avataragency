/* HomeHaul sorting screen (Michael, 2026-12-20): four lanes, Linda's first guesses, tap or drag or tell her to move things.
   This file only draws the screen and keeps the lanes. guide.js owns Linda, the microphone, the list and the booking.
   Every item: {id, name, plural, count, detail, confidence, cuft, plan, frame, room, img (whole photo), box [y0,x0,y1,x1] 0-1000}. */
window.HHSort = function (root, on) {
  "use strict";
  var L = [
    { k: "move", n: "Moving with me", c: "#1f7366", s: "#e4f0ec", sub: "Delivered to your new home", ic: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><circle cx="7" cy="17" r="2" fill="#fff"/><circle cx="17" cy="17" r="2" fill="#fff"/>' },
    { k: "sell", n: "Sell", c: "#946307", s: "#fdebc8", sub: "What sells helps pay for the job", ic: '<path d="M4 12l8-8h7v7l-8 8z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><circle cx="15" cy="8" r="1.6" fill="#fff"/>' },
    // Greg's demo only (Michael 12-20). Everywhere else this line is "Donated, with a receipt".
    { k: "donate", n: "Donate", c: "#b0475f", s: "#f9e1e7", sub: "To Hope for the Hurting, with a receipt", ic: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="#fff"/>' },
    { k: "haul", n: "Haul away", c: "#5b6b66", s: "#e9ecea", sub: "Recycled first, the rest hauled", ic: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>' }
  ], LK = {}; L.forEach(function (l) { LK[l.k] = l; });
  // Drawings from the design, used only when an item has no photo.
  var S = 'fill="none" stroke="#16221f" stroke-width="2.5" stroke-linejoin="round"';
  var ICON = [
    [/shel(f|ves)|bookcase/, '<rect x="9" y="6" width="30" height="36" rx="2" ' + S + '/><path d="M9 18h30M9 30h30" ' + S + '/>'], [/desk(?! lamp)/, '<path d="M5 16h38M9 16v22M39 16v22M27 16v14h12" ' + S + '/>'],
    [/chair|sofa|couch/, '<path d="M14 8h20v16H14zM12 24h24M16 24v16M32 24v16" ' + S + '/>'], [/cabinet|dresser|drawer/, '<rect x="12" y="5" width="24" height="38" rx="2" ' + S + '/><path d="M12 18h24M12 31h24M21 11h6M21 24h6M21 37h6" ' + S + '/>'],
    [/photo|art|picture|print\b|frame/, '<rect x="7" y="9" width="34" height="28" rx="2" ' + S + '/><path d="M11 33l9-10 7 7 5-5 5 8" ' + S + '/>'], [/lamp|light/, '<path d="M16 6h16l5 14H11zM24 20v18M16 40h16" ' + S + '/>'],
    [/monitor|screen|laptop|tv|television/, '<rect x="6" y="8" width="36" height="24" rx="2" ' + S + '/><path d="M18 40h12M24 32v8" ' + S + '/>'], [/rug|mat/, '<rect x="6" y="12" width="36" height="24" rx="3" ' + S + '/><path d="M12 18h24v12H12z" ' + S + '/>'],
    [/table/, '<path d="M8 18h32M12 18l-3 20M36 18l3 20M14 28h20" ' + S + '/>'], [/./, '<path d="M7 15l17-7 17 7v20l-17 7-17-7zM7 15l17 7 17-7M24 22v20" ' + S + '/>']
  ];
  var GLASS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" fill="none" stroke="#16221f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var items = [], els = {}, sel = new Set(), undoSet = null, toastT = 0, drag = null, rooms = 1, backTo = null;
  var desk = matchMedia("(min-width:901px) and (pointer:fine)").matches;
  function $(q) { return root.querySelector(q); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ""; }
  function label(i) { return cap(i.count > 1 ? i.plural : i.name); }
  function usd(n) { return "$" + n.toLocaleString("en-US"); }

  // ── the estimate: three lines (Michael's brief, 12-20). Demo figures until Atlas, the estate sale partner and movers give real ones.
  // 1 Hauling: the Haul away lane only, priced as before (national full-truck prices, volume read as a range).
  // 2 Sort, sell and donate: one service, no upfront cost, paid from what sells (about 35 to 40%). The payout guess goes by size,
  //   because nothing in the list says what a thing is worth.
  // 3 Moving what you keep: scaled from the Moving with me lane. A local 2-bedroom move (about 700 cu ft) is $850-$2,000,
  //   long-distance $3,800-$7,800.
  // The estimate email (tools/estimate_email.py) prints the same lines, so the email always matches the screen.
  var TRUCK_YARDS = 15, NATIONAL = [400, 1150], LOW = 0.85, HIGH = 1.3, TWO_BED = 700;
  var LOCAL = [850, 2000], FAR = [3800, 7800], LOCAL_MIN = [400, 900], FAR_MIN = [1500, 3000], FEE = [0.40, 0.35];
  function round(n) { var step = n < 1000 ? 25 : n < 5000 ? 50 : 100; return Math.max(step, Math.round(n / step) * step); }
  function pair(a, b) { a = round(a); b = round(b); return [a, Math.max(b, a + 25)]; }
  function span(p) { return usd(p[0]) + " – " + usd(p[1]); }
  function estimate() {
    var cu = { haul: 0, sell: 0, donate: 0, move: 0 }, worth = [0, 0];
    items.forEach(function (i) {
      cu[i.plan] += i.cuft;
      if (i.plan === "sell") { worth[0] += i.count * 15 + i.cuft * 2; worth[1] += i.count * 40 + i.cuft * 6; }
    });
    var n = function (k) { var c = count(k); return c + (c === 1 ? " item" : " items"); }, y = cu.haul / 27, k = cu.move / TWO_BED;
    var haul = y > 0 ? pair(y * LOW / TRUCK_YARDS * NATIONAL[0], y * HIGH / TRUCK_YARDS * NATIONAL[1]) : null;
    var payout = cu.sell > 0 ? pair(worth[0] * (1 - FEE[0]), worth[1] * (1 - FEE[1])) : null;
    var local = cu.move > 0 ? pair(Math.max(LOCAL_MIN[0], LOCAL[0] * k), Math.max(LOCAL_MIN[1], LOCAL[1] * k)) : null;
    var far = cu.move > 0 ? pair(Math.max(FAR_MIN[0], FAR[0] * k), Math.max(FAR_MIN[1], FAR[1] * k)) : null;
      var lines = [
      { k: "haul", name: "Hauling", amount: null, text: haul ? span(haul) : "Nothing to haul", caption: "Hauling cost",
        note: (haul ? n("haul") + " in Haul away, recycled first." : "Nothing is in Haul away yet.") },
      { k: "sell", name: "Sort, sell and donate", amount: null, text: payout ? span(payout) : "No upfront cost", caption: payout ? "Estimated payout to you" : "Nothing to sell yet",
        note: "Our estate sale partner sells what's worth selling and arranges donations for the rest. No upfront cost. Paid from what sells, typically about 35 to 40% of sales. The rest comes back to you.",
        extra: (payout ? "Payout estimated from " + n("sell") + " in Sell." : "Nothing is in Sell yet, so no payout is estimated.") +
          (count("donate") ? " " + n("donate") + " donated to Hope for the Hurting." : "") + " ", payout: payout },
      { k: "move", name: "Moving what you keep", amount: null, text: local ? span(local) : "Nothing moving", caption: local ? "Mover cost, local move" : "",
        note: local ? n("move") + " in Moving with me. Local move " + span(local) + ", long-distance " + span(far) + "." : "Nothing is in Moving with me yet.",
        local: local, far: far }
    ];
    // Which services the customer wants (Michael 12-20): ticked by default when the line has something in it
    lines = [lines[0], lines[2], lines[1]];   // the two costs first, then what comes back to them (Michael 12-20)
    var has = { haul: !!haul, sell: !!(cu.sell || cu.donate), move: !!local };
    lines.forEach(function (l) { l.chosen = l.k in picks ? picks[l.k] : has[l.k]; });
    return { none: !haul, price: haul || [0, 0], net: haul ? Math.round((haul[0] + haul[1]) / 2) : 0, payout: payout, local: local, far: far, lines: lines, yards: cu.haul / 27 + cu.sell / 27 + cu.donate / 27, moving: count("move") };
  }
  function range(e, sep) { return e.none ? "Nothing to haul yet" : usd(e.price[0]) + (sep || " – ") + usd(e.price[1]); }
  function money(l) { return l.amount == null ? l.text : (l.amount < 0 ? "−" : "") + usd(Math.abs(l.amount)); }
  function count(k) { return items.reduce(function (t, i) { return t + (i.plan === k ? i.count : 0); }, 0); }

  // ── the board: built once, then tiles are moved, so a lane never jumps back to its start ──
  function build() {
    $(".board").innerHTML = L.map(function (l) {
      return '<section class="lane" data-lane="' + l.k + '" style="--lc:' + l.c + ";--lsoft:" + l.s + '" aria-label="' + l.n + '"><div class="lh"><i aria-hidden="true"><svg viewBox="0 0 24 24">' + l.ic + "</svg></i><h2>" + l.n + '</h2><span>0</span></div><p class="lsub">' + l.sub + '</p><div class="tiles"></div></section>';
    }).join("");
  }
  function tile(i) {
    var t = document.createElement("div"); t.className = "tile"; t.dataset.id = i.id; if (desk) t.draggable = true;
    var note = esc(cap(i.detail)) + (rooms > 1 ? (i.detail ? " · " : "") + "Room " + i.room : "") + (i.confidence === "medium" ? ' <span class="chk">Please check</span>' : "");
    t.innerHTML = '<div class="pickit" role="button" tabindex="0" aria-pressed="false"><span class="ic" aria-hidden="true"></span><b>' + esc(label(i)) + "</b>" + (note ? "<em>" + note + "</em>" : "") + "</div>" +
      (i.count > 1 ? '<span class="q">×' + i.count + "</span>" : "") + (i.img ? '<button type="button" class="zoom" aria-label="See the photo of ' + esc(label(i)) + '">' + GLASS + "</button>" : "");
    els[i.id] = t; picture(i); return t;
  }
  function picture(i) {
    var slot = els[i.id] && els[i.id].querySelector(".ic"); if (!slot) return;
    if (!i.img) { slot.innerHTML = '<svg viewBox="0 0 48 48">' + ICON.find(function (x) { return x[0].test(i.name); })[1] + "</svg>"; return; }
    var im = slot.querySelector("img"); if (!im) { im = document.createElement("img"); im.alt = ""; im.draggable = false; slot.append(im); }
    im.src = i.crop || i.img;
  }
  function show(list, opt) {   // the whole list, after each room; lanes already chosen stay as they are
    items = list; rooms = opt.rooms || 1; sel.clear(); undoSet = null; els = {}; build();
    $("h1").textContent = opt.title; $(".missed").textContent = opt.missed || ""; $(".missed").hidden = !opt.missed;
    L.forEach(function (l) { var box = lane(l.k); items.forEach(function (i) { if (i.plan === l.k) box.append(tile(i)); }); });
    hide(".sheet"); hide(".view"); hide(".toast"); refresh(); bar();
    items.forEach(function (i) { if (i.box && !i.crop) crop(i); });
  }
  function lane(k) { return $('.lane[data-lane="' + k + '"] .tiles'); }
  function refresh() {
    L.forEach(function (l) {
      var box = lane(l.k), n = count(l.k), e = box.querySelector(".empty"), has = box.querySelector(".tile"); box.closest(".lane").querySelector(".lh span").textContent = n;
      if (!has && !e) { e = document.createElement("p"); e.className = "empty"; e.textContent = desk ? "Drag items here" : "Nothing here yet"; box.append(e); } else if (has && e) e.remove();
    });
    $(".est strong").textContent = range(estimate());
  }
  function mark() { items.forEach(function (i) { var on1 = sel.has(i.id), t = els[i.id]; t.classList.toggle("sel", on1); t.firstElementChild.setAttribute("aria-pressed", on1); }); bar(); }
  var barMode = "";
  function bar() {
    var b = $(".bar"), mode = sel.size ? "move" : "idle";
    if (mode === "move") {
      if (barMode !== mode) b.firstElementChild.innerHTML = '<span class="lbl" role="status"></span>' + L.map(function (l) { return '<button type="button" class="mv" data-to="' + l.k + '" style="--lc:' + l.c + ";--lsoft:" + l.s + '"><i></i>' + l.n + "</button>"; }).join("") + '<button type="button" class="ghost" data-clear>Clear</button>';
      b.querySelector(".lbl").textContent = sel.size + " selected. Move to:";
    } else if (barMode !== mode) b.firstElementChild.innerHTML = '<form class="say"><input type="text" placeholder="Or tell Linda: “the shelves go to donate”" aria-label="Tell Linda where things go" autocomplete="off" enterkeyhint="send"><button type="submit">Tell Linda</button></form><button type="button" class="done" data-done>Done, see my estimate</button>';
    if (barMode !== mode) { b.classList.remove("up"); void b.offsetWidth; if (mode === "move") b.classList.add("up"); }
    barMode = mode; root.style.setProperty("--barh", b.offsetHeight + "px");
  }
  function hide(q) { $(q).hidden = true; }

  // ── moving things ──
  function moveTo(ids, to, how) {
    if (!LK[to]) return 0;
    var go = items.filter(function (i) { return ids.indexOf(i.id) >= 0 && i.plan !== to; });
    sel.clear(); if (!go.length) { mark(); return 0; }
    undoSet = go.map(function (i) { return { id: i.id, plan: i.plan, before: els[i.id].nextElementSibling }; });
    var box = lane(to), first = box.firstElementChild;
    go.forEach(function (i) { i.plan = to; place(i, box, first); });
    box.scrollLeft = 0; refresh(); mark(); flash();
    toast("Moved " + go.length + " to " + LK[to].n, true);
    on.move(go, to, how || "tap"); return go.length;
  }
  function place(i, box, before) { var t = els[i.id]; box.insertBefore(t, before && before.parentNode === box ? before : null); t.classList.remove("moved"); void t.offsetWidth; t.classList.add("moved"); }
  function flash() { var e = $(".est"); e.classList.remove("flash"); void e.offsetWidth; e.classList.add("flash"); }
  function undo() {
    if (!undoSet) return false; var back = undoSet.slice().reverse(); undoSet = null;
    back.forEach(function (u) { var i = items.find(function (x) { return x.id === u.id; }); i.plan = u.plan; place(i, lane(u.plan), u.before); });
    refresh(); flash(); hide(".toast"); on.move(back.map(function (u) { return items.find(function (x) { return x.id === u.id; }); }), "", "undo"); return true;
  }
  function toast(msg, withUndo) {
    var t = $(".toast"); t.innerHTML = "<span>" + esc(msg) + "</span>" + (withUndo ? '<button type="button" data-undo>Undo</button>' : ""); t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 6000);
  }

  // ── typed requests: "the shelves and the desk go to donate" (works even when Linda can't listen) ──
  var WHERE = [["donate", /donat|charit|give away|hope for/], ["haul", /haul|trash|toss|junk|dump|recycl|throw|get rid/], ["sell", /\bsell|\bsale|\bsold/], ["move", /moving|with me|with us|new home|\bkeep|\btake\b|\bcoming\b|\bstay/]];
  var SKIP = /^(the|and|all|item|items|thing|things|go|goes|going|should|please|linda|move|put|send|that|this|those|these|with|from|into|away|want|lets|let|can|you|our|your|my)$/;
  function stem(w) { return w.replace(/(sh|ch|x|ss)es$/, "$1").replace(/ves$/, "f").replace(/ies$/, "y").replace(/s$/, ""); }
  function words(s) { return s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(function (w) { return w.length > 1 && !SKIP.test(w); }).map(stem); }
  function tell(q) {
    q = q.toLowerCase().trim(); if (!q) return;
    if (/^undo|put (it|them|that) back/.test(q)) return undo() || toast("Nothing to undo");
    if (/^(i'?m )?(done|finished|all done|that'?s (all|it|everything))\b/.test(q)) return on.done();
    var hit = WHERE.find(function (w) { return w[1].test(q); }), to = hit && hit[0], found = {};
    if (to) {
      var rest = q.replace(new RegExp(hit[1].source, "g"), " "), from = /\b(everything|all)\b/.test(rest) && WHERE.find(function (w) { return w !== hit && w[1].test(rest); });
      if (from) items.forEach(function (i) { if (i.plan === from[0]) found[i.id] = 1; });
      else if (/\beverything\b/.test(rest)) items.forEach(function (i) { found[i.id] = 1; });
      else rest.split(/,|\band\b|&|\bplus\b/).forEach(function (part) {
        var ws = words(part), best = 0, hits = []; if (!ws.length) return;
        items.forEach(function (i) {
          var nm = words(i.name), score = 0; nm.forEach(function (w, n) { if (ws.indexOf(w) >= 0) score += n === nm.length - 1 ? 1.5 : 1; });
          if (!score) words(i.name).forEach(function (w) { ws.forEach(function (x) { if (x.length > 3 && (w.indexOf(x) >= 0 || x.indexOf(w) >= 0 && w.length > 3)) score = Math.max(score, 0.5); }); });
          if (score > best) { best = score; hits = []; } if (score && score === best) hits.push(i.id);
        });
        hits.forEach(function (id) { found[id] = 1; });
      });
    }
    var ids = Object.keys(found).map(Number);
    if (!to || !ids.length) return toast("Linda: Sorry, which item, and where should it go?");
    if (!moveTo(ids, to, "typed")) toast("Already in " + LK[to].n);
  }

  // ── photos: the item cropped from the walkthrough picture, or the whole picture until its spot is known ──
  function crop(i) {
    var im = new Image(); im.onload = function () {
      var W = im.naturalWidth, H = im.naturalHeight, b = i.box, y0 = b[0] / 1000 * H, x0 = b[1] / 1000 * W, h = (b[2] - b[0]) / 1000 * H, w = (b[3] - b[1]) / 1000 * W;
      var cx = x0 + w / 2, cy = y0 + h / 2, ratio = 1.25;
      w = Math.max(w * 1.2, W * 0.16); h = Math.max(h * 1.2, W * 0.16 / ratio); if (w / h < ratio) w = h * ratio; else h = w / ratio;
      var k = Math.min(1, W / w, H / h); w *= k; h *= k;
      var x = Math.min(Math.max(0, cx - w / 2), W - w), y = Math.min(Math.max(0, cy - h / 2), H - h), c = document.createElement("canvas");
      c.width = 340; c.height = Math.round(340 / ratio); c.getContext("2d").drawImage(im, x, y, w, h, 0, 0, c.width, c.height);
      i.crop = c.toDataURL("image/jpeg", 0.85); picture(i);
    }; im.src = i.img;
  }
  function setBox(id, box) { var i = items.find(function (x) { return x.id === id; }); if (!i || !i.img) return; i.box = box; crop(i); }
  function view(id, from) {
    var i = items.find(function (x) { return x.id === id; }); if (!i || !i.img) return; backTo = from || null;
    var b = i.box; $(".view").innerHTML = '<button type="button" class="x" data-close>Close</button><div class="pic"><div class="frame"><img alt="' + esc(label(i)) + ' in the walkthrough video" src="' + esc(i.img) + '">' +
      (b ? '<span class="box" style="top:' + b[0] / 10 + "%;left:" + b[1] / 10 + "%;height:" + (b[2] - b[0]) / 10 + "%;width:" + (b[3] - b[1]) / 10 + '%"></span>' : "") + "</div></div><h2>" + esc(label(i)) + (i.count > 1 ? " ×" + i.count : "") + "</h2><p>" + esc(cap(i.detail)) + (i.detail ? " · " : "") + LK[i.plan].n + "</p>";
    $(".view").hidden = false; $(".view .x").focus();
  }
  function closeView() { hide(".view"); $(".view").innerHTML = ""; if (backTo) backTo.focus(); backTo = null; }

  // ── the summary ──
  var picks = {};
  root.addEventListener("change", function (e) {
    var c = e.target.closest("[data-svc]"); if (!c) return;
    picks[c.dataset.svc] = c.checked; c.closest(".svc").classList.toggle("off", !c.checked); problem("");
    if (on.picked) on.picked(c.dataset.svc, c.checked);
  });
  function summary(where, ask) {
    var e = estimate(); hide(".toast"); sel.clear(); mark();
    $(".card").innerHTML = '<h2 id="hsT">Here\'s your estimate</h2><p class="help">For the items in ' + esc(where) + ", based on your walkthrough. Each line is an estimate our team confirms.</p>" +
      '<p class="pickhead">Select the services you want to move forward with.</p>' +
      '<div class="rows three">' + e.lines.map(function (l) {
        return '<div class="svc' + (l.chosen ? "" : " off") + '" style="--lc:' + (LK[l.k] ? LK[l.k].c : "#16221f") + '"><label class="nm"><input type="checkbox" data-svc="' + l.k + '"' + (l.chosen ? " checked" : "") + '><strong>' + esc(l.name) + '</strong></label>' +
          '<span class="amt"><b>' + esc(money(l)) + "</b>" + (l.caption ? "<small>" + esc(l.caption) + "</small>" : "") + "</span>" +
          '<span class="sub"><small>' + esc(l.note) + "</small>" + (l.extra ? '<small class="pay">' + esc(l.extra) + "</small>" : "") + '<small class="tag">Estimate · our team confirms</small></span></div>';
      }).join("") + "</div>" +
      '<p class="help">Sample prices for the demo. Real prices come from HomeHaul partners.</p>' +
      (ask ? '<label for="hsMail">Email for your estimate<input id="hsMail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" maxlength="120" placeholder="you@example.com"></label>' : "") +
      '<h3 class="ask">Ready to move forward?</h3><p class="bad" role="alert" hidden></p><div class="act"><button type="button" class="go" data-yes>Ready to move forward</button><button type="button" data-back>Keep sorting</button></div>';
    $(".sheet").hidden = false; $(".go").focus({ preventScroll: true });
  }
  function problem(t) { var b = $(".card .bad"); if (b) { b.textContent = t || ""; b.hidden = !t; } if (t && $("#hsMail")) $("#hsMail").focus(); }
  function busy(yes) { root.querySelectorAll(".card .act button").forEach(function (b) { b.disabled = yes; }); var g = $(".card .go"); if (g) g.textContent = yes ? "One moment…" : "Ready to move forward"; }
  function chosen() {   // the confirmation (Michael 12-20): what they picked, the estimated cost, and the payout on its own
    var e = estimate(), pick = e.lines.filter(function (l) { return l.chosen; }), cost = [0, 0], c = false;
    pick.forEach(function (l) { var p = l.k === "haul" ? (e.none ? null : e.price) : l.k === "move" ? e.local : null; if (p) { cost[0] += p[0]; cost[1] += p[1]; c = true; } });
    var names = pick.map(function (l) { return l.k === "move" ? "a mover for what you keep" : l.name.toLowerCase(); });
    var said = names.length > 2 ? names.slice(0, -1).join(", ") + ", and " + names[names.length - 1] : names.join(" and ");
    return { said: said, pick: pick, cost: c ? cost : null, payout: pick.some(function (l) { return l.k === "sell"; }) ? e.payout : null };
  }
  function booked(lines, ref) {
    var ch = chosen(), row = function (l) { return '<div class="svc' + (l.k === "sell" ? " back" : "") + '" style="--lc:' + (LK[l.k] ? LK[l.k].c : "#16221f") + '"><span class="nm"><i></i><strong>' + esc(l.name) + '</strong></span><span class="amt"><b>' + esc(money(l)) + "</b>" + (l.caption ? "<small>" + esc(l.caption) + "</small>" : "") + "</span></div>"; };
    $(".card").innerHTML = '<h2 id="hsT">You\'re all set</h2>' + (ch.said ? '<p class="help">Great. You selected ' + esc(ch.said) + ".</p>" : "") +
      (ch.pick.length ? '<div class="rows three conf">' + ch.pick.filter(function (l) { return l.k !== "sell"; }).map(row).join("") +
        (ch.cost ? '<div class="svc total"><span class="nm"><strong>Estimated total cost</strong></span><span class="amt"><b>' + esc(span(ch.cost)) + "</b></span></div>" : "") +
        ch.pick.filter(function (l) { return l.k === "sell"; }).map(row).join("") + "</div>" : "") +
      lines.map(function (t) { return '<p class="help">' + esc(t) + "</p>"; }).join("") + (ref ? '<p class="help">Your job number is <b>' + esc(ref) + "</b>.</p>" : "") + '<div class="act"><button type="button" class="go" data-over>Done</button></div>';
    $(".sheet").hidden = false;
  }
  function closeSheet() { if ($(".sheet").hidden || $("[data-over]") || $(".card .go:disabled")) return false; hide(".sheet"); on.back(); return true; }

  // ── taps, holds and drags ──
  var hold = 0, held = false, at = null;
  root.addEventListener("pointerdown", function (e) {
    held = false; clearTimeout(hold); var p = e.target.closest(".pickit"); if (!p || e.pointerType === "mouse") return; at = [e.clientX, e.clientY];
    hold = setTimeout(function () { held = true; view(+p.parentNode.dataset.id, p); }, 480);
  });
  root.addEventListener("pointermove", function (e) { if (at && Math.hypot(e.clientX - at[0], e.clientY - at[1]) > 8) { clearTimeout(hold); at = null; } });
  ["pointerup", "pointercancel"].forEach(function (n) { root.addEventListener(n, function () { clearTimeout(hold); at = null; }); });
  root.addEventListener("contextmenu", function (e) { if (e.target.closest(".tile")) e.preventDefault(); });
  root.addEventListener("click", function (e) {
    if (held) { held = false; e.preventDefault(); return; }   // letting go after a hold isn't a tap
    var t = e.target, z = t.closest(".zoom"), p = t.closest(".pickit"), m = t.closest("[data-to]");
    if (z) return view(+z.parentNode.dataset.id, z);
    if (p) { var id = +p.parentNode.dataset.id; if (sel.has(id)) sel.delete(id); else sel.add(id); mark(); return on.touch(); }
    if (m) return void moveTo(Array.from(sel), m.dataset.to);
    if (t.closest("[data-clear]")) { sel.clear(); return mark(); }
    if (t.closest("[data-undo]")) return undo();
    if (t.closest("[data-done]")) return on.done();
    if (t.closest("[data-more]")) return on.another();
    if (t.closest("[data-close]") || t.classList.contains("view") || t.classList.contains("pic")) return closeView();
    if (t.closest("[data-yes]")) { if (!estimate().lines.some(function (l) { return l.chosen; })) return problem("Select at least one service to move forward."); return on.book(($("#hsMail") || {}).value); }
    if (t.closest("[data-over]")) return on.over();
    if (t.closest("[data-back]") || t.classList.contains("sheet")) closeSheet();
  });
  root.addEventListener("submit", function (e) { e.preventDefault(); var i = e.target.querySelector("input"), v = i.value; if (v.trim()) { i.value = ""; i.blur(); tell(v); } });
  root.addEventListener("keydown", function (e) {
    var p = e.target.closest(".pickit"); if (p && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); p.click(); }
    if (e.key !== "Escape") return; if (!$(".view").hidden) closeView(); else if (!closeSheet() && sel.size) { sel.clear(); mark(); }
  });
  root.addEventListener("dragstart", function (e) { var t = e.target.closest(".tile"); if (!t) return; var id = +t.dataset.id; drag = sel.has(id) ? Array.from(sel) : [id]; e.dataTransfer.setData("text/plain", String(id)); e.dataTransfer.effectAllowed = "move"; });
  function over(l) { root.querySelectorAll(".lane.over").forEach(function (x) { if (x !== l) x.classList.remove("over"); }); if (l) l.classList.add("over"); }
  root.addEventListener("dragover", function (e) { if (!drag) return; var l = e.target.closest(".lane"); over(l); if (l) e.preventDefault(); });
  root.addEventListener("drop", function (e) { var l = e.target.closest(".lane"); if (!l || !drag) return; e.preventDefault(); var ids = drag; drag = null; over(null); moveTo(ids, l.dataset.lane, "drag"); });
  root.addEventListener("dragend", function () { drag = null; over(null); });
  addEventListener("resize", function () { if (root.offsetHeight) root.style.setProperty("--barh", $(".bar").offsetHeight + "px"); });

  return { show: show, move: moveTo, undo: undo, tell: tell, chosen: chosen, setBox: setBox, estimate: estimate, range: range, count: count, money: money, summary: summary, problem: problem, busy: busy, booked: booked, closeSheet: closeSheet, label: label, lanes: LK,
    listening: function (yes) { root.dataset.ear = yes ? "on" : "off"; }, says: function (t) { $(".linda span.t").textContent = t; }, summaryOpen: function () { return !$(".sheet").hidden; } };
};
