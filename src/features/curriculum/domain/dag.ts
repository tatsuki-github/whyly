import type { UnitPrerequisiteSeed, UnitSeed } from '../data/units.seed';

export interface DagValidationResult {
  readonly valid: boolean;
  readonly errors: readonly string[];
}

/**
 * Verifies referential integrity and acyclicity (no cycles) of the unit prerequisite DAG.
 */
export function validatePrerequisiteDag(
  units: readonly UnitSeed[],
  edges: readonly UnitPrerequisiteSeed[],
): DagValidationResult {
  const errors: string[] = [];
  const unitIds = new Set(units.map((u) => u.id));
  const adjacency = new Map<string, string[]>();

  for (const unit of units) {
    adjacency.set(unit.id, []);
  }

  for (const edge of edges) {
    if (!unitIds.has(edge.unitId)) {
      errors.push(`Unknown unitId in edge: ${edge.unitId}`);
      continue;
    }
    if (!unitIds.has(edge.prerequisiteUnitId)) {
      errors.push(`Unknown prerequisiteUnitId in edge: ${edge.prerequisiteUnitId}`);
      continue;
    }
    if (edge.unitId === edge.prerequisiteUnitId) {
      errors.push(`Self-loop detected on unit: ${edge.unitId}`);
      continue;
    }
    adjacency.get(edge.unitId)?.push(edge.prerequisiteUnitId);
  }

  const state = new Map<string, 'unvisited' | 'visiting' | 'visited'>();
  for (const id of unitIds) state.set(id, 'unvisited');

  function dfs(node: string, stack: readonly string[]): void {
    state.set(node, 'visiting');
    const neighbors = adjacency.get(node) ?? [];
    for (const next of neighbors) {
      const nextState = state.get(next);
      if (nextState === 'visiting') {
        errors.push(`Cycle detected: ${[...stack, node, next].join(' -> ')}`);
        return;
      }
      if (nextState === 'unvisited') {
        dfs(next, [...stack, node]);
      }
    }
    state.set(node, 'visited');
  }

  for (const id of unitIds) {
    if (state.get(id) === 'unvisited') {
      dfs(id, []);
    }
  }

  return { valid: errors.length === 0, errors };
}

export interface PrerequisiteTraceItem {
  readonly id: string;
  readonly subjectId?: string;
  readonly gradeLevel: number;
  readonly title: string;
  readonly summary30s: string;
  readonly keyFormulaTex: string | null;
  readonly depth: number;
  readonly strength: number;
  readonly reasonTemplate: string;
}

export interface LinkedUnitProblem {
  readonly unitId: string;
  readonly subjectId: string;
  readonly gradeLevel: number;
  readonly unitTitle: string;
  readonly strength: number;
  readonly reasonTemplate: string;
  readonly isCrossSubject: boolean;
  readonly sampleProblemId: string;
  readonly sampleProblemTitle: string;
}

export interface UnitLearningNav {
  readonly backProblems: readonly LinkedUnitProblem[];
  readonly nextProblems: readonly LinkedUnitProblem[];
}

export function selectLinkedUnitProblems(
  items: readonly LinkedUnitProblem[],
  options: { readonly direction: 'back' | 'next'; readonly limit?: number },
): readonly LinkedUnitProblem[] {
  const limit = Math.max(1, options.limit ?? 3);
  const sorted = [...items].sort((a, b) => {
    if (a.strength !== b.strength) return b.strength - a.strength;
    if (a.isCrossSubject !== b.isCrossSubject) return a.isCrossSubject ? -1 : 1;
    if (a.gradeLevel !== b.gradeLevel) {
      return options.direction === 'back'
        ? b.gradeLevel - a.gradeLevel
        : a.gradeLevel - b.gradeLevel;
    }
    return a.unitId.localeCompare(b.unitId);
  });

  if (sorted.length <= limit) return sorted;

  // Preserve diversity: keep at least one same-subject link if available alongside cross-subject links.
  const selected = sorted.slice(0, limit);
  const hasSameSubject = selected.some((item) => !item.isCrossSubject);
  if (!hasSameSubject) {
    const firstSame = sorted.slice(limit).find((item) => !item.isCrossSubject);
    if (firstSame) {
      selected[limit - 1] = firstSame;
    }
  }
  return selected;
}

export function sortPrerequisiteTraces(
  items: readonly PrerequisiteTraceItem[],
): readonly PrerequisiteTraceItem[] {
  return [...items].sort((a, b) => {
    if (a.depth !== b.depth) return a.depth - b.depth;
    if (a.strength !== b.strength) return b.strength - a.strength;
    return a.gradeLevel - b.gradeLevel;
  });
}

export function formatGradeLabel(gradeLevel: number): string {
  if (gradeLevel >= 7 && gradeLevel <= 9) return `中${gradeLevel - 6}`;
  if (gradeLevel >= 4 && gradeLevel <= 6) return `小${gradeLevel}`;
  return `学年${gradeLevel}`;
}
