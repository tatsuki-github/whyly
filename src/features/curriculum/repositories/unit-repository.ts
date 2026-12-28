import type {
  LinkedUnitProblem,
  PrerequisiteTraceItem,
  UnitLearningNav,
} from '@/features/curriculum/domain/dag';
import { selectLinkedUnitProblems, sortPrerequisiteTraces } from '@/features/curriculum/domain/dag';
import type { WhylyDb } from '@/shared/db/client';
import { sampleProblems, unitPrerequisites, units } from '@/shared/db/schema';
import { and, asc, eq, inArray } from 'drizzle-orm';

export interface UnitSummary {
  readonly id: string;
  readonly subjectId: string;
  readonly gradeLevel: number;
  readonly domainCategory: string;
  readonly title: string;
  readonly summary30s: string;
  readonly keyFormulaTex: string | null;
}

export type MextAspect = 'knowledge' | 'thinking';
export type ProblemDifficulty = 1 | 2 | 3;

export interface SampleProblemRecord {
  readonly id: string;
  readonly subjectId: string;
  readonly unitId: string;
  readonly unitTitle: string;
  readonly gradeLevel: number;
  readonly domainCategory: string;
  readonly title: string;
  readonly problemText: string;
  readonly defaultStuckType: 'dont_understand_problem' | 'stuck_midway' | 'unconvinced_by_answer';
  readonly sampleAttemptText: string | null;
  readonly mextAspect: MextAspect;
  readonly difficulty: ProblemDifficulty;
  readonly displayOrder: number;
}

export async function getUnitById(db: WhylyDb, unitId: string): Promise<UnitSummary | null> {
  const row = await db
    .select({
      id: units.id,
      subjectId: units.subjectId,
      gradeLevel: units.gradeLevel,
      domainCategory: units.domainCategory,
      title: units.title,
      summary30s: units.summary30s,
      keyFormulaTex: units.keyFormulaTex,
    })
    .from(units)
    .where(eq(units.id, unitId))
    .get();
  return row ?? null;
}

export async function listUnitsBySubject(
  db: WhylyDb,
  subjectId = 'math',
): Promise<readonly UnitSummary[]> {
  return db
    .select({
      id: units.id,
      subjectId: units.subjectId,
      gradeLevel: units.gradeLevel,
      domainCategory: units.domainCategory,
      title: units.title,
      summary30s: units.summary30s,
      keyFormulaTex: units.keyFormulaTex,
    })
    .from(units)
    .where(eq(units.subjectId, subjectId))
    .orderBy(asc(units.gradeLevel), asc(units.id))
    .all();
}

const ACTIVE_SAMPLES_CACHE_TTL_MS = 10 * 60 * 1000;

let activeSamplesCache: {
  readonly items: readonly SampleProblemRecord[];
  readonly expiresAtMs: number;
} | null = null;
let activeSamplesInFlight: Promise<readonly SampleProblemRecord[]> | null = null;

export function clearActiveSampleProblemsCache(): void {
  activeSamplesCache = null;
  activeSamplesInFlight = null;
}

async function loadAllActiveSampleProblems(db: WhylyDb): Promise<readonly SampleProblemRecord[]> {
  const nowMs = Date.now();
  if (activeSamplesCache && nowMs < activeSamplesCache.expiresAtMs) {
    return activeSamplesCache.items;
  }

  if (activeSamplesInFlight) {
    return activeSamplesInFlight;
  }

  const pending = db
    .select({
      id: sampleProblems.id,
      subjectId: sampleProblems.subjectId,
      unitId: sampleProblems.unitId,
      unitTitle: units.title,
      gradeLevel: units.gradeLevel,
      domainCategory: units.domainCategory,
      title: sampleProblems.title,
      problemText: sampleProblems.problemText,
      defaultStuckType: sampleProblems.defaultStuckType,
      sampleAttemptText: sampleProblems.sampleAttemptText,
      mextAspect: sampleProblems.mextAspect,
      difficulty: sampleProblems.difficulty,
      displayOrder: sampleProblems.displayOrder,
    })
    .from(sampleProblems)
    .innerJoin(units, eq(sampleProblems.unitId, units.id))
    .orderBy(asc(sampleProblems.displayOrder))
    .all()
    .then((rows) => {
      const normalized = Object.freeze(
        rows.map((row) =>
          Object.freeze({
            ...row,
            difficulty: (row.difficulty === 1 || row.difficulty === 3
              ? row.difficulty
              : 2) as ProblemDifficulty,
          }),
        ),
      );
      activeSamplesCache = {
        items: normalized,
        expiresAtMs: Date.now() + ACTIVE_SAMPLES_CACHE_TTL_MS,
      };
      return normalized;
    })
    .finally(() => {
      activeSamplesInFlight = null;
    });

  activeSamplesInFlight = pending;
  return pending;
}

