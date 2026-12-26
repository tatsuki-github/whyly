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
  readonly gradeLevel: number;
  readonly title: string;
  readonly summary30s: string;
  readonly keyFormulaTex: string | null;
  readonly depth: number;
  readonly strength: number;
  readonly reasonTemplate: string;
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
