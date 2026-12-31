/**
 * Clearanda website forms -> the command center (Michael, 2026-12-29: "all the forms on the Clearanda prototype page should connect to
 * the dashboard"). Not a route. Each form service calls saveForm() next to its email; the dashboard's status call reads them back.
 *
 * Storage: the PRIVATE bucket CLEARANDA_OPS, forms/<id>.json, one file per submission, so two people sending at once can't overwrite each other.
 * The page's own id is the file name, and the first copy wins, so a retry never makes a second entry.
 * Only the signed-in dashboard can read these, and only the owner can delete one (_lib/clearanda-deletes.js). The agents' keys and the PC sync cannot.
 *
 * Where each one shows:
 *   estimate form on the page, scouts asked for there ....... Linda Leads > Website Form
 *   Linda's form on the stage, or details told to Linda ...... Linda Leads > Website Avatar
 *   a call to Linda's phone line (since 2026-12-30) .......... Linda Leads > Phone Line
 *   example_lead (made-up people for a demo, put there by hand) ... Linda Leads, under its own channel, always marked "Example"
 *   referral sign-up ........ Clearanda Partners, "Signed up"
 *   partner application ..... Clearanda Partners, "Applied" (license, insurance and references not checked)
 *   full application ........ Clearanda Partners, "Applied", with every answer (clearanda/apply.html, since 2026-12-30). It takes the
 *                             place of that person's earlier short form, so they show once.
 *   Scout application ....... Clearanda Partners > Scouts, "Applied" (background check not started)
 */
import { ptNow } from "./clearanda-core.js";
import { bumpStamp } from "./clearanda-cache.js";

const PREFIX = "forms/", NEWEST = 300;
const ID = /^[a-z0-9-]{8,60}$/i;

/** Saves one submission. Never throws: the email is the backup, so a storage problem must not lose the lead. */
export async function saveForm(env, id, form, fields) {
  if (!env.CLEARANDA_OPS) return false;
  try {
    const key = ID.test(id || "") ? String(id).toLowerCase() : crypto.randomUUID();
    if (await env.CLEARANDA_OPS.head("deleted/f-" + key + ".json")) return true;   // deleted on the dashboard: a late retry stays deleted
    const body = JSON.stringify({ form, received_at: ptNow(), ...fields }, null, 2) + "\n";
    await env.CLEARANDA_OPS.put(PREFIX + key + ".json", body, { httpMetadata: { contentType: "application/json" }, onlyIf: new Headers({ "If-None-Match": "*" }) });
    await bumpStamp(env);
    return true;
  } catch (e) { console.error("Clearanda form not saved to the dashboard:", form, e.message); return false; }
}

