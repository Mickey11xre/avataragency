/**
 * Client portal sign-in (2026-11-24): shared code for /api/client-auth, the /clients/<slug>/ gate
 * (functions/clients/_middleware.js) and the /api/review check. No onRequest export, so Pages gives it no route.
 *
 * Only the portal slugs in GATED need a sign-in. Every other /clients/ folder is served exactly as before.
 * Add a slug here ONLY after that client has an account (scripts/client-admin.mjs), or they are locked out.
 *
 * Storage: KV binding CLIENT_AUTH (keys below). Secret: CLIENT_SESSION_SECRET (HMAC key for the aa_cl cookie).
 *   cl:user:<email>   { email, name, role:"client"|"admin", slugs:[...], hash:{alg,iter,salt,dk}, must_change, disabled, pwv, ... }
 *   cl:sess:<sid>     { email, pwv, created }                 TTL = SESSION_DAYS
 *   cl:fail:<email>   failed-attempt count                    TTL = LOCK_MINUTES
 *   cl:ip:<ip>:<hour> login attempts from one IP this hour    TTL ~1 h
 * Passwords: PBKDF2-SHA256, 100,000 iterations (the Workers maximum), 16-byte random salt, 32-byte key. Never plaintext.
 */
// 2026-12-12 (Michael): password sign-in for Laurie Schreiner's and Adele Harrison's portals first. Andre's portal is not gated
// on this branch (it keeps its review code until Michael decides).
// aharrison-prototype (2026-12-18) is staff only: see functions/clients/aharrison-prototype/[[path]].js. Never add it to a client account.
export const GATED = new Set(["schreiner", "lschreiner", "aharrison", "aharrison-prototype"]);
// What the sign-in page lists for each portal (the chooser shown to admins and to clients with more than one).
export const PORTAL_NAMES = {
  aneidich: "Andre Neidich · Pothole Heroes",
  schreiner: "Laurie Schreiner · earlier portal",
  lschreiner: "Laurie Schreiner · The Thriving Project",
  aharrison: "Adele Harrison · Tales of Lady Belle",
  "aharrison-prototype": "Portal prototype · staff only",
  "clearanda-ops": "Clearanda command center",
};
// Portals shown in the chooser. Laurie's portal moved to lschreiner on 2026-12-23; /clients/schreiner/ forwards there and
// still holds her intake form and samples.
export const CHOOSER = ["lschreiner", "aharrison"];
// clearanda-ops (2026-12-27) is not a client portal: it lets a view-only account open /clearanda/dashboard/ and nothing else.
export const homeOf = (slug) => (slug === "clearanda-ops" ? "/clearanda/dashboard/" : `/clients/${slug}/`);
// Roles: "client" (their own slugs), "staff" (AvatarAgency staff, e.g. Stephanie: the listed slugs, read-only where the
// portal says so), "admin" (Michael: every portal, the owner "*").
export const ROLES = new Set(["client", "staff", "admin"]);
export const roleOf = (u) => (u && ROLES.has(u.role) ? u.role : "client");
/** The name comments are stamped with: the account's review_name, else the first word of its name ("Laurie"). It matches the
 *  names in functions/_lib/reviewers.js, so comments made with a code and with a password carry the same name. */
export const reviewNameOf = (u) => String((u && (u.review_name || u.name)) || "").trim().split(/\s+/)[0].slice(0, 40);

export const COOKIE = "aa_cl";
export const SESSION_DAYS = 14;
// The owner (role "admin", Michael) stays signed in for 90 days on each device, renewed automatically while he uses it
// (functions/clients/_middleware.js), so he reaches every portal without typing anything after the first sign-in.
export const OWNER_SESSION_DAYS = 90;
export const OWNER_RENEW_BELOW_DAYS = 60;
export const daysFor = (role) => (role === "admin" ? OWNER_SESSION_DAYS : SESSION_DAYS);
export const PBKDF2_ITER = 100000;
export const MIN_PASSWORD = 10;
export const MAX_FAILS = 5;            // wrong passwords per email AND IP, then that IP is locked out of that email (Deming m3)
export const MAX_FAILS_ANY_IP = 40;    // per email across every IP in LOCK_MINUTES: only a spread-out guessing run reaches this
export const LOCK_MINUTES = 15;
export const IP_PER_HOUR = 20;         // login attempts per IP per hour

const enc = new TextEncoder();

