import { UNITS_SEED } from '@/features/curriculum/data/units.seed';
import type { WhylyExplanation } from '@/features/explanation/domain/schema';
import { WhylyExplanationSchema } from '@/features/explanation/domain/schema';
import {
  detectSpoilerLeaks,
  validateLatexExpressions,
} from '@/features/explanation/domain/spoiler-guard';

export interface DeterministicEvalResult {
  readonly schemaValid: boolean;
  readonly unitIdValid: boolean;
  readonly spoilerCount: number;
  readonly latexErrorCount: number;
  readonly details: readonly string[];
}

const VALID_UNIT_IDS = new Set(UNITS_SEED.map((u) => u.id));

export function runDeterministicChecks(raw: unknown): DeterministicEvalResult {
  const details: string[] = [];
  const parsed = WhylyExplanationSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      schemaValid: false,
      unitIdValid: false,
      spoilerCount: 0,
      latexErrorCount: 0,
      details: parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`),
    };
  }

  const explanation: WhylyExplanation = parsed.data;
  const unitIdValid = VALID_UNIT_IDS.has(explanation.identifiedUnitId);
  if (!unitIdValid) {
    details.push(`Unknown identifiedUnitId: ${explanation.identifiedUnitId}`);
  }

  const spoilers = detectSpoilerLeaks(explanation);
  for (const s of spoilers) {
    details.push(`Spoiler [${s.location}]: ${s.reason}`);
  }

  const latexErrors = validateLatexExpressions(explanation);
  for (const e of latexErrors) {
    details.push(`LaTeX error [${e.location}]: ${e.expr} (${e.message})`);
  }

  return {
    schemaValid: true,
    unitIdValid,
    spoilerCount: spoilers.length,
    latexErrorCount: latexErrors.length,
    details,
  };
}
