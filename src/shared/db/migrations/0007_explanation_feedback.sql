-- Expand-only migration: 1-tap explanation quality feedback & issue reports (zero PII)
CREATE TABLE IF NOT EXISTS explanation_feedback (
  session_id TEXT PRIMARY KEY NOT NULL REFERENCES learning_sessions(id) ON DELETE CASCADE,
  learner_id TEXT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  subject_id TEXT NOT NULL REFERENCES subjects(id),
  unit_id TEXT NOT NULL REFERENCES units(id),
  sample_problem_id TEXT REFERENCES sample_problems(id),
  source TEXT NOT NULL CHECK (source IN ('cache', 'ai')),
  model_name TEXT NOT NULL,
  rating TEXT NOT NULL CHECK (rating IN ('helpful', 'unclear', 'issue')),
  reason_tag TEXT CHECK (
    reason_tag IS NULL OR reason_tag IN ('hard_to_understand', 'spoiler', 'factual_error', 'diagram_issue', 'other')
  ),
  comment_masked TEXT,
  has_potential_pii INTEGER NOT NULL DEFAULT 0 CHECK (has_potential_pii IN (0, 1)),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_explanation_feedback_created_at
  ON explanation_feedback(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_explanation_feedback_rating_sample
  ON explanation_feedback(rating, sample_problem_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_explanation_feedback_unit_rating
  ON explanation_feedback(unit_id, rating, created_at DESC);
