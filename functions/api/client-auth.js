/**
 * /api/client-auth — password sign-in for the client portals (2026-11-24). Shared code: functions/_lib/client-auth.js.
 *
 *   POST {action:"login",  email, password, next?} -> {ok, next}   next = /login/change/ while a temporary password is in use
 *   POST {action:"change", current, password, next?} -> {ok, next}  needs the aa_cl cookie; clears must_change
 *   POST {action:"logout"}                          -> {ok}          ends this browser's session
 *   GET  ?action=me (or POST {action:"me"})         -> {ok, email, name, role, slugs, must_change} | 401
 *
 * Every failed sign-in gets the same answer, so the form can't be used to find out who has an account.
 * Limits: MAX_FAILS per email, then a LOCK_MINUTES lock; IP_PER_HOUR attempts per IP. POSTs must come from our own pages.
 * Accounts are created and reset with scripts/client-admin.mjs (there is no sign-up).
 * Bindings: CLIENT_AUTH (KV). Secret: CLIENT_SESSION_SECRET.
 */
import {
  configured, json, normEmail, getUser, putUser, startSession, getClientSession, verifyPassword, hashPassword, burnTime,
  passwordProblem, landingFor, GATED, PORTAL_NAMES, CHOOSER, sameOrigin, clientIp, sessionCookie, clearCookie, slugsOf,
  MAX_FAILS, LOCK_MINUTES, IP_PER_HOUR, isLocked, bumpFails, clearFails, failCount, failKey, logEvent, listActivity, reviewNameOf, normEmail as norm,
  createResetToken, peekResetToken, consumeResetToken, sendResetEmail, RESET_PER_EMAIL_HOUR, RESET_PER_IP_HOUR, RESET_MINUTES,
} from "../_lib/client-auth.js";
// 2026-12-12 additions:
//   POST {action:"forgot", email}            -> always {ok:true, message} (same answer whether or not the email has an account);
//                                               emails a single-use reset link (60 min) through Resend. Without RESEND_API_KEY:
//                                               {ok:true, message, contact:true} and the page says to contact Michael.
//   GET  ?action=reset-check&t=<token>       -> {ok} if the reset link is still good (does not use it up)
//   POST {action:"reset", token, password}   -> {ok, next}; sets the new password, ends every other session (pwv+1), signs in
//   GET  ?action=activity[&slug=<slug>]      -> owner only: who signed in, when, and last seen per portal ("Who's been here")
//   Sign-in and sign-out are logged to cl:act:<email> (180 days).

const GENERIC = "That email and password don't match. Check them and try again.";
const LOCKED = `Too many attempts. For your security, sign-in is paused for ${LOCK_MINUTES} minutes.`;

async function bump(kv, key, ttl) {
  const n = parseInt((await kv.get(key)) || "0", 10) + 1;
  await kv.put(key, String(n), { expirationTtl: Math.max(60, ttl) });
  return n;
}

async function login(context, body) {
  const { env, request } = context;
  const kv = env.CLIENT_AUTH;
  const email = normEmail(body.email), password = String(body.password || "");
  if (!email || !password || password.length > 200) return json({ ok: false, error: GENERIC }, 401);

  const ipKey = "cl:ip:" + clientIp(request) + ":" + new Date().toISOString().slice(0, 13);
  if ((await bump(kv, ipKey, 3700)) > IP_PER_HOUR) return json({ ok: false, error: LOCKED, locked: true }, 429);

  const ip = clientIp(request);
  if (await isLocked(env, email, ip)) {
    await burnTime(password);
    return json({ ok: false, error: LOCKED, locked: true }, 429);
  }

  const user = await getUser(env, email);
  const good = user && !user.disabled ? await verifyPassword(password, user.hash) : (await burnTime(password), false);
  if (!good) {
    const n = await bumpFails(env, email, ip);
    if (n >= MAX_FAILS) return json({ ok: false, error: LOCKED, locked: true }, 429);
    return json({ ok: false, error: GENERIC }, 401);
  }

  await kv.delete(failKey(email, ip));
  user.last_login = new Date().toISOString();
  await putUser(env, user);
  await logEvent(env, user, "signin");
  const { cookie } = await startSession(env, user);
  const session = { r: user.role, s: slugsOf(user), mc: !!user.must_change };
  const next = user.must_change
    ? "/login/change/" + (body.next ? "?next=" + encodeURIComponent(String(body.next).slice(0, 300)) : "")
    : landingFor(session, body.next);
  return json({ ok: true, next, must_change: !!user.must_change }, 200, { "Set-Cookie": cookie });
}

