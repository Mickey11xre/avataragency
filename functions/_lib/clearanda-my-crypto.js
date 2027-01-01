// Crypto, cookie, rate-limit, and response helpers for Clearanda "Check my job".
// New isolated file; does not touch any existing auth or walkthrough libs.

export const SESSION_COOKIE = "clearanda_my_session";
export const LINK_TTL_MS = 15 * 60 * 1000;          // 15 minutes
export const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
export const EMAIL_LIMIT_PER_HOUR = 5;
export const IP_LIMIT_PER_HOUR = 20;

export function randomToken(byteLen = 32) {
  const bytes = new Uint8Array(byteLen);
  crypto.getRandomValues(bytes);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export async function sha256Hex(value) {
  const data = new TextEncoder().encode(String(value));
  const hashBuf = await crypto.subtle.digest("SHA-256", data);
  const bytes = new Uint8Array(hashBuf);
  let out = "";
  for (let i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, "0");
  return out;
}

export function maskEmail(email) {
  const clean = String(email || "").trim().toLowerCase();
  const at = clean.indexOf("@");
  if (at <= 0) return "your email";
  const local = clean.slice(0, at);
  const domain = clean.slice(at + 1);
  return local[0] + "•••@" + domain;
}

export function parseCookie(request, name) {
  const header = request.headers.get("Cookie") || "";
  if (!header) return null;
  const parts = header.split(";");
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i].trim();
    if (p.startsWith(name + "=")) {
      return decodeURIComponent(p.slice(name.length + 1));
    }
  }
  return null;
}

export function isHttpsRequest(request) {
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return true;
  }
}

export function makeSessionCookie(token, isHttps) {
  const maxAge = Math.floor(SESSION_TTL_MS / 1000);
  const parts = [
    SESSION_COOKIE + "=" + encodeURIComponent(token),
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=" + maxAge,
  ];
  if (isHttps) parts.push("Secure");
  return parts.join("; ");
}

export function clearSessionCookie(isHttps) {
  const parts = [
    SESSION_COOKIE + "=",
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=0",
  ];
  if (isHttps) parts.push("Secure");
  return parts.join("; ");
}

export function getClientIp(request) {
  return (
    request.headers.get("CF-Connecting-IP") ||
    (request.headers.get("X-Forwarded-For") || "").split(",")[0].trim() ||
    "127.0.0.1"
  );
}

export function jsonResponse(body, status = 200, extraHeaders = {}) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "private, no-store",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex, nofollow, noarchive",
  });
  for (const [k, v] of Object.entries(extraHeaders)) {
    headers.set(k, v);
  }
  return new Response(typeof body === "string" ? body : JSON.stringify(body), { status, headers });
}

export async function checkRateLimit(env, db, key, limit, windowMs = 3600000) {
  const now = Date.now();
  // Prefer KV for counters when bound (per Cloudflare plan), fallback to D1 for local dev.
  if (env.CLEARANDA_MY_KV) {
    try {
      const raw = await env.CLEARANDA_MY_KV.get("rl:" + key);
      let count = 0;
      let resetAt = now + windowMs;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.resetAt > now) {
          count = Number(parsed.count) || 0;
          resetAt = parsed.resetAt;
        }
      }
      if (count >= limit) return { allowed: false, resetAt };
      const ttl = Math.max(60, Math.ceil((resetAt - now) / 1000));
      await env.CLEARANDA_MY_KV.put("rl:" + key, JSON.stringify({ count: count + 1, resetAt }), {
        expirationTtl: ttl,
      });
      return { allowed: true, resetAt };
    } catch {
      // Fall through to D1 counter if KV fails
    }
  }
  const row = await db.prepare("SELECT count, reset_at FROM my_rate_limits WHERE rate_key = ?").bind(key).first();
  if (!row || row.reset_at <= now) {
    const resetAt = now + windowMs;
    await db
      .prepare("INSERT OR REPLACE INTO my_rate_limits (rate_key, count, reset_at) VALUES (?, 1, ?)")
      .bind(key, resetAt)
      .run();
    return { allowed: true, resetAt };
  }
  if (row.count >= limit) return { allowed: false, resetAt: row.reset_at };
  await db.prepare("UPDATE my_rate_limits SET count = count + 1 WHERE rate_key = ?").bind(key).run();
  return { allowed: true, resetAt: row.reset_at };
}
