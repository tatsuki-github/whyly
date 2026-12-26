import { describe, expect, it } from 'vitest';
import { UNITS_SEED, UNIT_PREREQUISITES_SEED } from '../data/units.seed';
import { formatGradeLabel, sortPrerequisiteTraces, validatePrerequisiteDag } from './dag';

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

  it('formats grade levels in Japanese school notation', () => {
    expect(formatGradeLabel(5)).toBe('小5');
    expect(formatGradeLabel(7)).toBe('中1');
    expect(formatGradeLabel(9)).toBe('中3');
  });
});
