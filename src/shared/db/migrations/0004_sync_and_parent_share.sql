-- Additive migration: zero-PII device sync codes, multi-device guest tokens,
-- revocable expiring parent summary share links, and synced exam scope pins.

CREATE TABLE IF NOT EXISTS learner_sync_codes (
  learner_id TEXT PRIMARY KEY REFERENCES learners(id) ON DELETE CASCADE,
  code_hash TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  last_used_at TEXT
);

CREATE TABLE IF NOT EXISTS learner_device_tokens (
  token_hash TEXT PRIMARY KEY,
  learner_id TEXT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  last_active_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_learner_device_tokens_learner
  ON learner_device_tokens (learner_id);

CREATE TABLE IF NOT EXISTS parent_share_links (
  id TEXT PRIMARY KEY,
  learner_id TEXT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TEXT NOT NULL,
  revoked_at TEXT,
  view_count INTEGER NOT NULL DEFAULT 0 CHECK (view_count >= 0),
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_parent_share_links_learner_created
  ON parent_share_links (learner_id, created_at DESC);

CREATE TABLE IF NOT EXISTS learner_exam_scopes (
  learner_id TEXT PRIMARY KEY REFERENCES learners(id) ON DELETE CASCADE,
  unit_ids_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
