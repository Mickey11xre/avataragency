/**
 * Path helpers for the deny rules (Deming R3-1). Only plain functions here: Pages Functions treats every file under functions/ as a route.
 */
export function normalise(pathname) {
  let p = pathname;
  try {
    for (let i = 0; i < 4; i++) { const d = decodeURIComponent(p); if (d === p) break; p = d; }
  } catch (e) { return null; }
  return p.replace(/\\/g, "/").replace(/\/{2,}/g, "/").toLowerCase();
}

/** True when any segment of the path is a source folder (_src, _src-anything). Undecodable paths count as blocked. */
export function hasSrcSegment(pathname) {
  const p = normalise(pathname);
  if (p === null) return true;
  return p.split("/").some((s) => s.indexOf("_src") === 0);
}
