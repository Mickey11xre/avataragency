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
 *
 * New ones come from the live walkthrough tool, with its own key: the record first, then each picture, then the record again when all are in.
 * It may send the same walkthrough many times (a retry, a booking), so nothing here depends on the order. A deleted walkthrough or a removed
 * picture stays gone, and an example is never overwritten.
 */
import { fail, ptNow } from "./clearanda-core.js";
import { PRIVATE, putJson } from "./clearanda-ops.js";
import { readForms, phoneFor } from "./clearanda-forms.js";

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
/** The estimate's color, worked out from the walkthrough (Michael, 2026-12-30). A color set by hand on the page wins over it.
 *  Red: any business space, a heavy or special item to clear, or more than two truckloads. Green: a home with 10 things or fewer to clear, 5 cubic yards or less, all clearly seen. Yellow: every other home. */
const TRUCK_CU_FT = 15 * 27, GREEN_THINGS = 10, GREEN_CU_FT = 5 * 27;
const HEAVY = /\b(pianos?|organ|gun safes?|safes?|hot tubs?|jacuzzis?|spas?|pool tables?|billiard|aquariums?|treadmills?|tractors?|boilers?|furnaces?|water heaters?|kilns?|concrete|bricks|pavers|dirt|gravel|hoard\w*)\b/i;
export function colorOf(r) {
  const clear = r.inventory.filter((i) => !["move", "keep", "leave"].includes(i.goes_to)), things = clear.reduce((n, i) => n + i.count, 0), cu = clear.reduce((n, i) => n + (+i.cubic_feet || 0), 0);
  if (r.kind !== "home") return { tier: "red", tier_why: "Business space" };
  if (!r.inventory.length) return {};
  const heavy = clear.find((i) => HEAVY.test(i.item));
  if (heavy) return { tier: "red", tier_why: "Heavy or special item: " + heavy.item };
  if (cu > 2 * TRUCK_CU_FT) return { tier: "red", tier_why: "More than two truckloads to clear" };
  const n = things + (things === 1 ? " thing" : " things") + " to clear";
  if (things && things <= GREEN_THINGS && cu <= GREEN_CU_FT && clear.every((i) => i.confidence === "high")) return { tier: "green", tier_why: n + ", all clearly seen" };
  return { tier: "yellow", tier_why: "Home, " + n };
}

export function placeWalkthroughs(data, records) {
  records = records.map((r) => ({ ...colorOf(r), ...r }));
  const estimates = data.estimates.map((e) => { const r = records.find((x) => x.id === e.id); return r ? { ...r, ...e, walkthrough: r.walkthrough, inventory: r.inventory } : e; });
  return { ...data, estimates: [...estimates, ...records.filter((r) => !data.estimates.some((e) => e.id === r.id))] };
}

/** The customer's phone number, from their call to Linda (the number they gave, or caller ID) or their form, matched by email (Michael, 2026-12-30). */
export function placePhones(data, forms) {
  return { ...data, estimates: data.estimates.map((e) => { const p = e.customer && !e.customer.phone && phoneFor(forms, e.customer.email); return p ? { ...e, customer: { ...e.customer, phone: p } } : e; }) };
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
  r.rec.walkthrough.removed = [...(r.rec.walkthrough.removed || []), frame];   // so the tool cannot send it back
  if (!(await putJson(env, RECORDS + id + ".json", r.rec, { onlyIf: { etagMatches: r.etag } }))) throw fail(409, "Someone else was saving at the same moment. Try again.");
}

/** Removes a whole walkthrough: every picture, then the record. */
export async function removeWalkthrough(env, id) {
  if (!ID.test(id || "")) return;
  const keys = await all(env, PICTURES + id + "/");
  if (keys.length) await env.CLEARANDA_OPS.delete(keys);
  await env.CLEARANDA_OPS.delete(RECORDS + id + ".json");
}

// ---- from the walkthrough tool ----
const t = (v, n) => (typeof v === "string" || typeof v === "number" ? String(v).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n) : "");
const o = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const a = (v, n) => (Array.isArray(v) ? v.slice(0, n) : []);
const num = (v, max) => (Number.isFinite(v) ? Math.min(max, Math.max(0, v)) : 0);
const int = (v, max) => Math.round(num(v, max));
const when = (v) => (typeof v === "string" && v.length < 40 && Number.isFinite(Date.parse(v)) ? v : null);
const LANES = ["sell", "donate", "haul", "move", "leave"], FRAMES = 300;

