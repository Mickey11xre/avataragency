/**
 * Deleting an entry from the command center (Michael, 2026-12-29: "a delete option for all data entries on the dashboard with clear delete
 * confirmation pop-up"). Not a route. Only the owner's sign-in reaches this.
 *
 *   A website form entry is really deleted: its file is removed from the private bucket. The email copy is not touched.
 *   An entry an AI agent reported is hidden for good. The agent sends its whole list again on every run, so removing the row would only
 *   bring it back; a marker under deleted/ keeps it off the dashboard instead.
 *   An estimate with a walkthrough loses its pictures and item list too: those are really deleted, not hidden.
 *
 * Markers hold no name, phone or email: only the row's fingerprint, who deleted it and when.
 */
import { fail, ptNow } from "./clearanda-core.js";
import { readForms, removeForm } from "./clearanda-forms.js";
import { putJson } from "./clearanda-ops.js";
import { removeWalkthrough } from "./clearanda-walkthroughs.js";

const PREFIX = "deleted/";
const text = (v) => String(v ?? "").toLowerCase().replace(/\s+/g, " ").trim();
// What makes a row the same entry the next time the agent sends it. Notes, stages and dates change, so they are left out.
const LISTS = {
  probate: { same: (x) => [x.case] },
  investors: { same: (x) => [x.company] },
  partners: { same: (x) => [x.name, x.firm] },
  linda_leads: { same: (x) => [x.contact || x.name, x.phone, x.email, x.received_at] },
  arrival_records: { same: (x) => [x.job, x.who, x.given || x.from, x.confirmed_price || x.to] },
  address_checks: { same: (x) => [x.job, x.where] },
  jobs: { same: (x) => [x.id] }, approvals: { same: (x) => [x.id] }, estimates: { same: (x) => [x.id] }, where_it_went: { same: (x) => [x.id] },
  partners_compliance: { same: (x) => [x.id] }, compliance: { same: (x) => [x.id] },
};
const IN_LEADS = ["probate", "investors", "partners"];

async function fingerprint(list, parts) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify([list, ...parts.map(text)])));
  return "a-" + [...new Uint8Array(b)].slice(0, 20).map((x) => x.toString(16).padStart(2, "0")).join("");
}

/** The ids of every entry deleted so far. */
async function deletedIds(env) {
  const ids = new Set(); let cursor;
  do {
    const page = await env.CLEARANDA_OPS.list({ prefix: PREFIX, cursor });
    for (const o of page.objects) ids.add(o.key.slice(PREFIX.length).replace(/\.json$/, ""));
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  return ids;
}

/** Was this estimate deleted? The walkthrough tool may still be sending it. */
export const estimateDeleted = async (env, id) => !!(await env.CLEARANDA_OPS.head(PREFIX + (await fingerprint("estimates", [id])) + ".json"));

/** Gives every agent entry its del_id and leaves out the deleted ones. */
export async function withoutDeleted(env, data) {
  const gone = await deletedIds(env), next = { ...data, leads: { ...data.leads } };
  for (const [list, { same }] of Object.entries(LISTS)) {
    const at = IN_LEADS.includes(list) ? next.leads : next;
    const marked = await Promise.all((at[list] || []).map(async (x) => ({ ...x, del_id: await fingerprint(list, same(x)) })));
    at[list] = marked.filter((x) => !gone.has(x.del_id));
  }
  return next;
}

/** Deletes one entry by its del_id. data = what the agents report now, already through withoutDeleted(). */
export async function deleteEntry(env, data, id, by) {
  if (typeof id !== "string" || !/^[af]-[a-z0-9-]{8,60}$/.test(id)) throw fail(400, "The request must say which entry to delete.");
  const form = id.startsWith("f-");
  const found = form ? (await readForms(env)).some((x) => x.key === id.slice(2)) : Object.keys(LISTS).some((list) => ((IN_LEADS.includes(list) ? data.leads : data)[list] || []).some((x) => x.del_id === id));
  if (!found) throw fail(404, "That entry is no longer on the dashboard. Reload the page to see the current list.");
  const walk = form ? null : data.estimates.find((x) => x.del_id === id && x.walkthrough);
  if (walk) await removeWalkthrough(env, walk.id);   // before the marker: if this fails, the entry is still there to try again
  await putJson(env, PREFIX + id + ".json", { by, at: ptNow() });   // first, so a late retry of the same form can't bring it back (saveForm checks)
  if (form) await removeForm(env, id.slice(2));
}
