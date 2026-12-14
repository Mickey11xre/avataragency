/* Contact card on Santa's page (Michael, 2026-12-14). Hidden until Santa opens it: he asks an interested adult whether they
 * would like Michael to reach out, and only on a yes calls the page tool show_contact_form. The visitor types and sends the
 * details themselves; Santa never asks for them, sees them or sends them. Alerts: functions/api/agent-lead.js.
 * Load AFTER santa-stage.js and before any live conversation: the player looks for document.modelContext when it starts. */
(function () {
  "use strict";
  var sign = document.querySelector(".xm-sign"); if (!sign) return;
  var CONSENT_TEXT = "By submitting, you agree that AvatarAgency may email you additional information about our services, offers and promotions. You can unsubscribe at any time.";
  var X = '<button type="button" class="l-x" aria-label="Close this card"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  var FORM = X + '<h2 id="l-h">Would you like to hear from Michael?</h2>' +
    '<p class="l-sub">Michael Rivera will contact you about a free consultation. Grown-ups only, please.</p>' +
    '<form novalidate><div class="l-row">' +
    '<label>Name<input name="name" autocomplete="name" maxlength="80" required></label>' +
    '<label>Email<input name="email" type="email" autocomplete="email" maxlength="160" required></label>' +
    '<label>Phone <span>(optional)</span><input name="phone" type="tel" autocomplete="tel" maxlength="40"></label>' +
    '<button type="submit" class="l-send">Send to Michael</button></div>' +
    '<input class="l-hp" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<p class="l-msg" role="alert"></p>' +
    '<p class="l-note">' + CONSENT_TEXT + ' <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a></p></form>';

  var card = document.createElement("section");
  card.className = "xm-lead"; card.hidden = true; card.setAttribute("aria-labelledby", "l-h");
  sign.parentNode.insertBefore(card, sign);
  var sent = false, busy = false;

  function tell(text, speak) { if (window.SantaStage && window.SantaStage.tell) window.SantaStage.tell(text, speak); }
  function reveal() {
    var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.hidden = false;
    requestAnimationFrame(function () { card.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "nearest" }); });
  }
  function close() { card.hidden = true; }
  function open() {
    if (sent) { reveal(); return { ok: true, note: "They already sent their details to Michael. Do not offer the card again." }; }
    if (!card.querySelector("form")) { card.innerHTML = FORM; wire(); }   // a closed card keeps what was typed
    reveal();
    return { ok: true, note: "The contact card is now open right below you. Tell them they can type their details there and press Send to Michael. Do not ask for the details yourself." };
  }
  function wire() {
    var form = card.querySelector("form"), msg = card.querySelector(".l-msg"), btn = card.querySelector(".l-send");
    function bad(el, text) { msg.textContent = text; el.setAttribute("aria-invalid", "true"); el.focus(); }
    form.addEventListener("input", function (e) { e.target.removeAttribute("aria-invalid"); msg.textContent = ""; });
    form.addEventListener("submit", function (e) {
      e.preventDefault(); if (busy) return;
      var f = form.elements, name = f.name.value.trim(), email = f.email.value.trim();
      if (!name) return bad(f.name, "Please add your name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return bad(f.email, "Please enter a valid email address.");
      busy = true; btn.disabled = true; btn.textContent = "Sending…"; msg.textContent = "";
      fetch("/api/agent-lead", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name, email: email, phone: f.phone.value.trim(), need: "", source: "santa-page", consent: true, consent_text: CONSENT_TEXT, hp: f.hp.value }) })
        .then(function (r) { return r.json().then(function (d) { if (!r.ok || !d.ok) throw new Error("lead " + r.status); }); })
        .then(function () {
          sent = true; busy = false;
          card.classList.add("is-done");
          card.innerHTML = X + '<h2 id="l-h" tabindex="-1"></h2><p class="l-sub">Michael has your details and will be in touch soon.</p>';
          var h = card.querySelector("h2"); h.textContent = "Thank you, " + name.split(/\s+/)[0] + ". Merry Christmas!"; h.focus({ preventScroll: true });
          tell("The visitor just sent their contact details to Michael. Thank them in one warm sentence and say Michael will be in touch soon.", true);
        })
        .catch(function () {
          busy = false; btn.disabled = false; btn.textContent = "Send to Michael";
          msg.innerHTML = 'That didn\'t go through. Please try again, or email <a href="mailto:michael@avataragency.ai">michael@avataragency.ai</a>.';
        });
    });
  }
  card.addEventListener("click", function (e) { if (e.target.closest(".l-x")) close(); });

  /* The one page tool Santa can use. */
  var TOOLS = [{
    name: "show_contact_form",
    description: "Open the contact card right below you, where a grown-up can type their own name and email so Michael Rivera can reach out about a free consultation. First ask whether they would like Michael to reach out to them, and call this only after they say yes. Only for an adult who is interested in Avatar Agency for themselves or their business. Never for a child or anyone who may be a child, and never for someone who wants to pick a time themselves: they use the Book a strategy call button.",
    inputSchema: { type: "object", properties: {} }
  }];
  var mc = document.modelContext;
  if (!mc) { mc = new EventTarget(); try { Object.defineProperty(document, "modelContext", { value: mc, configurable: true }); } catch (e) { document.modelContext = mc; } }
  mc.getTools = function () { return Promise.resolve(TOOLS.map(function (t) { return { name: t.name, description: t.description, inputSchema: t.inputSchema }; })); };
  mc.executeTool = function (tool) {
    var name = tool && tool.name ? tool.name : tool;
    return Promise.resolve(name === "show_contact_form" ? open() : { ok: false, error: "Unknown tool " + name });
  };
})();
