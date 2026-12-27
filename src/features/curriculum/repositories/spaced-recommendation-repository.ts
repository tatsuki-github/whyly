import type { UnitLearningNav } from '@/features/curriculum/domain/dag';
import { resolveSampleProgressStatus } from '@/features/curriculum/domain/practice-filter';
import {
  type SpacedHistoryEntry,
  type SpacedRecommendationItem,
  pickSpacedRecommendations,
} from '@/features/curriculum/domain/spaced-learning';
import { listActiveSampleProblems } from '@/features/curriculum/repositories/unit-repository';
import type { WhylyDb } from '@/shared/db/client';

/**
 * Fetches latest per-sample progress and last-studied timestamp for spaced repetition scheduling.
 * Scoped strictly by learner_id.
 */
export async function getLearnerSpacedHistoryEntries(
  d1: D1Database,
  learnerId: string,
): Promise<readonly SpacedHistoryEntry[]> {
  const res = await d1
    .prepare(
      `WITH ranked AS (
         SELECT
           s.id,
           s.sample_problem_id AS sampleProblemId,
           s.max_revealed_step AS maxRevealedStep,
           s.updated_at AS lastStudiedAt,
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
       SELECT
         sampleProblemId,
         lastStudiedAt,
         maxRevealedStep,
         latestMiniTeacherLevel,
         twinSelfCheck
       FROM ranked
       WHERE rn = 1
       LIMIT 200`,
    )
    .bind(learnerId)
    .all<{
      sampleProblemId: string;
      lastStudiedAt: string;
      maxRevealedStep: number;
      latestMiniTeacherLevel: 'mastered' | 'almost' | 'needs_review' | null;
      twinSelfCheck: 'solved' | 'retry' | null;
    }>();

  return (res.results ?? []).map((row) => ({
    sampleProblemId: row.sampleProblemId,
    lastStudiedAt: row.lastStudiedAt,
    status: resolveSampleProgressStatus({
      maxRevealedStep: row.maxRevealedStep,
      latestMiniTeacherLevel: row.latestMiniTeacherLevel,
      twinSelfCheck: row.twinSelfCheck,
    }),
  }));
}

export async function getSpacedRecommendationsForProblem(params: {
  readonly d1: D1Database;
  readonly db: WhylyDb;
  readonly learnerId: string | null;
  readonly currentSampleId: string | null;
  readonly currentUnitId: string;
  readonly currentSubjectId: string;
  readonly currentGradeLevel: number;
  readonly currentAspect?: 'knowledge' | 'thinking';
  readonly unitNav?: UnitLearningNav;
  readonly limit?: number;
}): Promise<readonly SpacedRecommendationItem[]> {
  const [allSamples, historyEntries] = await Promise.all([
    listActiveSampleProblems(params.db),
    params.learnerId
      ? getLearnerSpacedHistoryEntries(params.d1, params.learnerId)
      : Promise.resolve([]),
  ]);

  return pickSpacedRecommendations({
    allSamples,
    currentSampleId: params.currentSampleId,
    currentUnitId: params.currentUnitId,
    currentSubjectId: params.currentSubjectId,
    currentGradeLevel: params.currentGradeLevel,
    currentAspect: params.currentAspect,
    unitNav: params.unitNav,
    historyEntries,
    limit: params.limit ?? 3,
  });
}
