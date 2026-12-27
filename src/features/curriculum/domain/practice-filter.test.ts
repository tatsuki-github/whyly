import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { describe, expect, it } from 'vitest';
import {
  buildPracticeSearchParams,
  countByAspect,
  countByGrade,
  countBySubject,
  countCompletedSamples,
  countNeedsReviewSamples,
  countUniqueUnits,
  filterPracticeProblems,
  getCategoryOptionsForSubject,
  getDisplayGradeBadge,
  matchesGradeFilter,
  parsePracticeSearchParams,
  resolveSampleProgressStatus,
} from './practice-filter';

const MOCK_ITEMS: readonly SampleProblemRecord[] = [
  {
    id: 'p1',
    subjectId: 'math',
    unitId: 'j1_linear_equations',
    unitTitle: '一次方程式と移項',
    gradeLevel: 7,
    domainCategory: '数と式',
    title: '中1方程式',
    problemText: '2x + 3 = 11',
    defaultStuckType: 'stuck_midway',
    sampleAttemptText: null,
    mextAspect: 'knowledge',
    difficulty: 1,
    displayOrder: 1,
  },
  {
    id: 'p2',
    subjectId: 'english',
    unitId: 'eng_j2_gerund',
    unitTitle: '動名詞',
    gradeLevel: 8,
    domainCategory: '文法',
    title: 'enjoy',
    problemText: 'I enjoy reading.',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: null,
    mextAspect: 'thinking',
    difficulty: 2,
    displayOrder: 2,
  },
  {
    id: 'p3',
    subjectId: 'social',
    unitId: 'soc_j2_meiji_restoration',
    unitTitle: '明治維新',
    gradeLevel: 8,
    domainCategory: '歴史',
    title: '廃藩置県',
    problemText: '廃藩置県の目的',
    defaultStuckType: 'dont_understand_problem',
    sampleAttemptText: null,
    mextAspect: 'thinking',
    difficulty: 3,
    displayOrder: 3,
  },
  {
    id: 'p4',
    subjectId: 'math',
    unitId: 'j1_linear_equations',
    unitTitle: '一次方程式と移項',
    gradeLevel: 7,
    domainCategory: '数と式',
    title: '中1方程式・応用',
    problemText: '2(x - 1) = 6',
    defaultStuckType: 'unconvinced_by_answer',
    sampleAttemptText: null,
    mextAspect: 'thinking',
    difficulty: 3,
    displayOrder: 4,
  },
];

