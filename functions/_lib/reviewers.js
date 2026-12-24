/**
 * Review-mode access codes for client site previews (the "comment layer").
 *   https://avataragency.ai/clients/harvard/?review=<code>
 * The page's review script stores the code in the browser and sends it with every /api/review-pins call.
 *
 * Only the SHA-256 of each code lives here, because this repo is public; the codes themselves are in
 * docs/WEBSITE-UPDATE-NOTES.md (local only). New reviewer: 16 random bytes as hex, add the SHA-256 below.
 * Revoke: off: true, deploy. role "owner" (Michael) sees and resolves everything on every site ("*").
 */
export const SITES = {
  lschreiner: { name: "The Thriving Project", base: "/clients/lschreiner", lisa: "off", portal: true, identity: true },
  // lisa: "off" | "preview" (only reviewers who opened a page once with &lisa=1) | "on" (every reviewer on the site).
  // While Lisa is on, the revision box and Send go to Charles (copy to Michael) instead of Michael alone.
  hig: { name: "Harvard Investment Group website", base: "/clients/harvard", lisa: "on" },
  // portal: true = client portal pages. Pins appear on reviewable assets (images, videos, scripts). lisa is "on" for these portals (go-live 2026-11-29).
  aneidich: { name: "Pothole Heroes", base: "/clients/aneidich", lisa: "on", portal: true },
  // lisa: "off" (Michael, 2026-12-12): no "Talk to Lisa" and no Project Status chip on this portal; comments and pins live under each deliverable and go to Michael.
  // identity: true (Michael, 2026-12-12) = the portal knows who is visiting from their personal code; no "Reviewing as" picker.
  // /api/review then refuses saves to this portal's boards (docs named "<site>-...") without a valid code or owner session,
  // and stamps every new comment and approval with the code's name. Turn it on per portal once its people have their links.
  schreiner: { name: "The Thriving Project", base: "/clients/schreiner", lisa: "off", portal: true, identity: true },
  // portal: true = client portal pages. Lisa went live here on 2026-11-29 with Michael's approval.
  cullen: { name: "Harvard Investment Group", base: "/clients/cullen", lisa: "on", portal: true },
  // Adele and Bill Harrison's portal. Lisa went live here on 2026-11-29 with Michael's approval.
  // 2026-12-12 (standard portal, Michael): lisa "off" and identity on, like schreiner. Adele and Stephanie already have codes.
  aharrison: { name: "Tales of Lady Belle", base: "/clients/aharrison", lisa: "off", portal: true, identity: true },
  // 2026-12-07: PRIVATE review copy of the Armond Dalton proposal (Michael: Stephanie reviews it with pins and Lisa).
  // Page and images are in KV, not git: functions/clients/armonddalton/proposal/[[path]].js.
  adprop: { name: "Armond Dalton proposal", base: "/clients/armonddalton/proposal", lisa: "on" },
};

export const REVIEWERS = {
  // 2026-11-04: Greg Cullen, client reviewer on the Harvard Investment Group preview.
  // 2026-11-29: the same existing code is also allowed on his client portal (cullen). Not a wildcard.
  "6f364d9fec5dd1d6e5fb7cc92dd2fe833a17569b1a130d01e1cd369b04e6bcbd": { site: ["hig", "cullen"], role: "client", name: "Greg" },
  // 2026-11-04: Michael, owner on every site
  "11971f220a08fcd315c6fb9b95fdcb886366c477a4a3b4b60a80543eb116a465": { site: "*", role: "owner", name: "Michael" },
  // 2026-11-29: preview-only reviewer hashes for Lisa on client portals (raw codes are not in this repo)
  "eeb5accf155d5820a4dfbba960d91184bac1a44db73ab3f9e815537c73b0101d": { site: "aneidich", role: "client", name: "Andre" },
  "35d7ae9e6c26c0f3088e1b167c9096391e4c84c86cf6aaf369258b7f8e938217": { site: "schreiner", role: "client", name: "Laurie" },
  "bb69bacd67e7aa6eebb00ce7285bae47cddb7f0f93de72dc33573699c5ae672a": { site: "*", role: "owner", name: "Michael" },
  // 2026-11-29: Adele Harrison, client reviewer on the Tales of Lady Belle portal (raw code is not in this repo)
  "5f9129194d0ea1781e781b2bb2c4a75615b420380c895b9c03c57746a2760574": { site: "aharrison", role: "client", name: "Adele" },
  // 2026-12-05: Stephanie D. Geter, staff reviewer on the Tales of Lady Belle portal (raw code is not in this repo)
  // 2026-12-07: her same code also opens the private Armond Dalton proposal review (adprop). Not a wildcard.
  // 2026-12-12: and Laurie Schreiner's portal (schreiner), so she signs in there by her code instead of a name picker.
  "ea3ab551fa73a14603c25e2d902b67b708ea326c3bca8694a92179ae33fa2526": { site: ["aharrison", "adprop", "schreiner"], role: "staff", name: "Stephanie" },
};

/** The identity-enforced portal a /api/review doc belongs to ("schreiner-history" -> "schreiner"), or null. */
export function identitySiteForDoc(doc) {
  for (const id of Object.keys(SITES)) {
    if (SITES[id].identity && (doc === id || String(doc).startsWith(id + "-"))) return id;
  }
  return null;
}

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** The reviewer for a code on a site, or null (unknown, revoked, wrong site, malformed). */
export async function findReviewer(code, site) {
  if (!/^[a-f0-9]{32}$/i.test(code || "") || !SITES[site]) return null;
  const r = REVIEWERS[await sha256Hex(code.toLowerCase())];
  if (!r || r.off) return null;
  if (!siteAllowed(r, site)) return null;
  return { role: r.role, name: r.name };
}

/** Owner (site "*") is allowed everywhere. A string site must match. An array lists every allowed site. */
function siteAllowed(r, site) {
  if (r.site === "*") return true;
  if (r.site === site) return true;
  if (Array.isArray(r.site) && r.site.includes(site)) return true;
  return false;
}
