import { getLearnerPlanTier } from '@/features/billing/repositories/billing-repository';
import { parsePinnedUnitIds } from '@/features/curriculum/domain/exam-scope';
import { listActiveSampleProblems } from '@/features/curriculum/repositories/unit-repository';
import { getLearnerSampleProgressMap } from '@/features/history/repositories/history-repository';
import {
  type MockTestQuestionPublic,
  type MockTestRevealItem,
  type WorksheetItemDto,
  selectStudySetProblems,
} from '@/features/plus/domain/plus-study';
import { CURATED_TWINS_BY_SAMPLE_ID } from '@/features/twin-challenge/data/curated-twins';
import { findGuestLearnerIdReadOnly } from '@/shared/auth/resolve-learner';
import type { WhylyDb } from '@/shared/db/client';
import { learnerExamScopes, units } from '@/shared/db/schema';
import { eq, inArray } from 'drizzle-orm';

export interface PlusStudyContext {
  readonly planTier: 'free' | 'plus';
  readonly pinnedUnitIds: readonly string[];
  readonly needsReviewSampleIds: ReadonlySet<string>;
}

export async function loadPlusStudyContext(params: {
  readonly cookieHeader: string | null;
  readonly d1: D1Database;
  readonly db: WhylyDb;
}): Promise<PlusStudyContext> {
  const learnerId = await findGuestLearnerIdReadOnly(params.cookieHeader, params.db);
  if (!learnerId) {
    return { planTier: 'free', pinnedUnitIds: [], needsReviewSampleIds: new Set() };
  }

  const [planTier, scopeRow, progressMap] = await Promise.all([
    getLearnerPlanTier(params.db, learnerId),
    params.db
      .select({ unitIdsJson: learnerExamScopes.unitIdsJson })
      .from(learnerExamScopes)
      .where(eq(learnerExamScopes.learnerId, learnerId))
      .get(),
    getLearnerSampleProgressMap(params.d1, learnerId),
  ]);

  const needsReviewSampleIds = new Set(
    Object.entries(progressMap)
      .filter(([, status]) => status === 'needs_review')
      .map(([sampleId]) => sampleId),
  );

  return {
    planTier,
    pinnedUnitIds: parsePinnedUnitIds(scopeRow?.unitIdsJson ?? null),
    needsReviewSampleIds,
  };
}

export async function buildStudyItemsFromTwins(params: {
  readonly db: WhylyDb;
  readonly context: PlusStudyContext;
  readonly explicitUnitIds?: readonly string[];
  readonly subjectId?: string | null;
  readonly gradeLevel?: number | null;
  readonly limit: number;
}): Promise<{
  readonly items: readonly WorksheetItemDto[];
  readonly totalAvailable: number;
}> {
  const samples = await listActiveSampleProblems(params.db);
  const pinned =
    params.explicitUnitIds && params.explicitUnitIds.length > 0
      ? params.explicitUnitIds
      : params.context.pinnedUnitIds;

  const selected = selectStudySetProblems({
    samples,
    pinnedUnitIds: pinned,
    needsReviewSampleIds: params.context.needsReviewSampleIds,
    subjectId: params.subjectId,
    gradeLevel: params.gradeLevel,
    limit: params.limit,
  });

  const unitIds = Array.from(new Set(selected.map((s) => s.unitId)));
  const unitRows =
    unitIds.length > 0
      ? await params.db
          .select({ id: units.id, summary30s: units.summary30s })
          .from(units)
          .where(inArray(units.id, unitIds))
          .all()
      : [];
  const summaryByUnit = new Map(unitRows.map((u) => [u.id, u.summary30s]));

  const items: WorksheetItemDto[] = [];
  for (const sample of selected) {
    const twin = CURATED_TWINS_BY_SAMPLE_ID[sample.id];
    if (!twin) continue;
    items.push({
      sampleId: sample.id,
      unitId: sample.unitId,
      unitTitle: sample.unitTitle,
      subjectId: sample.subjectId,
      gradeLevel: sample.gradeLevel,
      title: sample.title,
      problemText: twin.problemText,
      hintText: twin.hintText,
      answerPath: twin.answerPath,
      summary30s: summaryByUnit.get(sample.unitId) ?? '',
    });
  }

  return { items, totalAvailable: items.length };
}

export function toPublicMockQuestion(item: WorksheetItemDto): MockTestQuestionPublic {
  return {
    sampleId: item.sampleId,
    unitId: item.unitId,
    unitTitle: item.unitTitle,
    subjectId: item.subjectId,
    gradeLevel: item.gradeLevel,
    title: item.title,
    problemText: item.problemText,
    hintText: item.hintText,
  };
}

export async function revealMockTestAnswers(params: {
  readonly db: WhylyDb;
  readonly sampleIds: readonly string[];
}): Promise<readonly MockTestRevealItem[]> {
  const samples = await listActiveSampleProblems(params.db);
  const sampleById = new Map(samples.map((s) => [s.id, s]));
  const picked = params.sampleIds
    .map((id) => sampleById.get(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const unitIds = Array.from(new Set(picked.map((s) => s.unitId)));
  const unitRows =
    unitIds.length > 0
      ? await params.db
          .select({ id: units.id, summary30s: units.summary30s })
          .from(units)
          .where(inArray(units.id, unitIds))
          .all()
      : [];
  const summaryByUnit = new Map(unitRows.map((u) => [u.id, u.summary30s]));

  const results: MockTestRevealItem[] = [];
  for (const sample of picked) {
    const twin = CURATED_TWINS_BY_SAMPLE_ID[sample.id];
    if (!twin) continue;
    results.push({
      sampleId: sample.id,
      unitId: sample.unitId,
      unitTitle: sample.unitTitle,
      summary30s: summaryByUnit.get(sample.unitId) ?? '',
      answerPath: twin.answerPath,
    });
  }
  return results;
}
