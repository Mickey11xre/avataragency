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
 *   referral sign-up ........ Clearanda Partners, "Signed up"
 *   partner application ..... Clearanda Partners, "Applied" (license, insurance and references not checked)
 *   Scout application ....... Clearanda Partners > Scouts, "Applied" (background check not started)
 */
import { ptNow } from "./clearanda-core.js";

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

/** Deletes one submission. An unfinished "told Linda" entry of the same person goes too: it was hidden behind this one and would reappear. */
export async function removeForm(env, id) {
  const forms = await readForms(env), x = forms.find((f) => f.key === id);
  if (!x) return false;
  const behind = LEADS.includes(x.form) && x.form !== "captured" ? forms.filter((y) => y.form === "captured" && same(x, y) && Date.parse(y.received_at) <= Date.parse(x.received_at)) : [];
  await env.CLEARANDA_OPS.delete([x, ...behind].map((f) => PREFIX + f.key + ".json"));
  return true;
}

const LEADS = ["estimate", "scout_request", "check_in", "captured"];
const same = (a, b) => (a.email && a.email === b.email) || (digits(a.phone).length >= 10 && digits(a.phone) === digits(b.phone));
const digits = (v) => String(v || "").replace(/\D/g, "").slice(-10);

function lead(x) {
  const avatar = x.source === "linda-stage";
  const status = x.form === "check_in" ? "Check in" + (x.when ? ": " + x.when : " later")
    : x.form === "captured" ? "Form not finished"
    : x.form === "scout_request" || x.who === "scout" ? "Scout visit requested" : "Estimate or quote requested";
  return {
    contact: x.name || "No name given", channel: avatar ? "avatar" : "form", came_in_by: avatar ? "Website avatar" : "Website form",
    space: x.size || "Not found", received_at: x.received_at, status, source: "Clearanda website",
    ...(avatar ? { answered_minutes: 0, answered_in: "Right away" } : {}),
    email: x.email || "", phone: x.phone || "", address: x.address || (x.zip ? "ZIP " + x.zip : ""),
    films: x.form === "check_in" ? "" : x.who === "scout" ? "A Clearanda Scout" : "They film it with Linda", from_form: true, del_id: "f-" + x.key,
  };
}
function partner(x) {
  const base = { stage: x.form === "referral" ? "signed_up" : "applied", last_touch: x.received_at.slice(0, 10), email: x.email || "", phone: x.phone || "", zips: x.zips || "", from_form: true, del_id: "f-" + x.key };
  if (x.form === "referral") return { ...base, name: x.name, kind: x.work || "Referral partner", firm: x.business || "Not found", note: "Signed up on the website" };
  if (x.form === "scout") return { ...base, name: x.name, kind: "Clearanda Scout", firm: "Not found", note: "Applied on the website. Background check not started." + (x.heard ? " Heard about us: " + x.heard + "." : "") };
  return { ...base, name: x.name, kind: x.work || "Partner", firm: x.business, note: "Applied on the website. License, insurance and references not checked yet." };
}

/** Adds the submissions to what the agents reported. They go after the agents' own rows, whose positions the page uses as ids. */
export function placeForms(data, forms) {
  const leads = forms.filter((x) => LEADS.includes(x.form));
  // Told Linda their details, then sent the form: show the finished one only.
  const shown = leads.filter((x) => x.form !== "captured" || !leads.some((y) => y.form !== "captured" && same(x, y) && Date.parse(y.received_at) >= Date.parse(x.received_at)));
  const partners = forms.filter((x) => ["referral", "partner", "scout"].includes(x.form));
  return { ...data, linda_leads: [...data.linda_leads, ...shown.map(lead)], leads: { ...data.leads, partners: [...data.leads.partners, ...partners.map(partner)] } };
}
