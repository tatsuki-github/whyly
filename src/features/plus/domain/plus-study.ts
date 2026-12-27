import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import type { AnswerPath } from '@/features/explanation/domain/schema';

export interface WorksheetItemDto {
  readonly sampleId: string;
  readonly unitId: string;
  readonly unitTitle: string;
  readonly subjectId: string;
  readonly gradeLevel: number;
  readonly title: string;
  readonly problemText: string;
  readonly hintText: string;
  readonly answerPath: AnswerPath;
  readonly summary30s: string;
}

export interface MockTestQuestionPublic {
  readonly sampleId: string;
  readonly unitId: string;
  readonly unitTitle: string;
  readonly subjectId: string;
  readonly gradeLevel: number;
  readonly title: string;
  readonly problemText: string;
  readonly hintText: string;
}

export interface MockTestRevealItem {
  readonly sampleId: string;
  readonly unitId: string;
  readonly unitTitle: string;
  readonly summary30s: string;
  readonly answerPath: AnswerPath;
}

/**
 * Selects up to `limit` curated problems prioritized by:
 * 1) pinned exam-scope units AND review-needed units
 * 2) review-needed units
 * 3) pinned exam-scope units
 * 4) remaining catalog filtered by optional subject/grade
 * Spreading across distinct units first for balanced test preparation.
 */
export function selectStudySetProblems(params: {
  readonly samples: readonly SampleProblemRecord[];
  readonly pinnedUnitIds: readonly string[];
  readonly needsReviewSampleIds: ReadonlySet<string>;
  readonly subjectId?: string | null;
  readonly gradeLevel?: number | null;
  readonly limit: number;
}): readonly SampleProblemRecord[] {
  const pinnedSet = new Set(params.pinnedUnitIds);
  const maxItems = Math.max(1, params.limit);

  const scopedCatalog = params.samples.filter((s) => {
    if (params.subjectId && params.subjectId !== 'all' && s.subjectId !== params.subjectId) {
      return false;
    }
    if (params.gradeLevel && s.gradeLevel !== params.gradeLevel) {
      return false;
    }
    return true;
  });

  const pool = scopedCatalog.length > 0 ? scopedCatalog : params.samples;

  const ranked = pool
    .map((sample) => {
      const pinned = pinnedSet.has(sample.unitId);
      const review = params.needsReviewSampleIds.has(sample.id);
      const priority = pinned && review ? 1 : review ? 2 : pinned ? 3 : 4;
      return { sample, priority };
    })
    .sort((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority;
      return a.sample.displayOrder - b.sample.displayOrder;
    });

  const picked: SampleProblemRecord[] = [];
  const usedUnits = new Set<string>();
  const deferred: SampleProblemRecord[] = [];

  for (const { sample } of ranked) {
    if (picked.length >= maxItems) break;
    if (usedUnits.has(sample.unitId)) {
      deferred.push(sample);
      continue;
    }
    usedUnits.add(sample.unitId);
    picked.push(sample);
  }

  for (const sample of deferred) {
    if (picked.length >= maxItems) break;
    picked.push(sample);
  }

  return picked;
}

export function formatElapsedTimer(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
