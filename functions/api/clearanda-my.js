// Cloudflare Pages Function: /api/clearanda-my
// Isolated Clearanda "Check my job" prototype API (step 2).
// Starts OFF unless env.CLEARANDA_MY_ENABLED === "true".
// Prototype email safety: sends sign-in links only to Michael; never emails customers.

import {
  EMAIL_LIMIT_PER_HOUR,
  IP_LIMIT_PER_HOUR,
  LINK_TTL_MS,
  SESSION_COOKIE,
  SESSION_TTL_MS,
  checkRateLimit,
  clearSessionCookie,
  getClientIp,
  isHttpsRequest,
  jsonResponse,
  makeSessionCookie,
  maskEmail,
  parseCookie,
  randomToken,
  sha256Hex,
} from "../_lib/clearanda-my-crypto.js";
import {
  DEFAULT_ALLOWED_EMAIL,
  VALID_CHOICES,
  ensureSampleJob,
  readSavedViewJson,
  saveJobState,
} from "../_lib/clearanda-my-job.js";
import {
  JOB_AGREEMENT_VERSION,
  RECORDING_AGREEMENT_VERSION,
} from "../_lib/clearanda-my-agreements.js";

const GENERIC_LINK_MESSAGE = "If we have a job for that email, a link is on its way.";

function isEnabled(env) {
  return String(env.CLEARANDA_MY_ENABLED || "").toLowerCase() === "true";
}

function getAllowedEmail(env) {
  // This prototype is limited to Michael, regardless of other configuration.
  return DEFAULT_ALLOWED_EMAIL;
}

async function getSession(request, db) {
  const raw = parseCookie(request, SESSION_COOKIE);
  if (!raw || raw.length < 20) return null;
  const hash = await sha256Hex(raw);
  const now = Date.now();
  const row = await db
    .prepare(
      "SELECT session_hash, job_id, email, expires_at FROM my_sessions WHERE session_hash = ? AND revoked_at IS NULL AND expires_at > ?"
    )
    .bind(hash, now)
    .first();
  return row && row.email === DEFAULT_ALLOWED_EMAIL ? row : null;
}

async function logActivity(db, jobId, actor, action, detail = "") {
  try {
    await db
      .prepare("INSERT INTO my_activity_log (job_id, actor, action, detail, created_at) VALUES (?, ?, ?, ?, ?)")
      .bind(jobId, actor, action, String(detail || "").slice(0, 300), Date.now())
      .run();
  } catch {
    // Non-fatal
  }
}

