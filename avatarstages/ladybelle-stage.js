/* 2026-12-05 (Ada, STAGED, not deployed; ported from the talesofladybelle copy):
 *  · 5-minute FREE DEMO, ONLY on stages that carry data-demo (Adele's two portal pages). /work, /avatarstages and
 *    /_voicetest have no data-demo, so they behave as before (10-minute cap, no badge).
 *    On a demo stage (Michael 12-05: free demo, no subscription): a Lady Belle countdown badge on the stage (MM:SS, warn <= 60 s, critical <= 30 s) starts from the server's remaining time
 *    (its token endpoint -> demo.remaining_s). At 0:00 she finishes the Story Time page she is reading (or the
 *    sentence she is saying), then the session is ended with the SDK's destroy() so billing stops, the end is reported
 *    to the data-demo endpoint, and the Lady Belle sleep overlay shows. The server refuses new sessions once the free
 *    minutes are used, so a reload or cleared localStorage does not reset it.
 *  · Story Time reads the FINISHED book (Lady Belle Finds a Home, final KDP interior v3), one printed page at a time,
 *    fetched page by page from the talesofladybelle.com book endpoint (data-book overrides): the words are not in this repo.
 */
/* Lady Belle's stage: the fifth stage on the private /avatarstages page (below Matt), and case 10 on /work (Michael,
 * 9 Oct: "create a Lady Belle stage using the avatar stage specifications and place it below Matt the Plumber").
 * Lady Belle is the white Snoodle puppy of Adele Harrison's "Tales of Lady Belle: Fruit of the Spirit" picture books
 * (an AvatarAgency client). Her talkers are CHILDREN: nothing on this panel asks a child for anything.
 *
 * Built from matt-stage.js (same look, layout, one-live-avatar rules and live-session code).
 * Panel, top to bottom (Michael, 9 Oct): "Tales of Lady Belle: Fruit of the Spirit Book Series", "Fruit of the Spirit
 * Values", "Join Our Mailing List" (for grown-ups; a DEMO like the other stages: nothing is sent anywhere).
 *
 * Intro: the photoreal NV2 take (Seedance 2.5 job 0977dd5c, approved 9 Oct); the poster is that take's own frame 0.
 * "Talk to Lady Belle" runs her NV2 avatar (twin 876cbc62, her own stage agent) through the gated
 * functions/avatarstages/api/ladybelle-token.js. Until 9 Oct it borrowed the NV1 agent 8ef4a703 of /ladybelle as a
 * placeholder; that agent and its public /api/ladybelle-token are untouched.
 *
 * One live avatar at a time, across all five stages: she ends Ava, Maya, Paul or Matt before she starts, and her
 * capture-phase guard ends her before any of theirs starts. Their scripts are unchanged.
 */
