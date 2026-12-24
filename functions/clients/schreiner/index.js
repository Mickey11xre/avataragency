/**
 * /clients/schreiner/ : Laurie's portal moved to /clients/lschreiner/ on 2026-12-23. Old links and bookmarks go there.
 * Only this address forwards. The intake form and samples under /clients/schreiner/... stay where they are.
 * Michael and Stephanie can still open the earlier page with ?old=1. functions/clients/_middleware.js checks sign-in first.
 */
import { getClientSession } from "../../_lib/client-auth.js";

export async function onRequestGet(context) {
  const { request, env } = context, url = new URL(request.url);
  if (url.searchParams.get("old") === "1") {
    const s = await getClientSession(env, request, { deep: true });
    if (s && !s.mc && (s.r === "admin" || s.r === "staff")) return context.next();
  }
  return new Response(null, { status: 302, headers: { Location: "/clients/lschreiner/", "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" } });
}
