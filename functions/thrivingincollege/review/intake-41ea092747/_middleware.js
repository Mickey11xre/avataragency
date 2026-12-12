/**
 * Gate for the private Smart Order Intake draft (Deming R2-3, Michael 2026-12-12).
 * Only Laurie (her personal client code on the schreiner portal) and the owner (Michael: his owner code, or his
 * passcode-free client-login session) may open it. Everyone else, staff codes included, gets a plain 404.
 *
 * How the visitor is known, the same identity as the portal:
 *   - ?review=<32-hex personal code>: checked against the hashes in functions/_lib/reviewers.js. If it is Laurie's or
 *     the owner's, the code is stored in an HttpOnly cookie for this folder and the browser is sent to the clean address.
 *   - that cookie (aa_rv_schreiner_draft) on later visits;
 *   - the owner session cookie (aa_cl).
 * The portal adds ?review= to the draft link only for a signed-in Laurie or owner; the address itself is not in the
 * page source that anonymous visitors receive.
 */
import { findReviewer } from "../../../_lib/reviewers.js";
import { ownerFromClientLogin } from "../../../_lib/owner-session.js";
import { sessionIdentity } from "../../../_lib/portal-identity.js";

const SITE = "schreiner";
const COOKIE = "aa_rv_schreiner_draft";
const MAX_AGE = 60 * 60 * 24 * 30;
const CODE_RE = /^[a-f0-9]{32}$/i;

function cookieValue(request) {
  const m = (request.headers.get("Cookie") || "").match(new RegExp("(?:^|;\\s*)" + COOKIE + "=([a-f0-9]{32})", "i"));
  return m ? m[1].toLowerCase() : "";
}

async function allowed(code) {
  if (!CODE_RE.test(code || "")) return false;
  const r = await findReviewer(code.toLowerCase(), SITE);
  return !!r && (r.role === "owner" || r.role === "client");
}

function notFound() {
  return new Response("<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"robots\" content=\"noindex, nofollow\"><title>Not found</title></head><body><p>Not found.</p></body></html>", {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow, noarchive" },
  });
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD", "Cache-Control": "no-store" } });
  const url = new URL(request.url);
  const q = url.searchParams.get("review");
  if (q !== null) {
    if (!(await allowed(q))) return notFound();
    url.searchParams.delete("review");
    const secure = url.protocol === "https:" ? "; Secure" : "";
    return new Response(null, {
      status: 302,
      headers: {
        Location: url.pathname + (url.search || ""),
        "Set-Cookie": COOKIE + "=" + q.toLowerCase() + "; Path=/thrivingincollege/review/intake-41ea092747; Max-Age=" + MAX_AGE + "; HttpOnly; SameSite=Lax" + secure,
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer",
      },
    });
  }
  const viaLogin = await sessionIdentity(env, request, SITE);   // 2026-12-12: Laurie or the owner signed in with a password
  const ok = (await allowed(cookieValue(request))) || !!(viaLogin && (viaLogin.role === "owner" || viaLogin.role === "client"))
    || !!(await ownerFromClientLogin(env, request));
  if (!ok) return notFound();
  const res = await context.next();
  const out = new Response(res.body, res);
  out.headers.set("Cache-Control", "private, no-store");
  out.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  out.headers.set("Referrer-Policy", "no-referrer");
  return out;
}
