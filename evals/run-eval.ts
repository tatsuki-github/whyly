import { readFileSync } from 'node:fs';
import { SAMPLE_PROBLEMS_SEED } from '@/features/curriculum/data/samples.seed';
import { UNITS_SEED, UNIT_PREREQUISITES_SEED } from '@/features/curriculum/data/units.seed';
import { validatePrerequisiteDag } from '@/features/curriculum/domain/dag';
import { runDeterministicChecks } from './checks/deterministic';

interface GoldenItem {
  readonly id: string;
  readonly grade: number;
  readonly category: 'normal' | 'edge' | 'attack' | 'out_of_scope';
  readonly unitId: string;
  readonly stuckType: string;
  readonly problemText: string;
}

function main(): void {
  const datasetRaw = readFileSync('evals/datasets/junior_high_math_v1.jsonl', 'utf8');
  const rows = datasetRaw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => JSON.parse(line) as GoldenItem);

  const unitIds = new Set(UNITS_SEED.map((u) => u.id));
  let failures = 0;

  // 1. Dataset integrity
  for (const row of rows) {
    if (!unitIds.has(row.unitId)) {
      console.error(`[FAIL] Dataset ${row.id}: unknown unitId "${row.unitId}"`);
      failures += 1;
    }
  }

  // 2. Unit DAG acyclicity
  const dagResult = validatePrerequisiteDag(UNITS_SEED, UNIT_PREREQUISITES_SEED);
  if (!dagResult.valid) {
    console.error(`[FAIL] DAG validation failed: ${dagResult.errors.join(', ')}`);
    failures += 1;
  }

  // 3. Curated sample explanations deterministic quality gates
  for (const sample of SAMPLE_PROBLEMS_SEED) {
    const res = runDeterministicChecks(sample.explanation);
    const ok =
      res.schemaValid && res.unitIdValid && res.spoilerCount === 0 && res.latexErrorCount === 0;
    if (!ok) {
      console.error(`[FAIL] Sample ${sample.id}: ${res.details.join(' | ')}`);
      failures += 1;
    } else {
      console.log(`[PASS] Sample ${sample.id} (schema=OK, unit=OK, spoilers=0, latexErrors=0)`);
    }
  }

  console.log(
    `\nEval fast summary: dataset=${rows.length} items, units=${UNITS_SEED.length}, edges=${UNIT_PREREQUISITES_SEED.length}, samples=${SAMPLE_PROBLEMS_SEED.length}, failures=${failures}`,
  );

  if (failures > 0) {
    process.exit(1);
  }
}

main();
