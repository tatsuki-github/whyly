-- Expand & Contract additive migration: MEXT 2-aspect classification and difficulty on sample_problems
ALTER TABLE sample_problems
  ADD COLUMN mext_aspect TEXT NOT NULL DEFAULT 'thinking'
  CHECK (mext_aspect IN ('knowledge', 'thinking'));

ALTER TABLE sample_problems
  ADD COLUMN difficulty INTEGER NOT NULL DEFAULT 2
  CHECK (difficulty IN (1, 2, 3));

CREATE INDEX IF NOT EXISTS idx_sample_problems_unit_aspect
  ON sample_problems (unit_id, mext_aspect, difficulty);
