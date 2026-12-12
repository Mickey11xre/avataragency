/**
 * Root middleware: one canonical path (Deming portal-login QC, Michael 2026-12-12; N1 percent-encoding, Deming 2026-12-12).
 *
 * The Functions route table (gates and deny rules) matches the literal text of the path, but the static files are found by the
 * decoded path. So a path with repeated slashes ("//clients/..") or with any letter written as a percent code ("/%63lients/..",
 * "/thrivingincollege/%5Fsrc/..") reaches the file while skipping every folder gate. Each such request is answered with a redirect
 * to the one canonical spelling (percent-encoded unreserved characters A-Z a-z 0-9 - . _ ~ decoded, repeated slashes collapsed),
 * so the next request goes through every gate. Nothing else is touched: every other request passes straight on.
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

export function canonicalPath(path) {
  return path.replace(/%([0-9a-f]{2})/gi, unreserved).replace(/\/{2,}/g, "/");
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const raw = rawPath(context.request.url);
  const clean = canonicalPath(raw);
  if (clean !== raw || url.pathname.indexOf("//") !== -1) {
    const target = clean !== raw ? clean : url.pathname.replace(/\/{2,}/g, "/");
    const method = context.request.method;
    return new Response(null, {
      status: method === "GET" || method === "HEAD" ? 301 : 308,
      headers: { Location: target + url.search, "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
    });
  }
  return context.next();
}
