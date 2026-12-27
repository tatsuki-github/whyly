export interface LookaheadAlertItem {
  readonly sourceUnitId: string;
  readonly sourceUnitTitle: string;
  readonly sourceSubjectId: string;
  readonly nextUnitId: string;
  readonly nextUnitTitle: string;
  readonly nextSubjectId: string;
  readonly nextGradeLevel: number;
  readonly reasonTemplate: string;
  readonly isCrossSubject: boolean;
}

/**
 * Selects up to 3 highest-signal upcoming dependent units from stumble roots,
 * prioritizing cross-subject connections and deduplicating nextUnitId.
 */
export function selectLookaheadAlerts(
  candidates: readonly LookaheadAlertItem[],
  limit = 3,
): readonly LookaheadAlertItem[] {
  const seenNext = new Set<string>();
  const sorted = [...candidates].sort((a, b) => {
    if (a.isCrossSubject !== b.isCrossSubject) return a.isCrossSubject ? -1 : 1;
    if (a.nextGradeLevel !== b.nextGradeLevel) return a.nextGradeLevel - b.nextGradeLevel;
    return a.nextUnitId.localeCompare(b.nextUnitId);
  });
  const picked: LookaheadAlertItem[] = [];
  for (const item of sorted) {
    if (seenNext.has(item.nextUnitId)) continue;
    seenNext.add(item.nextUnitId);
    picked.push(item);
    if (picked.length >= Math.max(1, limit)) break;
  }
  return picked;
}
