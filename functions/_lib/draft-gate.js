/**
 * Shared gate for the private Schreiner draft pages under /thrivingincollege/review/<slug>/ (Deming R2-3, R3-1; Michael 2026-12-12).
 * Only Laurie (her personal client code on the schreiner portal) and the owner (Michael: his owner code, or his
 * passcode-free client-login session) may open a draft. Everyone else, staff codes included, gets a plain 404.
 *
 * How the visitor is known, the same identity as the portal:
 *   - ?review=<32-hex personal code>: checked against the hashes in functions/_lib/reviewers.js. If it is Laurie's or
 *     the owner's, the code is stored in an HttpOnly cookie for that draft's folder and the browser is sent to the clean address.
 *   - that cookie on later visits;
 *   - the owner session cookie (aa_cl);
 *   - 2026-12-12 (portal-login): a password sign-in. Laurie (client on schreiner) or the owner (admin) opens a draft; an owner
 *     gate opens only for the owner. Staff open only a draft marked staff: true.
 */
import { findReviewer } from "./reviewers.js";
import { ownerFromClientLogin } from "./owner-session.js";
import { sessionIdentity } from "./portal-identity.js";

const SITE = "schreiner";
const MAX_AGE = 60 * 60 * 24 * 30;
const CODE_RE = /^[a-f0-9]{32}$/i;

export function notFound() {
  return new Response("<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"robots\" content=\"noindex, nofollow\"><title>Not found</title></head><body><p>Not found.</p></body></html>", {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow, noarchive" },
  });
}

function cookieValue(request, cookie) {
  const m = (request.headers.get("Cookie") || "").match(new RegExp("(?:^|;\\s*)" + cookie + "=([a-f0-9]{32})", "i"));
  return m ? m[1].toLowerCase() : "";
}

async function allowed(code, roles) {
  if (!CODE_RE.test(code || "")) return false;
  const r = await findReviewer(code.toLowerCase(), SITE);   // an owner code is valid on every site
  return !!r && roles.includes(r.role);
}

/** Gate for one folder: gate({ folder, cookie, roles }) returns a Pages Functions onRequest. Roles allowed to open it: "owner" and/or "client". */
export function gate({ folder, cookie, roles }) {
  return async function onRequest(context) {
    const { request, env } = context;
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD", "Cache-Control": "no-store" } });
    const url = new URL(request.url);
    const q = url.searchParams.get("review");
    if (q !== null) {
      if (!(await allowed(q, roles))) return notFound();
      url.searchParams.delete("review");
      const secure = url.protocol === "https:" ? "; Secure" : "";
      return new Response(null, {
        status: 302,
        headers: {
          Location: url.pathname + (url.search || ""),
          "Set-Cookie": cookie + "=" + q.toLowerCase() + "; Path=" + folder + "; Max-Age=" + MAX_AGE + "; HttpOnly; SameSite=Lax" + secure,
          "Cache-Control": "no-store",
          "Referrer-Policy": "no-referrer",
        },
      });
    }
    const viaLogin = await sessionIdentity(env, request, SITE);   // password sign-in: client Laurie or the owner
    const ok = (await allowed(cookieValue(request, cookie), roles)) || !!(viaLogin && roles.includes(viaLogin.role))
      || !!(await ownerFromClientLogin(env, request));
    if (!ok) return notFound();
    const res = await context.next();
    const out = new Response(res.body, res);
    out.headers.set("Cache-Control", "private, no-store");
    out.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    out.headers.set("Referrer-Policy", "no-referrer");
    return out;
  };
}

/** The private Schreiner drafts under /thrivingincollege/review/<slug>/: Laurie and the owner. staff: true also lets in Schreiner
 *  staff (Stephanie). Michael, 2026-12-23: only for the Smart Order Intake draft. */
export function draftGate({ slug, cookie, staff = false }) { return gate({ folder: "/thrivingincollege/review/" + slug, cookie, roles: staff ? ["owner", "client", "staff"] : ["owner", "client"] }); }

/** Internal pages that only the owner may open (Michael's owner link or his passcode-free session). Everyone else gets a 404. */
export function ownerGate({ folder, cookie }) { return gate({ folder, cookie, roles: ["owner"] }); }