async function mintAndLogLink(request, env, db, jobId, email) {
  const token = randomToken(32);
  const tokenHash = await sha256Hex(token);
  const now = Date.now();
  const expiresAt = now + LINK_TTL_MS;

  await db
    .prepare(
      "INSERT INTO my_magic_links (token_hash, job_id, email, created_at, expires_at, used_at) VALUES (?, ?, ?, ?, ?, NULL)"
    )
    .bind(tokenHash, jobId, email, now, expiresAt)
    .run();

  const requestUrl = new URL(request.url);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(requestUrl.hostname);
  const mode = String(env.CLEARANDA_MY_EMAIL_MODE || "");
  const origin = mode === "resend" ? "https://avataragency.ai" : requestUrl.origin;
  const linkUrl = origin + "/clearanda/my.html?t=" + encodeURIComponent(token);

  if (mode === "resend") {
    if (email !== DEFAULT_ALLOWED_EMAIL) throw new Error("Recipient not allowed");
    try {
      if (!env.RESEND_API_KEY) throw new Error("Email provider not configured");
      const text = "Open your Clearanda demo job:\n\n" + linkUrl +
        "\n\nThis link works once and expires in 15 minutes. On the page, press Open my job." +
        "\n\nIf you didn't request this link, you can ignore this email.";
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + env.RESEND_API_KEY,
          "Content-Type": "application/json",
          "Idempotency-Key": "clearanda-my-" + tokenHash,
        },
        body: JSON.stringify({
          from: "Clearanda <studio@avataragency.ai>",
          to: [DEFAULT_ALLOWED_EMAIL],
          reply_to: "hello@avataragency.ai",
          subject: "Your Clearanda Check my job sign-in link (demo)",
          text,
        }),
      });
      if (!response.ok) throw new Error("Email provider status " + response.status);
      await logActivity(db, jobId, email, "link_requested", "resend_sent");
      return { linkUrl, expiresAt };
    } catch (error) {
      await db.prepare("UPDATE my_magic_links SET expires_at = ? WHERE token_hash = ?").bind(Date.now(), tokenHash).run();
      await logActivity(db, jobId, email, "link_email_failed", "resend");
      console.error("[clearanda-my] Sign-in email could not be sent.");
      return { linkUrl: null, expiresAt };
    }
  }

  if (mode !== "log" || !local) {
    await db.prepare("UPDATE my_magic_links SET expires_at = ? WHERE token_hash = ?").bind(Date.now(), tokenHash).run();
    console.error("[clearanda-my] Sign-in email mode is not configured.");
    return { linkUrl: null, expiresAt };
  }

  // Local development only.
  console.log("[clearanda-my][DEV LINK] To: " + email + " | Job: " + jobId + " | URL: " + linkUrl);
  await logActivity(db, jobId, email, "link_requested", "dev_log_mode");
  return { linkUrl, expiresAt };
}

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!isEnabled(env)) {
    return jsonResponse({ ok: false, enabled: false, message: "Check my job is not turned on yet." }, 503);
  }
  const db = env.CLEARANDA_MY_DB;
  if (!db) {
    return jsonResponse({ ok: false, error: "Storage not configured." }, 503);
  }

  const allowedEmail = getAllowedEmail(env);
  await ensureSampleJob(db, allowedEmail);

  const url = new URL(request.url);
  const action = url.searchParams.get("action") || "status";

  // Peek checks a link WITHOUT consuming it (protects against email link scanners).
  if (action === "peek") {
    const token = (url.searchParams.get("token") || "").trim();
    if (!token || token.length < 20) {
      return jsonResponse({ ok: true, state: "invalid" });
    }
    const tokenHash = await sha256Hex(token);
    const row = await db
      .prepare("SELECT email, expires_at, used_at FROM my_magic_links WHERE token_hash = ?")
      .bind(tokenHash)
      .first();
    if (!row) {
      return jsonResponse({ ok: true, state: "invalid" });
    }
    const now = Date.now();
    if (row.used_at) {
      return jsonResponse({ ok: true, state: "used", masked_email: maskEmail(row.email) });
    }
    if (row.expires_at <= now) {
      return jsonResponse({ ok: true, state: "expired", masked_email: maskEmail(row.email) });
    }
    return jsonResponse({ ok: true, state: "valid" });
  }

  if (action === "status") {
    const session = await getSession(request, db);
    if (!session) {
      return jsonResponse({ ok: true, enabled: true, signed_in: false });
    }
    // Low CPU: read prebuilt saved job view directly from D1; no per-request rebuilding.
    const viewJson = await readSavedViewJson(db, session.job_id);
    if (!viewJson) {
      return jsonResponse({ ok: true, enabled: true, signed_in: false });
    }
    return jsonResponse('{"ok":true,"enabled":true,"signed_in":true,"view":' + viewJson + "}", 200);
  }

  return jsonResponse({ ok: false, error: "Unknown action." }, 400);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!isEnabled(env)) {
    return jsonResponse({ ok: false, enabled: false, message: "Check my job is not turned on yet." }, 503);
  }
  const db = env.CLEARANDA_MY_DB;
  if (!db) {
    return jsonResponse({ ok: false, error: "Storage not configured." }, 503);
  }

  const allowedEmail = getAllowedEmail(env);
  await ensureSampleJob(db, allowedEmail);

  let body = {};
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "Invalid request." }, 400);
  }

  const action = String(body.action || "");
  const isHttps = isHttpsRequest(request);
  const ip = getClientIp(request);

  if (action === "request_link") {
    const email = String(body.email || "").trim().toLowerCase();
    if (!email || !email.includes("@") || email.length > 200) {
      return jsonResponse({ ok: true, message: GENERIC_LINK_MESSAGE });
    }
    const ipHash = await sha256Hex("ip:" + ip);
    const emailHash = await sha256Hex("em:" + email);
    const [ipRl, emRl] = await Promise.all([
      checkRateLimit(env, db, "ip:" + ipHash, IP_LIMIT_PER_HOUR),
      checkRateLimit(env, db, "em:" + emailHash, EMAIL_LIMIT_PER_HOUR),
    ]);
    if (!ipRl.allowed || !emRl.allowed) {
      // Same generic response so callers cannot enumerate accounts via rate-limit differences.
      return jsonResponse({ ok: true, message: GENERIC_LINK_MESSAGE });
    }

    // Prototype safety: only mint links for Michael's allowed address.
    if (email === allowedEmail) {
      const job = await db
        .prepare("SELECT job_id FROM my_jobs WHERE customer_email = ? LIMIT 1")
        .bind(email)
        .first();
      if (job) {
        await mintAndLogLink(request, env, db, job.job_id, email);
      }
    }
    return jsonResponse({ ok: true, message: GENERIC_LINK_MESSAGE });
  }

  if (action === "resend_from_expired") {
    const token = String(body.token || "").trim();
    if (!token || token.length < 20) {
      return jsonResponse({ ok: true, message: GENERIC_LINK_MESSAGE });
    }
    const tokenHash = await sha256Hex(token);
    const row = await db
      .prepare("SELECT job_id, email FROM my_magic_links WHERE token_hash = ?")
      .bind(tokenHash)
      .first();
    if (row && row.email === allowedEmail) {
      const ipHash = await sha256Hex("ip:" + ip);
      const emailHash = await sha256Hex("em:" + row.email);
      const [ipRl, emRl] = await Promise.all([
        checkRateLimit(env, db, "ip:" + ipHash, IP_LIMIT_PER_HOUR),
        checkRateLimit(env, db, "em:" + emailHash, EMAIL_LIMIT_PER_HOUR),
      ]);
      if (ipRl.allowed && emRl.allowed) {
        await mintAndLogLink(request, env, db, row.job_id, row.email);
      }
    }
    return jsonResponse({ ok: true, message: "A new link is on its way." });
  }

  if (action === "redeem_link") {
    const token = String(body.token || "").trim();
    if (!token || token.length < 20) {
      return jsonResponse({ ok: false, state: "invalid" }, 400);
    }
    const tokenHash = await sha256Hex(token);
    const now = Date.now();

    // Atomic single-use check: two concurrent presses cannot both get changes === 1.
    const upd = await db
      .prepare(
        "UPDATE my_magic_links SET used_at = ? WHERE token_hash = ? AND used_at IS NULL AND expires_at > ?"
      )
      .bind(now, tokenHash, now)
      .run();

    if (!upd.meta || upd.meta.changes !== 1) {
      const existing = await db
        .prepare("SELECT email, expires_at, used_at FROM my_magic_links WHERE token_hash = ?")
        .bind(tokenHash)
        .first();
      if (!existing) return jsonResponse({ ok: false, state: "invalid" }, 410);
      if (existing.used_at) {
        return jsonResponse({ ok: false, state: "used", masked_email: maskEmail(existing.email) }, 410);
      }
      return jsonResponse({ ok: false, state: "expired", masked_email: maskEmail(existing.email) }, 410);
    }

    const linkRow = await db
      .prepare("SELECT job_id, email FROM my_magic_links WHERE token_hash = ?")
      .bind(tokenHash)
      .first();
    if (!linkRow || linkRow.email !== DEFAULT_ALLOWED_EMAIL) {
      return jsonResponse({ ok: false, state: "invalid" }, 410);
    }

    const sessionToken = randomToken(32);
    const sessionHash = await sha256Hex(sessionToken);
    const sessionExpires = now + SESSION_TTL_MS;

    await db
      .prepare(
        "INSERT INTO my_sessions (session_hash, job_id, email, created_at, expires_at, revoked_at, last_seen_at) VALUES (?, ?, ?, ?, ?, NULL, ?)"
      )
      .bind(sessionHash, linkRow.job_id, linkRow.email, now, sessionExpires, now)
      .run();

    await logActivity(db, linkRow.job_id, linkRow.email, "signed_in", "single_use_link");

    const viewJson = await readSavedViewJson(db, linkRow.job_id);
    return jsonResponse(
      '{"ok":true,"signed_in":true,"view":' + (viewJson || "null") + "}",
      200,
      { "Set-Cookie": makeSessionCookie(sessionToken, isHttps) }
    );
  }

  // All actions below require an authenticated session.
  const session = await getSession(request, db);
  if (!session) {
    return jsonResponse({ ok: false, error: "Please open a fresh link from your email." }, 401);
  }

  if (action === "sign_out") {
    const allDevices = Boolean(body.all_devices);
    const now = Date.now();
    if (allDevices) {
      await db
        .prepare("UPDATE my_sessions SET revoked_at = ? WHERE job_id = ? AND revoked_at IS NULL")
        .bind(now, session.job_id)
        .run();
      await logActivity(db, session.job_id, session.email, "sign_out_all", "");
    } else {
      await db
        .prepare("UPDATE my_sessions SET revoked_at = ? WHERE session_hash = ?")
        .bind(now, session.session_hash)
        .run();
      await logActivity(db, session.job_id, session.email, "sign_out", "");
    }
    return jsonResponse(
      { ok: true, signed_in: false, all_devices: allDevices },
      200,
      { "Set-Cookie": clearSessionCookie(isHttps) }
    );
  }

  // Load mutable state ONLY for mutations, scoped strictly to session.job_id.
  const jobRow = await db
    .prepare("SELECT state_json FROM my_jobs WHERE job_id = ?")
    .bind(session.job_id)
    .first();
  if (!jobRow) {
    return jsonResponse({ ok: false, error: "Job not found." }, 404);
  }
  const state = JSON.parse(jobRow.state_json);

  if (action === "update_item") {
    const itemId = String(body.item_id || "");
    const nextGroup = String(body.group || "");
    if (!VALID_CHOICES.has(nextGroup)) {
      return jsonResponse({ ok: false, error: "Invalid choice." }, 400);
    }
    const item = (state.items || []).find((it) => it.id === itemId);
    if (!item) {
      return jsonResponse({ ok: false, error: "Item not found." }, 404);
    }
    const prevGroup = item.group;
    item.group = nextGroup;
    const view = await saveJobState(db, state);
    await logActivity(db, session.job_id, session.email, "item_moved", item.name + ": " + prevGroup + " -> " + nextGroup);
    return jsonResponse({ ok: true, view });
  }

  if (action === "update_note") {
    state.note = String(body.note || "").slice(0, 1000);
    const view = await saveJobState(db, state);
    await logActivity(db, session.job_id, session.email, "note_updated", "");
    return jsonResponse({ ok: true, view });
  }

  if (action === "submit_list") {
    state.list_submitted = true;
    const view = await saveJobState(db, state);
    await logActivity(db, session.job_id, session.email, "list_submitted", "");
    return jsonResponse({ ok: true, view });
  }

  if (action === "accept_recording_agreement") {
    const version = String(body.version || "");
    if (version !== RECORDING_AGREEMENT_VERSION) {
      return jsonResponse({ ok: false, error: "Please review the latest recording agreement." }, 400);
    }
    const now = Date.now();
    const ua = String(request.headers.get("User-Agent") || "").slice(0, 300);
    await db
      .prepare(
        "INSERT INTO my_agreements (job_id, customer_email, agreement_type, agreement_version, accepted_at, ip_address, user_agent) VALUES (?, ?, 'recording', ?, ?, ?, ?)"
      )
      .bind(session.job_id, session.email, version, now, ip, ua)
      .run();
    state.agreements_accepted = state.agreements_accepted || {};
    state.agreements_accepted.recording = { version, accepted_at: new Date(now).toISOString() };
    const view = await saveJobState(db, state);
    await logActivity(db, session.job_id, session.email, "recording_agreement_accepted", version);
    return jsonResponse({ ok: true, view });
  }

  if (action === "approve_job") {
    const version = String(body.version || "");
    if (version !== JOB_AGREEMENT_VERSION) {
      return jsonResponse({ ok: false, error: "Please review the latest job agreement." }, 400);
    }
    const now = Date.now();
    const ua = String(request.headers.get("User-Agent") || "").slice(0, 300);
    await db
      .prepare(
        "INSERT INTO my_agreements (job_id, customer_email, agreement_type, agreement_version, accepted_at, ip_address, user_agent) VALUES (?, ?, 'job', ?, ?, ?, ?)"
      )
      .bind(session.job_id, session.email, version, now, ip, ua)
      .run();
    state.agreements_accepted = state.agreements_accepted || {};
    state.agreements_accepted.job = { version, accepted_at: new Date(now).toISOString() };
    state.status = "approved";
    const view = await saveJobState(db, state);
    await logActivity(db, session.job_id, session.email, "job_approved", version);
    return jsonResponse({ ok: true, view });
  }

  return jsonResponse({ ok: false, error: "Unknown action." }, 400);
}
