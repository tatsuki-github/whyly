import { clampSummaryWindowDays } from '@/features/billing/domain/entitlements';
import {
  type LookaheadAlertItem,
  selectLookaheadAlerts,
} from '@/features/summary/domain/lookahead';
import {
  WEEKLY_PRIVACY_GUARANTEE,
  type WeeklyStumbleUnit,
  type WeeklySummaryPayload,
  buildHomeEncouragementTips,
  getWeeklyWindow,
} from '@/features/summary/domain/weekly-summary';

/**
 * Queries ONLY aggregated counts and unit titles for the requested window (7 days for free; 7/30/90 for plus).
 * Physically never reads raw problem_text, learner_attempt_text, or explanation_text.
 */
export async function getWeeklySummary(
  d1: D1Database,
  learnerId: string,
  now = new Date(),
  requestedDays?: unknown,
): Promise<WeeklySummaryPayload> {
  const learnerRow = await d1
    .prepare('SELECT plan_tier AS planTier FROM learners WHERE id = ?1')
    .bind(learnerId)
    .first<{ planTier: 'free' | 'plus' }>();
  const planTier = learnerRow?.planTier === 'plus' ? 'plus' : 'free';
  const windowDays = clampSummaryWindowDays(requestedDays, planTier);
  const { windowStartIso, windowEndIso } = getWeeklyWindow(now, windowDays);

  const [sessionCountRow, miniTeacherRow, twinSolvedRow, stumbleRows] = await Promise.all([
    d1
      .prepare(
        `SELECT COUNT(*) AS count
         FROM learning_sessions
         WHERE learner_id = ?1 AND created_at >= ?2`,
      )
      .bind(learnerId, windowStartIso)
      .first<{ count: number }>(),
    d1
      .prepare(
        `SELECT
           COUNT(DISTINCT session_id) AS explainedCount,
           COUNT(DISTINCT CASE WHEN understanding_level = 'mastered' THEN session_id END) AS masteredCount
         FROM mini_teacher_attempts
         WHERE learner_id = ?1 AND created_at >= ?2`,
      )
      .bind(learnerId, windowStartIso)
      .first<{ explainedCount: number; masteredCount: number }>(),
    d1
      .prepare(
        `SELECT COUNT(*) AS count
         FROM twin_challenges
         WHERE learner_id = ?1 AND self_check = 'solved' AND updated_at >= ?2`,
      )
      .bind(learnerId, windowStartIso)
      .first<{ count: number }>(),
    d1
      .prepare(
        `SELECT
           u.id AS unitId,
           u.title AS unitTitle,
           u.grade_level AS gradeLevel,
           u.domain_category AS domainCategory,
           COUNT(*) AS count,
           SUM(sl.resolved) AS resolvedCount
         FROM stumble_logs sl
         INNER JOIN units u ON u.id = sl.root_cause_unit_id
         WHERE sl.learner_id = ?1 AND sl.created_at >= ?2
         GROUP BY u.id
         ORDER BY count DESC, u.grade_level ASC
         LIMIT 3`,
      )
      .bind(learnerId, windowStartIso)
      .all<WeeklyStumbleUnit>(),
  ]);

  const topStumbleUnits = stumbleRows.results ?? [];
  let lookaheadCandidates: LookaheadAlertItem[] = [];
  if (topStumbleUnits.length > 0) {
    const placeholders = topStumbleUnits.map((_, i) => `?${i + 1}`).join(', ');
    const lookaheadRes = await d1
      .prepare(
        `SELECT
           src.id AS sourceUnitId,
           src.title AS sourceUnitTitle,
           src.subject_id AS sourceSubjectId,
           dst.id AS nextUnitId,
           dst.title AS nextUnitTitle,
           dst.subject_id AS nextSubjectId,
           dst.grade_level AS nextGradeLevel,
           up.reason_template AS reasonTemplate
         FROM unit_prerequisites up
         INNER JOIN units src ON src.id = up.prerequisite_unit_id
         INNER JOIN units dst ON dst.id = up.unit_id
         WHERE up.prerequisite_unit_id IN (${placeholders})
         LIMIT 20`,
      )
      .bind(...topStumbleUnits.map((u) => u.unitId))
      .all<Omit<LookaheadAlertItem, 'isCrossSubject'>>();

    lookaheadCandidates = (lookaheadRes.results ?? []).map((row) => ({
      ...row,
      isCrossSubject: row.sourceSubjectId !== row.nextSubjectId,
    }));
  }
  const pickedLookahead = selectLookaheadAlerts(lookaheadCandidates, 3);

  const metrics = {
    weeklySessionCount: sessionCountRow?.count ?? 0,
    explainedCount: miniTeacherRow?.explainedCount ?? 0,
    masteredCount: miniTeacherRow?.masteredCount ?? 0,
    twinSolvedCount: twinSolvedRow?.count ?? 0,
    topStumbleUnits,
  };

  return {
    windowStartIso,
    windowEndIso,
    windowDays,
    planTier,
    ...metrics,
    homeTips: buildHomeEncouragementTips(metrics, windowDays),
    lookaheadAlerts: planTier === 'plus' ? pickedLookahead : [],
    lookaheadLockedCount: planTier === 'plus' ? 0 : pickedLookahead.length,
    privacyGuarantee: WEEKLY_PRIVACY_GUARANTEE,
  };
}