async function change(context, body) {
  const { env, request } = context;
  const session = await getClientSession(env, request, { deep: true });
  if (!session) return json({ ok: false, error: "Your sign-in has expired. Sign in again with your temporary password." }, 401);
  const user = session.user;
  const current = String(body.current || ""), password = String(body.password || "");

  const ip = clientIp(request);
  if ((await failCount(env, user.email, ip)) >= MAX_FAILS) return json({ ok: false, error: LOCKED, locked: true }, 429);
  if (!(await verifyPassword(current, user.hash))) {
    await bumpFails(env, user.email, ip);
    return json({ ok: false, error: "Your current password isn't right.", field: "current" }, 400);
  }
  const problem = passwordProblem(password);
  if (problem) return json({ ok: false, error: problem, field: "password" }, 400);
  if (password === current) return json({ ok: false, error: "Choose a new password, different from the temporary one.", field: "password" }, 400);

  user.hash = await hashPassword(password);
  user.must_change = false;
  user.pwv = (user.pwv || 1) + 1;          // every other browser signed in with the old password is signed out
  user.password_changed = new Date().toISOString();
  await putUser(env, user);
  await env.CLIENT_AUTH.delete("cl:sess:" + session.sid);
  const { cookie } = await startSession(env, user);
  const next = landingFor({ r: user.role, s: slugsOf(user), mc: false }, body.next);
  return json({ ok: true, next }, 200, { "Set-Cookie": cookie });
}

async function logout(context) {
  const session = await getClientSession(context.env, context.request, { deep: true });
  if (session && session.sid) await context.env.CLIENT_AUTH.delete("cl:sess:" + session.sid);
  if (session && session.user) await logEvent(context.env, session.user, "signout");
  return json({ ok: true }, 200, { "Set-Cookie": clearCookie() });
}

