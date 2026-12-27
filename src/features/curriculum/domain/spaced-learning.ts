import type { UnitLearningNav } from '@/features/curriculum/domain/dag';
import type { SampleProgressStatus } from '@/features/curriculum/domain/practice-filter';
import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';

export interface SpacedHistoryEntry {
  readonly sampleProblemId: string;
  readonly lastStudiedAt: string;
  readonly status: SampleProgressStatus;
}

export type SpacedRecommendationReason =
  | 'needs_review'
  | 'spaced_1d'
  | 'spaced_3d'
  | 'spaced_7d'
  | 'spaced_14d'
  | 'interleaved'
  | 'cross_subject'
  | 'aspect_transfer';

export interface SpacedRecommendationItem {
  readonly sample: Pick<
    SampleProblemRecord,
    | 'id'
    | 'subjectId'
    | 'unitId'
    | 'unitTitle'
    | 'gradeLevel'
    | 'title'
    | 'mextAspect'
    | 'difficulty'
  >;
  readonly reason: SpacedRecommendationReason;
  readonly daysAgo: number | null;
  readonly reasonLabel: string;
  readonly reasonNote: string;
  readonly badgeClassName: string;
}

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

export function classifySpacedReviewInterval(
  lastStudiedIso: string,
  now: Date = new Date(),
): {
  readonly kind: 'spaced_1d' | 'spaced_3d' | 'spaced_7d' | 'spaced_14d';
  readonly daysAgo: number;
} | null {
  const studiedMs = Date.parse(lastStudiedIso);
  if (!Number.isFinite(studiedMs)) return null;
  const elapsedMs = now.getTime() - studiedMs;
  if (elapsedMs < 20 * HOUR_MS) return null;
  const daysAgo = Math.max(1, Math.floor(elapsedMs / DAY_MS));
  if (daysAgo >= 14) return { kind: 'spaced_14d', daysAgo };
  if (daysAgo >= 7) return { kind: 'spaced_7d', daysAgo };
  if (daysAgo >= 3) return { kind: 'spaced_3d', daysAgo };
  return { kind: 'spaced_1d', daysAgo };
}

function buildMeta(
  reason: SpacedRecommendationReason,
  daysAgo: number | null,
): Pick<SpacedRecommendationItem, 'reasonLabel' | 'reasonNote' | 'badgeClassName'> {
  switch (reason) {
    case 'needs_review':
      return {
        reasonLabel: '要復習・すぐ解き直し',
        reasonNote: 'もう一度だけ確認すると記憶が一気に戻りやすい1問',
        badgeClassName: 'bg-vermilion-50 text-vermilion-700 border border-vermilion-600/25',
      };
    case 'spaced_14d':
      return {
        reasonLabel: `${daysAgo ?? 14}日ぶりの復習`,
        reasonNote: '忘れかけのタイミング。思い出す練習で長期記憶へ',
        badgeClassName: 'bg-brand-50 text-brand-700 border border-brand-200',
      };
    case 'spaced_7d':
      return {
        reasonLabel: `${daysAgo ?? 7}日ぶりの復習`,
        reasonNote: '1週間前後の復習タイミングにぴったりの1問',
        badgeClassName: 'bg-brand-50 text-brand-700 border border-brand-200',
      };
    case 'spaced_3d':
      return {
        reasonLabel: `${daysAgo ?? 3}日ぶりの復習`,
        reasonNote: '3日おきの確認で「わかったつもり」を防げる1問',
        badgeClassName: 'bg-brand-50 text-brand-700 border border-brand-200',
      };
    case 'spaced_1d':
      return {
        reasonLabel: '1日ぶりの復習',
        reasonNote: '翌日の軽い思い出しがテスト前の負担を減らします',
        badgeClassName: 'bg-brand-50 text-brand-700 border border-brand-200',
      };
    case 'interleaved':
      return {
        reasonLabel: '別単元と混ぜる',
        reasonNote: '違う単元をはさむと「解き方の見極め力」が伸びます',
        badgeClassName: 'bg-insight-50 text-insight-700 border border-insight-600/25',
      };
    case 'cross_subject':
      return {
        reasonLabel: '教科横断でつなぐ',
        reasonNote: '別の教科の知識とつなげて忘れにくくする1問',
        badgeClassName: 'bg-hint-50 text-hint-700 border border-hint-600/25',
      };
    case 'aspect_transfer':
      return {
        reasonLabel: '別角度で確認',
        reasonNote: '同じ単元を「基本／応用」の違う角度で確かめる1問',
        badgeClassName: 'bg-surface-muted text-ink-secondary border border-border-subtle',
      };
  }
}