/** Only known fields, in known shapes, so nothing unexpected reaches the page. */
function clean(id, b) {
  const w = o(b.walkthrough), c = o(b.customer), m = o(b.email);
  if (!a(b.inventory, 1).length && !a(w.rooms, 1).length) throw fail(422, "The walkthrough has no items and no rooms.");
  return {
    id, who: t(b.who, 60) || "Name not given", space: t(b.space, 160), kind: b.kind === "home" ? "home" : "other", created_at: when(b.created_at) || new Date().toISOString(),
    headline: t(b.headline, 60), headline_note: t(b.headline_note, 200), to_clear: t(b.to_clear, 120), filmed: t(b.filmed, 60),
    ...(when(m.sent_at) ? { email: { subject: t(m.subject, 160), sent_at: m.sent_at } } : {}),
    ...(b.customer ? { customer: { ready: c.ready === true, email: t(c.email, 120), address: t(c.address, 220), moving_to: t(c.moving_to, 80), ...(t(c.phone, 40) ? { phone: t(c.phone, 40) } : {}) } } : {}),
    services: a(b.services, 8).map(o).map((l) => ({ name: t(l.name, 80), note: t(l.note, 500), amount: t(l.amount, 60), caption: t(l.caption, 80), ...(typeof l.chosen === "boolean" ? { chosen: l.chosen } : {}) })),
    services_note: t(b.services_note, 200),
    walkthrough: {
      captured_at: when(w.captured_at), taken: int(w.taken, FRAMES), arriving: w.arriving === true, room: t(w.room, 80),
      rooms: a(w.rooms, 20).map(o).map((r) => ({ name: t(r.name, 80), from: int(r.from, FRAMES), to: int(r.to, FRAMES) })),
      not_seen: a(w.not_seen, 60).map((x) => t(x, 160)).filter(Boolean),
    },
    inventory: a(b.inventory, 1000).map(o).map((i) => ({
      item: t(i.item, 100) || "Item", plural: t(i.plural, 100), count: Math.max(1, int(i.count, 999)), detail: t(i.detail, 200), confidence: i.confidence === "high" ? "high" : "medium",
      goes_to: LANES.includes(i.goes_to) ? i.goes_to : "not_sure", ...(LANES.includes(i.suggested) ? { suggested: i.suggested } : {}), cubic_feet: num(i.cubic_feet, 5000), frame: int(i.frame, FRAMES),
      ...(Array.isArray(i.box) && i.box.length === 4 && i.box.every(Number.isFinite) ? { box: i.box.map((n) => int(n, 1000)) } : {}),
    })),
  };
}
async function stored(env, id) {   // the picture numbers with both sizes in storage
  const names = new Set((await all(env, PICTURES + id + "/")).map((k) => k.split("/").pop()));
  return [...names].map((n) => /^still-(\d+)\.jpg$/.exec(n)).filter((m) => m && names.has("thumb-" + m[1] + ".jpg")).map((m) => +m[1]).sort((x, y) => x - y);
}
const EXAMPLE = "That number belongs to an example, which is never replaced.", GONE = "This walkthrough was deleted on the dashboard.";

/** Saves a walkthrough, or updates it. Answers which pictures are in, so the tool sends only the missing ones. */
export async function receiveWalkthrough(env, id, body, isGone) {
  if (await isGone()) throw fail(410, GONE);
  const next = clean(id, o(body));
  // Kept with the estimate, so deleting the lead later doesn't lose the number.
  if (next.customer?.email && !next.customer.phone) try { const p = phoneFor(await readForms(env), next.customer.email); if (p) next.customer.phone = p; } catch (e) { console.log("clearanda phone:", e.message); }
  for (let go = 0; go < 4; go++) {
    const old = await record(env, id);
    if (old?.rec.example) throw fail(409, EXAMPLE);
    const removed = old?.rec.walkthrough.removed || [];
    const rec = { ...next, ...(old ? { created_at: old.rec.created_at } : {}), updated_at: ptNow(), ...(next.customer && !next.customer.phone && old?.rec.customer?.phone && old.rec.customer.email === next.customer.email ? { customer: { ...next.customer, phone: old.rec.customer.phone } } : {}), walkthrough: { ...next.walkthrough, removed, frames: (await stored(env, id)).filter((f) => !removed.includes(f)) } };
    if (await putJson(env, RECORDS + id + ".json", rec, { onlyIf: old ? { etagMatches: old.etag } : new Headers({ "If-None-Match": "*" }) })) {
      if (await isGone()) { await removeWalkthrough(env, id); throw fail(410, GONE); }   // deleted while this was being saved
      return { ok: true, have: rec.walkthrough.frames, removed };
    }
  }
  throw fail(409, "Someone else was saving at the same moment. Try again.");
}

/** Saves one picture of a walkthrough that is already here. */
export async function receivePicture(env, path, bytes, isGone) {
  const m = FILE.exec(path), r = m && (await record(env, m[1])), n = m && +m[3];
  if (await isGone()) throw fail(410, GONE);
  if (!r) throw fail(404, "Send the walkthrough first.");
  if (r.rec.example) throw fail(409, EXAMPLE);
  if (n < 1 || n > FRAMES) throw fail(422, "That picture number is out of range.");
  if ((r.rec.walkthrough.removed || []).includes(n)) throw fail(410, "This picture was removed on the dashboard.");
  if (bytes.length < 200 || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) throw fail(415, "Send a JPEG picture.");
  const key = PICTURES + m[1] + "/" + m[2];
  await env.CLEARANDA_OPS.put(key, bytes, { httpMetadata: { contentType: "image/jpeg" } });
  const now = await record(env, m[1]);
  if (!now || (now.rec.walkthrough.removed || []).includes(n)) { await env.CLEARANDA_OPS.delete(key); throw fail(410, GONE); }   // deleted while this was being saved
  return { ok: true };
}
