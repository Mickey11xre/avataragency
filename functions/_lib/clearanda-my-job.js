// Sample job state, old-4 / new-5 group normalization, and saved job view builder.
// The saved view is stored in D1 (my_jobs.view_json) on write so reads do zero rebuilding.

import { getJobAgreement, getRecordingAgreement } from "./clearanda-my-agreements.js";

export const SAMPLE_JOB_ID = "CL-SAMPLE-01";
export const DEFAULT_ALLOWED_EMAIL = "michael@avataragency.ai";

export const GROUPS = [
  { id: "unsure", label: "You didn't say", description: "You didn't say where this goes." },
  { id: "move", label: "Moving with me", description: "Moving with me" },
  { id: "sell", label: "Sell", description: "Sell" },
  { id: "donate", label: "Donate", description: "Donate" },
  { id: "throw_out", label: "Throw out", description: "Throw out" },
  { id: "leave_here", label: "Leave here", description: "Leave here, for the next owner or tenant" },
];

export const VALID_CHOICES = new Set(["move", "sell", "donate", "throw_out", "leave_here"]);

// Reads both the old four choices (retain/sell/donate/haul away) and the new five.
export function normalizeGroup(raw) {
  const s = String(raw || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
  if (!s || s === "unsure" || s === "unknown" || s === "unassigned") return "unsure";
  if (s === "move" || s === "moving" || s === "moving_with_me" || s === "keep" || s === "retain") return "move";
  if (s === "sell" || s === "sale") return "sell";
  if (s === "donate" || s === "donation") return "donate";
  if (s === "throw_out" || s === "haul" || s === "haul_away" || s === "remove" || s === "dispose") return "throw_out";
  if (s === "leave_here" || s === "leave" || s === "leave_in_place") return "leave_here";
  return "unsure";
}

export function createSampleJobState(allowedEmail = DEFAULT_ALLOWED_EMAIL) {
  return {
    job_id: SAMPLE_JOB_ID,
    customer_email: String(allowedEmail || DEFAULT_ALLOWED_EMAIL).trim().toLowerCase(),
    customer_name: "Dana Ruiz",
    first_name: "Dana",
    space_label: "DEMO job (made-up data)",
    property_address: "123 Sample Street, Los Angeles, CA 90000",
    property_short: "123 Sample Street, Los Angeles",
    status: "price_ready", // price_ready | in_review | approved | crew_scheduled | sale | hauled | done
    list_submitted: false,
    estimate_range: "$2,200 to $2,700",
    final_price: "$2,480",
    price_lines: [
      { service: "Sorting and hauling", amount: "$1,640" },
      { service: "Donation drop-off", amount: "$240" },
      { service: "Sale preparation", amount: "$360" },
      { service: "Final sweep", amount: "$240" },
    ],
    work_date: "Tuesday, January 19, 2027",
    arrival_window: "arriving between 9 and 11 am",
    services: "Sorting, selling, donating, hauling and a final sweep",
    note: "The blue box of letters stays with my sister.",
    items: [
      { id: "item-1", name: "Wooden side table", group: "unsure", icon: "table" },
      { id: "item-2", name: "Box of photo albums", group: "unsure", icon: "box" },
      { id: "item-3", name: "Oak dining table", group: "move", icon: "table" },
      { id: "item-4", name: "Set of 6 dining chairs", group: "move", icon: "chair" },
      { id: "item-5", name: "Grandmother's quilt", group: "move", icon: "quilt" },
      { id: "item-6", name: "Walnut dresser", group: "sell", icon: "dresser" },
      { id: "item-7", name: "Brass floor lamp", group: "sell", icon: "lamp" },
      { id: "item-8", name: "Winter coats", group: "donate", icon: "coat" },
      { id: "item-9", name: "Kitchen pots", group: "donate", icon: "pots" },
      { id: "item-10", name: "Bookshelf", group: "donate", icon: "shelf" },
      { id: "item-11", name: "Worn mattress", group: "haul_away", icon: "bed" }, // demonstrates old-4 normalization
      { id: "item-12", name: "Broken patio chair", group: "throw_out", icon: "chair" },
      { id: "item-13", name: "Curtain rods", group: "leave_here", icon: "rod" },
    ],
    agreements_accepted: {
      recording: null,
      job: null,
    },
  };
}

function buildSteps(state) {
  const order = ["in_review", "price_ready", "approved", "crew_scheduled", "sale", "hauled", "done"];
  const idx = Math.max(0, order.indexOf(state.status));
  const defs = [
    {
      id: "in_review",
      title: "In review",
      done_text: "We checked your list.",
      now_text: "A person on our team is checking your list. We'll email you when your price is ready.",
      later_text: "We'll check your list.",
    },
    {
      id: "price_ready",
      title: "Price ready",
      done_text: "You reviewed your final price.",
      now_text: "Your price is ready. Please take a look.",
      later_text: "We'll share your final price once we check your list.",
    },
    {
      id: "approved",
      title: "Approved",
      done_text: "You approved " + state.final_price + " and " + state.work_date + ".",
      now_text: "You're all set. We're booking your crew.",
      later_text: "You're all set. We're booking your crew.",
    },
    {
      id: "crew_scheduled",
      title: "Crew scheduled",
      done_text: "Your crew arrived " + state.work_date + ".",
      now_text: "Your crew arrives " + state.work_date + ", " + state.arrival_window.replace(/^arriving\s+/i, "") + ".",
      later_text: "We'll show the arrival time once it's booked.",
    },
    {
      id: "sale",
      title: "Sale",
      done_text: "Your sale is complete.",
      now_text: "Your sale is underway.",
      later_text: "We'll share the sale date when it's set.",
    },
    {
      id: "hauled",
      title: "Hauled",
      done_text: "Everything else has been donated, recycled or hauled.",
      now_text: "Everything else is being donated, recycled or hauled.",
      later_text: "Everything else has been donated, recycled or hauled.",
    },
    {
      id: "done",
      title: "Done",
      done_text: "All clear. Your photos and receipts are ready.",
      now_text: "All clear. Your photos and receipts are ready.",
      later_text: "All clear. Your photos and receipts are ready.",
    },
  ];

  return defs.map((d, i) => {
    const stepState = i < idx ? "done" : i === idx ? "now" : "later";
    const label = stepState === "done" ? "Done" : stepState === "now" ? "Now" : "Later";
    const text = stepState === "done" ? d.done_text : stepState === "now" ? d.now_text : d.later_text;
    return { id: d.id, title: d.title, state: stepState, label, text };
  });
}

function buildStatusSummary(state) {
  if (state.status === "price_ready") {
    return {
      headline: "Your price is ready. Please take a look.",
      next_line:
        "Next: check your price and the proposed date, " +
        state.work_date.replace(", 2027", "") +
        ". Nothing is booked until you approve.",
      cta_label: "See my price",
      cta_view: "price",
      nothing_to_do: false,
    };
  }
  if (state.status === "approved") {
    return {
      headline: "You're all set. We're booking your crew.",
      next_line:
        "You approved " +
        state.final_price +
        " and " +
        state.work_date +
        ". We'll email you once your arrival time is confirmed.",
      cta_label: null,
      cta_view: null,
      nothing_to_do: true,
    };
  }
  return {
    headline: "A person on our team is checking your list.",
    next_line: "We'll email you when your price is ready.",
    cta_label: null,
    cta_view: null,
    nothing_to_do: true,
  };
}

// Builds the public-safe saved view stored in D1. Contains zero internal fields.
export function buildSavedView(state) {
  const normalizedItems = (state.items || []).map((it) => ({
    id: it.id,
    name: it.name,
    group: normalizeGroup(it.group),
    icon: it.icon || "box",
  }));

  const counts = { unsure: 0, move: 0, sell: 0, donate: 0, throw_out: 0, leave_here: 0 };
  for (const it of normalizedItems) counts[it.group] = (counts[it.group] || 0) + 1;

  return {
    schema: "clearanda-my/1",
    demo: state.job_id === SAMPLE_JOB_ID,
    job_id: state.job_id,
    first_name: state.first_name,
    customer_name: state.customer_name,
    space_label: state.space_label,
    property_short: state.property_short,
    property_address: state.property_address,
    status: state.status,
    list_submitted: !!state.list_submitted,
    status_summary: buildStatusSummary(state),
    steps: buildSteps(state),
    counts,
    total_items: normalizedItems.length,
    items: normalizedItems,
    note: state.note || "",
    estimate_range: state.estimate_range,
    final_price: state.final_price,
    price_lines: state.price_lines,
    work_date: state.work_date,
    arrival_window: state.arrival_window,
    services: state.services,
    agreements_accepted: {
      recording: state.agreements_accepted?.recording || null,
      job: state.agreements_accepted?.job || null,
    },
    agreements: {
      recording: getRecordingAgreement(),
      job: getJobAgreement(state),
    },
  };
}


let schemaReady = false;
async function ensureSchema(db) {
  if (schemaReady) return;
  const stmts = [
    "CREATE TABLE IF NOT EXISTS my_jobs (job_id TEXT PRIMARY KEY, customer_email TEXT NOT NULL, customer_name TEXT NOT NULL, first_name TEXT NOT NULL, status TEXT NOT NULL, state_json TEXT NOT NULL, view_json TEXT NOT NULL, updated_at INTEGER NOT NULL)",
    "CREATE TABLE IF NOT EXISTS my_magic_links (token_hash TEXT PRIMARY KEY, job_id TEXT NOT NULL, email TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL, used_at INTEGER)",
    "CREATE TABLE IF NOT EXISTS my_sessions (session_hash TEXT PRIMARY KEY, job_id TEXT NOT NULL, email TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL, revoked_at INTEGER, last_seen_at INTEGER NOT NULL)",
    "CREATE TABLE IF NOT EXISTS my_agreements (id INTEGER PRIMARY KEY AUTOINCREMENT, job_id TEXT NOT NULL, customer_email TEXT NOT NULL, agreement_type TEXT NOT NULL, agreement_version TEXT NOT NULL, accepted_at INTEGER NOT NULL, ip_address TEXT, user_agent TEXT)",
    "CREATE TABLE IF NOT EXISTS my_rate_limits (rate_key TEXT PRIMARY KEY, count INTEGER NOT NULL, reset_at INTEGER NOT NULL)",
    "CREATE TABLE IF NOT EXISTS my_activity_log (id INTEGER PRIMARY KEY AUTOINCREMENT, job_id TEXT NOT NULL, actor TEXT NOT NULL, action TEXT NOT NULL, detail TEXT, created_at INTEGER NOT NULL)",
  ];
  await db.batch(stmts.map((sql) => db.prepare(sql)));
  schemaReady = true;
}

export async function ensureSampleJob(db, allowedEmail) {
  await ensureSchema(db);
  const existing = await db.prepare("SELECT job_id FROM my_jobs WHERE job_id = ?").bind(SAMPLE_JOB_ID).first();
  if (existing) return;
  const state = createSampleJobState(allowedEmail);
  const view = buildSavedView(state);
  const now = Date.now();
  await db
    .prepare(
      "INSERT OR IGNORE INTO my_jobs (job_id, customer_email, customer_name, first_name, status, state_json, view_json, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    )
    .bind(
      state.job_id,
      state.customer_email,
      state.customer_name,
      state.first_name,
      state.status,
      JSON.stringify(state),
      JSON.stringify(view),
      now
    )
    .run();
}

export async function readSavedViewJson(db, jobId) {
  const row = await db.prepare("SELECT view_json FROM my_jobs WHERE job_id = ?").bind(jobId).first();
  return row ? row.view_json : null;
}

export async function saveJobState(db, state) {
  const view = buildSavedView(state);
  const viewJson = JSON.stringify(view);
  const now = Date.now();
  await db
    .prepare("UPDATE my_jobs SET status = ?, state_json = ?, view_json = ?, updated_at = ? WHERE job_id = ?")
    .bind(state.status, JSON.stringify(state), viewJson, now, state.job_id)
    .run();
  return view;
}