function toItem(
  sample: SampleProblemRecord,
  reason: SpacedRecommendationReason,
  daysAgo: number | null,
): SpacedRecommendationItem {
  return {
    sample: {
      id: sample.id,
      subjectId: sample.subjectId,
      unitId: sample.unitId,
      unitTitle: sample.unitTitle,
      gradeLevel: sample.gradeLevel,
      title: sample.title,
      mextAspect: sample.mextAspect,
      difficulty: sample.difficulty,
    },
    reason,
    daysAgo,
    ...buildMeta(reason, daysAgo),
  };
}

/**
 * Picks up to `limit` (default 3) next-recommended problems using spaced repetition
 * and interleaved practice principles:
 *   1) Review slot: learner's needs_review or elapsed spaced-review window (1d/3d/7d/14d+)
 *      -> fallback: same unit, opposite aspect/difficulty for transfer
 *   2) Interleaving slot: different unit in the same subject & nearby grade
 *   3) Connection slot: DAG cross-subject (or connected) unit -> fallback: other subject
 * Excludes currentSampleId and avoids repeating units whenever possible.
 */
export function pickSpacedRecommendations(params: {
  readonly allSamples: readonly SampleProblemRecord[];
  readonly currentSampleId: string | null;
  readonly currentUnitId: string;
  readonly currentSubjectId: string;
  readonly currentGradeLevel: number;
  readonly currentAspect?: 'knowledge' | 'thinking';
  readonly unitNav?: UnitLearningNav;
  readonly historyEntries?: readonly SpacedHistoryEntry[];
  readonly now?: Date;
  readonly limit?: number;
}): readonly SpacedRecommendationItem[] {
  const maxItems = Math.max(1, params.limit ?? 3);
  const now = params.now ?? new Date();
  const sampleById = new Map(params.allSamples.map((s) => [s.id, s]));
  const usedSampleIds = new Set<string>();
  const usedUnitIds = new Set<string>();
  if (params.currentSampleId) usedSampleIds.add(params.currentSampleId);

  const picked: SpacedRecommendationItem[] = [];
  const tryPush = (
    sample: SampleProblemRecord | undefined,
    reason: SpacedRecommendationReason,
    daysAgo: number | null,
    allowSameUnit = false,
  ): boolean => {
    if (!sample || picked.length >= maxItems) return false;
    if (usedSampleIds.has(sample.id)) return false;
    if (!allowSameUnit && usedUnitIds.has(sample.unitId)) return false;
    usedSampleIds.add(sample.id);
    usedUnitIds.add(sample.unitId);
    picked.push(toItem(sample, reason, daysAgo));
    return true;
  };

  // --- Slot 1: Spaced review or needs_review from caller's own history ---
  const history = params.historyEntries ?? [];
  const reviewCandidates = history
    .filter((h) => h.sampleProblemId !== params.currentSampleId)
    .map((h) => {
      const sample = sampleById.get(h.sampleProblemId);
      if (!sample) return null;
      if (h.status === 'needs_review') {
        return { sample, reason: 'needs_review' as const, daysAgo: null, priority: 1 };
      }
      const due = classifySpacedReviewInterval(h.lastStudiedAt, now);
      if (!due) return null;
      return { sample, reason: due.kind, daysAgo: due.daysAgo, priority: 2 };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority;
      // Prefer closest-subject match on ties, then longer elapsed gap (stronger spacing)
      const aSameSubj = a.sample.subjectId === params.currentSubjectId ? 0 : 1;
      const bSameSubj = b.sample.subjectId === params.currentSubjectId ? 0 : 1;
      if (aSameSubj !== bSameSubj) return aSameSubj - bSameSubj;
      return (b.daysAgo ?? 0) - (a.daysAgo ?? 0);
    });

  if (reviewCandidates[0]) {
    tryPush(reviewCandidates[0].sample, reviewCandidates[0].reason, reviewCandidates[0].daysAgo);
  } else {
    // Fallback for new/cookieless learners: opposite aspect within the same unit for deeper transfer
    const sameUnit = params.allSamples.filter(
      (s) => s.unitId === params.currentUnitId && !usedSampleIds.has(s.id),
    );
    const oppositeAspect = params.currentAspect
      ? sameUnit.find((s) => s.mextAspect !== params.currentAspect)
      : undefined;
    tryPush(oppositeAspect ?? sameUnit[0], 'aspect_transfer', null, true);
  }

  // --- Slot 2: Interleaved practice (different unit, same subject, nearest grade) ---
  const interleavedPool = params.allSamples
    .filter(
      (s) =>
        s.subjectId === params.currentSubjectId &&
        s.unitId !== params.currentUnitId &&
        !usedSampleIds.has(s.id) &&
        !usedUnitIds.has(s.unitId),
    )
    .sort((a, b) => {
      const aDist = Math.abs(a.gradeLevel - params.currentGradeLevel);
      const bDist = Math.abs(b.gradeLevel - params.currentGradeLevel);
      if (aDist !== bDist) return aDist - bDist;
      // Deterministic spread away from current unit so neighboring units interleave nicely
      return a.displayOrder - b.displayOrder;
    });
  // Pick a non-adjacent entry if available to keep interleaving genuinely varied
  const currentIdx = params.allSamples.findIndex((s) => s.id === params.currentSampleId);
  const offsetPick =
    interleavedPool.length >= 4 && currentIdx >= 0
      ? interleavedPool[(currentIdx + 3) % interleavedPool.length]
      : interleavedPool[0];
  tryPush(offsetPick, 'interleaved', null);

  // --- Slot 3: Cross-subject / DAG connection (or another subject fallback) ---
  const navPool = [
    ...(params.unitNav?.nextProblems ?? []),
    ...(params.unitNav?.backProblems ?? []),
  ];
  const crossNav = navPool.find(
    (n) => n.isCrossSubject && !usedSampleIds.has(n.sampleProblemId) && !usedUnitIds.has(n.unitId),
  );
  if (crossNav) {
    tryPush(sampleById.get(crossNav.sampleProblemId), 'cross_subject', null);
  } else {
    const anyCrossSubject = params.allSamples.find(
      (s) =>
        s.subjectId !== params.currentSubjectId &&
        Math.abs(s.gradeLevel - params.currentGradeLevel) <= 1 &&
        !usedSampleIds.has(s.id) &&
        !usedUnitIds.has(s.unitId),
    );
    const anyNav = navPool.find(
      (n) => !usedSampleIds.has(n.sampleProblemId) && !usedUnitIds.has(n.unitId),
    );
    if (anyCrossSubject) {
      tryPush(anyCrossSubject, 'cross_subject', null);
    } else if (anyNav) {
      tryPush(sampleById.get(anyNav.sampleProblemId), 'interleaved', null);
    }
  }

  // Final top-up if fewer than `maxItems` matched
  if (picked.length < maxItems) {
    for (const candidate of params.allSamples) {
      if (picked.length >= maxItems) break;
      tryPush(candidate, 'interleaved', null);
    }
  }

  return picked;
}
