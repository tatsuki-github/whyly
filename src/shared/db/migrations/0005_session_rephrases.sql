-- Additive migration: per-session cached 1-tap explanation rephrasings (no-chat deep dive)
CREATE TABLE IF NOT EXISTS session_rephrases (
  session_id TEXT NOT NULL REFERENCES learning_sessions(id) ON DELETE CASCADE,
  mode TEXT NOT NULL CHECK (mode IN ('another_analogy', 'shorter', 'one_step_hint')),
  learner_id TEXT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  payload_json TEXT NOT NULL,
  model_name TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (session_id, mode)
);

CREATE INDEX IF NOT EXISTS idx_session_rephrases_learner
  ON session_rephrases (learner_id, created_at DESC);
