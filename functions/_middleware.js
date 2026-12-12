/**
 * Root middleware: one canonical path (Deming portal-login QC, Michael 2026-12-12).
 *
 * A path with repeated slashes ("//clients/..", "///thrivingincollege/_src/...") reaches the site's static files as the
 * collapsed path, but the Functions route table (gates and deny rules) matches the literal text, so those requests could slip
 * past every folder gate. Each such request is answered with a redirect to the collapsed path, so every gate sees the one
 * real address. Nothing else is touched: this passes every other request straight on.
 */
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.pathname.indexOf("//") !== -1) {
    url.pathname = url.pathname.replace(/\/{2,}/g, "/");
    const method = context.request.method;
    return new Response(null, {
      status: method === "GET" || method === "HEAD" ? 301 : 308,
      headers: { Location: url.pathname + url.search, "Cache-Control": "no-store" },
    });
  }
  return context.next();
}
