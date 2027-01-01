(() => {
  "use strict";

  const API = "/api/clearanda-my";
  const app = document.getElementById("app");
  const backbar = document.getElementById("backbar");
  const backbtn = document.getElementById("backbtn");
  const live = document.getElementById("live");

  const GROUP_META = {
    unsure: { label: "You didn't say", sub: "You didn't say where this goes." },
    move: { label: "Moving with me", sub: "Moving with me" },
    sell: { label: "Sell", sub: "Sell" },
    donate: { label: "Donate", sub: "Donate" },
    throw_out: { label: "Throw out", sub: "Throw out" },
    leave_here: { label: "Leave here", sub: "Leave here, for the next owner or tenant" },
  };
  const GROUP_ORDER = ["unsure", "move", "sell", "donate", "throw_out", "leave_here"];
  const CHOICES = [
    { id: "move", label: "Moving with me" },
    { id: "sell", label: "Sell" },
    { id: "donate", label: "Donate" },
    { id: "throw_out", label: "Throw out" },
    { id: "leave_here", label: "Leave here" },
  ];

  const state = {
    view: "loading",
    job: null,
    pendingToken: null,
    maskedEmail: "",
    openItemId: null,
    lastMove: null, // { itemId, itemName, prevGroup, nextGroup }
    jobAgreeChecked: false,
    jobAgreeErr: "",
    recAgreeChecked: false,
    recAgreeErr: "",
    noteSaved: false,
    busy: false,
  };

  function announce(msg) {
    live.textContent = "";
    setTimeout(() => { live.textContent = msg; }, 30);
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatAttorneyBrackets(str) {
    return esc(str).replace(/\[[^\]]+\]/g, (m) => '<span class="attorney">' + m + "</span>");
  }

  function draftBanner(extra) {
    return (
      '<p class="draft" role="note">' +
      '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M12 3 2 21h20L12 3z" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<path d="M12 9v5M12 17.5v.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>' +
      "<span>Draft for review. Not a final agreement." + (extra ? " " + esc(extra) : "") + "</span></p>"
    );
  }

  function itemIconSvg(kind) {
    const map = {
      table: '<rect x="5" y="10" width="22" height="4" rx="1" fill="currentColor"/><path d="M8 14v11M24 14v11" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
      chair: '<path d="M10 6v12h12v7M10 18v7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
      box: '<rect x="6" y="9" width="20" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M6 14h20M13 18h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
      quilt: '<rect x="6" y="7" width="20" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M6 16h20M16 7v18" stroke="currentColor" stroke-width="1.8"/>',
      dresser: '<rect x="6" y="7" width="20" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M6 13h20M6 19h20M14 10h4M14 16h4M14 22h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      lamp: '<path d="M11 7h10l2 7H9l2-7zM16 14v11M12 25h8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>',
      coat: '<path d="M11 7l5 3 5-3 4 5-3 3-1-2v12H11V13l-1 2-3-3 4-5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
      pots: '<rect x="8" y="13" width="16" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M6 15h2M24 15h2M12 10h8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
      shelf: '<rect x="7" y="6" width="18" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M7 12h18M7 18h18" stroke="currentColor" stroke-width="2"/>',
      bed: '<path d="M5 17h22v7M5 12v12M8 14h6v3H8z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
      rod: '<path d="M5 16h22" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="5" cy="16" r="2.2" fill="currentColor"/><circle cx="27" cy="16" r="2.2" fill="currentColor"/>',
    };
    return '<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">' + (map[kind] || map.box) + "</svg>";
  }

  function sampleQrSvg() {
    return (
      '<svg class="qr-box" viewBox="0 0 100 100" role="img" aria-label="Sample code. Design sample only, not a live walkthrough link.">' +
      '<rect width="100" height="100" fill="#fff"/>' +
      '<rect x="6" y="6" width="24" height="24" fill="none" stroke="#16221f" stroke-width="5"/>' +
      '<rect x="13" y="13" width="10" height="10" fill="#16221f"/>' +
      '<rect x="70" y="6" width="24" height="24" fill="none" stroke="#16221f" stroke-width="5"/>' +
      '<rect x="77" y="13" width="10" height="10" fill="#16221f"/>' +
      '<rect x="6" y="70" width="24" height="24" fill="none" stroke="#16221f" stroke-width="5"/>' +
      '<rect x="13" y="77" width="10" height="10" fill="#16221f"/>' +
      '<rect x="38" y="8" width="6" height="6" fill="#16221f"/><rect x="50" y="8" width="6" height="12" fill="#16221f"/>' +
      '<rect x="38" y="20" width="12" height="6" fill="#16221f"/><rect x="56" y="26" width="6" height="12" fill="#16221f"/>' +
      '<rect x="10" y="40" width="12" height="6" fill="#16221f"/><rect x="28" y="40" width="16" height="6" fill="#16221f"/>' +
      '<rect x="44" y="44" width="12" height="12" fill="#1f7366"/><rect x="64" y="40" width="12" height="6" fill="#16221f"/>' +
      '<rect x="82" y="40" width="10" height="10" fill="#16221f"/><rect x="10" y="54" width="8" height="8" fill="#16221f"/>' +
      '<rect x="26" y="54" width="10" height="8" fill="#16221f"/><rect x="64" y="56" width="16" height="6" fill="#16221f"/>' +
      '<rect x="40" y="68" width="14" height="6" fill="#16221f"/><rect x="60" y="68" width="6" height="16" fill="#16221f"/>' +
      '<rect x="74" y="72" width="16" height="10" fill="#16221f"/><rect x="40" y="82" width="12" height="10" fill="#16221f"/>' +
      '<rect x="74" y="88" width="10" height="6" fill="#16221f"/>' +
      "</svg>"
    );
  }

  async function apiGet(params) {
    const qs = new URLSearchParams(params).toString();
    const res = await fetch(API + "?" + qs, { credentials: "same-origin" });
    return { status: res.status, data: await res.json().catch(() => ({})) };
  }

  async function apiPost(payload) {
    const res = await fetch(API, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return { status: res.status, data: await res.json().catch(() => ({})) };
  }

  function downloadAgreementText(title, text) {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function setBack(label, targetView) {
    if (!label) {
      backbar.hidden = true;
      backbtn.onclick = null;
      return;
    }
    backbar.hidden = false;
    backbtn.textContent = "‹ " + label;
    backbtn.onclick = () => go(targetView);
  }

  // Ensures the sticky bottom bar releases to normal flow whenever large text (160%/200%)
  // makes the bar taller than 42% of the viewport, so agreement text is NEVER clipped or hidden.
  function adjustStickyBar() {
    const bar = document.querySelector(".actionbar");
    if (!bar) return;
    bar.classList.remove("bar-static");
    const h = bar.getBoundingClientRect().height;
    if (h > window.innerHeight * 0.42) {
      bar.classList.add("bar-static");
    }
  }
  window.addEventListener("resize", adjustStickyBar);

  function go(view) {
    state.view = view;
    state.jobAgreeErr = "";
    state.recAgreeErr = "";
    render();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
    requestAnimationFrame(adjustStickyBar);
  }

  function renderJobAgreementBody(ag) {
    let html = "<h2>" + esc(ag.title) + "</h2>" + draftBanner("");
    html += "<p>" + ag.header_lines.map(esc).join("<br>") + "</p>";
    html += "<p>" + formatAttorneyBrackets(ag.intro) + "</p>";
    for (const s of ag.sections) {
      html += "<h3>" + esc(s.heading) + "</h3>";
      html += "<p>" + formatAttorneyBrackets(s.body) + "</p>";
    }
    return html;
  }

  function renderRecAgreementBody(ag) {
    let html = "<h2>" + esc(ag.title) + "</h2>" + draftBanner("");
    for (const s of ag.sections) {
      html += "<h3>" + esc(s.heading) + "</h3>";
      for (const para of String(s.body).split("\n\n")) {
        html += "<p>" + esc(para) + "</p>";
      }
    }
    return html;
  }

  function plainAgreementText(ag) {
    const lines = [ag.title, ag.draft_notice, ""];
    if (ag.header_lines) lines.push(...ag.header_lines, "");
    if (ag.intro) lines.push(ag.intro, "");
    for (const s of ag.sections) {
      lines.push(s.heading, s.body, "");
    }
    return lines.join("\n");
  }

  function render() {
    const demoBanner = document.getElementById("demo-banner");
    if (demoBanner) {
      demoBanner.hidden = !state.job || !state.job.demo ||
        ["disabled", "signin", "signin_sent", "signin_open", "signin_expired"].includes(state.view);
    }
    app.classList.toggle("wide", state.view === "price");
    app.classList.toggle("fullpage", state.view === "job_agreement" || state.view === "recording_agreement");

    if (state.view === "disabled") {
      setBack(null);
      app.innerHTML =
        '<div class="card"><h1>Check my job</h1>' +
        "<p>This page is not turned on yet. Need help with your job? Call <a href=\"tel:+16266459140\">(626) 645-9140</a>.</p></div>";
      return;
    }

    if (state.view === "signin") {
      setBack(null);
      app.innerHTML =
        '<div class="card">' +
        "<h1>Check my job</h1>" +
        "<p>Enter the email you used with Clearanda. We'll send you a private link.</p>" +
        '<form id="signin-form" novalidate>' +
        '<div class="field"><label for="email-in">Email</label>' +
        '<input id="email-in" name="email" type="email" autocomplete="email" inputmode="email" required></div>' +
        '<button type="submit" class="btn pri block">Email me a link</button>' +
        "</form>" +
        '<p class="meta" style="margin-top:16px">No password needed. Need help? Call <a href="tel:+16266459140">(626) 645-9140</a>.</p>' +
        '<p class="meta" style="margin-top:12px">New here? <a href="index.html#estimate">Get a free estimate</a></p>' +
        "</div>";
      document.getElementById("signin-form").onsubmit = async (e) => {
        e.preventDefault();
        const email = document.getElementById("email-in").value.trim();
        await apiPost({ action: "request_link", email });
        go("signin_sent");
      };
      return;
    }

    if (state.view === "signin_sent") {
      setBack(null);
      app.innerHTML =
        '<div class="card">' +
        "<h1>Check your email</h1>" +
        "<p>If you have a job on file with us, you'll get a new link by email.</p>" +
        '<p class="muted">The link works once, for 15 minutes.</p>' +
        '<div class="actions"><button type="button" id="try-again" class="btn sec block">Try another email</button></div>' +
        '<p class="meta" style="margin-top:12px">New here? <a href="index.html#estimate">Get a free estimate</a></p>' +
        "</div>";
      document.getElementById("try-again").onclick = () => go("signin");
      return;
    }

    if (state.view === "signin_open") {
      setBack(null);
      app.innerHTML =
        '<div class="card">' +
        "<h1>Open your job</h1>" +
        "<p>Press the button below to open your private Clearanda job page. This link works once.</p>" +
        '<div class="actions"><button type="button" id="open-job-btn" class="btn pri block">Open my job</button></div>' +
        '<p class="meta" style="margin-top:16px">Need help? Call <a href="tel:+16266459140">(626) 645-9140</a>.</p>' +
        "</div>";
      document.getElementById("open-job-btn").onclick = async () => {
        if (state.busy) return;
        state.busy = true;
        const btn = document.getElementById("open-job-btn");
        btn.textContent = "Opening…";
        const r = await apiPost({ action: "redeem_link", token: state.pendingToken });
        state.busy = false;
        if (r.data && r.data.ok && r.data.view) {
          state.job = r.data.view;
          state.pendingToken = null;
          announce("Your job is open.");
          go("main");
        } else {
          state.maskedEmail = (r.data && r.data.masked_email) || "";
          go("signin_expired");
        }
      };
      return;
    }

    if (state.view === "signin_expired") {
      setBack(null);
      const hasKnown = Boolean(state.maskedEmail && state.pendingToken);
      app.innerHTML =
        '<div class="card">' +
        "<h1>This link has expired</h1>" +
        "<p>This link has expired to keep your home private. We'll send you a new one.</p>" +
        (hasKnown
          ? "<p>We'll send it to <strong>" + esc(state.maskedEmail) + "</strong>, the email already on your job. You don't need to type anything.</p>" +
            '<div class="actions"><button type="button" id="resend-btn" class="btn pri block">Email me a new link</button></div>'
          : '<div class="actions"><button type="button" id="back-signin" class="btn pri block">Email me a new link</button></div>') +
        '<p class="meta" style="margin-top:16px">Need help? Call <a href="tel:+16266459140">(626) 645-9140</a>.</p>' +
        "</div>";
      const rb = document.getElementById("resend-btn");
      if (rb) {
        rb.onclick = async () => {
          await apiPost({ action: "resend_from_expired", token: state.pendingToken });
          state.pendingToken = null;
          go("signin_sent");
        };
      }
      const bs = document.getElementById("back-signin");
      if (bs) bs.onclick = () => go("signin");
      return;
    }

    const job = state.job;
    if (!job) {
      go("signin");
      return;
    }

    if (state.view === "main") {
      setBack(null);
      const sum = job.status_summary;
      const stepsHtml = job.steps
        .map((s) => {
          const icon = s.state === "done" ? "✓" : s.state === "now" ? "●" : "";
          return (
            '<li class="' + esc(s.state) + '">' +
            '<span class="dot" aria-hidden="true">' + icon + "</span>" +
            '<div class="t">' + esc(s.title) +
            ' <span class="tag ' + esc(s.state) + '">' + esc(s.label) + "</span>" +
            '<span class="s">' + esc(s.text) + "</span></div></li>"
          );
        })
        .join("");

      const priceSub =
        job.status === "approved"
          ? "Approved · " + job.final_price
          : job.status === "price_ready"
          ? "Final price ready to review"
          : "Estimate: " + job.estimate_range;

      app.innerHTML =
        "<h1>Hi " + esc(job.first_name) + ".</h1>" +
        '<p class="meta">' + esc(job.space_label) + " · " + esc(job.property_short) + "<br>Job " + esc(job.job_id) + "</p>" +
        '<section class="card status" aria-label="Job status" style="margin-top:16px">' +
        '<p class="kicker">Where your job stands</p>' +
        "<h2>" + esc(sum.headline) + "</h2>" +
        "<p>" + esc(sum.next_line) + "</p>" +
        (sum.cta_label
          ? '<button type="button" id="main-cta" class="btn pri block">' + esc(sum.cta_label) + "</button>"
          : `<p class="nothing">There's nothing you need to do right now.</p>`) +
        "</section>" +
        '<section class="card" aria-label="Progress"><h2>Progress</h2><ol class="steps">' + stepsHtml + "</ol></section>" +
        '<section class="card rows" aria-label="Your job sections">' +
        '<button type="button" id="row-list"><span class="ic" aria-hidden="true">☰</span><span class="tx"><b>My list</b><span>' +
        esc(job.total_items) + " items, in five groups" +
        (job.counts.unsure ? " (" + job.counts.unsure + " to choose)" : "") +
        '</span></span><span class="go" aria-hidden="true">›</span></button>' +
        '<button type="button" id="row-price"><span class="ic" aria-hidden="true">$</span><span class="tx"><b>My price</b><span>' +
        esc(priceSub) + '</span></span><span class="go" aria-hidden="true">›</span></button>' +
        '<button type="button" id="row-photos"><span class="ic" aria-hidden="true">▣</span><span class="tx"><b>Photos and receipts</b><span>Photos and receipts will show up here as the work gets done.</span></span><span class="go" aria-hidden="true">›</span></button>' +
        '<a href="tel:+16266459140"><span class="ic" aria-hidden="true">☎</span><span class="tx"><b>Get help</b><span>Call (626) 645-9140</span></span><span class="go" aria-hidden="true">›</span></a>' +
        "</section>" +
        '<div class="foot-links">' +
        '<button type="button" id="open-rec" class="btn quiet">Recording agreement (draft)</button>' +
        '<button type="button" id="signout-one" class="btn quiet">Sign out</button>' +
        '<button type="button" id="signout-all" class="btn quiet">Sign out on all devices</button>' +
        "</div>";

      const cta = document.getElementById("main-cta");
      if (cta) cta.onclick = () => go(sum.cta_view || "price");
      document.getElementById("row-list").onclick = () => go("list");
      document.getElementById("row-price").onclick = () => go("price");
      document.getElementById("row-photos").onclick = () => go("photos");
      document.getElementById("open-rec").onclick = () => go("recording_agreement");
      document.getElementById("signout-one").onclick = async () => {
        await apiPost({ action: "sign_out", all_devices: false });
        state.job = null;
        go("signin");
      };
      document.getElementById("signout-all").onclick = async () => {
        await apiPost({ action: "sign_out", all_devices: true });
        state.job = null;
        go("signin");
      };
      return;
    }

    if (state.view === "photos") {
      setBack("My job", "main");
      app.innerHTML =
        '<div class="card">' +
        "<h1>Photos and receipts</h1>" +
        "<p>Photos and receipts will show up here as the work gets done.</p>" +
        `<p class="nothing">There's nothing you need to do right now.</p>` +
        "</div>";
      return;
    }

    if (state.view === "list") {
      setBack("My job", "main");
      const toastHtml = state.lastMove
        ? '<div class="toast" role="status"><span>Moved ' + esc(state.lastMove.itemName) + " to " +
          esc(GROUP_META[state.lastMove.nextGroup].label) + '.</span>' +
          '<button type="button" id="undo-move" class="btn sec">Undo</button></div>'
        : "";

      const groupsHtml = GROUP_ORDER.map((gid) => {
        const items = job.items.filter((it) => it.group === gid);
        if (gid === "unsure" && items.length === 0) return "";
        const g = GROUP_META[gid];
        const itemsHtml = items
          .map((it) => {
            const isOpen = state.openItemId === it.id;
            const btnLabel = gid === "unsure" ? "Choose" : "Change";
            const choicesHtml = isOpen
              ? '<div class="choices" role="region" aria-label="Choose where ' + esc(it.name) + ' goes">' +
                "<p>Where should " + esc(it.name) + " go?</p>" +
                '<div class="choice-list">' +
                CHOICES.map((c) => {
                  const cls = c.id === it.group ? "btn pri block" : "btn sec block";
                  return '<button type="button" class="' + cls + '" data-move-item="' + esc(it.id) + '" data-move-group="' + esc(c.id) + '">' + esc(c.label) + "</button>";
                }).join("") +
                '<button type="button" class="btn quiet" data-cancel-item="' + esc(it.id) + '">Cancel</button>' +
                "</div></div>"
              : "";
            return (
              '<div class="item">' +
              '<div class="thumb">' + itemIconSvg(it.icon) + "</div>" +
              '<div><div class="nm">' + esc(it.name) + '</div><div class="sub">' + esc(g.sub) + "</div></div>" +
              '<div class="chg-wrap"><button type="button" class="btn sec" data-open-item="' + esc(it.id) + '" aria-expanded="' + (isOpen ? "true" : "false") + '">' +
              btnLabel + '<span class="vh"> for ' + esc(it.name) + "</span></button></div>" +
              choicesHtml +
              "</div>"
            );
          })
          .join("");
        return (
          '<section class="group' + (gid === "unsure" ? " unsure" : "") + '" aria-label="' + esc(g.label) + '">' +
          '<div class="group-head"><h2>' + esc(g.label) + '</h2><span class="count">' +
          items.length + (items.length === 1 ? " item" : " items") + "</span></div>" +
          (itemsHtml || '<p class="muted" style="padding:14px 18px;margin:0">No items in this group.</p>') +
          "</section>"
        );
      }).join("");

      const afterApprove = job.status === "approved";

      app.innerHTML =
        "<h1>My list</h1>" +
        '<p class="meta">Job ' + esc(job.job_id) + " · Check each item. You can change where it goes.</p>" +
        '<p class="muted" style="margin-top:8px">If a change affects the estimate, our team will confirm the new price.</p>' +
        toastHtml +
        groupsHtml +
        '<section class="card" aria-label="Note for our team">' +
        '<div class="field"><label for="note-in">Anything we should know?</label>' +
        '<textarea id="note-in" rows="3">' + esc(job.note) + "</textarea></div>" +
        (state.noteSaved ? '<p class="nothing" style="margin-bottom:12px">Note saved.</p>' : "") +
        '<div class="actions">' +
        '<button type="button" id="save-note" class="btn sec block">Save note</button>' +
        '<button type="button" id="submit-list" class="btn pri block">' +
        (afterApprove ? "Ask for a change" : "Send for final review") + "</button>" +
        "</div>" +
        '<p class="meta" style="margin-top:12px">' +
        (afterApprove
          ? "A person on our team will reply before anything changes."
          : "You can change anything until you approve the price and date.") +
        "</p></section>";

      const undoBtn = document.getElementById("undo-move");
      if (undoBtn && state.lastMove) {
        undoBtn.onclick = async () => {
          const mv = state.lastMove;
          state.lastMove = null;
          const r = await apiPost({ action: "update_item", item_id: mv.itemId, group: mv.prevGroup });
          if (r.data && r.data.ok) {
            state.job = r.data.view;
            announce("Undid change.");
            render();
          }
        };
      }

      app.querySelectorAll("[data-open-item]").forEach((btn) => {
        btn.onclick = () => {
          const id = btn.getAttribute("data-open-item");
          state.openItemId = state.openItemId === id ? null : id;
          render();
        };
      });

      app.querySelectorAll("[data-cancel-item]").forEach((btn) => {
        btn.onclick = () => {
          state.openItemId = null;
          render();
        };
      });

      app.querySelectorAll("[data-move-item]").forEach((btn) => {
        btn.onclick = async () => {
          const itemId = btn.getAttribute("data-move-item");
          const nextGroup = btn.getAttribute("data-move-group");
          const cur = job.items.find((x) => x.id === itemId);
          const prevGroup = cur ? cur.group : "unsure";
          const r = await apiPost({ action: "update_item", item_id: itemId, group: nextGroup });
          if (r.data && r.data.ok) {
            state.job = r.data.view;
            state.openItemId = null;
            state.lastMove = { itemId, itemName: cur ? cur.name : "Item", prevGroup, nextGroup };
            announce("Moved to " + GROUP_META[nextGroup].label + ".");
            render();
          }
        };
      });

      document.getElementById("save-note").onclick = async () => {
        const note = document.getElementById("note-in").value;
        const r = await apiPost({ action: "update_note", note });
        if (r.data && r.data.ok) {
          state.job = r.data.view;
          state.noteSaved = true;
          announce("Note saved.");
          render();
        }
      };

      document.getElementById("submit-list").onclick = async () => {
        const note = document.getElementById("note-in").value;
        await apiPost({ action: "update_note", note });
        const r = await apiPost({ action: "submit_list" });
        if (r.data && r.data.ok) {
          state.job = r.data.view;
          go("list_sent");
        }
      };
      return;
    }

    if (state.view === "list_sent") {
      setBack("My job", "main");
      app.innerHTML =
        '<div class="card">' +
        "<h1>Thank you.</h1>" +
        "<p>A person on our team is checking your list. We'll email you when your price is ready.</p>" +
        `<p class="nothing">There's nothing you need to do right now.</p>` +
        '<div class="actions"><button type="button" id="back-main" class="btn pri block">Back to my job</button></div>' +
        "</div>";
      document.getElementById("back-main").onclick = () => go("main");
      return;
    }

    if (state.view === "price") {
      setBack("My job", "main");
      const ag = job.agreements.job;
      const linesHtml = job.price_lines
        .map((l) => "<tr><td>" + esc(l.service) + "</td><td>" + esc(l.amount) + "</td></tr>")
        .join("");
      const summaryCounts =
        "Moving with me, " + job.counts.move +
        " · Sell, " + job.counts.sell +
        " · Donate, " + job.counts.donate +
        " · Throw out, " + job.counts.throw_out +
        " · Leave here, " + job.counts.leave_here + ".";
      const approved = job.status === "approved";

      app.innerHTML =
        "<h1>My price</h1>" +
        '<p class="meta">Job ' + esc(job.job_id) + " · " + esc(job.customer_name) + "</p>" +
        '<div class="cols" style="margin-top:16px">' +
        "<section>" +
        '<div class="card">' +
        '<span class="pill">' + (approved ? "Approved price" : "Final price") + "</span>" +
        '<div class="bigprice">' + esc(job.final_price) + "</div>" +
        '<table class="lines" aria-label="Final price, line by line">' +
        "<thead><tr><th>Service</th><th>Amount</th></tr></thead>" +
        "<tbody>" + linesHtml + "</tbody>" +
        "<tfoot><tr><th>Final price</th><td>" + esc(job.final_price) + "</td></tr></tfoot>" +
        "</table>" +
        '<div class="kv"><b>Proposed date</b>' + esc(job.work_date) + ", " + esc(job.arrival_window) + "</div>" +
        '<div class="kv"><b>Services</b>' + esc(job.services) + "</div>" +
        '<div class="kv"><b>Property</b>' + esc(job.property_address) + "</div>" +
        "</div>" +
        '<div class="card"><h2>Your item list</h2><p>' + esc(summaryCounts) +
        ' <button type="button" id="price-to-list" class="btn quiet" style="padding:0">See my list</button></p></div>' +
        '<div class="only-phone">' +
        (approved
          ? '<p class="nothing">You approved ' + esc(job.final_price) + " and " + esc(job.work_date) + ".</p>"
          : '<button type="button" id="open-job-agree" class="agree-row">' +
            '<span aria-hidden="true">▤</span>' +
            `<span><b>Read the job agreement</b><span>Opens on its own screen. You'll approve the price and date there.</span></span>` +
            '<span aria-hidden="true">›</span></button>' +
            '<div class="actions"><a class="btn sec block" href="tel:+16266459140">I have a question</a></div>') +
        "</div>" +
        "</section>" +
        '<section class="only-desk" aria-labelledby="ja-desk">' +
        '<div class="card">' +
        draftBanner("An attorney will write the final version.") +
        '<h2 id="ja-desk">' + esc(ag.heading) + "</h2>" +
        "<p>" + esc(ag.summary) + "</p>" +
        '<div class="reader"><div class="scroll agree" tabindex="0" role="region" aria-label="Clearanda Job Agreement, draft">' +
        renderJobAgreementBody(ag) +
        "</div></div>" +
        '<div class="links">' +
        '<button type="button" id="desk-full">Open full page</button>' +
        '<button type="button" id="desk-dl">Download a copy</button>' +
        "</div>" +
        (approved
          ? '<p class="nothing">Approved (' + esc(job.agreements_accepted.job?.version || ag.version) + ").</p>"
          : '<div class="check"><input id="desk-job-chk" type="checkbox"' + (state.jobAgreeChecked ? " checked" : "") + ">" +
            '<label for="desk-job-chk">' + esc(ag.checkbox_label) + "</label></div>" +
            (state.jobAgreeErr ? '<p class="err-inline" role="alert">' + esc(state.jobAgreeErr) + "</p>" : "") +
            '<div class="actions">' +
            '<button type="button" id="desk-approve" class="btn ' + (state.jobAgreeChecked ? "pri" : "off") + ' block" aria-disabled="' + (!state.jobAgreeChecked) + '">Approve price and date</button>' +
            '<a class="btn sec block" href="tel:+16266459140">I have a question</a>' +
            "</div>") +
        "</div></section>" +
        "</div>";

      document.getElementById("price-to-list").onclick = () => go("list");
      const openPhone = document.getElementById("open-job-agree");
      if (openPhone) openPhone.onclick = () => go("job_agreement");
      const deskFull = document.getElementById("desk-full");
      if (deskFull) deskFull.onclick = () => go("job_agreement");
      const deskDl = document.getElementById("desk-dl");
      if (deskDl) deskDl.onclick = () => downloadAgreementText("clearanda-job-agreement-draft", plainAgreementText(ag));
      const deskChk = document.getElementById("desk-job-chk");
      if (deskChk) {
        deskChk.onchange = () => {
          state.jobAgreeChecked = deskChk.checked;
          state.jobAgreeErr = "";
          render();
        };
      }
      const deskApp = document.getElementById("desk-approve");
      if (deskApp) {
        deskApp.onclick = () => {
          if (!state.jobAgreeChecked) {
            state.jobAgreeErr = "Please read and tick the box first.";
            render();
            const c = document.getElementById("desk-job-chk");
            if (c) c.focus();
            return;
          }
          go("approve_confirm");
        };
      }
      return;
    }

    if (state.view === "job_agreement") {
      setBack("My price", "price");
      const ag = job.agreements.job;
      const approved = job.status === "approved";

      app.innerHTML =
        draftBanner("An attorney will write the final version.") +
        "<h1>Job agreement</h1>" +
        '<p class="keep">' + esc(ag.keep_line) + "</p>" +
        "<p><strong>" + esc(ag.heading) + ".</strong> " + esc(ag.summary) + "</p>" +
        '<div class="reader"><div class="scroll agree" tabindex="0" role="region" aria-label="Clearanda Job Agreement, draft">' +
        renderJobAgreementBody(ag) +
        "</div></div>" +
        '<div class="links"><button type="button" id="job-dl">Download a copy</button></div>' +
        (approved
          ? '<p class="nothing">You approved ' + esc(job.final_price) + " and " + esc(job.work_date) + ".</p>"
          : '<div class="actionbar" role="region" aria-label="Approve job agreement">' +
            '<div class="check"><input id="job-chk" type="checkbox"' + (state.jobAgreeChecked ? " checked" : "") + ">" +
            '<label for="job-chk">' + esc(ag.checkbox_label) + "</label></div>" +
            (state.jobAgreeErr ? '<p class="err-inline" role="alert">' + esc(state.jobAgreeErr) + "</p>" : "") +
            '<div class="pair">' +
            '<button type="button" id="job-approve" class="btn ' + (state.jobAgreeChecked ? "pri" : "off") + '" aria-disabled="' + (!state.jobAgreeChecked) + '">Approve price and date</button>' +
            '<a class="btn sec" href="tel:+16266459140">I have a question</a>' +
            "</div>" +
            `<p class="hint">Tick the box when you've read it. Approve stays off until then.</p>` +
            "</div>");

      document.getElementById("job-dl").onclick = () =>
        downloadAgreementText("clearanda-job-agreement-draft", plainAgreementText(ag));
      const chk = document.getElementById("job-chk");
      if (chk) {
        chk.onchange = () => {
          state.jobAgreeChecked = chk.checked;
          state.jobAgreeErr = "";
          render();
          requestAnimationFrame(adjustStickyBar);
        };
      }
      const btn = document.getElementById("job-approve");
      if (btn) {
        btn.onclick = () => {
          if (!state.jobAgreeChecked) {
            state.jobAgreeErr = "Please read and tick the box first.";
            render();
            requestAnimationFrame(adjustStickyBar);
            const c = document.getElementById("job-chk");
            if (c) c.focus();
            return;
          }
          go("approve_confirm");
        };
      }
      return;
    }

    if (state.view === "approve_confirm") {
      setBack("My price", "price");
      const ag = job.agreements.job;
      app.innerHTML =
        '<div class="card">' +
        "<h1>Please confirm</h1>" +
        "<p>" + esc(ag.confirm_line) + "</p>" +
        '<div class="actions">' +
        '<button type="button" id="confirm-yes" class="btn pri block">Yes, approve</button>' +
        '<button type="button" id="confirm-no" class="btn sec block">Go back</button>' +
        "</div></div>";
      document.getElementById("confirm-yes").onclick = async () => {
        const r = await apiPost({ action: "approve_job", version: ag.version });
        if (r.data && r.data.ok) {
          state.job = r.data.view;
          announce("Price and date approved.");
          go("main");
        }
      };
      document.getElementById("confirm-no").onclick = () => go("price");
      return;
    }

    if (state.view === "recording_agreement") {
      setBack("My job", "main");
      const ag = job.agreements.recording;
      const accepted = job.agreements_accepted && job.agreements_accepted.recording;

      app.innerHTML =
        '<div class="only-phone">' +
        draftBanner("An attorney will write the final version.") +
        "<h1>" + esc(ag.heading) + "</h1>" +
        "<p>" + esc(ag.summary) + "</p>" +
        '<div class="reader"><div class="scroll agree" tabindex="0" role="region" aria-label="Recording Agreement, draft">' +
        renderRecAgreementBody(ag) +
        "</div></div>" +
        '<div class="links"><button type="button" id="rec-dl-phone">Download a copy</button></div>' +
        '<p class="muted">Prototype draft review. Not placed inside the video walkthrough until the walkthrough is settled.</p>' +
        (accepted
          ? '<p class="nothing">Draft acceptance recorded (' + esc(accepted.version) + ").</p>"
          : '<div class="actionbar" role="region" aria-label="Accept recording agreement">' +
            '<div class="check"><input id="rec-chk" type="checkbox"' + (state.recAgreeChecked ? " checked" : "") + ">" +
            '<label for="rec-chk">' + esc(ag.checkbox_label) + "</label></div>" +
            (state.recAgreeErr ? '<p class="err-inline" role="alert">' + esc(state.recAgreeErr) + "</p>" : "") +
            '<div class="pair">' +
            '<button type="button" id="rec-start" class="btn ' + (state.recAgreeChecked ? "pri" : "off") + '" aria-disabled="' + (!state.recAgreeChecked) + '">Start filming</button>' +
            '<button type="button" id="rec-notnow" class="btn sec">Not now</button>' +
            "</div>" +
            `<p class="hint">Tick the box when you've read it. Start filming stays off until then.</p>` +
            "</div>") +
        "</div>" +
        '<div class="only-desk">' +
        draftBanner("An attorney will write the final version.") +
        "<h1>Continue on your phone</h1>" +
        '<div class="card qr-card">' +
        sampleQrSvg() +
        "<p><strong>You'll see a short recording agreement on your phone before you film.</strong></p>" +
        '<p class="muted">Filming happens on a phone, so this agreement is not accepted on a computer. Sample code only, not a live walkthrough link.</p>' +
        "</div>" +
        '<div class="card"><h2>Recording agreement wording (for review)</h2>' +
        '<div class="agree">' + renderRecAgreementBody(ag) + "</div>" +
        '<div class="links"><button type="button" id="rec-dl-desk">Download a copy</button></div></div>' +
        "</div>";

      const dl1 = document.getElementById("rec-dl-phone");
      if (dl1) dl1.onclick = () => downloadAgreementText("clearanda-recording-agreement-draft", plainAgreementText(ag));
      const dl2 = document.getElementById("rec-dl-desk");
      if (dl2) dl2.onclick = () => downloadAgreementText("clearanda-recording-agreement-draft", plainAgreementText(ag));
      const chk = document.getElementById("rec-chk");
      if (chk) {
        chk.onchange = () => {
          state.recAgreeChecked = chk.checked;
          state.recAgreeErr = "";
          render();
          requestAnimationFrame(adjustStickyBar);
        };
      }
      const start = document.getElementById("rec-start");
      if (start) {
        start.onclick = async () => {
          if (!state.recAgreeChecked) {
            state.recAgreeErr = "Please read and tick the box first.";
            render();
            requestAnimationFrame(adjustStickyBar);
            const c = document.getElementById("rec-chk");
            if (c) c.focus();
            return;
          }
          const r = await apiPost({ action: "accept_recording_agreement", version: ag.version });
          if (r.data && r.data.ok) {
            state.job = r.data.view;
            announce("Recording agreement recorded.");
            render();
          }
        };
      }
      const notNow = document.getElementById("rec-notnow");
      if (notNow) notNow.onclick = () => go("main");
      return;
    }
  }

  async function init() {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("t");
    if (token) {
      // Remove token from the address bar immediately.
      try {
        window.history.replaceState(null, "", window.location.pathname);
      } catch {}
      state.pendingToken = token;
      const r = await apiGet({ action: "peek", token });
      if (r.status === 503) {
        go("disabled");
        return;
      }
      if (r.data && r.data.state === "valid") {
        go("signin_open");
        return;
      }
      state.maskedEmail = (r.data && r.data.masked_email) || "";
      go("signin_expired");
      return;
    }

    const r = await apiGet({ action: "status" });
    if (r.status === 503) {
      go("disabled");
      return;
    }
    if (r.data && r.data.signed_in && r.data.view) {
      state.job = r.data.view;
      go("main");
      return;
    }
    go("signin");
  }

  // Same navigation menu behavior as the Clearanda homepage.
  (() => {
    const mm = document.getElementById("mmenu");
    let last = null;
    const openM = (b) => {
      last = b;
      mm.hidden = false;
      document.querySelectorAll(".ham").forEach((h) => h.setAttribute("aria-expanded", "true"));
      mm.querySelector(".x").focus();
    };
    const closeM = () => {
      mm.hidden = true;
      document.querySelectorAll(".ham").forEach((h) => h.setAttribute("aria-expanded", "false"));
      if (last) last.focus();
    };
    document.querySelectorAll(".ham").forEach((h) => {
      h.setAttribute("aria-expanded", "false");
      h.addEventListener("click", () => openM(h));
    });
    mm.querySelector(".x").addEventListener("click", closeM);
    mm.addEventListener("click", (e) => { if (e.target === mm || e.target.closest("a")) closeM(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !mm.hidden) closeM(); });
  })();

  init();
})();
