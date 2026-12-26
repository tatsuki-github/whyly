-- Additive migration for post-mini-teacher twin challenge problems
CREATE TABLE IF NOT EXISTS twin_challenges (
  id             TEXT PRIMARY KEY,
  session_id     TEXT NOT NULL UNIQUE REFERENCES learning_sessions(id) ON DELETE CASCADE,
  learner_id     TEXT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  unit_id        TEXT NOT NULL REFERENCES units(id),
  problem_text   TEXT NOT NULL CHECK (length(problem_text) BETWEEN 2 AND 600),
  hint_text      TEXT NOT NULL CHECK (length(hint_text) BETWEEN 1 AND 300),
  answer_payload TEXT NOT NULL,
  revealed       INTEGER NOT NULL DEFAULT 0 CHECK (revealed IN (0, 1)),
  self_check     TEXT CHECK (self_check IS NULL OR self_check IN ('solved', 'retry')),
  source         TEXT NOT NULL CHECK (source IN ('curated', 'llm')),
  model_name     TEXT NOT NULL,
  created_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX IF NOT EXISTS idx_twin_challenges_learner
  ON twin_challenges (learner_id, created_at DESC);