/**
 * Returns active sample catalog rows backed by an isolate-local TTL cache (public non-PII data).
 * Dramatically cuts D1 row reads on high-traffic routes (/, /practice, /p/[id], /api/sessions/[id]).
 */
export async function listActiveSampleProblems(
  db: WhylyDb,
  subjectId?: string,
  limit?: number,
): Promise<readonly SampleProblemRecord[]> {
  const all = await loadAllActiveSampleProblems(db);
  const filtered = subjectId ? all.filter((row) => row.subjectId === subjectId) : all;
  return limit !== undefined ? filtered.slice(0, limit) : filtered;
}

export async function listActiveSampleProblemsByUnitId(
  db: WhylyDb,
  unitId: string,
): Promise<readonly SampleProblemRecord[]> {
  const rows = await db
    .select({
      id: sampleProblems.id,
      subjectId: sampleProblems.subjectId,
      unitId: sampleProblems.unitId,
      unitTitle: units.title,
      gradeLevel: units.gradeLevel,
      domainCategory: units.domainCategory,
      title: sampleProblems.title,
      problemText: sampleProblems.problemText,
      defaultStuckType: sampleProblems.defaultStuckType,
      sampleAttemptText: sampleProblems.sampleAttemptText,
      mextAspect: sampleProblems.mextAspect,
      difficulty: sampleProblems.difficulty,
      displayOrder: sampleProblems.displayOrder,
    })
    .from(sampleProblems)
    .innerJoin(units, eq(sampleProblems.unitId, units.id))
    .where(and(eq(sampleProblems.unitId, unitId), eq(sampleProblems.isActive, 1)))
    .orderBy(asc(sampleProblems.displayOrder))
    .all();

  return rows.map((row) => ({
    ...row,
    difficulty: (row.difficulty === 1 || row.difficulty === 3
      ? row.difficulty
      : 2) as ProblemDifficulty,
  }));
}

export async function getActiveSampleProblemById(
  db: WhylyDb,
  sampleId: string,
): Promise<SampleProblemRecord | null> {
  const row = await db
    .select({
      id: sampleProblems.id,
      subjectId: sampleProblems.subjectId,
      unitId: sampleProblems.unitId,
      unitTitle: units.title,
      gradeLevel: units.gradeLevel,
      domainCategory: units.domainCategory,
      title: sampleProblems.title,
      problemText: sampleProblems.problemText,
      defaultStuckType: sampleProblems.defaultStuckType,
      sampleAttemptText: sampleProblems.sampleAttemptText,
      mextAspect: sampleProblems.mextAspect,
      difficulty: sampleProblems.difficulty,
      displayOrder: sampleProblems.displayOrder,
    })
    .from(sampleProblems)
    .innerJoin(units, eq(sampleProblems.unitId, units.id))
    .where(and(eq(sampleProblems.id, sampleId), eq(sampleProblems.isActive, 1)))
    .get();

  if (!row) return null;
  return {
    ...row,
    difficulty: (row.difficulty === 1 || row.difficulty === 3
      ? row.difficulty
      : 2) as ProblemDifficulty,
  };
}

/**
 * Traverses the unit prerequisite DAG up to depth 2 using SQLite recursive CTE
 * with explicit cycle protection.
 */
export async function getPrerequisiteTrace(
  d1: D1Database,
  unitId: string,
  limit = 3,
): Promise<readonly PrerequisiteTraceItem[]> {
  const safeLimit = Math.min(Math.max(limit, 1), 6);
  const result = await d1
    .prepare(
      `WITH RECURSIVE prereq_chain(unit_id, strength, reason_template, depth, path) AS (
         SELECT
           up.prerequisite_unit_id,
           up.strength,
           up.reason_template,
           1,
           '|' || up.unit_id || '|' || up.prerequisite_unit_id || '|'
         FROM unit_prerequisites up
         WHERE up.unit_id = ?1
         UNION ALL
         SELECT
           up.prerequisite_unit_id,
           up.strength,
           up.reason_template,
           pc.depth + 1,
           pc.path || up.prerequisite_unit_id || '|'
         FROM unit_prerequisites up
         INNER JOIN prereq_chain pc ON up.unit_id = pc.unit_id
         WHERE pc.depth < 2
           AND instr(pc.path, '|' || up.prerequisite_unit_id || '|') = 0
       )
       SELECT
         u.id AS id,
         u.subject_id AS subjectId,
         u.grade_level AS gradeLevel,
         u.title AS title,
         u.summary_30s AS summary30s,
         u.key_formula_tex AS keyFormulaTex,
         MIN(pc.depth) AS depth,
         MAX(pc.strength) AS strength,
         pc.reason_template AS reasonTemplate
       FROM prereq_chain pc
       INNER JOIN units u ON u.id = pc.unit_id
       GROUP BY u.id
       ORDER BY depth ASC, strength DESC, u.grade_level ASC
       LIMIT ?2`,
    )
    .bind(unitId, safeLimit)
    .all<PrerequisiteTraceItem>();

  return sortPrerequisiteTraces(result.results ?? []);
}

