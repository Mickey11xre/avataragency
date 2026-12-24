/**
 * portal-quiet-notify — scheduled Worker (every 5 minutes). Michael, 2026-12-12.
 *
 * Reads the quiet-period records the site writes (KV keys "quiet:<site>", see functions/_lib/quiet-notify.js).
 * When a portal has had QUIET_MINUTES (default 30) with no new client activity, it emails ONE summary to
 * NOTIFY_TO (default michael@avataragency.ai) and clears what it sent. Activity that arrives while the email is
 * being sent is kept for the next round.
 *
 * Bindings (wrangler.toml): REVIEWS = the same KV namespace the Pages project binds as REVIEWS.
 * Secret: RESEND_API_KEY (the same key the Pages project uses). Optional vars: NOTIFY_TO, NOTIFY_FROM,
 * QUIET_MINUTES, SITE_ORIGIN (default https://avataragency.ai), QUIET_NOTIFY ("0" = off).
 * Never reads "preview:" keys, so preview deployments never email.
 */
const DEFAULT_TO = "michael@avataragency.ai";
const DEFAULT_FROM = "AvatarAgency Review <studio@avataragency.ai>";

export default {
  async scheduled(event, env, ctx) { ctx.waitUntil(run(env)); ctx.waitUntil(clientMorning(env).then((r) => r.sent && console.log("client morning email", JSON.stringify(r)), (e) => console.log("client morning email failed", e && e.message))); },
  // Manual check: GET /run?key=<RUN_KEY> (only if RUN_KEY is set). Handy for testing; returns what it did.
  async fetch(request, env) {
    const u = new URL(request.url);
    if (u.pathname !== "/run" || !env.RUN_KEY || u.searchParams.get("key") !== env.RUN_KEY) return new Response("Not found", { status: 404 });
    return Response.json(await run(env));
  },
};

// Extra recipients for one portal only: var NOTIFY_ALSO_<SITE> (e.g. NOTIFY_ALSO_AHARRISON), comma-separated.
// Michael, 2026-12-20: Stephanie also gets the digest for Adele's portal, and only that one.
export function recipients(env, key) {
  const site = String(key).replace(/^quiet:/, "");
  const also = String(env["NOTIFY_ALSO_" + site.toUpperCase().replace(/[^A-Z0-9]/g, "_")] || "").split(",").map((x) => x.trim()).filter((x) => /^[^@\s]+@[^@\s]+$/.test(x));
  return [...new Set([env.NOTIFY_TO || DEFAULT_TO, ...also])];
}

// Portals where nobody is emailed about their own posts: var NOTIFY_NAMES_<SITE> = "address=Name,address=Name".
// Michael, 2026-12-21: on Adele's portal Stephanie hears about his posts, he hears about hers, both hear about Adele's.
export function ownNames(env, key) {
  const site = String(key).replace(/^quiet:/, "");
  const out = {};
  String(env["NOTIFY_NAMES_" + site.toUpperCase().replace(/[^A-Z0-9]/g, "_")] || "").split(",").forEach((x) => { const i = x.indexOf("="); if (i > 0) out[x.slice(0, i).trim().toLowerCase()] = x.slice(i + 1).trim(); });
  return out;
}

