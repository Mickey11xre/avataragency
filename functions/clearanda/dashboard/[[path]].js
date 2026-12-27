/**
 * /clearanda/dashboard/ : the Clearanda command center page (2026-12-27). Private: owner and viewers only, and it fails closed.
 * The repo is public, so the page is not in git. It is served from the private R2 bucket (page/<file>); see functions/_lib/clearanda-ops.js.
 * Handles every address under /clearanda/dashboard. The public page at /clearanda/ is untouched. Rollback: delete this file and deploy.
 */
import { ready, who, HOME, LOGIN, CHANGE, PRIVATE } from "../../_lib/clearanda-ops.js";
import { renewOwner } from "../../_lib/client-auth.js";

const FILES = {
  "": ["index.html", "text/html; charset=utf-8"],
  "clearanda-logo-on-dark.svg": ["clearanda-logo-on-dark.svg", "image/svg+xml"],
  "clearanda-icon.svg": ["clearanda-icon.svg", "image/svg+xml"],
  "fonts/Satoshi-Variable.woff2": ["fonts/Satoshi-Variable.woff2", "font/woff2"],
  "fonts/Sentient-Variable.woff2": ["fonts/Sentient-Variable.woff2", "font/woff2"],
};
// The page is one file with inline script and style. It may only talk to this site.
const CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'";
const plain = (text, status) => new Response(text, { status, headers: { ...PRIVATE, "Content-Type": "text/plain; charset=utf-8" } });
const go = (to) => new Response(null, { status: 302, headers: { ...PRIVATE, Location: to } });

export async function onRequest({ request, env }) {
  const { pathname } = new URL(request.url);
  if (request.method !== "GET" && request.method !== "HEAD") return plain("Method not allowed.", 405);
  if (!pathname.startsWith(HOME)) return pathname === HOME.slice(0, -1) ? go(HOME) : plain("Not found", 404);
  if (!ready(env)) return plain("The command center isn't set up on this deployment.", 503);
  const rel = pathname.slice(HOME.length), page = rel === "";

  const me = await who(env, request);
  if (me.status === 401) return page ? go(me.change ? CHANGE : LOGIN) : plain("Sign in required.", 401);
  if (!me.role) return plain("You're signed in, but this page isn't part of your account.", 403);

  if (!Object.hasOwn(FILES, rel)) return plain("Not found", 404);
  const [key, type] = FILES[rel], o = await env.CLEARANDA_OPS.get("page/" + key);
  if (!o) return plain("Not uploaded yet.", 404);
  const headers = new Headers({ ...PRIVATE, "Content-Type": type });
  if (page) {
    headers.set("Content-Security-Policy", CSP);
    const renew = await renewOwner(env, me.session);
    if (renew) headers.append("Set-Cookie", renew);
  } else headers.set("Cache-Control", "private, max-age=3600");
  return new Response(request.method === "HEAD" ? null : o.body, { headers });
}
