import { SUBJECT_IDS, SUBJECT_META, type SubjectId } from '@/features/curriculum/domain/subjects';
import type {
  MextAspect,
  ProblemDifficulty,
  SampleProblemRecord,
} from '@/features/curriculum/repositories/unit-repository';

export type SubjectFilter = 'all' | SubjectId;
export type GradeFilter = 'all' | 7 | 8 | 9;
export type DomainCategoryFilter = string;
export type AspectFilter = 'all' | MextAspect;
export type SampleProgressStatus = 'needs_review' | 'in_progress' | 'completed';
export type ProgressFilter = 'all' | 'unstarted' | SampleProgressStatus;

export interface PracticeFilterState {
  readonly subject: SubjectFilter;
  readonly grade: GradeFilter;
  readonly category: DomainCategoryFilter;
  readonly aspect: AspectFilter;
  readonly progressFilter: ProgressFilter;
  readonly query: string;
}

export const DEFAULT_PRACTICE_FILTERS: PracticeFilterState = {
  subject: 'all',
  grade: 'all',
  category: 'all',
  aspect: 'all',
  progressFilter: 'all',
  query: '',
};

export const ASPECT_LABELS: Readonly<Record<MextAspect, string>> = {
  knowledge: '知識・技能',
  thinking: '思考・判断・表現',
};

export const DIFFICULTY_LABELS: Readonly<Record<ProblemDifficulty, string>> = {
  1: '基本',
  2: '標準',
  3: '応用',
};

export const ASPECT_FILTER_OPTIONS: readonly {
  readonly value: AspectFilter;
  readonly label: string;
}[] = [
  { value: 'all', label: '全観点' },
  { value: 'knowledge', label: '知識・技能' },
  { value: 'thinking', label: '思考・判断・表現' },
];

const ALL_DOMAIN_CATEGORIES: ReadonlySet<string> = new Set(
  SUBJECT_IDS.flatMap((id) => SUBJECT_META[id].domainCategories),
);

export const SUBJECT_FILTER_OPTIONS: readonly {
  readonly value: SubjectFilter;
  readonly label: string;
}[] = [
  { value: 'all', label: '全教科' },
  ...SUBJECT_IDS.map((id) => ({ value: id, label: SUBJECT_META[id].shortName })),
];

export const GRADE_FILTER_OPTIONS: readonly {
  readonly value: GradeFilter;
  readonly label: string;
}[] = [
  { value: 'all', label: 'すべて' },
  { value: 7, label: '中1' },
  { value: 8, label: '中2' },
  { value: 9, label: '中3' },
];

export const PROGRESS_FILTER_OPTIONS: readonly {
  readonly value: ProgressFilter;
  readonly label: string;
}[] = [
  { value: 'all', label: 'すべて' },
  { value: 'needs_review', label: '要復習' },
  { value: 'unstarted', label: '未挑戦' },
  { value: 'in_progress', label: '学習中' },
  { value: 'completed', label: 'クリア済' },
];

