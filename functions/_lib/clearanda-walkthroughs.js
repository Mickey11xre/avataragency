/**
 * Walkthrough pictures and item lists for the command center's Estimates page (Michael, 2026-12-29). Not a route.
 *
 * Storage: the PRIVATE bucket CLEARANDA_OPS.
 *   walkthroughs/<id>.json                      one record: what the customer was emailed, the item list, which pictures are kept
 *   walkthrough-pictures/<id>/still-01.jpg      a kept picture        thumb-01.jpg  the same one, small
 * These show the inside of somebody's home. They are only ever sent to a signed-in person who may see that record, checked on every request,
 * so a copied link does nothing for anyone else. A record with owner_only: true is left out completely for view-only sign-ins.
 *
 * <id> is the estimate's id. When Estimate Reviewer reports an estimate with the same id, its fields are used and the walkthrough is added to it.
 */
import { fail } from "./clearanda-core.js";
import { PRIVATE, putJson } from "./clearanda-ops.js";

const RECORDS = "walkthroughs/", PICTURES = "walkthrough-pictures/";
const ID = /^[A-Za-z0-9-]{4,60}$/, FILE = /^walkthroughs\/([A-Za-z0-9-]{4,60})\/((?:still|thumb)-(\d{2,3})\.jpg)$/;
const may = (rec, role) => role === "owner" || (role === "viewer" && rec.owner_only !== true);

async function all(env, prefix) {
  const keys = []; let cursor;
  do {
    const page = await env.CLEARANDA_OPS.list({ prefix, cursor });
    keys.push(...page.objects.map((o) => o.key));
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);
  return keys;
}
async function record(env, id) {
  const o = ID.test(id || "") ? await env.CLEARANDA_OPS.get(RECORDS + id + ".json") : null;
  return o ? { etag: o.etag, rec: JSON.parse(await o.text()) } : null;
}

/** Every record this role may see, newest first. One unreadable record is skipped, not fatal. */
export async function readWalkthroughs(env, role) {
  const got = await Promise.all((await all(env, RECORDS)).map(async (key) => {
    try { const o = await env.CLEARANDA_OPS.get(key); return o ? JSON.parse(await o.text()) : null; } catch (e) { console.log("clearanda walkthrough:", key, e.message); return null; }
  }));
  return got.filter((r) => r && ID.test(r.id || "") && may(r, role)).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
}

/** Adds the records to the estimates. Runs before withoutDeleted(), so each one gets a delete id and a deleted one stays away. */
export function placeWalkthroughs(data, records) {
  const estimates = data.estimates.map((e) => { const r = records.find((x) => x.id === e.id); return r ? { ...r, ...e, walkthrough: r.walkthrough, inventory: r.inventory } : e; });
  return { ...data, estimates: [...estimates, ...records.filter((r) => !data.estimates.some((e) => e.id === r.id))] };
}

/** One picture. path = "walkthroughs/<id>/<file>". The same answer for "no such picture" and "not yours to see". */
export async function picture(env, path, role) {
  const none = () => new Response("Not found", { status: 404, headers: { ...PRIVATE, "Content-Type": "text/plain; charset=utf-8" } });
  const m = FILE.exec(path), r = m && (await record(env, m[1]));
  if (!r || !may(r.rec, role) || !r.rec.walkthrough.frames.includes(+m[3])) return none();
  const o = await env.CLEARANDA_OPS.get(PICTURES + m[1] + "/" + m[2]);
  return o ? new Response(o.body, { headers: { ...PRIVATE, "Content-Type": "image/jpeg", "Cross-Origin-Resource-Policy": "same-origin" } }) : none();
}
export const isPicture = (path) => FILE.test(path);

/** Removes one picture for good. The items found in it stay on the list. */
export async function removePicture(env, id, frame) {
  const r = await record(env, id);
  if (!r || !Number.isInteger(frame) || !r.rec.walkthrough.frames.includes(frame)) throw fail(404, "That picture is no longer on the dashboard. Reload the page to see the current ones.");
  const n = String(frame).padStart(2, "0"), dir = PICTURES + id + "/";
  await env.CLEARANDA_OPS.delete([dir + "still-" + n + ".jpg", dir + "thumb-" + n + ".jpg"]);   // first: if the next step fails, the picture is still gone
  r.rec.walkthrough.frames = r.rec.walkthrough.frames.filter((f) => f !== frame);
  if (!(await putJson(env, RECORDS + id + ".json", r.rec, { onlyIf: { etagMatches: r.etag } }))) throw fail(409, "Someone else was saving at the same moment. Try again.");
}

/** Removes a whole walkthrough: every picture, then the record. */
export async function removeWalkthrough(env, id) {
  if (!ID.test(id || "")) return;
  const keys = await all(env, PICTURES + id + "/");
  if (keys.length) await env.CLEARANDA_OPS.delete(keys);
  await env.CLEARANDA_OPS.delete(RECORDS + id + ".json");
}
