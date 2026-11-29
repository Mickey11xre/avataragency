// Cloudflare Pages middleware for the harvardinvestmentgroup project (final domain only).
// www.harvardinvestmentgroup.com -> https://harvardinvestmentgroup.com, same path and query, 301.
// Pages' _redirects cannot match on host, so this runs as a Function. _routes.json keeps it off /assets and /vendor
// (images, video, CSS, JS) so static files do not use Function requests; those paths are never canonical anyway.
// Non-GET/HEAD requests (a form posted from a stale www tab) get 308 so the method and body survive the hop.
// Any other host (apex, *.pages.dev previews) falls through untouched.
const WWW = "www.harvardinvestmentgroup.com";
const APEX = "harvardinvestmentgroup.com";

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname.toLowerCase() === WWW) {
    const to = new URL(url.pathname + url.search, "https://" + APEX);
    const safe = context.request.method === "GET" || context.request.method === "HEAD";
    return new Response(null, {
      status: safe ? 301 : 308,
      headers: { Location: to.toString(), "Cache-Control": "public, max-age=3600" },
    });
  }
  return context.next();
}
