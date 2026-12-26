-- Whyly MVP Initial Schema (Cloudflare D1 / SQLite)
-- Mirrors docs/mvp-plan.md with strict FK, CHECK, and composite index constraints.

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS subjects (
  id            TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS units (
  id                 TEXT PRIMARY KEY,
  subject_id         TEXT NOT NULL REFERENCES subjects(id),
  grade_level        INTEGER NOT NULL CHECK (grade_level BETWEEN 4 AND 9),
  domain_category    TEXT NOT NULL,
  title              TEXT NOT NULL,
  summary_30s        TEXT NOT NULL,
  key_formula_tex    TEXT,
  curriculum_version TEXT NOT NULL DEFAULT 'mext-2017'
);
CREATE INDEX IF NOT EXISTS idx_units_subject_grade
  ON units (subject_id, grade_level, id);

CREATE TABLE IF NOT EXISTS unit_prerequisites (
  unit_id              TEXT NOT NULL REFERENCES units(id) ON DELETE CASCADE,
  prerequisite_unit_id TEXT NOT NULL REFERENCES units(id) ON DELETE CASCADE,
  strength             INTEGER NOT NULL CHECK (strength BETWEEN 1 AND 3),
  reason_template      TEXT NOT NULL,
  PRIMARY KEY (unit_id, prerequisite_unit_id),
  CHECK (unit_id <> prerequisite_unit_id)
);
CREATE INDEX IF NOT EXISTS idx_unit_prereqs_reverse
  ON unit_prerequisites (prerequisite_unit_id);

CREATE TABLE IF NOT EXISTS learners (
  id                   TEXT PRIMARY KEY,
  kind                 TEXT NOT NULL CHECK (kind IN ('guest', 'registered')),
  anonymous_token_hash TEXT UNIQUE,
  auth_user_id         TEXT UNIQUE,
  grade_hint           INTEGER CHECK (grade_hint IS NULL OR grade_hint BETWEEN 7 AND 9),
  plan_tier            TEXT NOT NULL DEFAULT 'free' CHECK (plan_tier IN ('free', 'plus')),
  created_at           TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  last_active_at       TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS sample_problems (
  id                    TEXT PRIMARY KEY,
  subject_id            TEXT NOT NULL REFERENCES subjects(id),
  unit_id               TEXT NOT NULL REFERENCES units(id),
  title                 TEXT NOT NULL,
  problem_text          TEXT NOT NULL,
  default_stuck_type    TEXT NOT NULL CHECK (default_stuck_type IN (
                          'dont_understand_problem', 'stuck_midway', 'unconvinced_by_answer'
                        )),
  sample_attempt_text   TEXT,
  precomputed_cache_key TEXT,
  display_order         INTEGER NOT NULL DEFAULT 0,
  is_active             INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1))
);
CREATE INDEX IF NOT EXISTS idx_sample_problems_active_order
  ON sample_problems (is_active, subject_id, display_order);

CREATE TABLE IF NOT EXISTS explanation_cache (
  cache_key          TEXT PRIMARY KEY,
  subject_id         TEXT NOT NULL REFERENCES subjects(id),
  identified_unit_id TEXT NOT NULL REFERENCES units(id),
  prompt_version     TEXT NOT NULL,
  model_name         TEXT NOT NULL,
  payload_json       TEXT NOT NULL,
  hit_count          INTEGER NOT NULL DEFAULT 0 CHECK (hit_count >= 0),
  created_at         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  expires_at         TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_explanation_cache_expires
  ON explanation_cache (expires_at);

CREATE TABLE IF NOT EXISTS learning_sessions (
  id                      TEXT PRIMARY KEY,
  learner_id              TEXT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  subject_id              TEXT NOT NULL REFERENCES subjects(id),
  sample_problem_id       TEXT REFERENCES sample_problems(id),
  input_mode              TEXT NOT NULL CHECK (input_mode IN ('text', 'image_ocr', 'sample')),
  problem_text            TEXT NOT NULL CHECK (length(problem_text) BETWEEN 1 AND 2000),
  stuck_type              TEXT NOT NULL CHECK (stuck_type IN (
                            'dont_understand_problem', 'stuck_midway', 'unconvinced_by_answer'
                          )),
  learner_attempt_text    TEXT CHECK (learner_attempt_text IS NULL OR length(learner_attempt_text) <= 1000),
  identified_unit_id      TEXT NOT NULL REFERENCES units(id),
  explanation_payload     TEXT NOT NULL,
  answer_path_payload     TEXT NOT NULL,
  max_revealed_step       INTEGER NOT NULL DEFAULT 1 CHECK (max_revealed_step BETWEEN 1 AND 5),
  preferred_style         TEXT CHECK (preferred_style IS NULL OR preferred_style IN ('analogy', 'visual', 'textbook')),
  revealed_answer_path    INTEGER NOT NULL DEFAULT 0 CHECK (revealed_answer_path IN (0, 1)),
  prompt_version          TEXT NOT NULL,
  model_name              TEXT NOT NULL,
  cache_hit               INTEGER NOT NULL DEFAULT 0 CHECK (cache_hit IN (0, 1)),
  latency_ms              INTEGER NOT NULL CHECK (latency_ms >= 0),
  estimated_cost_microusd INTEGER NOT NULL DEFAULT 0 CHECK (estimated_cost_microusd >= 0),
  created_at              TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at              TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX IF NOT EXISTS idx_sessions_learner_created
  ON learning_sessions (learner_id, created_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS idx_sessions_unit
  ON learning_sessions (identified_unit_id);

CREATE TABLE IF NOT EXISTS mini_teacher_attempts (
  id                  TEXT PRIMARY KEY,
  session_id          TEXT NOT NULL REFERENCES learning_sessions(id) ON DELETE CASCADE,
  learner_id          TEXT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  explanation_text    TEXT NOT NULL CHECK (length(explanation_text) BETWEEN 1 AND 500),
  understanding_level TEXT NOT NULL CHECK (understanding_level IN ('mastered', 'almost', 'needs_review')),
  feedback_json       TEXT NOT NULL,
  created_at          TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX IF NOT EXISTS idx_mini_teacher_session
  ON mini_teacher_attempts (session_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_mini_teacher_learner
  ON mini_teacher_attempts (learner_id, created_at DESC);

CREATE TABLE IF NOT EXISTS stumble_logs (
  id                 TEXT PRIMARY KEY,
  learner_id         TEXT NOT NULL REFERENCES learners(id) ON DELETE CASCADE,
  session_id         TEXT NOT NULL REFERENCES learning_sessions(id) ON DELETE CASCADE,
  current_unit_id    TEXT NOT NULL REFERENCES units(id),
  root_cause_unit_id TEXT NOT NULL REFERENCES units(id),
  stuck_type         TEXT NOT NULL CHECK (stuck_type IN (
                       'dont_understand_problem', 'stuck_midway', 'unconvinced_by_answer'
                     )),
  resolved           INTEGER NOT NULL DEFAULT 0 CHECK (resolved IN (0, 1)),
  created_at         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX IF NOT EXISTS idx_stumble_learner_root
  ON stumble_logs (learner_id, root_cause_unit_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_stumble_session
  ON stumble_logs (session_id);

CREATE TABLE IF NOT EXISTS rate_limit_buckets (
  bucket_key    TEXT PRIMARY KEY,
  request_count INTEGER NOT NULL DEFAULT 0 CHECK (request_count >= 0),
  window_end    TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_rate_limit_window
  ON rate_limit_buckets (window_end);
