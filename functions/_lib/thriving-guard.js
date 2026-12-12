/**
 * Which addresses under /thrivingincollege/ are never served (Deming R3-1). See functions/thrivingincollege/_middleware.js.
 */
import { normalise } from "./path-guard.js";

export const GATED = ["intake-41ea092747", "reach-752cdf956f"];
const BUILD_FILES = /^(build|check-copy|check-launch-ready|check-served|check-spelling|strip-comments|sync-prices)\.js$/;

export function isBlocked(pathname) {
  const p = normalise(pathname);
  if (p === null) return true;
  const segs = p.split("/").filter(Boolean);            // ["thrivingincollege", ...]
  const rest = segs.slice(1);
  if (rest.some((s) => s === "_src" || s.indexOf("_src") === 0)) return true;
  if (rest.length === 1 && BUILD_FILES.test(rest[0])) return true;
  if (rest[0] === "review") {
    const slug = rest[1];
    if (!GATED.includes(slug)) return true;              // the review folder itself and any other slug
    const exact = GATED.some((g) => pathname === "/thrivingincollege/review/" + g || pathname.indexOf("/thrivingincollege/review/" + g + "/") === 0);
    return !exact;                                       // only the exact spelling reaches the gate; other spellings never do
  }
  return false;
}