describe('filterPracticeProblems', () => {
  it('returns all items when subject, grade, and category are all', () => {
    expect(filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'all')).toHaveLength(4);
  });

  it('filters by subject, grade, and category together', () => {
    expect(filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'english').map((i) => i.id)).toEqual([
      'p2',
    ]);
    expect(filterPracticeProblems(MOCK_ITEMS, 8, '歴史', 'social').map((i) => i.id)).toEqual([
      'p3',
    ]);
    expect(filterPracticeProblems(MOCK_ITEMS, 7, '歴史', 'social')).toEqual([]);
  });

  it('counts items per subject, grade level, aspect, and unique units', () => {
    expect(countBySubject(MOCK_ITEMS)).toEqual({
      all: 4,
      math: 2,
      english: 1,
      science: 0,
      social: 1,
      japanese: 0,
    });
    expect(countByGrade(MOCK_ITEMS)).toEqual({ all: 4, 7: 2, 8: 2, 9: 0 });
    expect(countByAspect(MOCK_ITEMS)).toEqual({ all: 4, knowledge: 1, thinking: 3 });
    expect(countUniqueUnits(MOCK_ITEMS)).toBe(3);
  });

  it('filters by MEXT aspect (knowledge / thinking)', () => {
    expect(
      filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'all', '', 'all', {}, 'knowledge').map(
        (i) => i.id,
      ),
    ).toEqual(['p1']);
    expect(
      filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'math', '', 'all', {}, 'thinking').map(
        (i) => i.id,
      ),
    ).toEqual(['p4']);
  });

  it('returns dynamic category options for selected subject', () => {
    expect(getCategoryOptionsForSubject(MOCK_ITEMS, 'english')).toEqual([
      'all',
      '文法',
      '読解・表現',
    ]);
    expect(getCategoryOptionsForSubject(MOCK_ITEMS, 'social')).toEqual([
      'all',
      '地理',
      '歴史',
      '公民',
    ]);
  });

  it('matches trimmed case-insensitive keyword queries across title, unitTitle, problemText, and domainCategory', () => {
    expect(
      filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'all', '  ENJOY  ').map((i) => i.id),
    ).toEqual(['p2']);
    expect(
      filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'all', '移項').map((i) => i.id),
    ).toEqual(['p1', 'p4']);
    expect(
      filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'all', '歴史').map((i) => i.id),
    ).toEqual(['p3']);
    expect(filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'all', '   ')).toHaveLength(4);
    expect(filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'all', '存在しない語')).toEqual([]);
  });

  it('filters by learner progress status (all / unstarted / needs_review / in_progress / completed)', () => {
    const progress: Readonly<Record<string, 'needs_review' | 'in_progress' | 'completed'>> = {
      p1: 'completed',
      p2: 'in_progress',
      p3: 'needs_review',
    };
    expect(
      filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'all', '', 'unstarted', progress).map(
        (i) => i.id,
      ),
    ).toEqual(['p4']);
    expect(
      filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'all', '', 'needs_review', progress).map(
        (i) => i.id,
      ),
    ).toEqual(['p3']);
    expect(
      filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'all', '', 'completed', progress).map(
        (i) => i.id,
      ),
    ).toEqual(['p1']);
    expect(
      filterPracticeProblems(MOCK_ITEMS, 'all', 'all', 'all', '', 'in_progress', progress).map(
        (i) => i.id,
      ),
    ).toEqual(['p2']);
    expect(countCompletedSamples(MOCK_ITEMS, progress)).toBe(1);
    expect(countNeedsReviewSamples(MOCK_ITEMS, progress)).toBe(1);
  });

  it('resolves progress status giving twin retry and mini-teacher needs_review precedence over step 5', () => {
    expect(
      resolveSampleProgressStatus({
        maxRevealedStep: 5,
        latestMiniTeacherLevel: 'mastered',
        twinSelfCheck: 'retry',
      }),
    ).toBe('needs_review');
    expect(
      resolveSampleProgressStatus({
        maxRevealedStep: 5,
        latestMiniTeacherLevel: 'needs_review',
        twinSelfCheck: null,
      }),
    ).toBe('needs_review');
    expect(
      resolveSampleProgressStatus({
        maxRevealedStep: 5,
        latestMiniTeacherLevel: 'needs_review',
        twinSelfCheck: 'solved',
      }),
    ).toBe('completed');
    expect(
      resolveSampleProgressStatus({
        maxRevealedStep: 5,
        latestMiniTeacherLevel: null,
        twinSelfCheck: null,
      }),
    ).toBe('completed');
    expect(
      resolveSampleProgressStatus({
        maxRevealedStep: 3,
        latestMiniTeacherLevel: null,
        twinSelfCheck: null,
      }),
    ).toBe('in_progress');
  });

  it('parses and serializes /practice URL search params safely with defaults omitted', () => {
    const parsed = parsePracticeSearchParams({
      subject: 'english',
      grade: '8',
      category: '文法',
      aspect: 'knowledge',
      status: 'review',
      q: '  不定詞  ',
    });
    expect(parsed).toEqual({
      subject: 'english',
      grade: 8,
      category: '文法',
      aspect: 'knowledge',
      progressFilter: 'needs_review',
      query: '不定詞',
    });

    const qs = buildPracticeSearchParams(parsed);
    expect(qs.toString()).toBe(
      'subject=english&grade=8&category=%E6%96%87%E6%B3%95&aspect=knowledge&status=review&q=%E4%B8%8D%E5%AE%9A%E8%A9%9E',
    );

    // Invalid params and mismatched category fall back cleanly
    expect(
      parsePracticeSearchParams({
        subject: 'invalid',
        grade: '99',
        category: '存在しない',
        aspect: 'bogus',
        status: 'bad',
      }),
    ).toEqual({
      subject: 'all',
      grade: 'all',
      category: 'all',
      aspect: 'all',
      progressFilter: 'all',
      query: '',
    });
    expect(
      parsePracticeSearchParams({
        subject: 'english',
        category: '歴史',
      }).category,
    ).toBe('all');
    expect(
      buildPracticeSearchParams({
        subject: 'all',
        grade: 'all',
        category: 'all',
        aspect: 'all',
        progressFilter: 'all',
        query: '   ',
      }).toString(),
    ).toBe('');
    expect(parsePracticeSearchParams({ status: 'needs_review' }).progressFilter).toBe(
      'needs_review',
    );
  });

  it('surfaces cross-grade science units (圧力・植物) under both 中1 and 中2 without mutating gradeLevel', () => {
    const pressure: SampleProblemRecord = {
      id: 'sci_pressure_kb',
      subjectId: 'science',
      unitId: 'sci_j1_pressure',
      unitTitle: '圧力と大気圧',
      gradeLevel: 7,
      domainCategory: '物理',
      title: '圧力',
      problemText: '100N / 2m^2',
      defaultStuckType: 'stuck_midway',
      sampleAttemptText: null,
      mextAspect: 'knowledge',
      difficulty: 1,
      displayOrder: 1,
    };
    const plants: SampleProblemRecord = {
      id: 'sci_plants_kb',
      subjectId: 'science',
      unitId: 'sci_j1_plants',
      unitTitle: '植物のつくり・光合成と呼吸',
      gradeLevel: 7,
      domainCategory: '生物',
      title: '光合成',
      problemText: '葉のつくり',
      defaultStuckType: 'dont_understand_problem',
      sampleAttemptText: null,
      mextAspect: 'knowledge',
      difficulty: 1,
      displayOrder: 2,
    };
    const density: SampleProblemRecord = {
      id: 'sci_density_kb',
      subjectId: 'science',
      unitId: 'sci_j1_density',
      unitTitle: '密度',
      gradeLevel: 7,
      domainCategory: '化学',
      title: '密度',
      problemText: '質量 / 体積',
      defaultStuckType: 'stuck_midway',
      sampleAttemptText: null,
      mextAspect: 'knowledge',
      difficulty: 1,
      displayOrder: 3,
    };
    const crossGradeItems: readonly SampleProblemRecord[] = [pressure, plants, density];

    expect(matchesGradeFilter(pressure, 7)).toBe(true);
    expect(matchesGradeFilter(pressure, 8)).toBe(true);
    expect(matchesGradeFilter(pressure, 9)).toBe(false);
    expect(matchesGradeFilter(density, 8)).toBe(false);

    expect(getDisplayGradeBadge(pressure)).toBe('中1・中2');
    expect(getDisplayGradeBadge(plants)).toBe('中1・中2');
    expect(getDisplayGradeBadge(density)).toBe('中1');

    expect(filterPracticeProblems(crossGradeItems, 8, 'all', 'science').map((i) => i.id)).toEqual([
      'sci_pressure_kb',
      'sci_plants_kb',
    ]);
    expect(countByGrade(crossGradeItems)).toEqual({ all: 3, 7: 3, 8: 2, 9: 0 });
  });
});