/** The newest submissions, newest first. */
export async function readForms(env) {
  const found = []; let cursor;
  do {
    const page = await env.CLEARANDA_OPS.list({ prefix: PREFIX, cursor });
    found.push(...page.objects);
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  found.sort((a, b) => new Date(b.uploaded) - new Date(a.uploaded));
  const got = await Promise.all(found.slice(0, NEWEST).map(async (o) => {
    try { const g = await env.CLEARANDA_OPS.get(o.key); return g ? { ...JSON.parse(await g.text()), key: o.key.slice(PREFIX.length, -5) } : null; } catch { return null; }
  }));
  return got.filter((x) => x && typeof x === "object" && typeof x.received_at === "string").sort((a, b) => Date.parse(b.received_at) - Date.parse(a.received_at));
}

/** The newest phone number someone with this email gave us. Examples never count. */
export function phoneFor(forms, email) {
  const want = String(email || "").trim().toLowerCase();
  return (want && forms.find((x) => x.form !== "example_lead" && String(x.email || "").toLowerCase() === want && digits(x.phone).length === 10)?.phone) || "";
}

/** Deletes one submission. An unfinished "told Linda" entry of the same person goes too: it was hidden behind this one and would reappear. */
export async function removeForm(env, id) {
  const forms = await readForms(env), x = forms.find((f) => f.key === id);
  if (!x) return false;
  const behind = LEADS.includes(x.form) && x.form !== "captured" && x.form !== "phone_call" ? forms.filter((y) => y.form === "captured" && same(x, y) && Date.parse(y.received_at) <= Date.parse(x.received_at)) : [];
  if (x.form === "application") behind.push(...forms.filter((y) => shortOf(x, y)));
  await env.CLEARANDA_OPS.delete([x, ...behind].map((f) => PREFIX + f.key + ".json"));
  return true;
}

// The short form this full application grew out of: the page passed its id on, or the same email sent it earlier.
const shortOf = (app, y) => ["referral", "partner"].includes(y.form) && Date.parse(y.received_at) <= Date.parse(app.received_at) && ((app.lead_id && y.key === app.lead_id) || (!!y.email && y.email === app.email));
const LEADS = ["estimate", "scout_request", "check_in", "captured", "phone_call", "example_lead"];
const same = (a, b) => (a.email && a.email === b.email) || (digits(a.phone).length >= 10 && digits(a.phone) === digits(b.phone));
const digits = (v) => String(v || "").replace(/\D/g, "").slice(-10);

// Each lead opens in the same layout as its email alert (Michael, 2026-12-29): title, line, the same rows, then the conversation.
// Change these together with alert() in api/homehaul-web-lead.js and summary() in api/homehaul-call-lead.js.
const WHAT = {
  estimate: ["", "Sent the estimate form"], captured: ["form not sent", "Told Linda their details but has not pressed Send"],
  scout_request: ["Scout visit", "Asked for a Scout visit"], check_in: ["check in later", "Not ready yet, asked us to check in later"],
};
const FROM = { avatar: ["Website avatar", "Clearanda Linda avatar lead"], phone: ["Phone line", "Clearanda phone lead"], form: ["Website form", "Clearanda form lead"] };
function lead(x) {
  const example = x.form === "example_lead", kind = example ? x.kind || "estimate" : x.form, [note, what] = WHAT[kind] || WHAT.estimate;
  const ch = x.form === "phone_call" || (example && x.source === "phone") ? "phone" : x.source === "linda-stage" ? "avatar" : "form";
  const status = x.status || (kind === "check_in" ? "Check in" + (x.when ? ": " + x.when : " later")
    : kind === "captured" ? "Form not finished"
    : kind === "scout_request" || x.who === "scout" ? "Scout visit requested" : "Estimate or quote requested");
  const rows = ch === "phone" ? x.rows || [] : [
    ["Name", x.name], ["Email", x.email], ["Phone", x.phone], ["Space", [x.size, x.zip && "ZIP " + x.zip].filter(Boolean).join(", ")],
    ...(kind === "check_in" ? [["Check in", x.when]] : [["Property address", x.address || "Not given yet"], ["Who films", x.who === "scout" ? "A Clearanda Scout" : "They film it with Linda"]]),
    ["What happened", what], ["Where", ch === "avatar" ? "With Linda on the Clearanda page" : "The estimate form on the Clearanda page"],
  ];
  return {
    contact: x.name || "No name given", channel: ch, came_in_by: FROM[ch][0],
    space: x.size || "Not found", received_at: x.received_at, status, source: "Clearanda website", ...(ch === "phone" ? { source: "Phone call" } : {}),
    ...(ch === "form" ? {} : { answered_minutes: 0, answered_in: "Right away" }),
    email: x.email || "", phone: x.phone || "", address: x.address || (x.zip ? "ZIP " + x.zip : ""),
    films: kind === "check_in" || (kind === "phone_call" && !x.who) ? "" : x.who === "scout" ? "A Clearanda Scout" : "They film it with Linda", from_form: true, del_id: "f-" + x.key,
    ...(example ? { example: true } : {}),
    report: {
      title: FROM[ch][1], line: ch === "phone" ? x.headline || "Details in the call" : [x.name || "A visitor", note].filter(Boolean).join(", "), rows,
      ...(Array.isArray(x.talk) && x.talk.length ? { talk: x.talk, seconds: x.seconds || 0 } : {}),
    },
  };
}
function partner(x) {
  const base = { stage: x.form === "referral" ? "signed_up" : "applied", last_touch: x.received_at.slice(0, 10), email: x.email || "", phone: x.phone || "", zips: x.zips || "", from_form: true, del_id: "f-" + x.key };
  if (x.form === "application") return {
    ...base, name: x.name, kind: x.work, firm: x.business || "Not found", note: "Full application sent. Nothing in it has been checked yet.", received_at: x.received_at,
    report: { title: "Clearanda application", line: [x.name, x.business, x.work].filter(Boolean).join(", "), rows: [["Name", x.name], ["Business or firm", x.business], ["Email", x.email], ["Phone", x.phone], ...(x.zips ? [["ZIP codes", x.zips]] : []), ...(Array.isArray(x.rows) ? x.rows : [])] },
  };
  if (x.form === "referral") return { ...base, name: x.name, kind: x.work || "Referral partner", firm: x.business || "Not found", note: "Signed up on the website" };
  if (x.form === "scout") return { ...base, name: x.name, kind: "Clearanda Scout", firm: "Not found", note: "Applied on the website. Background check not started." + (x.heard ? " Heard about us: " + x.heard + "." : "") };
  return { ...base, name: x.name, kind: x.work || "Partner", firm: x.business, note: "Applied on the website. License, insurance and references not checked yet." };
}

export const PARTNER_FORMS = ["referral", "partner", "scout", "application"];
// Someone Outbound Prospecting already lists who then came to the website is shown once, as the same record. Agents don't report an email, so
// this goes by name and firm, and only when both agree (or the agent has no firm, or lists the business itself). Unsure = two records.
const plain = (v) => String(v ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, " and ").replace(/[.'’]/g, "").replace(/[^a-z0-9]+/g, " ").replace(/\b(the|llp|llc|inc|apc|pllc|pc|corp|co|esq)\b/g, " ").replace(/\s+/g, " ").trim();
const missing = (v) => ["", "not found", "unknown"].includes(plain(v));
function samePartner(row, x) {
  const person = plain(x.name), firm = plain(x.business);
  if (!missing(firm) && plain(row.name) === firm) return true;
  return !!person && plain(row.name) === person && (missing(row.firm) || (!missing(firm) && plain(row.firm) === firm));
}
function joinPartners(rows, found) {
  const out = rows.map((r) => ({ ...r, origin: "outreach" })), taken = new Set();
  for (const x of found) {
    const i = out.findIndex((r, n) => !taken.has(n) && n < rows.length && samePartner(r, x)), web = { ...partner(x), short_form: x.form === "referral" || x.form === "partner" };
    if (i < 0) { out.push({ ...web, origin: "website" }); continue; }
    taken.add(i);
    const row = out[i];
    out[i] = { ...row, ...web, name: row.name, firm: missing(row.firm) ? web.firm : row.firm, applicant: x.name, origin: "outreach", outreach: { stage: row.stage, last_touch: row.last_touch, note: row.note } };
  }
  return out;
}

/** Adds the submissions to what the agents reported. They go after the agents' own rows, whose positions the page uses as ids. */
export function placeForms(data, forms) {
  const leads = forms.filter((x) => LEADS.includes(x.form));
  // Told Linda their details, then sent the form: show the finished one only.
  const shown = leads.filter((x) => x.form !== "captured" || !leads.some((y) => y.form !== "captured" && y.form !== "phone_call" && same(x, y) && Date.parse(y.received_at) >= Date.parse(x.received_at)));
  const apps = forms.filter((x) => x.form === "application");
  const partners = forms.filter((x) => PARTNER_FORMS.includes(x.form) && !apps.some((a) => shortOf(a, x)));
  return { ...data, linda_leads: [...data.linda_leads, ...shown.map(lead)], leads: { ...data.leads, partners: joinPartners(data.leads.partners, partners) } };
}