export async function run(env, now = Date.now(), fetchImpl = fetch) {
  const report = [];
  if (!env.REVIEWS || env.QUIET_NOTIFY === "0") return { skipped: "off" };
  const quietMs = (parseInt(env.QUIET_MINUTES || "30", 10) || 30) * 60000;
  let cursor;
  do {
    const page = await env.REVIEWS.list({ prefix: "quiet:", cursor });
    cursor = page.list_complete ? undefined : page.cursor;
    for (const { name } of page.keys) {
      const raw = await env.REVIEWS.get(name);
      if (!raw) continue;
      let rec; try { rec = JSON.parse(raw); } catch { continue; }
      if (!rec || !Array.isArray(rec.events) || !rec.events.length) { await env.REVIEWS.delete(name); continue; }
      const last = Date.parse(rec.lastAt || "") || 0;
      if (now - last < quietMs) { report.push({ key: name, waiting: Math.ceil((quietMs - (now - last)) / 60000) + " min" }); continue; }
      if (!env.RESEND_API_KEY) { report.push({ key: name, skipped: "no RESEND_API_KEY" }); continue; }
      const send = (to, events) => {
        const mail = compose({ ...rec, events }, env);
        return fetchImpl("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
          body: JSON.stringify({ from: env.NOTIFY_FROM || DEFAULT_FROM, to, subject: mail.subject, text: mail.text, html: mail.html }),
        }).catch(() => null);
      };
      const names = ownNames(env, name);
      let r = null;
      if (!Object.keys(names).length) r = await send(recipients(env, name), rec.events);
      else {
        // One email per person, without their own posts. rec.done remembers who already has it if another send fails.
        const done = { ...(rec.done || {}) };
        let failed = false;
        for (const to of recipients(env, name)) {
          const events = rec.events.filter((e) => e.name !== names[to.toLowerCase()] && String(e.at) > String(done[to] || ""));
          if (!events.length) continue;
          r = await send([to], events);
          if (r && r.ok) done[to] = rec.lastAt; else failed = true;
        }
        if (failed) {
          const now2 = await env.REVIEWS.get(name);
          if (now2) await env.REVIEWS.put(name, JSON.stringify({ ...JSON.parse(now2), done }), { expirationTtl: 14 * 24 * 3600 });
          report.push({ key: name, skipped: "send failed for one person, will retry" }); continue;
        }
        r = { ok: true };
      }
      if (!r || !r.ok) { report.push({ key: name, skipped: "send failed " + (r ? r.status : "no response") }); continue; }
      // Clear what was sent; keep anything that arrived meanwhile.
      const again = await env.REVIEWS.get(name);
      let cur = null; try { cur = again ? JSON.parse(again) : null; } catch { cur = null; }
      const sentLast = rec.lastAt;
      const left = cur && Array.isArray(cur.events) ? cur.events.filter((e) => String(e.at) > String(sentLast)).map((e) => {
        // An answers event that grew while the email was going out keeps only the questions saved after the send, not the ones already emailed.
        if (e.kind === "answers" && e.qat && typeof e.qat === "object") {
          const fresh = (Array.isArray(e.questions) ? e.questions : []).filter((l) => String(e.qat[l] || e.at) > String(sentLast));
          return { ...e, questions: fresh, qat: Object.fromEntries(fresh.map((l) => [l, e.qat[l] || e.at])) };
        }
        return e;
      }) : [];
      if (left.length) await env.REVIEWS.put(name, JSON.stringify({ ...cur, events: left, first: left[0].at }), { expirationTtl: 14 * 24 * 3600 });
      else await env.REVIEWS.delete(name);
      // Silent background flag for Ava (Michael 2026-12-12), written at the same moment as the email. It sends nothing itself
      // and holds question labels only, never answer text. A failure here never affects the email that already went out.
      try {
        const ans = rec.events.filter((e) => e.kind === "answers");
        if (ans.length) {
          const labels = [...new Set(ans.flatMap((e) => (Array.isArray(e.questions) ? e.questions : [])))];
          const at = new Date(now).toISOString();
          await env.REVIEWS.put(`flags:ava:schreiner-answers:${at}`, JSON.stringify({ client: "schreiner", event: "answers-updated", questions: labels, at, seen: false }), { expirationTtl: 90 * 24 * 3600 });
        }
      } catch (e) { /* flag is best effort */ }
      report.push({ key: name, sent: rec.events.length });
    }
  } while (cursor);
  return { report };
}

/**
 * Client morning email (Michael, 2026-12-22). Once a day at 6 AM Pacific, and only if the team posted something new,
 * the client gets ONE short email with a link to the portal. It says who wrote and how many messages, never the text.
 * Reads only the boards listed here, never a staff-only board. A message the client has already answered is left out.
 * The address is the secret CLIENT_EMAIL_<SITE> (this repo is public). No secret = no email. CLIENT_MORNING "0" = off.
 */
const MORNING = {
  lschreiner: { first: "Laurie", clients: ["Laurie"], boards: ["lschreiner-feed", "lschreiner-comments"], path: "/clients/lschreiner/#updates" },
  aharrison: { first: "Adele", clients: ["Adele", "Bill"], boards: ["aharrison-feed", "aharrison-comments"], path: "/clients/aharrison/#updates" },
};
const TZ = "America/Los_Angeles", FROM_HOUR = 6, UNTIL_HOUR = 10; // retries until 10 AM if a send fails