(function () {
  "use strict";
  var stage = document.getElementById("ladybelle-stage");
  if (!stage) return;
  var RM = document.documentElement.classList.contains("rm");
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var track = function (n, p) { try { if (window.gtag) gtag("event", n, p || {}); } catch (e) {} };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var CFG = {
    LIVE: true,          // her NV2 agent (9 Oct); false = "Talk to Lady Belle · coming soon"
    // Gated by default (/work, /avatarstages). A page can override both with data-token / data-seen-path on the stage:
    // Adele's portal embed uses the public, origin-checked /api/ladybelle-nv2-token. /api/ladybelle-token stays NV1.
    TOKEN_ENDPOINT: stage.getAttribute("data-token") || "/avatarstages/api/ladybelle-token",
    SEEN_PATH: stage.getAttribute("data-seen-path") || "/avatarstages",
    SDK_URL: "https://cdn.jsdelivr.net/npm/@touchcastllc/napster-companion-api@1.5.0/lib/index.standalone.js",
    CAP_S: 600,          // ten-minute session cap, as on every stage (the 5-minute free demo below ends her sooner)
    BOOK_ENDPOINT: stage.getAttribute("data-book") || "https://talesofladybelle.com/api/ladybelle-book",   // the book lives on the client site
    BRAND: stage.getAttribute("data-brand") || "/clients/aharrison/lady-belle-brand/",   // Lady Belle logos for the badge + overlay (outside the /avatarstages gate)
    DEMO_ENDPOINT: stage.getAttribute("data-demo") || "",   // "" = no free-demo timer on this stage copy
    DEMO_FINISH_PAGE_MAX_S: 120,   // at 0:00, how long she may take to finish the page she is reading
    DEMO_FINISH_TALK_MAX_S: 12,    // ... or the sentence she is saying in ordinary talk
    INTRO_END: 26.9,     // media/ladybelle-intro.mp4 is 27.1 s: speech ends at 26.4 s
  };

  var avStage = $(".stage-av", stage), vid = $(".ava-video", stage), capBox = $(".ava-caption", stage), hearBtn = $(".ava-sound", stage),
    talkBtn = $(".ava-talk", stage), toast = $(".ava-toast", stage), mount = $("#ladybelle-mount");
  var panel = $("#ladybelle-panel"), body = $(".panel-body", panel), titleEl = $(".panel-title", panel), backBtn = $(".panel-back", panel), flag = $(".panel-flag", panel);
  var pageEl = document.createElement("span"); pageEl.className = "panel-page"; pageEl.hidden = true; pageEl.setAttribute("aria-live", "polite");
  flag.parentNode.insertBefore(pageEl, flag);
  var instance = null, liveState = "idle";   // idle | connecting | live

  /* ═════════ Content ═════════ */
  var IC = {
    book: '<svg viewBox="0 0 24 24"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 0 1.5-1.5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 19.5s-7.5-4.4-7.5-9.6A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.5 2.5c0 5.2-7.5 9.6-7.5 9.6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    arrow: '<svg><use href="#i-arrow"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 3.8l2.4 5 5.4.7-4 3.7 1 5.4L12 16l-4.8 2.6 1-5.4-4-3.7 5.4-.7z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  };
  /* ═════════ Kindness Story Time: Lady Belle reads Book One to the child ═════════
     2026-12-05 (Ada, STAGED): the FINISHED book, Lady Belle Finds a Home (final KDP interior v3, 2026-12-02), replaces
     the August-draft prototype (pages 1-4, "Forever Home", "Illustration coming soon"). ONE printed page per turn, no
     spreads (Michael 12-05), printed pages p05-p27. The words and page images are NOT in this repo (it is public on
     GitHub): they come page by page from the Tales of Lady Belle site's book endpoint (CFG.BOOK_ENDPOINT, CORS-allowed
     for avataragency.ai). Lady Belle turns the pages herself with show_page (the page appears, and the tool hands her
     that page's exact text). */
  var STORY = { title: "Lady Belle Finds a Home", pages: [] };   // pages[n-1] = { image, paragraphs, print } once fetched
  var NPAGES = 23;                                                 // replaced by the server's count on first load
  var bookMeta = null, pageLoads = {};
  // 12-05 (Deming QC MAJOR-A1): the book endpoint needs a short-lived signed page token, minted with each live session's
  // Napster token (data.book). Without one, Story Time shows a "press Read to me" note and fetches nothing.
  var BOOK = { token: "", exp: 0 };
  var BOOK_LOCKED = "Press \u201cRead to me\u201d and Lady Belle will open the book for you.";
  var bookOk = function () { return !!BOOK.token && Date.now() / 1000 < BOOK.exp - 5; };
  var withT = function (u) { return u + (u.indexOf("?") < 0 ? "?" : "&") + "t=" + encodeURIComponent(BOOK.token); };
  var lockedErr = function () { var e = new Error("book locked"); e.locked = true; return e; };
  // 12-05 evening (Deming residual MAJOR): the server paces the book (a token opens page n only after the reader's demo time has
  // earned it: 429 too_fast + retry_after). So the page no longer prefetches the whole book: the current page, and at most the
  // NEXT one. A page the server isn't ready to give yet is waited for (retry_after), not hammered. When the token runs out,
  // or the sleep overlay shows, the book closes again and the cached pages are dropped.
  var bookUrl = function (u) { try { return new URL(u, new URL(CFG.BOOK_ENDPOINT, location.href)).href; } catch (e) { return u; } };   // images are relative to the book's site
  var bookTimer = null, aheadLoads = {};
  function closeBook() {
    clearTimeout(bookTimer); BOOK.token = ""; BOOK.exp = 0; bookMeta = null; pageLoads = {}; aheadLoads = {}; STORY.pages = [];
    if (S.mode === "story") render({});
  }
  function setBookToken(b) {
    if (!b || !b.token) return;
    BOOK.token = b.token; BOOK.exp = b.exp || 0; bookMeta = null; pageLoads = {}; aheadLoads = {};
    clearTimeout(bookTimer); if (BOOK.exp) bookTimer = setTimeout(closeBook, Math.max(1000, BOOK.exp * 1000 - Date.now()));
    if (S.mode === "story" && !STORY.pages[S.story.page - 1]) render({});
  }
  function loadBook() {
    if (!bookOk()) return Promise.reject(lockedErr());
    if (!bookMeta) bookMeta = fetch(withT(CFG.BOOK_ENDPOINT), { credentials: "omit" }).then(function (r) { if (r.status === 403) throw lockedErr(); if (!r.ok) throw new Error("book " + r.status); return r.json(); })
      .then(function (m) { STORY.title = m.title || STORY.title; NPAGES = m.pages || NPAGES; return m; }, function (e) { bookMeta = null; throw e; });
    return bookMeta;
  }
  function fetchPage(n) {
    return fetch(withT(CFG.BOOK_ENDPOINT + "?page=" + n), { credentials: "omit" }).then(function (r) {
      if (r.status === 403) throw lockedErr();
      if (r.status === 429) return r.json().then(function (j) { return j || {}; }, function () { return {}; }).then(function (j) { var e = new Error("too fast"); e.tooFast = true; e.retry = j.retry_after; throw e; });
      if (!r.ok) throw new Error("page " + r.status);
      return r.json();
    });
  }
  function doLoad(n, ahead) {
    return loadBook().then(function () {
      var attempt = function (k) {
        return fetchPage(n).catch(function (e) {
          if (e.tooFast && !ahead && k < 4 && e.retry && e.retry <= 30) return new Promise(function (res) { setTimeout(res, (e.retry + 1) * 1000); }).then(function () { return attempt(k + 1); });
          throw e;
        });
      };
      return attempt(0);
    }).then(function (pg) {
      STORY.pages[n - 1] = pg;
      if (pg.image) { pg.image = bookUrl(pg.image); var im = new Image(); im.src = pg.image; }   // warm the picture
      if (S.mode === "story" && S.story.page === n) render({});
      return pg;
    });
  }
  function warmAhead(n) {   // at most one page ahead of the page being read; failures are silent (no retry)
    if (n >= NPAGES || STORY.pages[n] || aheadLoads[n + 1] || pageLoads[n + 1] || !bookOk()) return;
    setTimeout(function () { if (STORY.pages[n] || aheadLoads[n + 1] || pageLoads[n + 1]) return; aheadLoads[n + 1] = doLoad(n + 1, true).then(function () { delete aheadLoads[n + 1]; }, function () { delete aheadLoads[n + 1]; }); }, 400);
  }
  function loadPage(n) {
    if (STORY.pages[n - 1]) { warmAhead(n); return Promise.resolve(STORY.pages[n - 1]); }
    if (!pageLoads[n]) pageLoads[n] = (aheadLoads[n] || Promise.resolve()).then(function () { return STORY.pages[n - 1] || doLoad(n, false); })
      .then(function (pg) { warmAhead(n); return pg; }, function (e) { delete pageLoads[n]; throw e; });
    return pageLoads[n];
  }
  var pageText = function (n) { var p = STORY.pages[n - 1]; return p ? p.paragraphs.join("\n\n") : ""; };
  // What she READS: the page words exactly. ⛔ No "..." pause markers: with the Emmaline twin voice every "…" came out as an
  // audible inhale or cough after each sentence (Michael, 21 Oct). Pacing is asked for in READ_RULE instead.
  var readText = function (n) { return loadPage(n).then(function () { return pageText(n); }); };
  var PAGE_PAUSE_MS = 2500;   // a turned page shows its picture this long before she starts reading it
  // From the approved /ladybelle page ("about the books") and the series bible: no invented titles, dates or prices.
  var SERIES = [
    "Tales of Lady Belle: Fruit of the Spirit is a Christian children's picture-book series by Adele Harrison.",
    "Each book follows Lady Belle, a little white Snoodle puppy, through her first year in her new home, one season and one virtue at a time.",
    "The first book is about kindness.",
    "The pictures show the world from the pets' point of view: mostly black and white, except for the animal in focus.",
  ];
  // Galatians 5:22-23, the nine fruits the series teaches, each in words a young child can hold on to.
  var FRUITS = [
    { id: "love", name: "Love", text: "Caring for others, even when it isn't easy." },
    { id: "joy", name: "Joy", text: "A happy heart that keeps shining, even on gray days." },
    { id: "peace", name: "Peace", text: "Feeling calm inside, and helping others feel calm too." },
    { id: "patience", name: "Patience", text: "Waiting kindly, without fussing." },
    { id: "kindness", name: "Kindness", text: "Doing something nice for someone, just because." },
    { id: "goodness", name: "Goodness", text: "Choosing what is right, even when no one is watching." },
    { id: "faithfulness", name: "Faithfulness", text: "Keeping your promises and being a friend others can count on." },
    { id: "gentleness", name: "Gentleness", text: "Soft words and soft paws, with everyone." },
    { id: "selfcontrol", name: "Self-control", text: "Stopping to think before you act." },
  ];

  /* ═════════ State + rendering ═════════ */
  var S = { mode: "home", hist: [], review: null, list: { name: "", email: "", adult: false },
    story: { page: 1, reading: false, paused: false, pendingRead: false, waiting: false } };
  var TITLES = { home: "Hi, friend!", story: "Kindness Story Time", storyEnd: "Kindness Story Time", books: "The book series", values: "Fruit of the Spirit", list: "Join our mailing list", listDone: "Demo" };
  var emit = function (text, speak) {
    if (!instance || !instance.sendCommand) return;
    try { instance.sendCommand({ type: "send_message", data: { text: "[Booking panel] " + text, role: "system", trigger_response: !!speak } }); } catch (e) {}
  };
  function go(mode, opts) {
    opts = opts || {};
    if (!opts.replace && S.mode !== mode) S.hist.push(S.mode);
    if (S.mode !== mode) S.review = null;
    S.mode = mode; render(opts);
  }
  function goBack() { S.mode = S.hist.pop() || "home"; S.review = null; render({}); }
  backBtn.addEventListener("click", goBack);

  var field = function (id, lbl, type, val, attrs) {
    return '<div class="p-field"><label for="lb-' + id + '">' + lbl + '</label><input id="lb-' + id + '" type="' + type + '" value="' + esc(val) + '" ' + (attrs || "") + "></div>";
  };
  function act(id, icon, title, sub) { return '<button class="p-act" type="button" data-act="' + id + '"><i>' + icon + "</i><span><b>" + title + "</b><small>" + sub + "</small></span>" + IC.arrow + "</button>"; }
  var tr = function (v) { return String(v || "").trim(); };
  var validEmail = function (e) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e); };

  // "Is this correct?" before anything is "sent", as on every stage.
  var sigOf = function () { return [tr(S.list.name), tr(S.list.email).toLowerCase(), S.list.adult ? "a" : ""].join("|"); };
  var reviewFresh = function () { return !!(S.review && S.review.sig === sigOf()); };
  function reviewCard() {
    return '<div class="p-review"><p class="p-label">Is this correct?</p><dl class="p-rv"><div><dt>Name</dt><dd>' + esc(tr(S.list.name)) + "</dd></div><div><dt>Email</dt><dd>" + esc(tr(S.list.email)) +
      '</dd></div></dl><p class="p-sub">Please check your details. Nothing is sent until you confirm.</p><div class="p-rv-acts"><button class="btn btn-gold btn-sm p-go" type="button" data-act="review-yes">Yes, sign me up ' +
      IC.arrow + '</button><button class="btn btn-ghost btn-sm" type="button" data-act="review-edit">Edit</button></div></div>';
  }
  function openReview(fromTwin) {
    if (S.mode !== "list") go("list");
    S.review = { sig: sigOf(), at: Date.now(), ok: false }; render({});
    var b = $('[data-act="review-yes"]', body); if (b && !fromTwin) b.focus({ preventScroll: true });
    if (!fromTwin) emit("A grown-up is reviewing their mailing-list details (name " + tr(S.list.name) + ", email " + tr(S.list.email) + "). Nothing is sent yet.", false);
  }

  var VIEWS = {
    home: function () {
      return '<p class="p-sub">' + (CFG.LIVE ? "Tap an option below — or press Talk to Lady Belle to talk with me." : "Tap an option below. Lady Belle's live conversation is coming soon.") + '</p><div class="p-actions">' +
        act("story", IC.star, "Kindness Story Time", "Lady Belle reads her story to you") +
        act("books", IC.book, "Tales of Lady Belle: Fruit of the Spirit Book Series", "Meet the books") +
        act("values", IC.heart, "Fruit of the Spirit Values", "Love, joy, peace and more") +
        act("list", IC.mail, "Join Our Mailing List", "For grown-ups: book news") + "</div>";
    },
    story: function () {
      var n = S.story.page, p = STORY.pages[n - 1], st = S.story, live = liveState !== "idle", reading = st.reading && live;
      var ctrl = reading
        ? (st.paused ? '<button class="btn btn-gold btn-sm" type="button" data-act="story-continue">Keep reading ' + IC.arrow + "</button>"
          : '<button class="btn btn-ghost btn-sm" type="button" data-act="story-question">✋ I have a question</button>')
        : '<button class="btn btn-gold btn-sm" type="button" data-act="story-read">' + (n === 1 ? "Read to me" : "Read from here") + " " + IC.arrow + "</button>";
      // While she reads, Next becomes "Turn the page" - it glows once she has finished the page and is waiting for the child.
      var next = reading
        ? '<button class="btn btn-sm ' + (st.waiting ? "btn-gold lb-turn-ready" : "btn-ghost") + '" type="button" data-act="story-next"' + (n === NPAGES ? " hidden" : "") + ">Turn the page ›</button>"
        : '<button class="btn btn-ghost btn-sm" type="button" data-act="story-next"' + (n === NPAGES ? " disabled" : "") + ">Turn the page ›</button>";
      return '<div class="lb-story">' +   // no title heading above the picture; "Page n of N" lives in the panel header (renderChrome)
        '<div class="lb-book"><div class="lb-page">' + (p && p.image
          ? '<figure class="lb-art lb-art-img"><img src="' + esc(p.image) + '" alt="' + esc(STORY.title) + ", page " + n + '" width="1200" height="1200" decoding="async"></figure>'
          : '<figure class="lb-art"><span>' + (p ? "" : "Opening the book…") + "</span></figure>") +
        // The page's words are NOT shown on the panel (Michael, 21 Oct): Lady Belle reads them and live captions under her
        // carry them on the stage. Kept in the page for screen readers only. Same as talesofladybelle 683f988.
        '<div class="lb-text lb-sr">' + (p ? p.paragraphs : []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div></div></div>" +
        '<p class="lb-cap" aria-live="polite">' + esc(LC.shown || "") + '</p>' +   // her words while she reads (live captions)
        '<div class="lb-ctrls"><button class="btn btn-ghost btn-sm" type="button" data-act="story-prev"' + (n === 1 ? " disabled" : "") + '>‹ Back</button>' + ctrl + next + "</div></div>";
    },
    storyEnd: function () {
      return '<div class="p-done"><span class="tick">★</span><h4>The end!</h4><p>That\'s the whole story of ' + esc(STORY.title) + '.</p>' +
        '<div class="p-rv-acts"><button class="btn btn-gold btn-sm" type="button" data-act="story-again">Read it again ' + IC.arrow + '</button><button class="btn btn-ghost btn-sm" type="button" data-act="home">Back to Lady Belle</button></div></div>';
    },
    books: function () {
      return '<div class="p-card"><div><h4>Tales of Lady Belle: Fruit of the Spirit</h4>' + SERIES.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div></div>" +
        '<div class="p-svc-actions"><button class="btn btn-gold btn-sm" type="button" data-act="values">The nine values ' + IC.arrow + "</button></div>";
    },
    values: function () {
      return '<p class="p-sub">"Love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control." Galatians 5:22-23</p><div class="p-svcs">' +
        FRUITS.map(function (f) { return '<div class="p-card" id="lb-fruit-' + f.id + '"><div><h4>' + esc(f.name) + "</h4><p>" + esc(f.text) + "</p></div></div>"; }).join("") + "</div>";
    },
    list: function () {
      if (S.review) return reviewCard();
      return '<p class="p-sub">For parents, grandparents and teachers: hear first about new Lady Belle books.</p><form class="p-form" novalidate>' +
        field("name", "Your name", "text", S.list.name, 'autocomplete="name" required data-bind="list.name"') +
        field("email", "Email", "email", S.list.email, 'autocomplete="email" required data-bind="list.email"') +
        '<label class="p-check"><input type="checkbox" id="lb-adult" data-bind="list.adult"' + (S.list.adult ? " checked" : "") + "><span>I'm a grown-up (18 or older)</span></label>" +
        '<button class="btn btn-gold btn-sm p-go" type="submit">Join the list ' + IC.arrow + '</button><p class="p-msg" role="status"></p></form>';
    },
    listDone: function () { return '<div class="p-done"><span class="tick">✓</span><h4>Thank you!</h4><p>Demo only - nothing was sent.</p><button class="btn btn-ghost btn-sm" type="button" data-act="home">Back to Lady Belle</button></div>'; },
  };
  function render(opts) {
    opts = opts || {};
    if (S.mode === "story" && !STORY.pages[S.story.page - 1]) loadPage(S.story.page).catch(function (e) { var a = $(".lb-art span", body); if (a) a.textContent = e && e.locked ? BOOK_LOCKED : e && e.tooFast ? "Lady Belle is turning the page\u2026 try again in a moment." : "The book couldn't open just now."; });
    else if (S.mode === "story") warmAhead(S.story.page);
    titleEl.textContent = TITLES[S.mode] || "Lady Belle";
    pageEl.hidden = S.mode !== "story";   // "PAGE X OF 23": top-right of the panel header, on the same line as the title
    if (S.mode === "story") pageEl.textContent = "Page " + S.story.page + " of " + NPAGES;
    stage.classList.toggle("is-story", S.mode === "story");
    panel.classList.toggle("is-home", S.mode === "home");
    backBtn.hidden = S.mode === "home";
    flag.hidden = !(S.mode === "list" || S.mode === "listDone");   // "Demo" on the mailing-list views
    var samePageView = S.mode === "story" && body.classList.contains("is-story");   // turning pages: no fade-in, the page-flip is the transition
    body.classList.toggle("is-story", S.mode === "story");   // Story Time: the buttons stay in view, only the page text scrolls
    body.innerHTML = (VIEWS[S.mode] || VIEWS.home)();
    body.scrollTop = 0;
    if (!samePageView) { body.style.animation = "none"; void body.offsetWidth; body.style.animation = ""; }
    var form = $("form", body);
    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); TOOLS_IMPL.submit_mailing_list({}); });
    if (opts.focus) { var f = $("input, button", body); if (f) f.focus({ preventScroll: true }); }
  }
  function setMsg(text) { var m = $(".p-msg", body); if (m) { m.classList.add("err"); m.textContent = text; } }
  function flash(el) { el.classList.add("flash"); setTimeout(function () { el.classList.remove("flash"); }, 1100); reveal(el); }
  function reveal(el) {
    if (!el || body.scrollHeight <= body.clientHeight + 1) return;
    var b = body.getBoundingClientRect(), r = el.getBoundingClientRect();
    if (r.top < b.top) body.scrollTop -= (b.top - r.top) + 8;
    else if (r.bottom > b.bottom) body.scrollTop += (r.bottom - b.bottom) + 8;
  }

  /* ═════════ The other four stages: never two voices at once ═════════ */
  var OTHERS = [{ name: "Ava", stage: "ava-stage", mount: "ava-mount", panel: "ava-panel" }, { name: "Maya", stage: "maya-stage", mount: "maya-mount", panel: "maya-panel" },
    { name: "Paul", stage: "paul-stage", mount: "paul-mount", panel: "paul-panel" }, { name: "Matt", stage: "matt-stage", mount: "matt-mount", panel: "matt-panel" }];
  var ownClick = false;
  function clickOther(b) { ownClick = true; try { b.click(); } finally { ownClick = false; } }
  function otherState(o) {
    var st = document.getElementById(o.stage);
    if (!st || !st.classList.contains("is-live")) return "idle";
    var b = $(".ava-talk", st);
    return b && b.classList.contains("is-on") ? "live" : "connecting";
  }
  function liveOther() { return OTHERS.filter(function (o) { return otherState(o) !== "idle"; })[0] || null; }
  function othersQuiet() {
    OTHERS.forEach(function (o) {
      var b = $("#" + o.stage + " .ava-sound"); if (b && b.getAttribute("aria-pressed") === "true") clickOther(b);
      $$("#" + o.panel + " video").forEach(function (v) { if (!v.paused) v.pause(); });
    });
  }
  function endOther(o) {
    var b = $("#" + o.stage + " .ava-talk"); if (b && !b.disabled) clickOther(b);
    var m = document.getElementById(o.mount); if (m) m.innerHTML = "";
  }
  // Clicks on the other stages while Lady Belle is busy. Capture phase, so this runs before their own scripts see it.
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest(OTHERS.map(function (o) { return "#" + o.stage + " .ava-talk, #" + o.stage + " .ava-sound, #" + o.panel + " .sv-play"; }).join(", ")) : null;
    if (!t || ownClick) return;
    if (hearing) stopHearing();
    if (t.classList.contains("is-soon") || liveState === "idle") return;
    if (t.classList.contains("ava-sound") && t.getAttribute("aria-pressed") === "true") return;
    if (liveState === "connecting") { e.stopPropagation(); e.preventDefault(); say_("Lady Belle is still connecting — end her conversation first.", 5000); return; }
    endLive("", true);
  }, true);

  /* ═════════ Visitor clicks and typing ═════════ */
  body.addEventListener("click", function (e) {
    var t = e.target.closest("[data-act]"); if (!t) return;
    var a = t.getAttribute("data-act");
    if (a === "story") { S.story.page = S.story.page || 1; go("story"); emit("The visitor opened Kindness Story Time, on page " + S.story.page + ".", false); track("ladybelle_panel", { action: "story_open" }); }
    else if (a === "story-prev" || a === "story-next") {
      var to = Math.min(NPAGES, Math.max(1, S.story.page + (a === "story-next" ? 1 : -1))); S.story.waiting = false; S.story.waitPending = false; showStoryPage(to);
      // While she is connected, a page turn always asks her to read the new page, even if the panel had dropped out of
      // reading mode (Michael, 10-21: she "just stood there" after Next).
      if (liveState !== "idle" && instance) { S.story.reading = true; S.story.paused = false; turnPage(to); }
    }
    else if (a === "story-read" || a === "story-again") { if (a === "story-again") { S.story.page = 1; go("story", { replace: true }); } readStory(); }
    else if (a === "story-question") { askQuestion(); }
    else if (a === "story-continue") { S.story.paused = false; render({}); emit("[Story time] The child pressed 'Keep reading'. Call get_story_position, then read that page again, slowly, from its very first word. Then call page_finished and wait for the child to turn the page.", true); }
    else if (a === "books") { TOOLS_IMPL.show_book_series({}); emit("The visitor opened the book series.", false); }
    else if (a === "values") { TOOLS_IMPL.show_fruit_of_the_spirit({}); emit("The visitor opened the Fruit of the Spirit values.", false); }
    else if (a === "list") { go("list", { focus: true }); emit("A grown-up opened the mailing-list form.", false); track("ladybelle_panel", { action: "list_open" }); }
    else if (a === "home") { S.hist = []; go("home", { replace: true }); }
    else if (a === "review-yes") { if (!S.review) return; S.review.ok = true; TOOLS_IMPL.submit_mailing_list({}); }
    else if (a === "review-edit") { S.review = null; render({ focus: true }); }
  });
  body.addEventListener("input", function (e) {
    var b = e.target.getAttribute && e.target.getAttribute("data-bind"); if (!b) return;
    var p = b.split("."); S[p[0]][p[1]] = e.target.type === "checkbox" ? e.target.checked : e.target.value;
  });

  /* ═════════ Story time: start, pause for a question ═════════ */
  function readStory() {
    if (DEMO.ending) return;
    if (DEMO.on && DEMO.over && liveState === "idle") { showSleep(); return; }
    track("ladybelle_story", { action: "read", page: S.story.page });
    if (liveState === "live" && instance) {
      S.story.reading = true; S.story.paused = false; render({});
      emit("[Story time] The visitor pressed 'Read to me'. Read your story now, starting at page " + S.story.page + ": call show_page with page " + S.story.page + ", read that one page slowly, then call page_finished and wait for the child to turn the page.", true);
      return;
    }
    if (liveState === "connecting") return;
    S.story.pendingRead = true; S.story.reading = true; S.story.paused = false; render({});
    startLive();                                     // the token request carries mode "story": she opens by starting the story
  }
  /* Page turn (Michael, 21 Oct): the old page lifts at its right edge and folds over to the left, revealing the new
     one underneath. Going back, the earlier page folds in from the left. Off with reduced motion. */
  function showStoryPage(to) {
    var from = S.story.page, old = S.mode === "story" && $(".lb-page", body);
    var oldHtml = old ? old.innerHTML : null;
    S.story.page = to;
    if (S.mode !== "story") { go("story"); return; }
    render({});
    if (!oldHtml || from === to || document.documentElement.classList.contains("rm")) return;
    var book = $(".lb-book", body), cur = $(".lb-page", body); if (!book || !cur) return;
    var fwd = to > from, leaf = document.createElement("div");
    leaf.className = "lb-page lb-leaf " + (fwd ? "is-fwd" : "is-back");
    leaf.innerHTML = fwd ? oldHtml : cur.innerHTML;          // forward: the old page turns away; back: the earlier page turns in
    leaf.setAttribute("aria-hidden", "true");
    book.appendChild(leaf);
    leaf.addEventListener("animationend", function () { leaf.remove(); });
    setTimeout(function () { leaf.remove(); }, 1500);
  }
  // The child turned the page: the new picture shows first, she is quiet for a moment, then she reads it.
  var turnTimer = null;
  function turnPage(to) {
    try { instance && instance.sendCommand({ type: "cancel" }); } catch (e) {}   // if she was still talking, she stops
    S.story.paused = false; S.story.waiting = false; S.story.waitPending = false; render({}); track("ladybelle_story", { action: "turn", page: to });
    clearTimeout(turnTimer);
    turnTimer = setTimeout(function () {
      if (liveState === "idle" || !S.story.reading || S.story.page !== to || DEMO.ending) return;
      emit("[Story time] The child turned the page to page " + to + " and has looked at the picture. Call show_page with page " + to + " and read it, slowly, from its first word.", true);
    }, PAGE_PAUSE_MS);
  }
  function askQuestion() {
    if (!instance || DEMO.ending) return;
    try { instance.sendCommand({ type: "cancel" }); } catch (e) {}   // the SDK's own "stop talking" command
    clearTimeout(turnTimer);
    S.story.paused = true; S.story.waiting = false; S.story.waitPending = false; render({}); track("ladybelle_story", { action: "question", page: S.story.page });
    emit("[Story time] The child pressed 'I have a question'. Stop reading right away. In one short, warm sentence, ask what their question is, then listen. Answer gently and simply. Then ask if they are ready to keep reading; when they are, call get_story_position and read that page again from its first word.", true);
  }

  /* ═════════ Her DEMO tools (for the NV2 agent; the NV1 placeholder has none) ═════════ */
  function stillNeeded() {
    var n = [];
    if (!tr(S.list.name)) n.push("name");
    if (!validEmail(tr(S.list.email))) n.push("email");
    if (!S.list.adult) n.push("the grown-up checkbox");
    return n;
  }
  var READ_RULE = "Read ONLY this one page to the child, EXACTLY as written, word for word: never add, skip or change a word, and never read the page number or describe the picture. " +
    "Read it SLOWLY, like a bedtime story - much slower than you normally talk - with a little pause at every comma and a short, natural pause between sentences. Never add sighs, breaths, gasps or other sounds. " +
    "When you finish the page, STOP reading and call page_finished, then do what it says. Never read the next page until the child turns the page. " +
    "If the child interrupts, stop, answer them gently, then call get_story_position and read that page again from the beginning.";
  var TOOLS_IMPL = {
    start_story: function () {
      S.story.reading = true; S.story.paused = false; S.story.pendingRead = false;
      if (S.mode !== "story") go("story"); else render({});
      track("ladybelle_story", { action: "start" });
      return loadBook().then(function () { return { ok: true, title: STORY.title, pages: NPAGES, start_at: S.story.page, note: "Call show_page with page " + S.story.page + " now, then read it." }; },
        function () { return { ok: false, error: "The storybook couldn't open just now. Say so gently and offer to talk instead." }; });
    },
    show_page: function (a) {
      var n = Math.round(+(a && a.page)); if (!(n >= 1 && n <= NPAGES)) return { ok: false, error: "There are " + NPAGES + " pages in this story so far.", pages: NPAGES };
      S.story.reading = true; S.story.paused = false; S.story.waiting = false; S.story.waitPending = false; clearTimeout(turnTimer);
      if (S.story.page !== n) showStoryPage(n); else if (S.mode !== "story") go("story"); else render({});
      track("ladybelle_story", { action: "page", page: n });
      return readText(n).then(function (t) { return { ok: true, page: n, of: NPAGES, text: t, last_page: n === NPAGES, rule: READ_RULE }; },
        function () { return { ok: false, error: "That page couldn't load just now. Ask the child to wait a moment, then call show_page again." }; });
    },
    get_story_position: function () {
      var n = S.story.page;
      return readText(n).then(function (t) { return { ok: true, page: n, of: NPAGES, text: t, last_page: n === NPAGES, rule: READ_RULE }; },
        function () { return { ok: false, error: "That page couldn't load just now." }; });
    },
    page_finished: function () {
      if (DEMO.ending) {   // the free time ran out while she read this page: she has finished it, now she says goodnight
        DEMO.pageDone = true; demoFinishWhenQuiet();
        return { ok: true, time_is_up: true, note: "Our story time is over for today. Do NOT ask to turn the page and do not read any more. Say only, softly and sweetly, in one short sentence, that you are getting sleepy and it is time for your nap. Then stop." };
      }
      if (S.story.page >= NPAGES) return { ok: true, last_page: true, note: "That was the last page. Call finish_story now." };
      S.story.waitPending = true; armWait(); track("ladybelle_story", { action: "wait", page: S.story.page });
      // Michael 12-05: alternate the two prompts so it never sounds like a script - odd times "Are you ready to turn the page?", even times "Turn the page."
      S.story.turnAsks = (S.story.turnAsks || 0) + 1;
      var prompt = S.story.turnAsks % 2 === 1 ? "Are you ready to turn the page?" : "Turn the page.";
      return { ok: true, note: "The 'Turn the page' button is now glowing on the panel. Say, softly and sweetly, in a gentle, happy voice (never loud, never like a command), exactly this and nothing else: '" + prompt + "' Then STOP and wait quietly. " +
        "When a message says the child turned the page, read the new page. If the child SAYS to turn the page (or 'next', or 'keep going'), call show_page with page " + (S.story.page + 1) + " yourself." };
    },
    finish_story: function () {
      S.story.reading = false; S.story.paused = false; go("storyEnd"); track("ladybelle_story", { action: "finish" });
      return { ok: true, note: "Say, warmly, that this is the end of your story. Then ask the child one gentle question, such as who was kind in the story." };
    },
    show_book_series: function () { go("books"); track("ladybelle_panel", { action: "books" }); return { ok: true, about: SERIES.join(" "), note: "The book series is on the panel. Say one or two warm sentences about it." }; },
    show_fruit_of_the_spirit: function (a) {
      if (S.mode !== "values") go("values"); track("ladybelle_panel", { action: "values" });
      var f = a && FRUITS.filter(function (x) { return x.id === a.fruit; })[0];
      if (f) { var el = $("#lb-fruit-" + f.id, body); if (el) flash(el); }
      return { ok: true, fruits: FRUITS.map(function (x) { return { id: x.id, name: x.name, meaning: x.text }; }), note: "The nine Fruit of the Spirit values are on the panel." };
    },
    show_mailing_list_form: function () { go("list"); return { ok: true, demo: true, note: "The mailing-list form is open. It is for GROWN-UPS only: never ask a child for a name or email. If the visitor sounds like a child, say a grown-up can fill it in." }; },
    fill_mailing_list: function (a) {
      a = a || {}; var changed = [];
      ["name", "email"].forEach(function (k) { if (a[k] != null && String(a[k]).trim() !== "") { S.list[k] = String(a[k]).trim(); changed.push(k); } });
      if (S.mode !== "list") go("list");
      else changed.forEach(function (k) { var el = $("#lb-" + k, body); if (el) el.value = S.list[k]; });
      changed.forEach(function (k) { var el = $("#lb-" + k, body); if (el) flash(el); });
      if (changed.length && S.review && !reviewFresh()) { S.review = null; render({}); }
      return { ok: true, form: { name: S.list.name, email: S.list.email }, still_needed: stillNeeded() };
    },
    submit_mailing_list: function () {
      var missing = stillNeeded();
      if (missing.length) { if (S.review) { S.review = null; render({}); } setMsg("Still needed: " + missing.join(", ") + "."); return { ok: false, missing: missing }; }
      var fromTwin = TOOLS_IMPL.__fromTwin;
      if (!reviewFresh()) { openReview(fromTwin); return { ok: false, needs_confirmation: true, message: "Nothing is sent yet. Read the email back and ask whether it is correct; call again only after a clear yes." }; }
      if (fromTwin && Date.now() - S.review.at < 4000) return { ok: false, needs_confirmation: true, message: "Wait for a clear yes." };
      if (!fromTwin && !S.review.ok) return { ok: false, needs_confirmation: true };
      S.review = null; go("listDone"); track("ladybelle_demo_list", {});
      if (!fromTwin) emit("The grown-up confirmed their mailing-list details. Nothing was sent: this page is a demonstration.", false);
      return { ok: true, demo: true, sent: false, message: "DEMO: nothing was sent. Say thank you, briefly." };
    },
  };
  var str = function (d) { return { type: "string", description: d }; };
  var TOOLS = [
    { name: "start_story", description: "Start Kindness Story Time: open your storybook, Lady Belle Finds a Home, on the panel beside you. Call it when the child wants you to read your story, then call show_page.", inputSchema: { type: "object", properties: {} } },
    { name: "show_page", description: "Turn to a page of your storybook on the panel and get that page's exact words. Read the returned text EXACTLY, word for word and slowly, then call page_finished. Never read on to the next page by yourself.", inputSchema: { type: "object", properties: { page: { type: "integer", description: "Page number, starting at 1 (one printed page of the book per turn)" } }, required: ["page"] } },
    { name: "page_finished", description: "Call it as soon as you finish reading a page. It lights up the 'Turn the page' button for the child and tells you what to say; then wait for the child to turn the page.", inputSchema: { type: "object", properties: {} } },
    { name: "get_story_position", description: "Get the page you are on and its exact words. Call it after answering a child's question, then read that page again from the beginning.", inputSchema: { type: "object", properties: {} } },
    { name: "finish_story", description: "Close the story after the last page.", inputSchema: { type: "object", properties: {} } },
    { name: "show_book_series", description: "Show the Tales of Lady Belle: Fruit of the Spirit book series on the panel beside you, when someone asks about your books.", inputSchema: { type: "object", properties: {} } },
    { name: "show_fruit_of_the_spirit", description: "Show the nine Fruit of the Spirit values on the panel beside you. Optionally highlight one.", inputSchema: { type: "object", properties: { fruit: { type: "string", enum: FRUITS.map(function (f) { return f.id; }) } } } },
    { name: "show_mailing_list_form", description: "Open the mailing-list form for GROWN-UPS (parents, grandparents, teachers) who want news about new books. Never for a child.", inputSchema: { type: "object", properties: {} } },
    { name: "fill_mailing_list", description: "Fill in a grown-up's name or email on the mailing-list form, only after they gave it. Spell the email back.", inputSchema: { type: "object", properties: { name: str("Grown-up's name"), email: str("Email address") } } },
    { name: "submit_mailing_list", description: "Send the DEMO mailing-list form. The first call shows a review card; call again only after a clear yes. Nothing is ever sent - this page is a demonstration.", inputSchema: { type: "object", properties: {} }, annotations: { destructiveHint: true } },
  ];
  function execTool(name, args) {
    var fn = TOOLS.some(function (t) { return t.name === name; }) && TOOLS_IMPL[name];
    if (!fn) return Promise.resolve({ ok: false, error: "Unknown tool " + name });
    TOOLS_IMPL.__fromTwin = true; track("ladybelle_tool", { tool: name });
    var done = function (m) { TOOLS_IMPL.__fromTwin = false; return m; };
    try { return Promise.resolve(fn(args || {})).then(done, function (e) { return done({ ok: false, error: String(e && e.message || e) }); }); }
    catch (e) { return Promise.resolve(done({ ok: false, error: String(e && e.message || e) })); }
  }
  // Must run right BEFORE her sdk.init(): replaces whatever tools are on the page with her own.
  function installBelleTools() {
    var mc = document.modelContext;
    if (!mc) { mc = new EventTarget(); try { Object.defineProperty(document, "modelContext", { value: mc, configurable: true }); } catch (e) { document.modelContext = mc; } }
    mc.getTools = function () { return Promise.resolve(TOOLS.map(function (t) { return { name: t.name, description: t.description, inputSchema: t.inputSchema, annotations: t.annotations }; })); };
    mc.executeTool = function (tool, jsonArgs) {
      var args = {}; try { args = typeof jsonArgs === "string" ? JSON.parse(jsonArgs || "{}") : (jsonArgs || {}); } catch (e) {}
      return execTool(tool && tool.name ? tool.name : tool, args);
    };
  }

  /* ═════════ Her intro: muted loop; the sound icon replays it from the start with captions ═════════ */
  // Timed to the intro's speech (ffmpeg silencedetect, 9 Oct).
  var LINES = [[0.2, 1.2, "Hi there!"], [1.2, 4.0, "I'm Lady Belle, a little Snoodle puppy"], [4.0, 7.9, "from the Tales of Lady Belle: Fruit of the Spirit storybooks."],
    [7.9, 10.6, "I'm learning all about things like love, joy and kindness,"], [10.6, 14.5, "and I'd love to share it with you!"], [14.8, 16.0, "And guess what?"],
    [16.0, 20.4, "I'm so excited about my first new book about kindness!"], [20.5, 22.2, "If you'd like to talk with me,"],
    [22.2, 24.9, "just click the Talk to Lady Belle button."], [24.9, 26.6, "I can't wait to meet you!"]];
  var hasIntro = !!vid.getAttribute("data-src");
  var hearing = false, lastT = 0, visible = false, capKey = "";
  function caption(lines) { var k = JSON.stringify(lines || []); if (k === capKey) return; capKey = k; capBox.innerHTML = (lines || []).map(function (l) { return '<span class="cap">' + esc(l) + "</span>"; }).join(""); }
  function ensureSrc() { if (hasIntro && !vid.getAttribute("src")) vid.src = vid.getAttribute("data-src"); }
  function playQuiet() { if (!hasIntro || RM || hearing || liveState !== "idle") return; ensureSrc(); vid.muted = true; var p = vid.play(); if (p && p.catch) p.catch(function () {}); }
  function soundIcon(on) { hearBtn.setAttribute("aria-pressed", on ? "true" : "false"); $("use", hearBtn).setAttribute("href", on ? "#i-vol" : "#i-sound-off"); var l = on ? "Mute Lady Belle's introduction" : "Play Lady Belle's introduction with sound"; hearBtn.setAttribute("aria-label", l); hearBtn.title = l; }
  function stopHearing() { hearing = false; vid.muted = true; soundIcon(false); caption([]); if (RM) vid.pause(); }
  if (!hasIntro) hearBtn.style.display = "none";
  hearBtn.addEventListener("click", function () {
    if (!hasIntro || liveState !== "idle") return;
    if (hearing) { stopHearing(); return; }
    var lo = liveOther();
    if (lo) { say_(lo.name + " is live right now — end that conversation first.", 5000); return; }
    othersQuiet();
    ensureSrc(); hearing = true; vid.currentTime = 0; vid.muted = false; lastT = 0;
    var p = vid.play(); if (p && p.catch) p.catch(function () { stopHearing(); });
    soundIcon(true); track("ladybelle_hear", {});
  });
  vid.addEventListener("timeupdate", function () {
    var t = vid.currentTime;
    if (hearing) {
      if (t + 0.3 < lastT || t > CFG.INTRO_END) { stopHearing(); pulseActions(); }
      else { var on = LINES.filter(function (l) { return t >= l[0] && t < l[1]; })[0]; caption(on ? [on[2]] : []); }
    }
    lastT = t;
  });
  function pulseActions() { if (S.mode !== "home") return; $$(".p-act", body).forEach(function (b, i) { setTimeout(function () { flash(b); }, i * 160); }); }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (liveState !== "idle") return; if (visible) playQuiet(); else { vid.pause(); if (hearing) stopHearing(); } }, { threshold: 0.25 }).observe(stage);
  }

  /* ═════════ Live captions in Story Time (Michael, 21 Oct): her words under her, like the intro captions ═════════
     The SDK hands every data-channel message to onData. Measured in a real session (10-21):
       - each reply's TEXT arrives in well under a second (message_received assistant/delta…/completed), long before
         its audio: the page text was complete 4 s into the session but she spoke it from 8.6 s to 20.6 s;
       - her AUDIO is bracketed per reply, in order: talk_state_changed "started" … "ended" ("preparing" and
         "in_progress" also arrive and are ignored); empty assistant/completed messages belong to tool calls.
     So replies QUEUE as their text arrives, and each "started" takes the next one off the queue. Inside a reply the
     caption advances one sentence at a time on a reading clock (she reads ~18-20 characters a second). */
  var LC = { q: [], fill: null, cur: null, idx: -1, talking: false, timer: null, clear: null, since: 0, shown: "" };
  var LC_CPS = 20;              // measured 10-21: page 1 (237 chars, pauses included) took 12 s
  function lcOn() { return S.mode === "story" || S.mode === "storyEnd"; }
  function lcChunks(text) {
    var clean = String(text || "")
      .replace(/(\w)\s*(\.\.\.|…)\s+(?=["“‘A-Z])/g, "$1. ")   // a "…" breath between sentences stands for the full stop
      .replace(/\s*(\.\.\.|…)\s*/g, " ").replace(/\s+/g, " ").trim();
    var out = [];
    // A sentence ends at . ! ? (plus a closing quote) only when a NEW sentence starts after it - so
    // '“…at my door!”, thought the little dog.' stays one caption.
    clean.split(/(?<=[.!?]["”’]?)\s+(?=["“‘A-Z])/).forEach(function (s) {
      s = s.trim(); if (!s) return;
      while (s.length > 95) {                            // long sentence: break at the last comma (or space) before 95 chars
        var cut = s.lastIndexOf(",", 95); if (cut < 40) cut = s.lastIndexOf(" ", 95); if (cut < 1) cut = 95;
        out.push(s.slice(0, cut + 1).trim()); s = s.slice(cut + 1).trim();
      }
      if (s) out.push(s);
    });
    return out;
  }
  // Captions live in the Story Time panel, between the illustration and the buttons (Michael, 10-21: on phones the
  // caption over the video covered her face, pushed up by Napster's control bar). LC.shown survives a panel re-render.
  // "Turn the page" glows only once her voice has finished: page_finished arrives with her text, seconds before she has
  // actually read the page aloud (measured 10-21). Fallback after 40 s in case no "ended" arrives.
  var waitFallback = null;
  function armWait() { clearTimeout(waitFallback); waitFallback = setTimeout(lightTurn, 40000); if (!LC.talking && !LC.q.length && !LC.fill) lightTurn(); }
  function lightTurn() { clearTimeout(waitFallback); if (!S.story.waitPending) return; S.story.waitPending = false; S.story.waiting = true; render({}); }
  function lcHide() { LC.shown = ""; var el = $(".lb-cap", body); if (el) el.textContent = ""; }
  function lcReset() { clearTimeout(LC.timer); clearTimeout(LC.clear); LC.q = []; LC.fill = null; LC.cur = null; LC.idx = -1; LC.talking = false; lcHide(); }
  function lcShow() {
    var c = LC.cur; if (!lcOn() || !c || LC.idx < 0 || !c.chunks[LC.idx]) return;
    LC.shown = c.chunks[LC.idx]; var el = $(".lb-cap", body); if (el) el.textContent = LC.shown;
  }
  // A 150 ms clock: the caption moves on once the current sentence has been up long enough for her to say it, and only
  // to a sentence that has fully arrived (the last one is complete only once the reply is "completed").
  function lcTick() {
    clearTimeout(LC.timer);
    if (!LC.talking || !LC.cur) return;
    LC.timer = setTimeout(function () {
      var c = LC.cur; if (!c) return;
      if (LC.idx < 0) { if (c.chunks.length) { LC.idx = 0; LC.since = Date.now(); lcShow(); } }
      else {
        var s = c.chunks[LC.idx] || "", need = Math.max(1200, s.length / LC_CPS * 1000 + 300);
        var nextReady = LC.idx < c.chunks.length - 1 && (c.done || LC.idx < c.chunks.length - 2);
        if (nextReady && Date.now() - LC.since >= need) { LC.idx++; LC.since = Date.now(); lcShow(); }
      }
      lcTick();
    }, 150);
  }
  function lcData(e) {
    if (!e || !e.event) return;
    if (e.event === "message_received") {
      var m = e.data && e.data.message;
      if (!m || m.role !== "assistant" || typeof m.content !== "string" || (m.action !== "delta" && m.action !== "completed")) return;
      if (!m.content) return;                          // empty completions belong to tool calls
      if (!LC.fill) {                                  // the first text of a new reply
        LC.fill = { text: "", done: false, chunks: [] };
        if (LC.talking && !LC.cur) { LC.cur = LC.fill; LC.idx = -1; lcTick(); } else LC.q.push(LC.fill);
      }
      var f = LC.fill;
      if (m.action === "completed") { f.text = m.content; f.done = true; LC.fill = null; }
      else f.text = m.content.indexOf(f.text) === 0 ? m.content : f.text + m.content;   // cumulative or chunked deltas
      f.chunks = lcChunks(f.text);
      if (f === LC.cur && LC.idx >= 0) lcShow();       // the sentence on screen may have grown
    } else if (e.event === "talk_state_changed") {
      var st = e.data && e.data.state;
      if (st === "started") {
        clearTimeout(LC.clear); LC.talking = true;
        LC.cur = LC.q.shift() || (LC.fill && !LC.fill.claimed ? LC.fill : null); LC.idx = -1;
        if (LC.cur) LC.cur.claimed = true;
        lcTick();
      } else if (st === "ended" || st === "canceled") {
        LC.talking = false; clearTimeout(LC.timer);
        if (st === "ended" && S.story.waitPending && !LC.q.length && !LC.fill) lightTurn();   // her last queued line has been spoken
        var c = LC.cur; LC.cur = null;
        if (st === "canceled") { LC.q = []; LC.fill = null; }   // "I have a question": everything queued is dropped too
        else if (c && c.done && c.chunks.length && LC.idx < c.chunks.length - 1) { LC.cur = c; LC.idx = c.chunks.length - 1; lcShow(); LC.cur = null; }
        clearTimeout(LC.clear);
        LC.clear = setTimeout(function () { if (!LC.talking) lcHide(); }, st === "canceled" ? 200 : 1200);
      }
    }
  }
  if (/[?&]debug\b/.test(location.search)) window.__lbCaptionTest = lcData;   // test hook (?debug only)

  /* ═════════ 5-minute FREE DEMO (Michael, 2026-12-05) ═════════
     The server owns the free time (server/ladybelle-demo.js): the token reply says how many seconds are left, and it
     refuses new sessions once they are used. This block only shows the countdown and ends her gracefully at 0:00:
     in Story Time she finishes the page she is reading (page_finished), in ordinary talk the sentence she is saying;
     then destroy() closes the Napster session (billing stops) and the Lady Belle sleep overlay shows.
     Nothing about the visitor is kept in the browser for this. */
  var SLEEP_COPY = "Thank you for talking to Lady Bell. She needs to go to sleep now.";   // Michael's exact words, spelling as given (12-05)
  var DEMO = { on: !!CFG.DEMO_ENDPOINT, total: 300, left: null, deadline: 0, tick: null, minted: false, over: false, ending: false, pageDone: false, endBy: 0, quietSince: 0, poll: null };
  var badge = null, sleepBox = null;
  var mmss = function (sec) { sec = Math.max(0, Math.ceil(sec)); return Math.floor(sec / 60) + ":" + ("0" + (sec % 60)).slice(-2); };
  function demoBadge() {
    if (badge || !DEMO.on) return badge;
    badge = document.createElement("div"); badge.className = "lb-demo"; badge.hidden = true;
    badge.setAttribute("role", "timer"); badge.setAttribute("aria-label", "Free time left with Lady Belle");
    badge.innerHTML = '<img class="lb-demo-logo" src="' + CFG.BRAND + 'logo-180.png" alt="" width="36" height="36"><span class="lb-demo-txt"><span class="lb-demo-name">Lady Belle</span><small>free time left</small></span><b class="lb-demo-time">5:00</b>';
    avStage.appendChild(badge);
    window.addEventListener("scroll", demoPlaceSoon, { passive: true }); window.addEventListener("resize", demoPlaceSoon);
    return badge;
  }
  // 12-05 evening (Deming R3): at >= 901 px the badge is pinned like on phones, so the fixed top bar never covers it. It sits
  // at the stage's top-right corner while the stage is in view, and slides under the bar (or leaves with the stage) as it scrolls.
  // At <= 900 px CSS pins it (position: fixed under the bar) and the inline offsets are cleared.
  var placeQ = 0;
  function demoPlaceSoon() { if (!placeQ) placeQ = requestAnimationFrame(function () { placeQ = 0; demoPlace(); }); }
  function demoPlace() {
    if (!badge || badge.hidden) return;
    if (window.matchMedia && !matchMedia("(min-width: 901px)").matches) { badge.style.top = badge.style.right = ""; return; }
    var r = avStage.getBoundingClientRect(), root = document.documentElement;
    var bar = parseInt(getComputedStyle(root).getPropertyValue("--bar-h"), 10) || 0, h = badge.offsetHeight || 52;
    var top = Math.min(Math.max(r.top + 16, bar + 10), r.bottom - h - 10);
    badge.style.top = Math.round(top) + "px"; badge.style.right = Math.round(Math.max(10, root.clientWidth - r.right + 16)) + "px";
  }
  function demoPaint() {
    if (!badge) return; var left = Math.max(0, (DEMO.deadline - Date.now()) / 1000);
    $(".lb-demo-time", badge).textContent = mmss(left);
    badge.classList.toggle("is-warn", left <= 60 && left > 30); badge.classList.toggle("is-crit", left <= 30);
    if (left <= 0 && !DEMO.ending && instance) demoExpire();
  }
  function demoStart() {
    if (!DEMO.on || DEMO.left == null) return;
    demoBadge(); DEMO.deadline = Date.now() + DEMO.left * 1000; badge.hidden = false; demoPlace();
    clearInterval(DEMO.tick); DEMO.tick = setInterval(demoPaint, 250); demoPaint();
  }
  function demoStop() {
    clearInterval(DEMO.tick); clearInterval(DEMO.poll); DEMO.tick = DEMO.poll = null; if (badge) badge.hidden = true;
    if (DEMO.minted) { DEMO.minted = false; demoReport(); }
  }
  function demoReport() {   // tell the server the session ended, so it charges only the time really used
    if (!DEMO.on) return;
    try { fetch(CFG.DEMO_ENDPOINT, { method: "POST", keepalive: true, credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: '{"action":"end"}' }).catch(function () {}); } catch (e) {}
  }
  function quietNow() { return !LC.talking && !LC.q.length && !LC.fill; }
  // 0:00. Reading a page that isn't finished yet: let her finish it (page_finished tells her it's time to sleep).
  // Otherwise: let her finish the sentence she is saying. Either way, a hard limit so billing always stops.
  function demoExpire() {
    DEMO.ending = true; DEMO.over = true; DEMO.pageDone = false; clearInterval(DEMO.tick); DEMO.tick = null;
    if (badge) { $(".lb-demo-time", badge).textContent = "0:00"; badge.classList.add("is-crit"); }
    clearTimeout(turnTimer);
    var midPage = S.mode === "story" && S.story.reading && !S.story.paused && !S.story.waiting && !S.story.waitPending;
    track("ladybelle_demo", { action: "expire", mid_page: midPage });
    DEMO.endBy = Date.now() + (midPage ? CFG.DEMO_FINISH_PAGE_MAX_S : CFG.DEMO_FINISH_TALK_MAX_S) * 1000;
    if (!midPage) DEMO.pageDone = true;
    demoFinishWhenQuiet();
  }
  function demoFinishWhenQuiet() {
    clearInterval(DEMO.poll); DEMO.quietSince = 0;
    DEMO.poll = setInterval(function () {
      if (!instance) { clearInterval(DEMO.poll); return; }
      if (Date.now() > DEMO.endBy) return sleepNow();
      if (!DEMO.pageDone) return;                                   // still reading the page
      if (!quietNow()) { DEMO.quietSince = 0; return; }
      if (!DEMO.quietSince) DEMO.quietSince = Date.now();
      if (Date.now() - DEMO.quietSince >= 1800) sleepNow();         // quiet for a moment: her last words are spoken
    }, 300);
  }
  function sleepNow() {
    clearInterval(DEMO.poll); DEMO.poll = null; DEMO.ending = false;
    endLive("", false);                                             // SDK destroy(): the Napster session closes
    showSleep();
  }
  function showSleep() {
    if (!sleepBox) {
      sleepBox = document.createElement("div"); sleepBox.className = "lb-sleep"; sleepBox.hidden = true;
      sleepBox.setAttribute("role", "dialog"); sleepBox.setAttribute("aria-modal", "true"); sleepBox.setAttribute("aria-labelledby", "lb-sleep-copy");
      sleepBox.innerHTML = '<div class="lb-sleep-card"><img class="lb-sleep-logo" src="' + CFG.BRAND + 'logo-v9-3.webp" alt="Tales of Lady Belle" width="1200" height="1200">' +
        '<img class="lb-sleep-word" src="' + CFG.BRAND + 'logo-wordmark.webp" alt="" width="820" height="170"><span class="lb-sleep-z" aria-hidden="true">z<i>z</i><b>z</b></span>' +
        '<p id="lb-sleep-copy" class="lb-sleep-copy">' + esc(SLEEP_COPY) + '</p>' +
        '<button class="btn btn-gold btn-sm lb-sleep-ok" type="button">Goodnight, Lady Belle</button></div>';
      stage.appendChild(sleepBox);
      $(".lb-sleep-ok", sleepBox).addEventListener("click", function () { sleepBox.hidden = true; talkBtn.focus({ preventScroll: true }); });
      sleepBox.addEventListener("keydown", function (e) { if (e.key === "Escape") { sleepBox.hidden = true; talkBtn.focus({ preventScroll: true }); } });
    }
    closeBook();   // 12-05 (Deming R2): after the overlay the book is closed again (no cached pages left to page through)
    sleepBox.hidden = false; track("ladybelle_demo", { action: "sleep_overlay" });
    setTimeout(function () { var b = $(".lb-sleep-ok", sleepBox); if (b) b.focus({ preventScroll: true }); }, 60);
  }
  /* ═════════ "Are you a person?" (Cloudflare Turnstile), 12-05 evening ═════════
     Deming's residual MAJOR: a script could mint a session (and its book token) with a faked Origin. The status endpoint says
     whether the check is on and gives the PUBLIC site key; before each session the page gets a Turnstile response (invisible,
     a small box only if Cloudflare wants one) and sends it as cf_turnstile. The server verifies it with the secret key. */
  var HUMAN = { site: "", ready: null, id: null, cb: null, eb: null, box: null };
  var humanErr = function () { var e = new Error("human check"); e.human = true; return e; };
  function loadTurnstile() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    return new Promise(function (res, rej) {
      var sc = document.createElement("script"); sc.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"; sc.async = true;
      sc.onload = function () { window.turnstile ? res(window.turnstile) : rej(humanErr()); }; sc.onerror = function () { rej(humanErr()); };
      document.head.appendChild(sc);
    });
  }
  function humanToken() {
    if (!HUMAN.site) return Promise.resolve("");
    return loadTurnstile().then(function (ts) {
      return new Promise(function (resolve, reject) {
        var done = false;
        var fin = function (tok, bad) { if (done) return; done = true; clearTimeout(to); if (HUMAN.box) HUMAN.box.hidden = true; bad ? reject(humanErr()) : resolve(tok); };
        var to = setTimeout(function () { fin("", true); }, 30000);
        HUMAN.cb = function (t) { fin(t); }; HUMAN.eb = function () { fin("", true); };
        if (!HUMAN.box) { HUMAN.box = document.createElement("div"); HUMAN.box.className = "lb-human"; HUMAN.box.hidden = true; stage.appendChild(HUMAN.box); }
        if (HUMAN.id == null) {
          HUMAN.id = ts.render(HUMAN.box, { sitekey: HUMAN.site, action: "ladybelle_session", appearance: "interaction-only", execution: "execute", theme: "light",
            callback: function (t) { HUMAN.cb && HUMAN.cb(t); }, "error-callback": function () { HUMAN.eb && HUMAN.eb(); }, "timeout-callback": function () { HUMAN.eb && HUMAN.eb(); },
            "before-interactive-callback": function () { HUMAN.box.hidden = false; }, "after-interactive-callback": function () { HUMAN.box.hidden = true; } });
        } else { ts.reset(HUMAN.id); }
        ts.execute(HUMAN.id);
      });
    });
  }
  // Turnstile is required before ANY mint (portal pages and the portfolio /work, /avatarstages). Pages without
  // data-demo still fetch the public site key from /api/ladybelle-demo; that call does not start a timer.
  var HUMAN_STATUS = CFG.DEMO_ENDPOINT || "/api/ladybelle-demo";
  HUMAN.ready = fetch(HUMAN_STATUS, { credentials: "same-origin" }).then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (d && d.human && d.human.required && d.human.site_key) { HUMAN.site = d.human.site_key; loadTurnstile().catch(function () {}); }
      if (DEMO.on && d) { DEMO.total = d.total_s || DEMO.total; DEMO.over = !!d.over; }
    }).catch(function () {});
  if (DEMO.on) {
    window.addEventListener("pagehide", function () { if (DEMO.minted) { DEMO.minted = false; demoReport(); } });
  }

  /* ═════════ "Talk to Lady Belle": the live conversation ═════════ */
  var sdkLoading = null, capTimer = null, readyTimer = null, revealed = false;
  var htmlBg = getComputedStyle(document.documentElement).backgroundColor, bodyBg = getComputedStyle(document.body).backgroundColor;
  function pinBg() { document.documentElement.style.setProperty("background-color", htmlBg, "important"); document.body.style.setProperty("background-color", bodyBg, "important"); }
  function say_(text, ms) { toast.textContent = text; toast.hidden = !text; if (text && ms) setTimeout(function () { if (toast.textContent === text) toast.hidden = true; }, ms); }
  function setTalk(lbl, on) { $("span", talkBtn).textContent = lbl; talkBtn.disabled = liveState === "connecting"; talkBtn.classList.toggle("is-on", !!on); }
  function rememberSeen() { try { document.cookie = "aa_belle_seen=1; Path=" + CFG.SEEN_PATH + "; Max-Age=31536000; Secure; SameSite=Lax"; } catch (e) {} }
  function loadSdk() {
    if (window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk) return Promise.resolve();
    if (sdkLoading) return sdkLoading;
    sdkLoading = new Promise(function (res, rej) { var s = document.createElement("script"); s.src = CFG.SDK_URL; s.onload = res; s.onerror = function () { sdkLoading = null; rej(new Error("sdk load")); }; document.body.appendChild(s); });
    return sdkLoading;
  }
  function waitForVideo(tries, cb) { var v = $("video", mount); if (v || tries <= 0) return cb(v); setTimeout(function () { waitForVideo(tries - 1, cb); }, 120); }
  /* Spec v1.8 (2026-12-01): reveal ONLY when the live video really has frames. The muted clip keeps playing through the
     whole connect, mic prompt included; never a fixed timeout (the old 6 s one revealed an empty stage). Ported from Ethica. */
  var MEDIA_WAIT_MS = 45000;
  function noMedia() { if (instance && !revealed) endLive("Lady Belle couldn't start. Allow the microphone for this site (the icon in the address bar), then press Talk to Lady Belle again.", true); }
  function onFirstFrame(v, cb) {
    var fired = false, t0 = Date.now(), go_ = function () { if (!fired) { fired = true; cb(); } };
    if (!v) return noMedia();
    (function poll() {
      if (fired || !instance || revealed) return;
      if (v.videoWidth > 0 && v.readyState >= 2) return go_();
      if (Date.now() - t0 > MEDIA_WAIT_MS) { fired = true; return noMedia(); }
      setTimeout(poll, 200);
    })();
    if ("requestVideoFrameCallback" in v) { try { v.requestVideoFrameCallback(function () { if (v.videoWidth > 0) go_(); }); } catch (e) {} }
  }
  function whenSharp(v, cb) {
    var t0 = Date.now(), fired = false, fin = function () { if (!fired) { fired = true; cb(); } };
    var want = Math.min(960, Math.round((mount.clientWidth || 640) * Math.min(window.devicePixelRatio || 1, 2) * 0.75));
    (function check() { if (fired) return; if (!v || (v.videoWidth || 0) >= want || Date.now() - t0 > 2000) return fin(); setTimeout(check, 120); })();
  }
  function armReveal() { if (!revealed && instance) waitForVideo(250, function (v) { onFirstFrame(v, function () { whenSharp(v, revealLive); }); }); }
  function revealLive() {
    if (revealed || !instance) return; revealed = true; liveState = "live";
    if (readyTimer) { clearTimeout(readyTimer); readyTimer = null; }
    avStage.classList.add("live-ready"); say_("", 0); setTalk("End conversation", true); pinBg();
    rememberSeen(); demoStart();
    if (S.mode === "story") render({});               // story controls switch to "I have a question"
    setTimeout(function () { if (liveState === "live") vid.pause(); }, 900);
    track("ladybelle_live_session", {});
  }
  function fadeOutVoice(ms) {
    ms = ms || 450; var v0 = vid.volume, t0 = Date.now(), done = false, iv = null;
    var finish = function () { if (done) return; done = true; if (iv) clearInterval(iv); stopHearing(); try { vid.volume = v0; } catch (e) {} };
    iv = setInterval(function () { var k = Math.min(1, (Date.now() - t0) / ms); try { vid.volume = Math.max(0, v0 * (1 - k)); } catch (e) {} if (k >= 1) finish(); }, 30);
    setTimeout(finish, ms + 120);
  }
  function endedState(msg, now) {
    demoStop(); DEMO.ending = false;
    S.story.reading = false; S.story.paused = false; S.story.pendingRead = false; S.story.waiting = false; S.story.waitPending = false; clearTimeout(turnTimer); if (S.mode === "story") setTimeout(function () { render({}); }, 0);
    instance = null; revealed = false; liveState = "idle"; lcReset();
    [capTimer, readyTimer].forEach(function (t) { if (t) clearTimeout(t); }); capTimer = readyTimer = null;
    if (visible) playQuiet();
    avStage.classList.remove("live", "live-ready"); setTalk("Talk to Lady Belle", false);
    if (now) mount.innerHTML = "";
    else setTimeout(function () { if (liveState === "idle") mount.innerHTML = ""; }, 850);
    stage.classList.remove("is-live"); say_(msg || "", msg ? 9000 : 0); pinBg();
  }
  function endLive(msg, now) {
    var inst = instance; instance = null;
    if (inst) { try { inst.destroy && inst.destroy(); } catch (e) {} }
    endedState(msg, now);
  }
  function liveError(e) {
    var st = e && e.status;
    if (e && e.human) return endLive("I couldn't check that you're a person just now. Please try again in a moment.", true);
    endLive(st === 503 || st === 404 ? "Lady Belle's live conversation is arriving very soon. In the meantime, try the panel beside her." :
      st === 401 ? "This private page needs your portfolio link — open it again from your email." :
      st === 429 || st >= 500 ? "Lady Belle is talking with other friends right now — try again in a few minutes." :
      "I couldn't start the live conversation just now. The panel beside me still works.", true);
  }
  async function startLive() {
    if (liveState !== "idle") return;
    var o = liveOther();
    if (o && otherState(o) === "connecting") { say_(o.name + " is still connecting — end that conversation first.", 5000); return; }
    liveState = "connecting"; if (hearing) fadeOutVoice(); else caption([]);
    othersQuiet();
    if (o) endOther(o);
    setTalk("Connecting…", false); say_("Connecting to Lady Belle…", 0); avStage.classList.add("live"); stage.classList.add("is-live");
    if (hasIntro && !RM && vid.paused) { ensureSrc(); vid.muted = true; var pq = vid.play(); if (pq && pq.catch) pq.catch(function () {}); }
    readyTimer = setTimeout(function () { if (liveState === "connecting") say_("Almost there… allow the microphone if your browser asks.", 0); }, 5000);
    try {
      installBelleTools();
      await loadSdk(); pinBg();
      if (HUMAN.ready) await HUMAN.ready;
      var reqBody = S.story.pendingRead ? { mode: "story", page: S.story.page } : {};
      if (HUMAN.site) reqBody.cf_turnstile = await humanToken();   // rejects (e.human) if the check can't complete
      if (liveState !== "connecting") return;
      var res = await fetch(CFG.TOKEN_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(reqBody) });
      if (!res.ok) {
        var dj = null; try { dj = await res.json(); } catch (x) {}
        if (res.status === 403 && DEMO.on && dj && dj.error === "demo_over") { DEMO.over = true; endLive("", true); showSleep(); return; }
        if (dj && (dj.error === "human_check" || dj.error === "human_check_unavailable")) throw humanErr();
        var err = new Error("token " + (res.status)); err.status = res.status; throw err;
      }
      var data = await res.json();
      setBookToken(data.book);   // the signed page token for this session's Story Time
      if (DEMO.on) { DEMO.minted = true; DEMO.left = data.demo && typeof data.demo.remaining_s === "number" ? data.demo.remaining_s : DEMO.total; DEMO.over = false; } var sdk = window.napsterCompanionApiSDK || window.NapsterCompanionApiSdk;
      if (!sdk) throw new Error("sdk missing");
      if (liveState !== "connecting") return;
      installBelleTools(); pinBg();
      instance = await sdk.init(data.token, {
        mountContainer: "#ladybelle-mount", avatarStyle: { view: "rectangle", borderWidth: "0px", borderStyle: "none" }, debug: /[?&]debug\b/.test(location.search),
        features: { showSDKLoader: { enabled: false }, screenShare: { enabled: false }, pictureInPicture: { enabled: true } },
        onAvatarReady: armReveal, onDestroy: function () { if (instance) endedState(""); },
        onData: function (e) { try { lcData(e); } catch (err) {} },
      });
      instance.showAvatar(); pinBg();
      setTimeout(function () { if (instance) armReveal(); }, 3000);
      capTimer = setTimeout(function () { endLive("That's the ten-minute limit — press Talk to Lady Belle to keep going."); }, CFG.CAP_S * 1000);
      emit("The panel beside you is showing: " + (TITLES[S.mode] || "the home view") + ".", false);
    } catch (e) { liveError(e); }
  }
  if (!CFG.LIVE) { talkBtn.classList.add("is-soon"); $("span", talkBtn).textContent = "Talk to Lady Belle · coming soon"; }
  talkBtn.addEventListener("click", function () {
    if (!CFG.LIVE) { say_("Lady Belle's live conversation is coming soon. Until then, try the panel beside her.", 6000); return; }
    if (liveState === "live") { endLive(""); return; }
    if (DEMO.on && DEMO.over && liveState === "idle") { showSleep(); return; }   // the server would refuse anyway
    startLive();
  });

  window.BellePanel = { tools: TOOLS, exec: execTool, state: function () { return S; } };
  render({});
})();
