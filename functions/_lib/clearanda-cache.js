import { ptNow } from "./clearanda-core.js";
/**
 * Clearanda command center: a saved copy of the dashboard data (2026-12-31, the free plan's 10 ms CPU limit).
 * Not a route. GET status used to read, check and merge every agent file, form and walkthrough on every call, and the
 * dashboard asks every 10 seconds. Now the finished answer is saved in the private bucket, one copy per role
 * (cache/status-owner.json, cache/status-viewer.json), and a poll only reads that copy.
 *
 * When the saved copy is used:
 *   - cache/stamp.json still holds the stamp the copy was built with. Every write to the dashboard's data writes a new
 *     stamp (bumpStamp), so a change shows on the next poll. Dashboard writes also delete the saved copies.
 *   - it is younger than MAX_AGE_MS (one minute). That covers changes made straight in the bucket, outside the site.
 *   - the "PC sync late" warning would be the same now as when the copy was built.
 * The sign-in and role check still run on every request, before any saved copy is read.
 * A saved copy is only a shortcut: if anything about it fails, the answer is built the old way.
 */
const STAMP = "cache/stamp.json";
const PREFIX = "cache/status-";
export const MAX_AGE_MS = 60000;
const ROLES = ["owner", "viewer"];
const LATE_TEXT = '"file":"PC sync","level":"warning","text":"The PC has not synced for over ';

async function readStamp(env) {
  const o = await env.CLEARANDA_OPS.get(STAMP);
  return o ? (await o.text()).trim() : "";
}

/** Call after any write to the dashboard's data. Never throws: a missed stamp only means the copy is used until it is MAX_AGE_MS old. */
export async function bumpStamp(env, { drop = false } = {}) {
  try {
    await env.CLEARANDA_OPS.put(STAMP, crypto.randomUUID());
    if (drop) await env.CLEARANDA_OPS.delete(ROLES.map((r) => PREFIX + r + ".json"));
  } catch (e) { console.log("clearanda cache stamp:", e.message); }
}

/** The stamp to save a new copy with, read BEFORE the data is read, so a write during the build makes the copy stale. */
export async function stampBeforeBuild(env) {
  try { return await readStamp(env); } catch (e) { console.log("clearanda cache stamp:", e.message); return null; }
}

/** The saved answer for this role, as JSON text, or null to build it again. */
export async function readCached(env, role) {
  if (!ROLES.includes(role)) return null;
  try {
    const [stamp, o] = await Promise.all([readStamp(env), env.CLEARANDA_OPS.get(PREFIX + role + ".json")]);
    if (!o) return null;
    const m = o.customMetadata || {};
    const body = await o.text();
    if ((m.stamp || "") !== stamp) return null;
    const age = Date.now() - Number(m.built);
    if (!(age >= 0 && age < MAX_AGE_MS)) return null;
    if (m.pc === "1") {
      const late = !m.sync || (Date.now() - Date.parse(m.sync)) / 60000 > Number(m.lateMin);
      if (String(late) !== m.late || (late && !body.includes(LATE_TEXT))) return null;
    }
    return freshGeneratedAt(body, m.gen);
  } catch (e) { console.log("clearanda cache read:", e.message); return null; }
}

/** Saves the finished answer for this role. meta: { pc, sync, lateMin, late }. Never throws. */
export async function writeCached(env, role, body, stamp, meta) {
  if (stamp == null || !ROLES.includes(role)) return;
  try {
    await env.CLEARANDA_OPS.put(PREFIX + role + ".json", body, {
      httpMetadata: { contentType: "application/json; charset=utf-8" },
      customMetadata: { stamp, built: String(Date.now()), gen: generatedAtOf(body), pc: meta.pc ? "1" : "0", sync: meta.sync || "", lateMin: String(meta.lateMin), late: String(!!meta.late) },
    });
  } catch (e) { console.log("clearanda cache write:", e.message); }
}

// "generated_at" is the time the answer was built, and the page shows it ("Agent reports as of ..."). A saved copy gets the
// current time put in, so the page reads the same as a fresh build. Only the top-level field is changed: it is the first one.
function generatedAtOf(body) {
  const m = /^\{"schema":"clearanda-ops\/1","generated_at":"([^"]+)"/.exec(body);
  return m ? m[1] : "";
}
function freshGeneratedAt(body, gen) {
  if (!gen || !body.startsWith('{"schema":"clearanda-ops/1","generated_at":"' + gen + '"')) return body;
  return body.replace('"generated_at":"' + gen + '"', '"generated_at":"' + ptNow() + '"');
}