export function newTeamMessages(board, clients, since) {
  const out = [];
  for (const [on, it] of Object.entries((board && board.items) || {})) {
    const notes = (it && Array.isArray(it.notes) ? it.notes : []).filter((n) => n && n.at);
    const seenTo = notes.reduce((t, n) => (clients.includes(n.name) && String(n.at) > t ? String(n.at) : t), "");
    notes.forEach((n, i) => {
      if (clients.includes(n.name) || !n.name) return;
      if (i === 0 && it.onBehalf) return; // a text or call from the client that the team logged
      if (String(n.at) > since && String(n.at) > seenTo) out.push({ name: n.name, at: String(n.at), on });
    });
  }
  return out;
}

export function composeMorning(cfg, msgs, env) {
  const by = {};
  msgs.forEach((m) => { const k = m.name.split(" ")[0]; by[k] = (by[k] || 0) + 1; });
  const who = Object.keys(by).sort(), n = msgs.length, names = who.join(" and ");
  // Everything new is on one comment thread: open that thread. Otherwise open Updates.
  const on = msgs[0] && msgs[0].thread && msgs.every((m) => m.thread && m.on === msgs[0].on) && /^[a-z]+-[a-z0-9-]{1,60}$/i.test(msgs[0].on) ? msgs[0].on : "";
  const link = ((env && env.SITE_ORIGIN) || "https://avataragency.ai") + (on ? cfg.path.replace(/#.*$/, "") + "?note=" + on : cfg.path);
  const subject = n === 1 ? `${names} left you a message on your portal` : `You have ${n} new messages on your portal`;
  const lead = who.length === 1 ? `${names} left you ${n === 1 ? "a new message" : n + " new messages"}` : `${names} left you ${n} new messages`;
  const text = `Good morning ${cfg.first},\n\n${lead} on your project portal.\n\nRead and reply here:\n${link}\n\nPlease reply on the portal so everything stays in one place.\n\nAvatarAgency\n\nYou get this at most once a day, and only when there is something new.\n`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#222;max-width:560px"><p>Good morning ${esc(cfg.first)},</p><p>${esc(lead)} on your project portal.</p><p style="margin:24px 0"><a href="${esc(link)}" style="background:#c9a24b;color:#111;font-weight:bold;text-decoration:none;padding:12px 22px;border-radius:8px;display:inline-block">Read and reply</a></p><p>Please reply on the portal so everything stays in one place.</p><p>AvatarAgency</p><p style="color:#777;font-size:12px">You get this at most once a day, and only when there is something new.</p></div>`;
  return { subject, text, html };
}

export async function clientMorning(env, now = Date.now(), fetchImpl = fetch) {
  if (!env.REVIEWS || env.CLIENT_MORNING === "0") return { skipped: "off" };
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(new Date(now)).map((x) => [x.type, x.value]));
  const hour = +p.hour, today = `${p.year}-${p.month}-${p.day}`;
  if (hour < FROM_HOUR || hour >= UNTIL_HOUR) return { skipped: "not morning" };
  const out = { sent: 0, sites: {} };
  for (const [site, cfg] of Object.entries(MORNING)) {
    const to = String(env["CLIENT_EMAIL_" + site.toUpperCase()] || "").trim();
    if (!/^[^@\s]+@[^@\s]+$/.test(to) || !env.RESEND_API_KEY) { out.sites[site] = "not set up"; continue; }
    const key = "morning:" + site;
    let mark = null; try { mark = JSON.parse((await env.REVIEWS.get(key)) || "null"); } catch { mark = null; }
    if (mark && mark.date === today) { out.sites[site] = "done today"; continue; }
    const since = (mark && mark.upto) || new Date(now - 7 * 24 * 3600e3).toISOString();
    const upto = new Date(now).toISOString();
    let msgs = [];
    for (const b of cfg.boards) { const raw = await env.REVIEWS.get("review:" + b); if (raw) msgs = msgs.concat(newTeamMessages(JSON.parse(raw), cfg.clients, since).map((m) => ({ ...m, thread: /-comments$/.test(b) }))); }
    msgs = msgs.filter((m) => m.at <= upto);
    if (msgs.length) {
      const mail = composeMorning(cfg, msgs, env);
      const r = await fetchImpl("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": `morning-${site}-${today}` },
        body: JSON.stringify({ from: env.CLIENT_FROM || "AvatarAgency <studio@avataragency.ai>", to: [to], reply_to: env.NOTIFY_TO || DEFAULT_TO, subject: mail.subject, text: mail.text, html: mail.html }),
      }).catch(() => null);
      if (!r || !r.ok) { out.sites[site] = "send failed " + (r ? r.status : "no response"); continue; }
      out.sent += 1;
    }
    out.sites[site] = msgs.length ? "sent " + msgs.length : "nothing new";
    await env.REVIEWS.put(key, JSON.stringify({ date: today, upto }));
  }
  return out;
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function clock(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
function when(iso) {
  const d = new Date(iso);
  return isNaN(d) ? "" : d.toLocaleString("en-US", { timeZone: "America/Los_Angeles", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " PT";
}
function boardLabel(doc) {
  if (doc === "schreiner-history") return "History video";
  if (doc === "aharrison-feed") return "Updates";
  if (doc === "aharrison-comments") return "Comments";
  if (doc === "aharrison-menu") return "Agreements menu (choices and notes)";
  if (doc === "aharrison-agreement") return "Service Agreement, signed";
  if (doc === "aharrison-team") return "Status board";
  if (doc === "aharrison-staff") return "Staff notes";
  if (doc === "aharrison-staff-comments") return "Staff-only comments";
  if (doc === "aharrison-portal") return "Lady Belle portal (Active Projects)";
  if (doc === "aharrison-kindness-adele") return "Kindness illustrations";
  if (doc === "aharrison-kindness") return "Kindness illustrations (Stephanie)";
  if (doc === "aharrison-aplus-adele") return "Amazon book page";
  if (doc === "schreiner-phase2-menu") return "PHASE 2 menu";
  if (doc === "aharrison-phase3-menu") return "PHASE 3 menu";
  if (doc === "schreiner-answers") return "answers to your questions";
  if (/^schreiner-history-test/.test(doc)) return "History Intake Form (test)";
  if (/^schreiner-history-/.test(doc)) return "History Intake Form";
  const std = /^[a-z0-9]+-(feed|comments|menu|agreement|team|staff|staff-comments)$/.exec(doc);   // every standard portal
  if (std) return { feed: "Updates", comments: "Comments", menu: "Agreements menu (choices and notes)", agreement: "Service Agreement, signed", team: "Status board", staff: "Staff notes", "staff-comments": "Staff-only comments" }[std[1]];
  return doc;
}
function line(e) {
  const where = boardLabel(e.doc);
  if (e.kind === "comment") return `${e.name} commented on the ${where}${e.pin ? (e.pin.t != null ? " (pinned at " + clock(e.pin.t) + ")" : " (pinned)") : ""}: "${e.text}" (${when(e.at)})`;
  if (/-comments$/.test(e.doc) && /approval$/.test(e.kind)) return `${e.name} ${e.kind === "approval" ? "approved" : "removed their approval of"} a film (${when(e.at)})`;
  if (e.kind === "approval") return `${e.name} approved the ${where} (${when(e.at)})`;
  if (e.kind === "unapproval") return `${e.name} removed their approval of the ${where} (${when(e.at)})`;
  if (e.kind === "answers") return `${e.name} submitted or updated answers${Array.isArray(e.questions) && e.questions.length ? ": " + e.questions.join("; ") : ""} (${when(e.at)})`;
  if (e.kind === "sent") return `${e.name} sent the ${where} (${when(e.at)})`;
  return `${e.name} updated the ${where}${e.count > 1 ? " (" + e.count + " saves)" : ""} (${when(e.at)})`;
}
export function compose(rec, env) {
  const origin = (env && env.SITE_ORIGIN) || "https://avataragency.ai";
  const link = origin + (rec.path || "/");
  const names = [...new Set(rec.events.map((e) => e.name))].join(" and ");
  const n = rec.events.length;
  const subject = `${rec.label}: ${n} update${n === 1 ? "" : "s"} from ${names}`;
  const lines = rec.events.map(line);
  const text = `${names} ${n === 1 ? "made an update" : "made " + n + " updates"} on the portal for ${rec.label}. Nothing new for 30 minutes, so here is the summary.\n\n` +
    lines.map((l) => "- " + l).join("\n") + `\n\nOpen the portal: ${link}\n\nSent only to the AvatarAgency team. No access code is in this email.\n`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#222"><p><b>${esc(names)}</b> ${n === 1 ? "made an update" : "made " + n + " updates"} on the portal for ${esc(rec.label)}. Nothing new for 30 minutes, so here is the summary.</p><ul>` +
    lines.map((l) => `<li>${esc(l)}</li>`).join("") + `</ul><p><a href="${esc(link)}">Open the portal</a></p><p style="color:#777;font-size:12px">Sent only to the AvatarAgency team. No access code is in this email.</p></div>`;
  return { subject, text, html };
}
