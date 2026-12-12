/**
 * Root middleware (2026-12-12, Deming QC portal-login B1/m5/M3). The ONLY root-level middleware: keep it single.
 *
 *  1. Repeated slashes. A path such as //clients/schreiner/ does not match the /clients/* function route, so Pages served the
 *     static file with no sign-in. Any path containing "//" is sent (301) to the same path with the slashes collapsed, so
 *     the request comes back through the gate. Also done for backslashes and percent-encoded slashes (%2f, %5c) after
 *     decoding once, which are refused (400) rather than interpreted.
 *  2. /scripts/ is repository tooling, never a public page (it holds a KV namespace id): 404.
 *  3. The private Smart Order Intake draft has a second copy under /thrivingincollege/_src/pages/review/intake-41ea092747/;
 *     only the gated address may serve it: 404 here.
 */
const notFound = () => new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const raw = url.pathname;
  let dec = raw;
  try { dec = decodeURIComponent(raw); } catch { /* keep raw */ }
  // An encoded or backslash slash in a client portal path is never legitimate: refuse it rather than guess how it is read.
  if ((/%2f|%5c/i.test(raw) || dec.includes("\\")) && /^\/(clients|login|api)\//i.test(dec.replace(/[\\/]+/g, "/"))) {
    return new Response("Bad request", { status: 400, headers: { "Cache-Control": "no-store" } });
  }
  if (raw.includes("//")) {
    const clean = raw.replace(/\/{2,}/g, "/");
    return new Response(null, { status: 301, headers: { Location: clean + url.search, "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
  }
  const low = dec.toLowerCase();
  if (low === "/scripts" || low.startsWith("/scripts/")) return notFound();
  if (low.startsWith("/thrivingincollege/_src/pages/review/intake-41ea092747")) return notFound();
  return context.next();
}
