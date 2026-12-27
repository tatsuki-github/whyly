import { describe, expect, it } from 'vitest';
import { UNITS_SEED, UNIT_PREREQUISITES_SEED } from '../data/units.seed';
import {
  type LinkedUnitProblem,
  formatGradeLabel,
  selectLinkedUnitProblems,
  sortPrerequisiteTraces,
  validatePrerequisiteDag,
} from './dag';

describe('validatePrerequisiteDag', () => {
  it('verifies the real curriculum seed has zero cycles and valid unit references', () => {
    const result = validatePrerequisiteDag(UNITS_SEED, UNIT_PREREQUISITES_SEED);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
  });

  it('detects cycles in prerequisite edges', () => {
    const units = [
      {
        id: 'a',
        subjectId: 'math' as const,
        gradeLevel: 7 as const,
        domainCategory: '数と式' as const,
        title: 'A',
        summary30s: 'A',
        keyFormulaTex: null,
      },
      {
        id: 'b',
        subjectId: 'math' as const,
        gradeLevel: 7 as const,
        domainCategory: '数と式' as const,
        title: 'B',
        summary30s: 'B',
        keyFormulaTex: null,
      },
    ];
    const edges = [
      { unitId: 'a', prerequisiteUnitId: 'b', strength: 3 as const, reasonTemplate: 'r' },
      { unitId: 'b', prerequisiteUnitId: 'a', strength: 3 as const, reasonTemplate: 'r' },
    ];
    const result = validatePrerequisiteDag(units, edges);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('Cycle detected'))).toBe(true);
  });

  it('detects unknown unit IDs and self-loops', () => {
    const units = [
      {
        id: 'a',
        subjectId: 'math' as const,
        gradeLevel: 7 as const,
        domainCategory: '数と式' as const,
        title: 'A',
        summary30s: 'A',
        keyFormulaTex: null,
      },
    ];
    const edges = [
      { unitId: 'a', prerequisiteUnitId: 'a', strength: 1 as const, reasonTemplate: 'r' },
      { unitId: 'a', prerequisiteUnitId: 'missing', strength: 1 as const, reasonTemplate: 'r' },
    ];
    const result = validatePrerequisiteDag(units, edges);
    expect(result.valid).toBe(false);
    expect(result.errors).toHaveLength(2);
  });
});

describe('sortPrerequisiteTraces & formatGradeLabel', () => {
  it('sorts by depth asc, strength desc, gradeLevel asc without mutating input', () => {
    const input = [
      {
        id: 'd2',
        gradeLevel: 5,
        title: 'D2',
        summary30s: '',
        keyFormulaTex: null,
        depth: 2,
        strength: 3,
        reasonTemplate: '',
      },
      {
        id: 'd1_weak',
        gradeLevel: 5,
        title: 'D1W',
        summary30s: '',
        keyFormulaTex: null,
        depth: 1,
        strength: 2,
        reasonTemplate: '',
      },
      {
        id: 'd1_strong',
        gradeLevel: 7,
        title: 'D1S',
        summary30s: '',
        keyFormulaTex: null,
        depth: 1,
        strength: 3,
        reasonTemplate: '',
      },
    ];
    const sorted = sortPrerequisiteTraces(input);
    expect(sorted.map((i) => i.id)).toEqual(['d1_strong', 'd1_weak', 'd2']);
    expect(input[0]?.id).toBe('d2');
  });

  it('includes valid grade-monotonic cross-subject edges with zero duplicates', () => {
    const unitMap = new Map(UNITS_SEED.map((u) => [u.id, u]));
    const edgeKeys = new Set<string>();
    const crossEdges = [];

    for (const edge of UNIT_PREREQUISITES_SEED) {
      const key = `${edge.unitId}->${edge.prerequisiteUnitId}`;
      expect(edgeKeys.has(key)).toBe(false);
      edgeKeys.add(key);

      const unit = unitMap.get(edge.unitId);
      const prereq = unitMap.get(edge.prerequisiteUnitId);
      if (unit && prereq && unit.subjectId !== prereq.subjectId) {
        expect(prereq.gradeLevel).toBeLessThanOrEqual(unit.gradeLevel);
        crossEdges.push(edge);
      }
    }

    expect(crossEdges.length).toBeGreaterThanOrEqual(15);
  });

  it('formats grade levels in Japanese school notation', () => {
    expect(formatGradeLabel(5)).toBe('小5');
    expect(formatGradeLabel(7)).toBe('中1');
    expect(formatGradeLabel(9)).toBe('中3');
  });

  it('selects linked unit problems preserving cross-subject and same-subject diversity', () => {
    const makeItem = (
      unitId: string,
      subjectId: string,
      gradeLevel: number,
      strength: number,
      isCrossSubject: boolean,
    ): LinkedUnitProblem => ({
      unitId,
      subjectId,
      gradeLevel,
      unitTitle: unitId,
      strength,
      reasonTemplate: 'つながり',
      isCrossSubject,
      sampleProblemId: `sample_${unitId}`,
      sampleProblemTitle: `Title ${unitId}`,
    });

    const items: LinkedUnitProblem[] = [
      makeItem('same_s2', 'science', 7, 2, false),
      makeItem('cross_a', 'math', 7, 3, true),
      makeItem('cross_b', 'math', 6, 3, true),
      makeItem('cross_c', 'math', 5, 3, true),
    ];

    const picked = selectLinkedUnitProblems(items, { direction: 'back', limit: 3 });
    expect(picked).toHaveLength(3);
    expect(picked.some((i) => i.isCrossSubject)).toBe(true);
    expect(picked.some((i) => !i.isCrossSubject)).toBe(true);
    expect(items[0]?.unitId).toBe('same_s2');
  });
});
