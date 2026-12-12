/**
 * Root middleware: the ONLY root-level middleware (keep it single). Combines portal-login 87e0b27, schreiner-portal-v2 b48c2af
 * and the N2 encoded-slash fix (Deming, 2026-12-12; upstream 2540546 looping normaliser, kept here).
 *
 *  1. One canonical path. The Functions route table (gates and deny rules) matches the literal text of the path, but the static
 *     files are found by the decoded path (and the static server reads %2F and %5C as separators). So a path with repeated
 *     slashes ("//clients/.."), a letter written as a percent code ("/%63lients/..") or an encoded slash or backslash
 *     ("/clients%2Fschreiner/", "/clients%5Cschreiner/") can reach the file while skipping a folder gate. Each such request is
 *     answered with a redirect (GET/HEAD 301, other methods 308) to the one canonical spelling, so the next request goes through
 *     every gate. The path is normalised in a loop until it stops changing: percent-encoded unreserved characters
 *     (A-Z a-z 0-9 - . _ ~) are decoded; %2F, %5C and a literal backslash become "/"; repeated slashes are collapsed.
 *  2. Anything that still contains %2F, %5C or %25 after normalizing (for example a double-encoded %252F) gets a 404.
 *  3. /scripts/ is repository tooling, never a public page: 404. The private Smart Order Intake draft's second copy under
 *     /thrivingincollege/_src/ is 404 too.
 *  The redirect target is always a single-slash path on this site: never protocol-relative, never another host.
 *  Deny-list and owner gates for the private source trees (and clients/anawrocki/paperwork) live in their own folder middleware;
 *  the canonical path above makes sure every request reaches them.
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

function onePass(p) {
  return p
    .replace(/%([0-9a-f]{2})/gi, unreserved)
    .replace(/%2f|%5c/gi, "/")
    .replace(/\\/g, "/")
    .replace(/\/{2,}/g, "/");
}

export function canonicalPath(path) {
  let p = path;
  for (let i = 0; i < 10; i++) {
    const n = onePass(p);
    if (n === p) break;
    p = n;
  }
  if (!p.startsWith("/")) p = "/" + p;
  p = p.replace(/\/{2,}/g, "/");
  return p;
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const raw = rawPath(context.request.url);
  const clean = canonicalPath(raw);
  if (/%2f|%5c|%25/i.test(clean)) return notFound();
  if (clean !== raw || url.pathname.indexOf("//") !== -1) {
    let target = clean !== raw ? clean : url.pathname.replace(/\/{2,}/g, "/");
    if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\")) target = "/" + target.replace(/^[\/\\]+/, "");
    const method = context.request.method;
    return new Response(null, {
      status: method === "GET" || method === "HEAD" ? 301 : 308,
      headers: { Location: target + url.search, "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
    });
  }
  const low = clean.toLowerCase();
  if (low === "/scripts" || low.startsWith("/scripts/")) return notFound();
  if (low.startsWith("/thrivingincollege/_src/pages/review/intake-41ea092747")) return notFound();
  return context.next();
}
