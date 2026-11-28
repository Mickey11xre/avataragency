/**
 * Lisa, the client portal page agent, on a client's review copy. Loaded by review.js (window.AAReview) when Lisa is on.
 * Server: /api/lisa (functions/api/lisa.js). Pins and notes go through /api/review-pins, routed to Charles.
 *
 * Collapsed: the revision pill reads "Talk to Lisa" with her round portrait. Expanded: her portrait (a gold ring counts
 * down the 10-minute talk), her replies, a message bar (+ add a pin, type, mic to dictate, wave for hands-free voice),
 * and the "Request a revision" note box (shown until the conversation starts). Her voice is Grok "Luna" from /api/lisa
 * (action "speak", xAI text-to-speech), the voice Michael set for Lisa in his GrokBot app. No browser robot voice. Lisa never places a pin herself: she asks the client to tap the spot and
 * attaches the comment she wrote from the conversation. Michael's decisions, 2026-11-28.
 */
(function () {
  "use strict";
  var R = window.AAReview;
  if (!R || !R.box || R._lisa) return;
  R._lisa = true;

  var API = "/api/lisa?site=" + encodeURIComponent(R.site);
  var BASE = (document.currentScript && document.currentScript.src || "").replace(/lisa\.js.*$/, "");
  var IMG = BASE + "lisa/lisa-192.webp", IMG_SM = BASE + "lisa/lisa-96.webp";
  var name = (R.me && R.me.name) || "there";
  var WARN_AT = 180; // seconds left when Lisa gives the three-minute notice

  // ---- state ----
  var info = { live: false, status: "", talksLeft: 0, talkSeconds: 600 };
  var open = false, talkId = null, talkEnd = 0, timer = 0, warned = false, ended = false, busy = false;
  var history = [], greeted = false, muted = false, voiceMode = false, listening = false, rec = null, pendingPin = false;
  var session = 0; // bumped when the panel closes, so a reply still in flight is dropped (no voice, no actions)
  var PLACEHOLDER = "Message Lisa - Client Portal Page Agent";
  try { muted = localStorage.getItem("aa_lisa_mute") === "1"; } catch (e) {}

  // ---- helpers ----
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function call(body) {
    var o = { method: body ? "POST" : "GET", headers: { "X-Review-Code": R.code } };
    if (body) { o.headers["Content-Type"] = "application/json"; o.body = JSON.stringify(body); }
    return fetch(API, o).then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.ok) { var e = new Error(j.error || r.status); e.data = j; throw e; } return j; }); });
  }
  function mmss(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  var isMobile = function () { return innerWidth < 720; };

  // ---- icons ----
  var I = {
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    wave: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10v4M8.5 7v10M12 4v16M15.5 7v10M19 10v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    sound: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    muted: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 10l5 5M21 10l-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  };

  // ---- build ----
  var box = R.box, toggle = box.querySelector(".aa-rv-box-toggle"), form = box.querySelector("#aa-rv-box-form");
  box.classList.add("aa-lisa-on");

  // Collapsed pill: "Talk to Lisa" with her round portrait on the left (replaces the "Request a revision" label).
  var pill = el("button", "aa-lisa-pill");
  pill.type = "button";
  pill.setAttribute("aria-expanded", "false");
  pill.innerHTML = '<img src="' + IMG_SM + '" alt="" width="32" height="32"><span class="aa-lisa-pill-t">Talk to Lisa</span><span class="aa-lisa-pill-time" hidden></span>';
  toggle.hidden = true;
  box.insertBefore(pill, toggle);

  // Expanded: portrait + ring, replies, message bar. The note form (Request a revision) stays below it.
  var R_ = 46, CIRC = 2 * Math.PI * R_;
  var wrap = el("section", "aa-lisa");
  wrap.setAttribute("aria-label", "Lisa, your client portal page agent");
  wrap.hidden = true;
  wrap.innerHTML =
    '<div class="aa-lisa-head">' +
      '<div class="aa-lisa-face" data-face>' +
        '<svg class="aa-lisa-ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="' + R_ + '" class="trk"/><circle cx="50" cy="50" r="' + R_ + '" class="val" data-ring style="stroke-dasharray:' + CIRC.toFixed(1) + ';stroke-dashoffset:0"/></svg>' +
        '<img src="' + IMG + '" alt="Lisa" width="84" height="84">' +
      '</div>' +
      '<div class="aa-lisa-id"><b>Lisa</b><span data-sub>Your account manager</span><span class="aa-lisa-time" data-time hidden></span></div>' +
      '<div class="aa-lisa-tools">' +
        '<button type="button" class="aa-lisa-ic" data-act="mute" aria-label="' + (muted ? "Turn Lisa’s voice on" : "Mute Lisa’s voice") + '" title="' + (muted ? "Voice off" : "Voice on") + '">' + (muted ? I.muted : I.sound) + '</button>' +
        '<button type="button" class="aa-lisa-ic" data-act="close" aria-label="Close Lisa" title="Close">' + I.close + '</button>' +
      '</div>' +
    '</div>' +
    '<div class="aa-lisa-log" data-log role="log" aria-live="polite" hidden></div>' +
    '<div class="aa-lisa-bar" data-bar role="group" aria-label="Message Lisa">' +
      '<button type="button" class="aa-lisa-ic" data-act="pin" aria-label="Add a pin on the page" title="Add a pin">' + I.plus + '</button>' +
      '<label class="aa-rv-sr" for="aa-lisa-in">Message Lisa</label>' +
      '<input id="aa-lisa-in" data-in type="text" maxlength="1000" autocomplete="off" enterkeyhint="send" placeholder="' + PLACEHOLDER + '">' +
      '<button type="button" class="aa-lisa-ic" data-act="mic" aria-label="Speak a message" title="Speak a message">' + I.mic + '</button>' +
      '<button type="button" class="aa-lisa-ic aa-lisa-voice" data-act="voice" aria-label="Talk with Lisa hands-free" aria-pressed="false" title="Talk hands-free">' + I.wave + '</button>' +
      '<button type="button" class="aa-lisa-ic aa-lisa-send" data-send aria-label="Send" title="Send" hidden>' + I.send + '</button>' +
    '</div>';
  box.insertBefore(wrap, form);

  var log = wrap.querySelector("[data-log]"), input = wrap.querySelector("[data-in]"), ring = wrap.querySelector("[data-ring]");
  var timeEl = wrap.querySelector("[data-time]"), subEl = wrap.querySelector("[data-sub]");
  var sendBtn = wrap.querySelector("[data-send]"), voiceBtn = wrap.querySelector("[data-act=voice]"), micBtn = wrap.querySelector("[data-act=mic]");
  var pillTime = pill.querySelector(".aa-lisa-pill-time");

  // The form's Cancel closes the whole Lisa panel, as in the mockup. Its note goes to Charles (review.js routes it).
  form.querySelector("[data-act=cancel]").addEventListener("click", function () { setOpen(false); }, true);

  // ---- Project Status Summary (top right, under the site header) ----
  var statusEl = null;
  function renderStatus() {
    if (!info.status) { if (statusEl) statusEl.hidden = true; return; }
    if (!statusEl) {
      statusEl = el("aside", "aa-rv aa-lisa-status");
      statusEl.setAttribute("aria-label", "Project status summary");
      R.root.appendChild(statusEl);
      statusEl.addEventListener("click", function (ev) {
        if (ev.target.closest("[data-st-toggle]")) {
          var on = statusEl.classList.toggle("is-open");
          try { localStorage.setItem("aa_lisa_status_seen:" + R.site, info.status.length + ":" + (on ? "o" : "c")); } catch (e) {}
        }
        if (ev.target.closest("[data-st-ask]")) { statusEl.classList.remove("is-open"); setOpen(true); setTimeout(function () { input.value = "What's the latest on my project?"; send(); }, 200); }
      });
    }
    var seen = null; try { seen = localStorage.getItem("aa_lisa_status_seen:" + R.site); } catch (e) {}
    var fresh = !seen || seen.split(":")[0] !== String(info.status.length);
    statusEl.classList.toggle("is-open", fresh && !isMobile());
    statusEl.classList.toggle("is-new", fresh);
    statusEl.innerHTML =
      '<button type="button" class="aa-lisa-st-chip" data-st-toggle aria-expanded="false"><span class="dot" aria-hidden="true"></span>Project status</button>' +
      '<div class="aa-lisa-st-card"><div class="aa-lisa-st-h"><b>Project Status Summary</b><button type="button" class="aa-lisa-ic" data-st-toggle aria-label="Hide project status">' + I.close + '</button></div>' +
      '<div class="aa-lisa-st-body">' + esc(info.status).replace(/\n{2,}/g, "</p><p>").replace(/\n/g, "<br>").replace(/^/, "<p>").replace(/$/, "</p>") + '</div>' +
      '<button type="button" class="aa-lisa-st-ask" data-st-ask>Ask Lisa about it</button></div>';
    statusEl.hidden = false;
  }

  // ---- open / close ----
  // "Talk to Lisa" opens her hands-free: she says hello out loud and then listens (Michael, 2026-11-28).
  // Closing her (X, Cancel, Esc) ENDS the talk: the timer stops and disappears, any reply still on its way is dropped,
  // and nothing more is sent to the model. Opening her again starts a fresh talk (it counts only when a message is sent).
  function setOpen(on, handsFree) {
    open = !!on;
    wrap.hidden = !open;
    pill.hidden = open;
    pill.setAttribute("aria-expanded", open ? "true" : "false");
    box.classList.toggle("aa-lisa-open", open);
    if (open) {
      if (statusEl) statusEl.classList.remove("is-open"); // keep the status card from sitting under Lisa
      // Compact from the start: no "Request a revision" box unless Lisa can't talk (not set up / out of talks).
      R.setBoxOpen(!info.live || (!talkId && info.talksLeft <= 0));
      if (handsFree && SR && info.live && !ended && (talkId || info.talksLeft > 0)) setVoiceMode(true, true);
      if (!greeted) greet();
      loadFiller();
      setTimeout(function () { if (!isMobile()) input.focus(); }, 30);
    } else {
      R.setBoxOpen(false);
      setVoiceMode(false);
      stopAudio();
      if (pendingPin) R.cancelPin();
      resetTalk();
    }
    updatePill();
  }
  // When a talk ends (closed, time up, or the page is left), the server emails Charles a summary and the full
  // transcript, once per talk, so he can brief Lisa (GrokBot) for this client and project.
  function reportTalk(ending) {
    if (!talkId || !history.length) return;
    var body = JSON.stringify({ action: "report", talkId: talkId, messages: history.slice(-120), page: { path: R.pagePath(), title: R.pageTitle() }, ending: ending });
    try { fetch(API, { method: "POST", keepalive: body.length < 60000, headers: { "X-Review-Code": R.code, "Content-Type": "application/json" }, body: body }).catch(function () {}); } catch (e) {}
  }
  addEventListener("pagehide", function () { if (talkId && !ended) reportTalk("left page"); });
  function resetTalk() {
    if (!ended) reportTalk("closed");
    session++;
    clearInterval(timer); timer = 0;
    talkId = null; talkEnd = 0; warned = false; ended = false; busy = false;
    history = []; greeted = false; pendingPin = false;
    log.innerHTML = ""; log.hidden = true; input.value = ""; sendBtn.hidden = true;
    timeEl.hidden = true; subEl.hidden = false;
    ring.style.strokeDashoffset = "0";
    wrap.classList.remove("is-low", "is-busy");
    disableInput(false);
  }
  function setVoiceMode(on, quiet) {
    voiceMode = !!on;
    voiceBtn.classList.toggle("on", voiceMode); voiceBtn.setAttribute("aria-pressed", voiceMode ? "true" : "false");
    if (voiceMode && muted) { muted = false; var mb = wrap.querySelector("[data-act=mute]"); mb.innerHTML = I.sound; mb.title = "Voice on"; mb.setAttribute("aria-label", "Mute Lisa’s voice"); }
    if (!voiceMode) stopListening(); else if (!quiet) listen();
  }
  function updatePill() {
    var running = talkId && !ended;
    pillTime.hidden = !running;
    if (running) pillTime.textContent = mmss((talkEnd - Date.now()) / 1000);
    pill.classList.toggle("is-pinning", pendingPin);
    pill.querySelector(".aa-lisa-pill-t").textContent = pendingPin ? "Tap the spot to pin" : "Talk to Lisa";
  }
  pill.addEventListener("click", function () {
    if (pendingPin) { R.cancelPin(); return; }
    if (open) { wrap.hidden = false; pill.hidden = true; return; } // back from placing a pin on a phone
    unlockAudio(); // inside the click, so Safari lets Lisa's voice play later
    setOpen(true, true);
  });

  // ---- conversation ----
  function bubble(who, text, cls) {
    log.hidden = false;
    var b = el("div", "aa-lisa-msg " + who + (cls ? " " + cls : ""));
    b.innerHTML = text;
    log.appendChild(b);
    log.scrollTop = log.scrollHeight;
    return b;
  }
  function lisaSays(text, opts) {
    bubble("lisa", esc(text));
    if (!(opts && opts.silent)) speak(text);
  }
  function greet() {
    greeted = true;
    if (!info.live) { lisaSays("Hello, " + name + ". I’m being set up right now, so for today please use the note box below and Charles will get it.", { silent: true }); return; }
    if (info.talksLeft <= 0 && !talkId) { lisaSays("Hello, " + name + ". We’ve had our talks for today. You can still leave a note below and Charles will get it.", { silent: true }); disableInput(true); return; }
    lisaSays("Hello, " + name + ". Is there anything I can help you with today?");
  }
  function startTalk() {
    if (talkId) return Promise.resolve();
    return call({ action: "start" }).then(function (j) {
      talkId = j.talkId; info.talksLeft = j.talksLeft;
      talkEnd = Date.now() + j.talkSeconds * 1000; info.talkSeconds = j.talkSeconds;
      timeEl.hidden = false; subEl.hidden = true;
      clearInterval(timer); timer = setInterval(tickTime, 500); tickTime();
    });
  }
  function tickTime() {
    var left = (talkEnd - Date.now()) / 1000;
    timeEl.textContent = mmss(left) + " left";
    ring.style.strokeDashoffset = (CIRC * (1 - Math.max(0, left) / info.talkSeconds)).toFixed(1);
    wrap.classList.toggle("is-low", left <= WARN_AT);
    updatePill();
    if (!warned && left <= WARN_AT && left > 0) { warned = true; lisaSays("We have 3 more minutes to talk today."); }
    if (left <= 0) endTalk();
  }
  function endTalk() {
    if (ended) return;
    ended = true; clearInterval(timer);
    timeEl.textContent = "Time’s up";
    setVoiceMode(false);
    R.cancelPin();
    var waiting = R.unsent().length;
    history.push({ role: "assistant", content: "That’s our time for today." });
    lisaSays("That’s our time for today, " + name + "." + (waiting ? " You have " + waiting + " revision" + (waiting === 1 ? "" : "s") + " waiting; the Send to Charles button on the bar will send " + (waiting === 1 ? "it" : "them") + "." : "") + " Charles will follow up on anything still open.");
    disableInput(true);
    updatePill();
    reportTalk("time up");
  }
  function disableInput(on) {
    input.disabled = on; micBtn.disabled = on; voiceBtn.disabled = on; sendBtn.disabled = on;
    wrap.querySelector("[data-act=pin]").disabled = false; // pins by hand always work
    input.placeholder = on ? "You can still add pins or write a note below" : PLACEHOLDER;
  }

  function commentsSummary() {
    return R.comments().map(function (c) {
      var fix = null; (c.replies || []).forEach(function (r) { if (r.kind === "fix") fix = r.text; });
      return { n: c.n, page: c.page, status: c.status === "resolved" ? "done" : c.status, text: c.text, unsent: c.round === null && R.me && c.by === R.me.name, fix: fix };
    });
  }

  function send(text, hidden) {
    text = (text != null ? text : input.value).trim();
    if (!text || busy || ended || !open) return;
    if (!hidden) { input.value = ""; sendBtn.hidden = true; bubble("me", esc(text)); }
    history.push({ role: "user", content: text });
    R.setBoxOpen(false);
    busy = true; wrap.classList.add("is-busy");
    var s = session;
    var dots = bubble("lisa", '<span class="aa-lisa-dots" aria-label="Lisa is typing"><i></i><i></i><i></i></span>', "typing");
    var fillerTimer = hidden ? 0 : setTimeout(function () { if (busy && s === session) playFiller(); }, FILLER_MS);
    startTalk()
      .then(function () {
        if (s !== session) throw new Error("closed");
        return call({ action: "chat", talkId: talkId, messages: history, page: { path: R.pagePath(), title: R.pageTitle() }, comments: commentsSummary() });
      })
      .then(function (j) {
        if (s !== session) return;
        dots.remove();
        history.push({ role: "assistant", content: j.reply });
        lisaSays(j.reply);
        (j.actions || []).forEach(doAction);
      })
      .catch(function (e) {
        if (s !== session) return;
        dots.remove();
        history.pop();
        var m = String(e.message);
        if (m === "daily limit") { lisaSays("We’ve had our talks for today, " + name + ". Please leave a note below and Charles will get it."); disableInput(true); }
        else if (m === "monthly limit") { lisaSays("We’ve used today’s time. Charles will follow up.", { silent: true }); disableInput(true); }
        else if (m === "time up") endTalk();
        else if (m === "not live") { lisaSays("I’m being set up right now. Please use the note box below and Charles will get it.", { silent: true }); R.setBoxOpen(true); }
        else lisaSays("Sorry, I didn’t catch that. Could you say it once more?", { silent: true });
      })
      .then(function () { clearTimeout(fillerTimer); if (s === session) { busy = false; wrap.classList.remove("is-busy"); } });
  }

  // ---- Lisa's actions ----
  function doAction(a) {
    if (a.type === "draft") {
      R.setDraft(a.comment);
      bubble("sys", "<b>Your comment is ready</b><span>" + esc(a.comment) + "</span><span>Click <b>Add comment</b>, then tap the spot. It will be filled in for you to check and save.</span>", "note");
    }
    if (a.type === "pin") {
      pendingPin = true;
      var chip = bubble("sys", '<b>Tap the spot on the page</b><span>' + esc(a.comment) + '</span><button type="button" class="aa-lisa-link" data-cancel-pin>Cancel</button>', "pin");
      chip.querySelector("[data-cancel-pin]").addEventListener("click", function () { R.cancelPin(); });
      if (isMobile()) { wrap.hidden = true; pill.hidden = false; }
      updatePill();
      R.pinFor(a.comment, function (c) {
        pendingPin = false;
        chip.classList.add("is-done");
        var cb = chip.querySelector("[data-cancel-pin]"); if (cb) cb.remove();
        if (isMobile() && open) { wrap.hidden = false; pill.hidden = true; }
        updatePill();
        if (c) {
          chip.querySelector("b").textContent = "Pin #" + c.n + " saved";
          send("[Page] The client placed pin #" + c.n + (c.anchor && c.anchor.snippet ? " near “" + c.anchor.snippet + "”" : "") + " with the note: " + c.text, true);
        } else {
          chip.querySelector("b").textContent = "Pin cancelled";
          history.push({ role: "user", content: "[Page] The client cancelled placing that pin." });
        }
      });
    }
    if (a.type === "note") {
      var nchip = bubble("sys", "<b>Note for Charles</b><span>" + esc(a.note) + "</span>", "note");
      R.noteToCharles(a.note).then(function (j) { nchip.querySelector("b").textContent = "Sent to Charles (#" + j.comment.n + ")"; nchip.classList.add("is-done"); })
        .catch(function () { nchip.querySelector("b").textContent = "Could not send the note. Please use the note box below."; R.setBoxOpen(true); });
    }
    if (a.type === "send") {
      var n = R.unsent().length;
      if (!n) { bubble("sys", "<b>Nothing waiting to send.</b>", "note"); return; }
      var card = bubble("sys", "<b>Send " + n + " revision" + (n === 1 ? "" : "s") + " to Charles?</b><span class=\"aa-lisa-acts\"><button type=\"button\" class=\"aa-lisa-go\" data-go>Send</button><button type=\"button\" class=\"aa-lisa-link\" data-no>Not yet</button></span>", "confirm");
      card.querySelector("[data-go]").addEventListener("click", function (ev) {
        ev.target.disabled = true;
        R.sendRound().then(function (j) {
          card.innerHTML = "<b>Sent to Charles</b><span>" + j.count + " revision" + (j.count === 1 ? "" : "s") + ", round " + j.round + ".</span>"; card.classList.add("is-done");
          lisaSays("Done. Charles has your revisions, and Michael approves every change before it reaches you.");
        }).catch(function () { ev.target.disabled = false; card.querySelector("b").textContent = "Could not send. Try again, or use Send to Charles on the bar."; });
      });
      card.querySelector("[data-no]").addEventListener("click", function () { card.innerHTML = "<b>Not sent yet.</b><span>They stay saved; send them any time.</span>"; card.classList.add("is-done"); });
    }
  }
  // Her + button = the bar's Add comment button. Lisa stays open (closing her would end the talk).
  function manualPin() {
    R.cancelPin();
    if (isMobile()) { wrap.hidden = true; pill.hidden = false; } // make room on a phone; the pill brings her back
    var btn = R.root.querySelector(".aa-rv-bar [data-act=pin]"); if (btn) btn.click();
  }
  // The reviewer saved a comment with Add comment: tell Lisa, so she can confirm it by number.
  R.onComment = function (c) {
    if (isMobile() && open) { wrap.hidden = false; pill.hidden = true; }
    if (!open || ended || !history.length) return;
    send("[Page] The client placed pin #" + c.n + (c.anchor && c.anchor.snippet ? " near “" + c.anchor.snippet + "”" : "") + " with the comment: " + c.text, true);
  };

  // ---- voice: speech out (Grok "Luna", fetched from /api/lisa as mp3) ----
  // If the voice can't be fetched or played, Lisa stays silent (her words are on screen) and hands-free carries on.
  var audio = new Audio(), speakSeq = 0, audioUrl = null;
  // "One moment." in her voice, fetched once per page, played when a reply takes longer than FILLER_MS.
  var FILLER_TEXT = "One moment.", FILLER_MS = 1600, fillerBlob = null, fillerAsked = false;
  function loadFiller() {
    if (fillerAsked || muted || !info.live) return; fillerAsked = true;
    fetch(API, { method: "POST", headers: { "X-Review-Code": R.code, "Content-Type": "application/json" }, body: JSON.stringify({ action: "speak", text: FILLER_TEXT }) })
      .then(function (r) { if (r.ok) return r.blob(); }).then(function (b) { if (b && b.size) fillerBlob = b; }).catch(function () {});
  }
  function playFiller() {
    if (muted || !fillerBlob || !open || wrap.classList.contains("is-speaking")) return;
    stopAudio(); stopListening();
    var my = speakSeq;
    audioUrl = URL.createObjectURL(fillerBlob);
    wrap.classList.add("is-speaking");
    audio.onended = audio.onerror = function () { if (my === speakSeq) stopAudio(); }; // no listening yet: her answer is coming
    audio.src = audioUrl;
    var p = audio.play(); if (p && p.catch) p.catch(function () { if (my === speakSeq) stopAudio(); });
  }
  var SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
  function unlockAudio() { try { audio.src = SILENT; var p = audio.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  function stopAudio() {
    speakSeq++;
    try { audio.pause(); } catch (e) {}
    if (audioUrl) { URL.revokeObjectURL(audioUrl); audioUrl = null; }
    wrap.classList.remove("is-speaking");
  }
  function speak(text) {
    if (muted || !text || !info.live) { afterSpeak(); return; }
    stopAudio(); stopListening();
    var my = speakSeq, s = session;
    wrap.classList.add("is-speaking");
    function done() { if (my !== speakSeq) return; stopAudio(); afterSpeak(); }
    fetch(API, { method: "POST", headers: { "X-Review-Code": R.code, "Content-Type": "application/json" }, body: JSON.stringify({ action: "speak", text: text }) })
      .then(function (r) { if (!r.ok) throw new Error("voice " + r.status); return r.blob(); })
      .then(function (blob) {
        if (my !== speakSeq || s !== session || !open) return;
        audioUrl = URL.createObjectURL(blob);
        audio.onended = done; audio.onerror = done;
        audio.src = audioUrl;
        var p = audio.play(); if (p && p.catch) p.catch(done);
      })
      .catch(done);
  }
  function afterSpeak() { if (voiceMode && open && !ended && !pendingPin) setTimeout(listen, 250); }

  // ---- voice: speech in ----
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { micBtn.hidden = true; voiceBtn.hidden = true; }
  function listen(once) {
    if (!SR || !open || listening || ended || busy) return;
    rec = new SR(); rec.lang = "en-US"; rec.interimResults = true; rec.continuous = false;
    var finalText = "";
    rec.onresult = function (ev) {
      var t = ""; for (var i = ev.resultIndex; i < ev.results.length; i++) { t += ev.results[i][0].transcript; if (ev.results[i].isFinal) finalText += ev.results[i][0].transcript; }
      input.value = finalText || t;
    };
    rec.onerror = function (ev) { if (ev.error === "not-allowed" || ev.error === "service-not-allowed") { setVoiceMode(false); R.toast("Allow the microphone to talk with Lisa, or type instead.", 3600); } };
    rec.onend = function () {
      listening = false; wrap.classList.remove("is-listening"); micBtn.classList.remove("on");
      if (!open) return; // closed while listening: send nothing
      var t = (finalText || input.value).trim();
      if (t) send(t); else if (voiceMode && !busy && !ended) setTimeout(listen, 400);
    };
    listening = true; wrap.classList.add("is-listening"); if (once) micBtn.classList.add("on");
    try { rec.start(); } catch (e) { listening = false; }
  }
  function stopListening() { if (rec && listening) { try { rec.abort(); } catch (e) {} } listening = false; wrap.classList.remove("is-listening"); micBtn.classList.remove("on"); }

  // ---- events ----
  wrap.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-act]"); if (!b || b.disabled) return;
    var act = b.dataset.act;
    if (act === "close") return setOpen(false);
    if (act === "pin") return manualPin();
    if (act === "mute") {
      muted = !muted; try { localStorage.setItem("aa_lisa_mute", muted ? "1" : "0"); } catch (e) {}
      if (muted) { stopAudio(); if (voiceMode && !busy) listen(); }
      b.innerHTML = muted ? I.muted : I.sound; b.title = muted ? "Voice off" : "Voice on";
      b.setAttribute("aria-label", muted ? "Turn Lisa’s voice on" : "Mute Lisa’s voice");
      return;
    }
    if (act === "mic") { if (listening) stopListening(); else listen(true); return; }
    if (act === "voice") {
      setVoiceMode(!voiceMode);
    }
  });
  sendBtn.addEventListener("click", function () { send(); });
  input.addEventListener("keydown", function (ev) { if (ev.key === "Enter" && !ev.isComposing) { ev.preventDefault(); send(); } });
  input.addEventListener("input", function () { sendBtn.hidden = !input.value.trim(); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && open && !pendingPin && document.activeElement === input) setOpen(false); });

  // ---- boot ----
  call().then(function (j) { info = j; renderStatus(); }).catch(function () { info.live = false; });
})();
