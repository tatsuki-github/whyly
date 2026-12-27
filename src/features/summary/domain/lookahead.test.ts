import { describe, expect, it } from 'vitest';
import { type LookaheadAlertItem, selectLookaheadAlerts } from './lookahead';

function makeAlert(
  sourceUnitId: string,
  nextUnitId: string,
  nextGradeLevel: number,
  isCrossSubject: boolean,
): LookaheadAlertItem {
  return {
    sourceUnitId,
    sourceUnitTitle: `土台 ${sourceUnitId}`,
    sourceSubjectId: 'math',
    nextUnitId,
    nextUnitTitle: `次単元 ${nextUnitId}`,
    nextSubjectId: isCrossSubject ? 'science' : 'math',
    nextGradeLevel,
    reasonTemplate: 'つながり説明',
    isCrossSubject,
  };
}

describe('selectLookaheadAlerts', () => {
  it('deduplicates target units and prioritizes cross-subject links up to limit', () => {
    const picked = selectLookaheadAlerts(
      [
        makeAlert('j1_prop', 'j2_linear', 8, false),
        makeAlert('j1_prop', 'sci_j2_ohm', 8, true),
        makeAlert('j1_eq', 'sci_j2_ohm', 8, true),
        makeAlert('j1_eq', 'j3_quad', 9, false),
        makeAlert('j1_eq', 'j2_sim_eq', 8, false),
      ],
      3,
    );
    expect(picked.map((p) => p.nextUnitId)).toEqual(['sci_j2_ohm', 'j2_linear', 'j2_sim_eq']);
  });
});
