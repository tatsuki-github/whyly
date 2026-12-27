import type { SampleProgressStatus } from '@/features/curriculum/domain/practice-filter';
import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';

export const EXAM_SCOPE_STORAGE_KEY = 'whyly_exam_scope_v1';
export const EXAM_DATE_STORAGE_KEY = 'whyly_exam_date_v1';
export const MAX_PINNED_UNITS = 60;
export const MAX_SHARED_SCOPE_UNITS = 15;
const UNIT_ID_PATTERN = /^[a-z0-9_]{1,80}$/;
const EXAM_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export type ExamCountdown =
  | { readonly kind: 'upcoming'; readonly daysLeft: number; readonly label: string }
  | { readonly kind: 'today'; readonly daysLeft: 0; readonly label: string }
  | { readonly kind: 'past'; readonly daysPast: number; readonly label: string };

export interface SharedExamScope {
  readonly unitIds: readonly string[];
  readonly examDate: string | null;
}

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

export function mergePinnedUnitIds(
  existing: readonly string[],
  incoming: readonly string[],
): readonly string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const id of [...existing, ...incoming]) {
    if (!UNIT_ID_PATTERN.test(id) || seen.has(id)) continue;
    seen.add(id);
    result.push(id);
    if (result.length >= MAX_PINNED_UNITS) break;
  }
  return result;
}

function parseYmdUtcMs(ymd: string): number | null {
  const match = EXAM_DATE_PATTERN.exec(ymd.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 2020 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }
  const utc = new Date(Date.UTC(year, month - 1, day));
  if (
    utc.getUTCFullYear() !== year ||
    utc.getUTCMonth() !== month - 1 ||
    utc.getUTCDate() !== day
  ) {
    return null;
  }
  return utc.getTime();
}

export function isValidExamDate(raw: string | null | undefined): raw is string {
  if (typeof raw !== 'string') return false;
  return parseYmdUtcMs(raw) !== null;
}

export function formatLocalYmd(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function computeExamCountdown(
  examDate: string | null | undefined,
  todayYmd: string = formatLocalYmd(),
): ExamCountdown | null {
  if (!examDate) return null;
  const targetMs = parseYmdUtcMs(examDate);
  const todayMs = parseYmdUtcMs(todayYmd);
  if (targetMs === null || todayMs === null) return null;
  const diffDays = Math.round((targetMs - todayMs) / 86_400_000);
  if (diffDays > 0) {
    return { kind: 'upcoming', daysLeft: diffDays, label: `あと ${diffDays} 日` };
  }
  if (diffDays === 0) {
    return { kind: 'today', daysLeft: 0, label: '今日がテスト日' };
  }
  return { kind: 'past', daysPast: Math.abs(diffDays), label: 'テストおつかれさま' };
}

export function loadExamDate(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(EXAM_DATE_STORAGE_KEY);
    return isValidExamDate(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function saveExamDate(examDate: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!examDate || !isValidExamDate(examDate)) {
      window.localStorage.removeItem(EXAM_DATE_STORAGE_KEY);
      return;
    }
    window.localStorage.setItem(EXAM_DATE_STORAGE_KEY, examDate);
  } catch {
    // Ignore storage quota or private-mode restrictions safely.
  }
}

function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function parseSharedScopeParams(
  params: Readonly<Record<string, string | string[] | undefined>>,
): SharedExamScope {
  const rawUnits = firstParam(params.units) ?? '';
  const seen = new Set<string>();
  const unitIds: string[] = [];
  for (const part of rawUnits.split(',')) {
    const trimmed = part.trim();
    if (!UNIT_ID_PATTERN.test(trimmed) || seen.has(trimmed)) continue;
    seen.add(trimmed);
    unitIds.push(trimmed);
    if (unitIds.length >= MAX_SHARED_SCOPE_UNITS) break;
  }
  const rawExam = firstParam(params.exam)?.trim();
  const examDate = isValidExamDate(rawExam) ? rawExam : null;
  return { unitIds, examDate };
}

export function buildExamScopeSharePath(
  unitIds: readonly string[],
  examDate?: string | null,
): string {
  const safeUnits = parseSharedScopeParams({ units: unitIds.join(',') }).unitIds;
  if (safeUnits.length === 0) return '/practice';
  const sp = new URLSearchParams({ units: safeUnits.join(',') });
  if (isValidExamDate(examDate)) {
    sp.set('exam', examDate);
  }
  return `/scope?${sp.toString()}`;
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
