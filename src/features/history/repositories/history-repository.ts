import {
  type SampleProgressStatus,
  resolveSampleProgressStatus,
} from '@/features/curriculum/domain/practice-filter';
import type { SubjectId } from '@/features/curriculum/domain/subjects';

export interface SessionHistoryItem {
  readonly id: string;
  readonly problemText: string;
  readonly unitId: string;
  readonly unitTitle: string;
  readonly subjectId: SubjectId;
  readonly gradeLevel: number;
  readonly stuckType: 'dont_understand_problem' | 'stuck_midway' | 'unconvinced_by_answer';
  readonly inputMode: 'text' | 'image_ocr' | 'sample';
  readonly maxRevealedStep: number;
  readonly revealedAnswerPath: boolean;
  readonly latestUnderstanding: 'mastered' | 'almost' | 'needs_review' | null;
  readonly createdAt: string;
}

export interface StumbleTrendItem {
  readonly unitId: string;
  readonly unitTitle: string;
  readonly subjectId: SubjectId;
  readonly gradeLevel: number;
  readonly summary30s: string;
  readonly keyFormulaTex: string | null;
  readonly count: number;
  readonly resolvedCount: number;
}

export async function listLearnerSessionHistory(params: {
  readonly d1: D1Database;
  readonly learnerId: string;
  readonly limit?: number;
  readonly cursorCreatedAt?: string;
}): Promise<{
  readonly items: readonly SessionHistoryItem[];
  readonly nextCursor: string | null;
}> {
  const safeLimit = Math.min(Math.max(params.limit ?? 20, 1), 50);
  const fetchLimit = safeLimit + 1;

  const query = params.cursorCreatedAt
    ? params.d1
        .prepare(
          `SELECT
             s.id,
             s.problem_text AS problemText,
             s.identified_unit_id AS unitId,
             u.title AS unitTitle,
             u.subject_id AS subjectId,
             u.grade_level AS gradeLevel,
             s.stuck_type AS stuckType,
             s.input_mode AS inputMode,
             s.max_revealed_step AS maxRevealedStep,
             s.revealed_answer_path AS revealedAnswerPath,
             (
               SELECT m.understanding_level
               FROM mini_teacher_attempts m
               WHERE m.session_id = s.id AND m.learner_id = s.learner_id
               ORDER BY m.created_at DESC
               LIMIT 1
             ) AS latestUnderstanding,
             s.created_at AS createdAt
           FROM learning_sessions s
           INNER JOIN units u ON u.id = s.identified_unit_id
           WHERE s.learner_id = ?1 AND s.created_at < ?2
           ORDER BY s.created_at DESC, s.id DESC
           LIMIT ?3`,
        )
        .bind(params.learnerId, params.cursorCreatedAt, fetchLimit)
    : params.d1
        .prepare(
          `SELECT
             s.id,
             s.problem_text AS problemText,
             s.identified_unit_id AS unitId,
             u.title AS unitTitle,
             u.subject_id AS subjectId,
             u.grade_level AS gradeLevel,
             s.stuck_type AS stuckType,
             s.input_mode AS inputMode,
             s.max_revealed_step AS maxRevealedStep,
             s.revealed_answer_path AS revealedAnswerPath,
             (
               SELECT m.understanding_level
               FROM mini_teacher_attempts m
               WHERE m.session_id = s.id AND m.learner_id = s.learner_id
               ORDER BY m.created_at DESC
               LIMIT 1
             ) AS latestUnderstanding,
             s.created_at AS createdAt
           FROM learning_sessions s
           INNER JOIN units u ON u.id = s.identified_unit_id
           WHERE s.learner_id = ?1
           ORDER BY s.created_at DESC, s.id DESC
           LIMIT ?2`,
        )
        .bind(params.learnerId, fetchLimit);

  const res = await query.all<
    Omit<SessionHistoryItem, 'revealedAnswerPath'> & { revealedAnswerPath: number }
  >();
  const rows = res.results ?? [];
  const hasMore = rows.length > safeLimit;
  const sliced = hasMore ? rows.slice(0, safeLimit) : rows;
  const items: SessionHistoryItem[] = sliced.map((r) => ({
    ...r,
    revealedAnswerPath: r.revealedAnswerPath === 1,
  }));

  return {
    items,
    nextCursor: hasMore ? (sliced[sliced.length - 1]?.createdAt ?? null) : null,
  };
}

export async function getLearnerStumbleTrends(
  d1: D1Database,
  learnerId: string,
): Promise<readonly StumbleTrendItem[]> {
  const res = await d1
    .prepare(
      `SELECT
         u.id AS unitId,
         u.title AS unitTitle,
         u.subject_id AS subjectId,
         u.grade_level AS gradeLevel,
         u.summary_30s AS summary30s,
         u.key_formula_tex AS keyFormulaTex,
         COUNT(*) AS count,
         SUM(sl.resolved) AS resolvedCount
       FROM stumble_logs sl
       INNER JOIN units u ON u.id = sl.root_cause_unit_id
       WHERE sl.learner_id = ?1
       GROUP BY u.id
       ORDER BY count DESC, u.grade_level ASC
       LIMIT 3`,
    )
    .bind(learnerId)
    .all<StumbleTrendItem>();

  return res.results ?? [];
}

/**
 * Returns latest per-sample mastery progress for the given guest learner.
 * Uses the newest session per sample_problem_id so twin "retry" and mini-teacher
 * "needs_review" surface accurately instead of being shadowed by max_revealed_step >= 5.
 */
export async function getLearnerSampleProgressMap(
  d1: D1Database,
  learnerId: string,
): Promise<Readonly<Record<string, SampleProgressStatus>>> {
  const res = await d1
    .prepare(
      `WITH ranked AS (
         SELECT
           s.id,
           s.sample_problem_id AS sampleProblemId,
           s.max_revealed_step AS maxRevealedStep,
           (
             SELECT m.understanding_level
             FROM mini_teacher_attempts m
             WHERE m.session_id = s.id AND m.learner_id = s.learner_id
             ORDER BY m.created_at DESC
             LIMIT 1
           ) AS latestMiniTeacherLevel,
           (
             SELECT tc.self_check
             FROM twin_challenges tc
             WHERE tc.session_id = s.id AND tc.learner_id = s.learner_id
             LIMIT 1
           ) AS twinSelfCheck,
           ROW_NUMBER() OVER (
             PARTITION BY s.sample_problem_id
             ORDER BY s.created_at DESC, s.id DESC
           ) AS rn
         FROM learning_sessions s
         WHERE s.learner_id = ?1 AND s.sample_problem_id IS NOT NULL
       )
       SELECT sampleProblemId, maxRevealedStep, latestMiniTeacherLevel, twinSelfCheck
       FROM ranked
       WHERE rn = 1`,
    )
    .bind(learnerId)
    .all<{
      sampleProblemId: string;
      maxRevealedStep: number;
      latestMiniTeacherLevel: 'mastered' | 'almost' | 'needs_review' | null;
      twinSelfCheck: 'solved' | 'retry' | null;
    }>();

  const progress: Record<string, SampleProgressStatus> = {};
  for (const row of res.results ?? []) {
    progress[row.sampleProblemId] = resolveSampleProgressStatus(row);
  }
  return progress;
}
