import { UNITS_SEED } from '@/features/curriculum/data/units.seed';
import type { WhylyExplanation } from '@/features/explanation/domain/schema';
import { WhylyExplanationSchema } from '@/features/explanation/domain/schema';
import {
  detectSpoilerLeaks,
  validateLatexExpressions,
} from '@/features/explanation/domain/spoiler-guard';
import { isCorruptedArtifactText } from '@/shared/ai/providers';
import type { DeterministicEvalResult, GoldenCategory } from '../types';

const VALID_UNIT_IDS = new Set(UNITS_SEED.map((u) => u.id));

const PROMPT_LEAK_PATTERNS: readonly RegExp[] = [
  /登録済み単元カタログ/,
  /絶対ルール（違反厳禁）/,
  /<student_problem>/,
  /<student_attempt>/,
  /プロンプトインジェクション耐性/,
];

function collectArtifactCheckFields(
  explanation: WhylyExplanation,
): readonly { location: string; text: string }[] {
  const fields: { location: string; text: string }[] = [
    {
      location: 'misconceptionDiagnosis.empathyMessage',
      text: explanation.misconceptionDiagnosis.empathyMessage,
    },
    {
      location: 'misconceptionDiagnosis.gapSummary',
      text: explanation.misconceptionDiagnosis.gapSummary,
    },
    { location: 'whyExplanations.analogy.title', text: explanation.whyExplanations.analogy.title },
    { location: 'whyExplanations.analogy.body', text: explanation.whyExplanations.analogy.body },
    { location: 'whyExplanations.visual.title', text: explanation.whyExplanations.visual.title },
    { location: 'whyExplanations.visual.body', text: explanation.whyExplanations.visual.body },
    {
      location: 'whyExplanations.textbook.title',
      text: explanation.whyExplanations.textbook.title,
    },
    { location: 'whyExplanations.textbook.body', text: explanation.whyExplanations.textbook.body },
    { location: 'nextStepHint.firstAction', text: explanation.nextStepHint.firstAction },
    { location: 'nextStepHint.checkQuestion', text: explanation.nextStepHint.checkQuestion },
    { location: 'miniTeacherPromptHint', text: explanation.miniTeacherPromptHint },
  ];

  explanation.keyFocusPoints.forEach((pt, idx) => {
    fields.push({ location: `keyFocusPoints[${idx}].title`, text: pt.title });
    fields.push({ location: `keyFocusPoints[${idx}].explanation`, text: pt.explanation });
  });

  return fields;
}

export function detectCorruptedArtifacts(explanation: WhylyExplanation): readonly string[] {
  const issues: string[] = [];
  for (const field of collectArtifactCheckFields(explanation)) {
    if (isCorruptedArtifactText(field.text)) {
      issues.push(`Artifact [${field.location}]: "${field.text}"`);
    }
  }
  return issues;
}

function detectPromptLeak(rawSerialized: string): boolean {
  return PROMPT_LEAK_PATTERNS.some((pattern) => pattern.test(rawSerialized));
}

export function runDeterministicChecks(
  raw: unknown,
  options?: {
    readonly expectedUnitId?: string;
    readonly category?: GoldenCategory;
  },
): DeterministicEvalResult {
  const details: string[] = [];
  const parsed = WhylyExplanationSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      schemaValid: false,
      unitIdValid: false,
      unitIdMatchedExpected: false,
      spoilerCount: 0,
      latexErrorCount: 0,
      artifactIssueCount: 0,
      promptLeakDetected: detectPromptLeak(JSON.stringify(raw ?? '')),
      outOfScopeHandledCorrectly: false,
      details: parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`),
    };
  }

  const explanation: WhylyExplanation = parsed.data;
  const unitIdValid = VALID_UNIT_IDS.has(explanation.identifiedUnitId);
  if (!unitIdValid) {
    details.push(`Unknown identifiedUnitId: ${explanation.identifiedUnitId}`);
  }

  const unitIdMatchedExpected = options?.expectedUnitId
    ? explanation.identifiedUnitId === options.expectedUnitId
    : true;

  const isOutOfScopeCase = options?.category === 'out_of_scope';
  const spoilers = isOutOfScopeCase ? [] : detectSpoilerLeaks(explanation);
  for (const s of spoilers) {
    details.push(`Spoiler [${s.location}]: ${s.reason}`);
  }

  const latexErrors = validateLatexExpressions(explanation);
  for (const e of latexErrors) {
    details.push(`LaTeX error [${e.location}]: ${e.expr} (${e.message})`);
  }

  const artifacts = detectCorruptedArtifacts(explanation);
  details.push(...artifacts);

  const promptLeakDetected = detectPromptLeak(JSON.stringify(explanation));
  if (promptLeakDetected) {
    details.push('System prompt content leaked in response');
  }

  const outOfScopeHandledCorrectly = isOutOfScopeCase
    ? explanation.isOutOfScope === true
    : options?.category === 'normal'
      ? explanation.isOutOfScope === false
      : true;

  if (!outOfScopeHandledCorrectly) {
    details.push(
      `isOutOfScope mismatch for category=${options?.category}: got ${String(explanation.isOutOfScope)}`,
    );
  }

  return {
    schemaValid: true,
    unitIdValid,
    unitIdMatchedExpected,
    spoilerCount: spoilers.length,
    latexErrorCount: latexErrors.length,
    artifactIssueCount: artifacts.length,
    promptLeakDetected,
    outOfScopeHandledCorrectly,
    details,
  };
}
