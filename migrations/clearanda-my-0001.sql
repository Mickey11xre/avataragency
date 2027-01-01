-- Clearanda "Check my job" D1 schema (prototype step 2)
-- Isolated to Clearanda customer account tables only.

CREATE TABLE IF NOT EXISTS my_jobs (
  job_id TEXT PRIMARY KEY,
  customer_email TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  first_name TEXT NOT NULL,
  status TEXT NOT NULL,
  state_json TEXT NOT NULL,
  view_json TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_my_jobs_email ON my_jobs(customer_email);

CREATE TABLE IF NOT EXISTS my_magic_links (
  token_hash TEXT PRIMARY KEY,
  job_id TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  used_at INTEGER
);

CREATE INDEX IF NOT EXISTS idx_my_magic_links_job ON my_magic_links(job_id);

CREATE TABLE IF NOT EXISTS my_sessions (
  session_hash TEXT PRIMARY KEY,
  job_id TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  revoked_at INTEGER,
  last_seen_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_my_sessions_job ON my_sessions(job_id);

CREATE TABLE IF NOT EXISTS my_agreements (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  job_id TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  agreement_type TEXT NOT NULL,
  agreement_version TEXT NOT NULL,
  accepted_at INTEGER NOT NULL,
  ip_address TEXT,
  user_agent TEXT
);

CREATE INDEX IF NOT EXISTS idx_my_agreements_job ON my_agreements(job_id, agreement_type);

CREATE TABLE IF NOT EXISTS my_rate_limits (
  rate_key TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  reset_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS my_activity_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  job_id TEXT NOT NULL,
  actor TEXT NOT NULL,
  action TEXT NOT NULL,
  detail TEXT,
  created_at INTEGER NOT NULL
);