const FORGOT_MSG = "If that email has a portal account, a link to choose a new password is on its way. It works once, for " + RESET_MINUTES + " minutes.";
const CONTACT_MSG = "Password reset email isn't switched on yet. Please contact Michael and he'll reset it for you.";
async function forgot(context, body) {
  const { env, request } = context;
  const kv = env.CLIENT_AUTH;
  const email = norm(body.email);
  const hour = new Date().toISOString().slice(0, 13);
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ ok: false, error: "Enter the email address you sign in with." }, 400);
  if ((await bump(kv, "cl:rl:fi:" + clientIp(request) + ":" + hour, 3700)) > RESET_PER_IP_HOUR) return json({ ok: false, error: "Too many requests. Try again in an hour." }, 429);
  const perEmail = await bump(kv, "cl:rl:fe:" + email + ":" + hour, 3700);
  if (!env.RESEND_API_KEY) { console.log("password reset requested; RESEND_API_KEY is not set"); return json({ ok: true, message: CONTACT_MSG, contact: true }); }
  if (perEmail <= RESET_PER_EMAIL_HOUR) {
    const user = await getUser(env, email);
    if (user && !user.disabled) {
      const token = await createResetToken(env, user);
      const link = new URL("/login/reset/?t=" + token, request.url).toString();
      const send = sendResetEmail(env, user.email, link, context.fetcher || fetch);
      if (context.waitUntil) context.waitUntil(send); else await send;
    } else {
      // Same work for an unknown or disabled email (one hash + one KV write), so the response time doesn't tell the two apart.
      await createResetToken(env, { email: "decoy", pwv: 0 }, 60);
    }
  }
  return json({ ok: true, message: FORGOT_MSG });
}
async function resetCheck(context) {
  const t = new URL(context.request.url).searchParams.get("t") || "";
  const hit = await peekResetToken(context.env, t);
  return json(hit ? { ok: true, email: hit.user.email } : { ok: false });
}
async function reset(context, body) {
  const { env } = context;
  const password = String(body.password || "");
  const problem = passwordProblem(password);
  if (problem) return json({ ok: false, error: problem, field: "password" }, 400);
  const hit = await consumeResetToken(env, String(body.token || ""));
  if (!hit) return json({ ok: false, error: "This reset link has expired or was already used. Ask for a new one." }, 400);
  const user = hit.user;
  user.hash = await hashPassword(password);
  user.must_change = false;
  user.pwv = (user.pwv || 1) + 1;          // every browser signed in before the reset is signed out
  user.password_changed = new Date().toISOString();
  await putUser(env, user);
  await clearFails(env, user.email);
  await logEvent(env, user, "signin");
  const { cookie } = await startSession(env, user);
  return json({ ok: true, next: landingFor({ r: user.role, s: slugsOf(user), mc: false }, body.next) }, 200, { "Set-Cookie": cookie });
}
async function activity(context) {
  const s = await getClientSession(context.env, context.request, { deep: true });
  if (!s || s.mc || s.r !== "admin") return json({ ok: false, error: "owner only" }, 403);
  const slug = (new URL(context.request.url).searchParams.get("slug") || "").toLowerCase();
  if (slug && !GATED.has(slug)) return json({ ok: false, error: "unknown portal" }, 400);
  return json({ ok: true, people: await listActivity(context.env, slug || "") });
}

async function me(context) {
  const s = await getClientSession(context.env, context.request, { deep: true });
  // 200, not 401: the sign-in page asks this on every load, and a 401 would log a console error for every signed-out visitor.
  if (!s) return json({ ok: false, signed_out: true });
  const slugs = (s.r === "admin" || (s.s || []).includes("*") ? CHOOSER : (s.s || []).filter((x) => x !== "lschreiner" || !(s.s || []).includes("schreiner")));
  const portals = slugs.map((slug) => ({ slug, name: PORTAL_NAMES[slug] || slug, href: `/clients/${slug}/` }));
  return json({ ok: true, email: s.e, name: s.n || "", review_name: reviewNameOf(s.user), role: s.r, slugs: s.s, must_change: !!s.mc, portals });
}

export async function onRequest(context) {
  const { request, env } = context;
  if (!configured(env)) return json({ ok: false, error: "Sign-in isn't available right now. Please contact Michael." }, 503);
  if (request.method === "GET" || request.method === "HEAD") {
    const a = new URL(request.url).searchParams.get("action");
    if (a === "me") return me(context);
    if (a === "reset-check") return resetCheck(context);
    if (a === "activity") return activity(context);
    return json({ ok: false, error: "Method not allowed" }, 405);
  }
  if (request.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);
  if (!sameOrigin(request)) return json({ ok: false, error: "forbidden" }, 403);
  let body;
  try {
    const text = await request.text();
    if (text.length > 4096) return json({ ok: false, error: "Too large" }, 413);
    body = JSON.parse(text || "{}");
  } catch { return json({ ok: false, error: "Invalid request" }, 400); }
  if (!body || typeof body !== "object") return json({ ok: false, error: "Invalid request" }, 400);
  try {
    switch (body.action) {
      case "login": return await login(context, body);
      case "change": return await change(context, body);
      case "logout": return await logout(context);
      case "me": return await me(context);
      case "forgot": return await forgot(context, body);
      case "reset": return await reset(context, body);
      default: return json({ ok: false, error: "Unknown action" }, 400);
    }
  } catch (e) {
    console.log("client-auth error:", String((e && e.stack) || e));
    return json({ ok: false, error: "Something went wrong. Try again in a moment." }, 500);
  }
}
