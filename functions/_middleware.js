/**
 * Root middleware: one canonical path (Deming portal-login QC, Michael 2026-12-12; N1 percent-encoding and N2 encoded slashes,
 * Deming 2026-12-12).
 *
 * The Functions route table (gates and deny rules) matches the literal text of the path, but the static files are found by the
 * decoded path, and the static server also reads an encoded slash (%2F) or backslash (%5C) as a separator. So a path with repeated
 * slashes ("//clients/.."), a letter written as a percent code ("/%63lients/..") or an encoded slash ("/internal%2Fnapster-prep-0731/")
 * reaches the file while skipping every folder gate. Each such request is answered with a redirect to the one canonical spelling, so
 * the next request goes through every gate. The path is normalised in a loop until it stops changing:
 *   - percent-encoded unreserved characters (A-Z a-z 0-9 - . _ ~) are decoded;
 *   - %2F, %5C and a literal backslash become "/";
 *   - repeated slashes are collapsed.
 * A path that still holds %2F, %5C or %25 after that (double encoding such as %252F, or a literal percent) is answered 404.
 * The redirect target is always a single-slash path on this site: never protocol-relative, never another host.
 * Nothing else is touched: every other request passes straight on.
 */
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

const notFound = () => new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });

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
  return context.next();
}