export function configured(env) {
  return !!(env && env.CLIENT_AUTH && env.CLIENT_SESSION_SECRET && String(env.CLIENT_SESSION_SECRET).length >= 32);
}

export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", ...headers },
  });
}
export const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const normEmail = (e) => String(e || "").trim().toLowerCase().slice(0, 254);

export function b64u(bytes) {
  let s = ""; const a = new Uint8Array(bytes);
  for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export function unb64u(str) {
  const s = String(str).replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(s + "===".slice((s.length + 3) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
export function randomBytes(n) { const a = new Uint8Array(n); crypto.getRandomValues(a); return a; }
export function randomHex(n) { return Array.from(randomBytes(n), (b) => b.toString(16).padStart(2, "0")).join(""); }

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
}

// --- passwords ---------------------------------------------------------------------------------------------------
async function pbkdf2(password, salt, iter) {
  const key = await crypto.subtle.importKey("raw", enc.encode(String(password).normalize("NFC")), "PBKDF2", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: iter }, key, 256));
}
export async function hashPassword(password) {
  const salt = randomBytes(16);
  return { alg: "PBKDF2-SHA256", iter: PBKDF2_ITER, salt: b64u(salt), dk: b64u(await pbkdf2(password, salt, PBKDF2_ITER)) };
}
export async function verifyPassword(password, h) {
  if (!h || h.alg !== "PBKDF2-SHA256" || !h.salt || !h.dk) return false;
  const dk = await pbkdf2(password, unb64u(h.salt), Math.min(h.iter || PBKDF2_ITER, PBKDF2_ITER));
  return timingSafeEqual(dk, unb64u(h.dk));
}
// Unknown emails still cost one PBKDF2 run, so response time doesn't reveal who has an account.
const DUMMY = { alg: "PBKDF2-SHA256", iter: PBKDF2_ITER, salt: "AAAAAAAAAAAAAAAAAAAAAA", dk: "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" };
export async function burnTime(password) { await verifyPassword(password, DUMMY); }

export function passwordProblem(pw) {
  pw = String(pw || "");
  if (pw.length < MIN_PASSWORD) return `Use at least ${MIN_PASSWORD} characters.`;
  if (pw.length > 200) return "That password is too long.";
  if (/^(.)\1+$/.test(pw)) return "Pick something less repetitive.";
  return "";
}

// --- signed cookie -----------------------------------------------------------------------------------------------
async function hmacKey(env) {
  return crypto.subtle.importKey("raw", enc.encode(String(env.CLIENT_SESSION_SECRET)), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
export async function signToken(env, payload) {
  const body = b64u(enc.encode(JSON.stringify(payload)));
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await hmacKey(env), enc.encode(body)));
  return body + "." + b64u(sig);
}
export async function verifyToken(env, token) {
  const m = /^([A-Za-z0-9_-]{10,2000})\.([A-Za-z0-9_-]{43})$/.exec(token || "");
  if (!m) return null;
  let ok = false;
  try { ok = await crypto.subtle.verify("HMAC", await hmacKey(env), unb64u(m[2]), enc.encode(m[1])); } catch { return null; }
  if (!ok) return null;
  try {
    const p = JSON.parse(new TextDecoder().decode(unb64u(m[1])));
    return p && typeof p.exp === "number" && p.exp > Date.now() ? p : null;
  } catch { return null; }
}
export function readCookie(request, name = COOKIE) {
  const m = (request.headers.get("Cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
  return m ? m[1] : "";
}
export function sessionCookie(token, days = SESSION_DAYS) {
  return `${COOKIE}=${token}; Path=/; Max-Age=${days * 86400}; HttpOnly; Secure; SameSite=Lax`;
}
export const clearCookie = () => `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;

// --- users and sessions ------------------------------------------------------------------------------------------
export async function getUser(env, email) {
  const e = normEmail(email);
  return e ? await env.CLIENT_AUTH.get("cl:user:" + e, "json") : null;
}
export async function putUser(env, user) {
  await env.CLIENT_AUTH.put("cl:user:" + user.email, JSON.stringify(user));
}
export function slugsOf(user) {
  if (!user) return [];
  if (user.role === "admin") return ["*"];
  return Array.isArray(user.slugs) ? user.slugs.map((s) => String(s).toLowerCase()) : [];
}
/** Create the KV session and the signed cookie value for a user. */
export async function startSession(env, user, sidIn) {
  const sid = sidIn || randomHex(24);
  const days = daysFor(user.role);
  await env.CLIENT_AUTH.put("cl:sess:" + sid, JSON.stringify({ email: user.email, pwv: user.pwv || 1, created: new Date().toISOString() }),
    { expirationTtl: days * 86400 });
  const token = await signToken(env, {
    sid, e: user.email, n: String(user.name || "").slice(0, 80), r: roleOf(user),
    s: slugsOf(user), v: user.pwv || 1, mc: !!user.must_change, exp: Date.now() + days * 86400 * 1000,
  });
  return { sid, token, cookie: sessionCookie(token, days) };
}
/**
 * The signed-in client for this request, or null.
 *  deep=false: signature + expiry only (cheap; used for images, video and other assets).
 *  deep=true:  also checks the KV session still exists and the account is active with the same password version, so
 *              logout, a password reset or disabling an account takes effect at once (within KV's ~60 s edge cache).
 */
export async function getClientSession(env, request, { deep = false } = {}) {
  if (!configured(env)) return null;
  const p = await verifyToken(env, readCookie(request));
  if (!p) return null;
  if (!deep) return p;
  const s = await env.CLIENT_AUTH.get("cl:sess:" + p.sid, "json");
  if (!s || s.email !== p.e) return null;
  const u = await getUser(env, p.e);
  if (!u || u.disabled || (u.pwv || 1) !== (s.pwv || 1) || (u.pwv || 1) !== p.v) return null;
  return { ...p, n: u.name || p.n, r: roleOf(u), s: slugsOf(u), mc: !!u.must_change, user: u };
}
// Laurie's portal is lschreiner; accounts made before the move hold schreiner, which opens it too (clients and staff).
export const PARENT_SLUG = { lschreiner: "schreiner" };
export function canAccess(session, slug) {
  if (!session || session.mc) return false;
  const s = session.s || [];
  slug = String(slug).toLowerCase();
  return session.r === "admin" || s.includes("*") || s.includes(slug) || (!!PARENT_SLUG[slug] && s.includes(PARENT_SLUG[slug]));
}
/** The gated slug a /api/review doc id belongs to ("aneidich-scripts" -> "aneidich"), or null if the doc isn't gated. */
export function gatedSlugForDoc(doc) {
  doc = String(doc || "").toLowerCase();
  for (const slug of GATED) if (doc === slug || doc.startsWith(slug + "-")) return slug;
  return null;
}
/** Where to send someone after sign-in: a safe same-site path they may open, else their portal (or the chooser). */
export function landingFor(session, next) {
  if (typeof next === "string" && /^\/clients\/[a-z0-9-]+(\/[A-Za-z0-9._\-/]*)?(\?note=[\w-]{1,70})?(#[\w-]*)?$/.test(next) && !next.includes("..")) {
    const slug = next.split("/")[2];
    if (!GATED.has(slug) || canAccess(session, slug)) return next;
  }
  // 2026-12-24: the admin-only outreach leads dashboard. Only an admin is sent back there after sign-in.
  if (typeof next === "string" && session && session.r === "admin" && !session.mc && /^\/outreachleads\/?$/.test(next)) return "/outreachleads/";
  if (typeof next === "string" && session && !session.mc && /^\/clearanda\/dashboard\/?$/.test(next) && (session.r === "admin" || (session.s || []).includes("clearanda-ops"))) return "/clearanda/dashboard/";
  const mine = (session.s || []).filter((s) => s !== "*");
  if (session.r !== "admin" && mine.length >= 1) return homeOf(mine[0]);   // first slug = the client's main portal
  return "/login/";
}
export function sameOrigin(request) {
  const origin = request.headers.get("Origin");
  if (!origin) return request.method === "GET" || request.method === "HEAD";
  return origin === new URL(request.url).origin || origin === "https://avataragency.ai" || origin === "https://www.avataragency.ai";
}
export function clientIp(request) {
  return request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For") || "unknown";
}

/**
 * Owner sliding renewal: an owner session with under OWNER_RENEW_BELOW_DAYS left gets a fresh 90-day cookie (same sid),
 * so Michael is never asked again on a device he keeps using. Returns a Set-Cookie value, or null.
 */
export async function renewOwner(env, session) {
  if (!session || session.r !== "admin" || !session.user) return null;
  if (session.exp - Date.now() > OWNER_RENEW_BELOW_DAYS * 86400 * 1000) return null;
  const { cookie } = await startSession(env, session.user, session.sid);
  return cookie;
}

/**
 * The owner, from a signed-in admin aa_cl session, for the review layer and Lisa (/api/review-pins, /api/lisa):
 * the same as Michael's owner review code ("*"), so he never needs a ?review= code. null for everyone else.
 */
export async function ownerFromSession(env, request) {
  if (!configured(env)) return null;
  const s = await getClientSession(env, request, { deep: true });
  if (!s || s.mc || s.r !== "admin") return null;
  return { role: "owner", name: String(s.n || "Michael").trim().split(/\s+/)[0] || "Michael" };
}


// --- who's been here (2026-12-12) --------------------------------------------------------------------------------
// cl:act:<email> { email, name, role, signins:[iso…] (last 50), signouts:[iso…] (last 50), seen:{ <slug>: iso } }, TTL 180 days.
// Page visits are coarse: last-seen for a portal is written at most once every SEEN_EVERY_MIN minutes per person.
export const ACTIVITY_DAYS = 180;
export const SEEN_EVERY_MIN = 10;
const actKey = (email) => "cl:act:" + normEmail(email);
export async function getActivity(env, email) { return (await env.CLIENT_AUTH.get(actKey(email), "json")) || null; }
async function putActivity(env, a) { await env.CLIENT_AUTH.put(actKey(a.email), JSON.stringify(a), { expirationTtl: ACTIVITY_DAYS * 86400 }); }
function baseActivity(prev, user) {
  return { email: user.email, name: user.name || "", role: roleOf(user), signins: [], signouts: [], seen: {}, ...(prev || {}),
    name: user.name || (prev && prev.name) || "", role: roleOf(user) };
}
export async function logEvent(env, user, kind, now = new Date()) {
  if (!user || !user.email) return;
  const a = baseActivity(await getActivity(env, user.email), user);
  const list = kind === "signout" ? "signouts" : "signins";
  a[list] = [now.toISOString(), ...(a[list] || [])].slice(0, 50);
  await putActivity(env, a);
}
/** Record a page visit on a portal. Returns true when it wrote (at most once per SEEN_EVERY_MIN per person and portal). */
export async function touchSeen(env, user, slug, now = new Date()) {
  if (!user || !user.email || !slug) return false;
  const prev = await getActivity(env, user.email);
  const last = prev && prev.seen && prev.seen[slug] ? Date.parse(prev.seen[slug]) : 0;
  if (last && now.getTime() - last < SEEN_EVERY_MIN * 60000) return false;
  const a = baseActivity(prev, user);
  a.seen = { ...(a.seen || {}), [slug]: now.toISOString() };
  await putActivity(env, a);
  return true;
}
/** Everyone's activity for the owner panel (optionally only people who can see one portal). */
export async function listActivity(env, slug) {
  const out = [];
  let cursor;
  do {
    const page = await env.CLIENT_AUTH.list({ prefix: "cl:act:", cursor });
    for (const k of page.keys) {
      const a = await env.CLIENT_AUTH.get(k.name, "json");
      if (!a) continue;
      const u = await getUser(env, a.email);
      const slugs = u ? slugsOf(u) : [];
      if (slug && !(slugs.includes("*") || slugs.includes(slug) || (a.seen && a.seen[slug]))) continue;
      out.push({ email: a.email, name: a.name, role: a.role, disabled: !!(u && u.disabled), last_signin: (a.signins || [])[0] || null,
        signin_count: (a.signins || []).length, last_signout: (a.signouts || [])[0] || null, seen: a.seen || {} });
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return out.sort((x, y) => String(Object.values(y.seen).sort().pop() || y.last_signin || "").localeCompare(String(Object.values(x.seen).sort().pop() || x.last_signin || "")));
}

// --- forgot password (2026-12-12) --------------------------------------------------------------------------------
// cl:reset:<sha256(token)> { email, pwv, created }  TTL 60 min, single use. Only the hash of the token is stored.
// Rate limits: cl:rl:fe:<email>:<hour> (3 per email per hour), cl:rl:fi:<ip>:<hour> (10 per IP per hour).
export const RESET_MINUTES = 60;
export const RESET_PER_EMAIL_HOUR = 3;
export const RESET_PER_IP_HOUR = 10;
export const RESET_FROM = "AvatarAgency Review <studio@avataragency.ai>";
export const RESET_SUBJECT = "Reset your AvatarAgency portal password";
export async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", enc.encode(String(text)));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}
export async function createResetToken(env, user, ttlSeconds = RESET_MINUTES * 60) {
  const token = randomHex(32);
  await env.CLIENT_AUTH.put("cl:reset:" + (await sha256Hex(token)), JSON.stringify({ email: user.email, pwv: user.pwv || 1, created: new Date().toISOString() }),
    { expirationTtl: ttlSeconds });
  return token;
}
/** Look up a reset token without using it up (the reset page checks it before showing the form). */
export async function peekResetToken(env, token) {
  if (!/^[a-f0-9]{64}$/.test(String(token || ""))) return null;
  const r = await env.CLIENT_AUTH.get("cl:reset:" + (await sha256Hex(token)), "json");
  if (!r || Date.parse(r.created) + RESET_MINUTES * 60000 < Date.now()) return null;
  const u = await getUser(env, r.email);
  if (!u || u.disabled || (u.pwv || 1) !== (r.pwv || 1)) return null;
  return { record: r, user: u };
}
export async function consumeResetToken(env, token) {
  const hit = await peekResetToken(env, token);
  if (hit) await env.CLIENT_AUTH.delete("cl:reset:" + (await sha256Hex(token)));
  return hit;
}
/** Send the reset email through Resend. Without RESEND_API_KEY it sends nothing and returns { sent:false, reason }. */
export async function sendResetEmail(env, to, link, fetcher = fetch) {
  if (!env.RESEND_API_KEY) { console.log("password reset: RESEND_API_KEY is not set; no email sent"); return { sent: false, reason: "no-key" }; }
  const text = "Hello,\n\nSomeone asked to reset the password for your AvatarAgency client portal. To choose a new password, open this link within "
    + RESET_MINUTES + " minutes:\n\n" + link + "\n\nThe link works once. If you didn't ask for this, you can ignore this email and your password stays the same.\n\nAvatarAgency";
  const html = '<p>Hello,</p><p>Someone asked to reset the password for your AvatarAgency client portal. To choose a new password, open this link within '
    + RESET_MINUTES + ' minutes:</p><p><a href="' + esc(link) + '">Choose a new password</a></p><p>The link works once. If you didn’t ask for this, you can ignore this email and your password stays the same.</p><p>AvatarAgency</p>';
  try {
    const r = await fetcher("https://api.resend.com/emails", { method: "POST",
      headers: { Authorization: "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ from: RESET_FROM, to: [to], subject: RESET_SUBJECT, text, html }) });
    if (!r.ok) { console.log("password reset: Resend answered", r.status); return { sent: false, reason: "resend-" + r.status }; }
    return { sent: true };
  } catch (e) { console.log("password reset: Resend failed", String(e)); return { sent: false, reason: "resend-error" }; }
}


// --- sign-in failure counters (Deming m3, 2026-12-12) ---------------------------------------------------------------
// A stranger who only knows a client's email can lock out their own IP, not the client: the lock is per email + IP.
//   cl:fail:<email>:<ip>   failures from one IP for one email   TTL LOCK_MINUTES
//   cl:failall:<email>     failures for one email from any IP   TTL LOCK_MINUTES (hard stop only at MAX_FAILS_ANY_IP)
export const failKey = (email, ip) => "cl:fail:" + normEmail(email) + ":" + ip;
export const failAllKey = (email) => "cl:failall:" + normEmail(email);
export async function failCount(env, email, ip) {
  return parseInt((await env.CLIENT_AUTH.get(failKey(email, ip))) || "0", 10);
}
export async function isLocked(env, email, ip) {
  if ((await failCount(env, email, ip)) >= MAX_FAILS) return true;
  return parseInt((await env.CLIENT_AUTH.get(failAllKey(email))) || "0", 10) >= MAX_FAILS_ANY_IP;
}
export async function bumpFails(env, email, ip) {
  const bump = async (key) => { const n = parseInt((await env.CLIENT_AUTH.get(key)) || "0", 10) + 1; await env.CLIENT_AUTH.put(key, String(n), { expirationTtl: LOCK_MINUTES * 60 }); return n; };
  const n = await bump(failKey(email, ip));
  await bump(failAllKey(email));
  return n;
}
/** Clear every failure counter for an email (a successful reset, or the admin "unlock"). */
export async function clearFails(env, email) {
  const e = normEmail(email);
  await env.CLIENT_AUTH.delete(failAllKey(e));
  let cursor;
  do {
    const page = await env.CLIENT_AUTH.list({ prefix: "cl:fail:" + e + ":", cursor });
    for (const k of page.keys) await env.CLIENT_AUTH.delete(k.name);
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
}