function firstParam(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export function resolveSampleProgressStatus(row: {
  readonly maxRevealedStep: number;
  readonly latestMiniTeacherLevel: 'mastered' | 'almost' | 'needs_review' | null;
  readonly twinSelfCheck: 'solved' | 'retry' | null;
}): SampleProgressStatus {
  if (row.twinSelfCheck === 'retry') return 'needs_review';
  if (row.twinSelfCheck === 'solved') return 'completed';
  if (row.latestMiniTeacherLevel === 'needs_review') return 'needs_review';
  if (row.latestMiniTeacherLevel === 'mastered' || row.maxRevealedStep >= 5) {
    return 'completed';
  }
  return 'in_progress';
}

export function parsePracticeSearchParams(
  params: Readonly<Record<string, string | string[] | undefined>>,
): PracticeFilterState {
  const rawSubject = firstParam(params.subject);
  const subject: SubjectFilter =
    rawSubject && (SUBJECT_IDS as readonly string[]).includes(rawSubject)
      ? (rawSubject as SubjectId)
      : 'all';

  const rawGrade = firstParam(params.grade);
  const grade: GradeFilter =
    rawGrade === '7' ? 7 : rawGrade === '8' ? 8 : rawGrade === '9' ? 9 : 'all';

  const rawCategory = firstParam(params.category)?.trim();
  const allowedCategories: ReadonlySet<string> =
    subject === 'all' ? ALL_DOMAIN_CATEGORIES : new Set(SUBJECT_META[subject].domainCategories);
  const category: DomainCategoryFilter =
    rawCategory && allowedCategories.has(rawCategory) ? rawCategory : 'all';

  const rawAspect = firstParam(params.aspect);
  const aspect: AspectFilter =
    rawAspect === 'knowledge' || rawAspect === 'thinking' ? rawAspect : 'all';

  const rawStatus = firstParam(params.status);
  const progressFilter: ProgressFilter =
    rawStatus === 'review' || rawStatus === 'needs_review'
      ? 'needs_review'
      : rawStatus === 'unstarted' || rawStatus === 'in_progress' || rawStatus === 'completed'
        ? rawStatus
        : 'all';

  const query = (firstParam(params.q) ?? '').trim().slice(0, 100);

  return { subject, grade, category, aspect, progressFilter, query };
}

export function buildPracticeSearchParams(state: PracticeFilterState): URLSearchParams {
  const qs = new URLSearchParams();
  if (state.subject !== 'all') qs.set('subject', state.subject);
  if (state.grade !== 'all') qs.set('grade', String(state.grade));
  if (state.category !== 'all') qs.set('category', state.category);
  if (state.aspect !== 'all') qs.set('aspect', state.aspect);
  if (state.progressFilter !== 'all') {
    qs.set('status', state.progressFilter === 'needs_review' ? 'review' : state.progressFilter);
  }
  const trimmedQuery = state.query.trim().slice(0, 100);
  if (trimmedQuery.length > 0) qs.set('q', trimmedQuery);
  return qs;
}

export function getCategoryOptionsForSubject(
  items: readonly SampleProblemRecord[],
  subject: SubjectFilter,
): readonly string[] {
  if (subject !== 'all') {
    return ['all', ...SUBJECT_META[subject].domainCategories];
  }
  const seen = new Set<string>();
  for (const item of items) {
    seen.add(item.domainCategory);
  }
  return ['all', ...seen];
}

/**
 * Units that span two grades under 2021 MEXT guidelines while preserving their
 * original DB unit_id / grade_level for URL & DAG stability.
 */
export const UNIT_ADDITIONAL_GRADE_LEVELS: Readonly<Record<string, readonly (7 | 8 | 9)[]>> = {
  sci_j1_pressure: [8],
  sci_j1_plants: [8],
};

export function matchesGradeFilter(
  item: Pick<SampleProblemRecord, 'unitId' | 'gradeLevel'>,
  grade: GradeFilter,
): boolean {
  if (grade === 'all') return true;
  if (item.gradeLevel === grade) return true;
  const extras = UNIT_ADDITIONAL_GRADE_LEVELS[item.unitId];
  return Boolean(extras?.includes(grade));
}

export function getDisplayGradeBadge(
  item: Pick<SampleProblemRecord, 'unitId' | 'gradeLevel'>,
): string {
  const base =
    item.gradeLevel >= 7 && item.gradeLevel <= 9
      ? `中${item.gradeLevel - 6}`
      : `${item.gradeLevel}`;
  const extras = UNIT_ADDITIONAL_GRADE_LEVELS[item.unitId];
  if (!extras || extras.length === 0) return base;
  return [base, ...extras.map((g) => `中${g - 6}`)].join('・');
}

export function filterPracticeProblems(
  items: readonly SampleProblemRecord[],
  grade: GradeFilter,
  category: DomainCategoryFilter,
  subject: SubjectFilter = 'all',
  query = '',
  progressFilter: ProgressFilter = 'all',
  progressBySampleId: Readonly<Record<string, SampleProgressStatus>> = {},
  aspectFilter: AspectFilter = 'all',
): readonly SampleProblemRecord[] {
  const normalizedQuery = query.trim().toLowerCase();

  return items.filter((item) => {
    if (subject !== 'all' && item.subjectId !== subject) return false;
    if (!matchesGradeFilter(item, grade)) return false;
    if (category !== 'all' && item.domainCategory !== category) return false;
    if (aspectFilter !== 'all' && item.mextAspect !== aspectFilter) return false;

    if (progressFilter !== 'all') {
      const status = progressBySampleId[item.id];
      if (progressFilter === 'unstarted' && status !== undefined) return false;
      if (progressFilter !== 'unstarted' && status !== progressFilter) return false;
    }

    if (normalizedQuery.length > 0) {
      const haystack =
        `${item.title} ${item.unitTitle} ${item.problemText} ${item.domainCategory}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }

    return true;
  });
}

export function countBySubject(
  items: readonly SampleProblemRecord[],
): Readonly<Record<SubjectFilter, number>> {
  const counts: Record<SubjectFilter, number> = {
    all: items.length,
    math: 0,
    english: 0,
    science: 0,
    social: 0,
    japanese: 0,
  };
  for (const item of items) {
    if (item.subjectId in counts) {
      counts[item.subjectId as SubjectId] += 1;
    }
  }
  return counts;
}

export function countByGrade(
  items: readonly SampleProblemRecord[],
): Readonly<Record<GradeFilter, number>> {
  let g7 = 0;
  let g8 = 0;
  let g9 = 0;
  for (const item of items) {
    if (matchesGradeFilter(item, 7)) g7 += 1;
    if (matchesGradeFilter(item, 8)) g8 += 1;
    if (matchesGradeFilter(item, 9)) g9 += 1;
  }
  return { all: items.length, 7: g7, 8: g8, 9: g9 };
}

export function countByAspect(
  items: readonly SampleProblemRecord[],
): Readonly<Record<AspectFilter, number>> {
  let knowledge = 0;
  let thinking = 0;
  for (const item of items) {
    if (item.mextAspect === 'knowledge') knowledge += 1;
    else thinking += 1;
  }
  return { all: items.length, knowledge, thinking };
}

export function countUniqueUnits(items: readonly SampleProblemRecord[]): number {
  return new Set(items.map((item) => item.unitId)).size;
}

export function countCompletedSamples(
  items: readonly SampleProblemRecord[],
  progressBySampleId: Readonly<Record<string, SampleProgressStatus>>,
): number {
  return items.reduce(
    (sum, item) => (progressBySampleId[item.id] === 'completed' ? sum + 1 : sum),
    0,
  );
}

export function countNeedsReviewSamples(
  items: readonly SampleProblemRecord[],
  progressBySampleId: Readonly<Record<string, SampleProgressStatus>>,
): number {
  return items.reduce(
    (sum, item) => (progressBySampleId[item.id] === 'needs_review' ? sum + 1 : sum),
    0,
  );
}