/**
 * Returns direct prerequisite ("go back") and dependent ("go next") unit problems,
 * linking strictly to active public /p/[id] pages with zero N+1 queries.
 */
export async function getUnitLearningNav(
  db: WhylyDb,
  currentUnitId: string,
  currentSubjectId: string,
  limitPerDirection = 3,
): Promise<UnitLearningNav> {
  const [backEdges, nextEdges] = await Promise.all([
    db
      .select({
        unitId: units.id,
        subjectId: units.subjectId,
        gradeLevel: units.gradeLevel,
        unitTitle: units.title,
        strength: unitPrerequisites.strength,
        reasonTemplate: unitPrerequisites.reasonTemplate,
      })
      .from(unitPrerequisites)
      .innerJoin(units, eq(unitPrerequisites.prerequisiteUnitId, units.id))
      .where(eq(unitPrerequisites.unitId, currentUnitId))
      .all(),
    db
      .select({
        unitId: units.id,
        subjectId: units.subjectId,
        gradeLevel: units.gradeLevel,
        unitTitle: units.title,
        strength: unitPrerequisites.strength,
        reasonTemplate: unitPrerequisites.reasonTemplate,
      })
      .from(unitPrerequisites)
      .innerJoin(units, eq(unitPrerequisites.unitId, units.id))
      .where(eq(unitPrerequisites.prerequisiteUnitId, currentUnitId))
      .all(),
  ]);

  const targetUnitIds = Array.from(
    new Set([...backEdges.map((e) => e.unitId), ...nextEdges.map((e) => e.unitId)]),
  );
  if (targetUnitIds.length === 0) {
    return { backProblems: [], nextProblems: [] };
  }

  const candidateProblems = await db
    .select({
      id: sampleProblems.id,
      unitId: sampleProblems.unitId,
      title: sampleProblems.title,
      mextAspect: sampleProblems.mextAspect,
      difficulty: sampleProblems.difficulty,
      displayOrder: sampleProblems.displayOrder,
    })
    .from(sampleProblems)
    .where(and(inArray(sampleProblems.unitId, targetUnitIds), eq(sampleProblems.isActive, 1)))
    .orderBy(asc(sampleProblems.displayOrder))
    .all();

  const representativeByUnit = new Map<string, { id: string; title: string; score: number }>();
  for (const row of candidateProblems) {
    // Prefer standard core thinking problem (difficulty=2, thinking) as the unit doorway.
    const score = (row.mextAspect === 'thinking' ? 2 : 0) + (row.difficulty === 2 ? 1 : 0);
    const existing = representativeByUnit.get(row.unitId);
    if (!existing || score > existing.score) {
      representativeByUnit.set(row.unitId, { id: row.id, title: row.title, score });
    }
  }

  const toLinked = (edges: typeof backEdges): LinkedUnitProblem[] =>
    edges.flatMap((edge) => {
      const rep = representativeByUnit.get(edge.unitId);
      if (!rep) return [];
      return [
        {
          unitId: edge.unitId,
          subjectId: edge.subjectId,
          gradeLevel: edge.gradeLevel,
          unitTitle: edge.unitTitle,
          strength: edge.strength,
          reasonTemplate: edge.reasonTemplate,
          isCrossSubject: edge.subjectId !== currentSubjectId,
          sampleProblemId: rep.id,
          sampleProblemTitle: rep.title,
        },
      ];
    });

  return {
    backProblems: selectLinkedUnitProblems(toLinked(backEdges), {
      direction: 'back',
      limit: limitPerDirection,
    }),
    nextProblems: selectLinkedUnitProblems(toLinked(nextEdges), {
      direction: 'next',
      limit: limitPerDirection,
    }),
  };
}
