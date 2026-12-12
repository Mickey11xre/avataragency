/**
 * Root middleware: the ONLY root-level middleware (keep it single). Combines portal-login 87e0b27 and schreiner-portal-v2 b48c2af.
 *
 *  1. One canonical path. The Functions route table (gates and deny rules) matches the literal text of the path, but the static
 *     files are found by the decoded path. So a path with repeated slashes ("//clients/..") or with any letter written as a
 *     percent code ("/%63lients/..", "/thrivingincollege/%5Fsrc/..") reaches the file while skipping every folder gate. Each such
 *     request is answered with a redirect to the one canonical spelling (percent-encoded unreserved characters A-Z a-z 0-9 - . _ ~
 *     decoded, repeated slashes collapsed), so the next request goes through every gate. GET/HEAD get 301, other methods 308.
 *  2. An encoded slash or backslash (%2f, %5c, \) in a client portal, login or API path is refused (400) rather than interpreted.
 *  3. /scripts/ is repository tooling, never a public page: 404 (upstream functions/scripts/_middleware.js does the same).
 *  Deny-list and owner gates for the private source trees live in their own folder middleware upstream; the canonical path above
 *  makes sure every request reaches them.
 */
const notFound = () => new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });

const unreserved = (m, h) => {
  const c = String.fromCharCode(parseInt(h, 16));
  return /[A-Za-z0-9\-._~]/.test(c) ? c : m;
};

// The path as the client sent it, before the URL parser can rewrite it.
function rawPath(href) {
  const m = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/[^/?#]*([^?#]*)/.exec(href);
  return m ? (m[1] || "/") : "/";
}

export function canonicalPath(path) {
  return path.replace(/%([0-9a-f]{2})/gi, unreserved).replace(/\/{2,}/g, "/");
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const raw = rawPath(context.request.url);
  let dec = raw;
  try { dec = decodeURIComponent(raw); } catch { /* keep raw */ }
  if ((/%2f|%5c/i.test(raw) || dec.includes("\\")) && /^\/(clients|login|api)\//i.test(dec.replace(/[\\/]+/g, "/").replace(/%([0-9a-f]{2})/gi, unreserved))) {
    return new Response("Bad request", { status: 400, headers: { "Cache-Control": "no-store" } });
  }
  const clean = canonicalPath(raw);
  if (clean !== raw || url.pathname.indexOf("//") !== -1) {
    const target = clean !== raw ? clean : url.pathname.replace(/\/{2,}/g, "/");
    const method = context.request.method;
    return new Response(null, {
      status: method === "GET" || method === "HEAD" ? 301 : 308,
      headers: { Location: target + url.search, "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
    });
  }
  const low = dec.toLowerCase();
  if (low === "/scripts" || low.startsWith("/scripts/")) return notFound();
  if (low.startsWith("/thrivingincollege/_src/pages/review/intake-41ea092747")) return notFound();   // second copy of the private draft (also denied by the thrivingincollege guard)
  return context.next();
}
