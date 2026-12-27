import type { SampleProgressStatus } from '@/features/curriculum/domain/practice-filter';
import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';

export const EXAM_SCOPE_STORAGE_KEY = 'whyly_exam_scope_v1';
export const MAX_PINNED_UNITS = 60;
const UNIT_ID_PATTERN = /^[a-z0-9_]{1,80}$/;

export type DailyReviewReason =
  | 'exam_review'
  | 'needs_review'
  | 'exam_in_progress'
  | 'in_progress'
  | 'exam_unstarted';

export interface DailyReviewItem {
  readonly sample: SampleProblemRecord;
  readonly reason: DailyReviewReason;
}

export const DAILY_REVIEW_REASON_META: Readonly<
  Record<DailyReviewReason, { readonly label: string; readonly className: string }>
> = {
  exam_review: {
    label: 'テスト範囲・要復習',
    className: 'bg-vermilion-50 text-vermilion-700 border border-vermilion-600/25',
  },
  needs_review: {
    label: '要復習',
    className: 'bg-vermilion-50 text-vermilion-700',
  },
  exam_in_progress: {
    label: 'テスト範囲・学習中',
    className: 'bg-hint-50 text-hint-700 border border-hint-600/25',
  },
  in_progress: {
    label: '学習中',
    className: 'bg-hint-50 text-hint-700',
  },
  exam_unstarted: {
    label: 'テスト範囲',
    className: 'bg-brand-50 text-brand-700',
  },
};

export function parsePinnedUnitIds(raw: string | null): readonly string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const result: string[] = [];
    for (const item of parsed) {
      if (typeof item !== 'string' || !UNIT_ID_PATTERN.test(item)) continue;
      if (seen.has(item)) continue;
      seen.add(item);
      result.push(item);
      if (result.length >= MAX_PINNED_UNITS) break;
    }
    return result;
  } catch {
    return [];
  }
}

export function loadPinnedUnitIds(): readonly string[] {
  if (typeof window === 'undefined') return [];
  try {
    return parsePinnedUnitIds(window.localStorage.getItem(EXAM_SCOPE_STORAGE_KEY));
  } catch {
    return [];
  }
}

export function savePinnedUnitIds(ids: readonly string[]): void {
  if (typeof window === 'undefined') return;
  try {
    const safeIds = parsePinnedUnitIds(JSON.stringify(ids));
    window.localStorage.setItem(EXAM_SCOPE_STORAGE_KEY, JSON.stringify(safeIds));
  } catch {
    // Ignore storage quota or private-mode restrictions safely.
  }
}

export function togglePinnedUnit(ids: readonly string[], unitId: string): readonly string[] {
  if (!UNIT_ID_PATTERN.test(unitId)) return ids;
  if (ids.includes(unitId)) {
    return ids.filter((id) => id !== unitId);
  }
  if (ids.length >= MAX_PINNED_UNITS) {
    return ids;
  }
  return [...ids, unitId];
}

function getReviewPriority(
  status: SampleProgressStatus | undefined,
  isPinned: boolean,
): { readonly rank: number; readonly reason: DailyReviewReason } | null {
  if (status === 'needs_review' && isPinned) return { rank: 1, reason: 'exam_review' };
  if (status === 'needs_review') return { rank: 2, reason: 'needs_review' };
  if (status === 'in_progress' && isPinned) return { rank: 3, reason: 'exam_in_progress' };
  if (status === 'in_progress') return { rank: 4, reason: 'in_progress' };
  if (status === undefined && isPinned) return { rank: 5, reason: 'exam_unstarted' };
  return null;
}

export function pickDailyReviewQueue(
  items: readonly SampleProblemRecord[],
  progressBySampleId: Readonly<Record<string, SampleProgressStatus>>,
  pinnedUnitIds: readonly string[],
  limit = 3,
): readonly DailyReviewItem[] {
  const maxItems = Math.max(1, limit);
  const pinnedSet = new Set(pinnedUnitIds);
  const candidates: Array<{
    sample: SampleProblemRecord;
    rank: number;
    reason: DailyReviewReason;
  }> = [];

  for (const sample of items) {
    const match = getReviewPriority(progressBySampleId[sample.id], pinnedSet.has(sample.unitId));
    if (!match) continue;
    candidates.push({ sample, rank: match.rank, reason: match.reason });
  }

  candidates.sort((a, b) => {
    if (a.rank !== b.rank) return a.rank - b.rank;
    return a.sample.displayOrder - b.sample.displayOrder;
  });

  const picked: DailyReviewItem[] = [];
  const usedUnits = new Set<string>();
  const deferred: typeof candidates = [];

  for (const candidate of candidates) {
    if (picked.length >= maxItems) break;
    if (usedUnits.has(candidate.sample.unitId)) {
      deferred.push(candidate);
      continue;
    }
    usedUnits.add(candidate.sample.unitId);
    picked.push({ sample: candidate.sample, reason: candidate.reason });
  }

  for (const candidate of deferred) {
    if (picked.length >= maxItems) break;
    picked.push({ sample: candidate.sample, reason: candidate.reason });
  }

  return picked;
}
