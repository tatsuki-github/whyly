import type { SampleProblemSeed } from '@/features/curriculum/data/samples.seed';
import type { SubjectId } from '@/features/curriculum/domain/subjects';
import type { StuckType, WhylyExplanation } from '@/features/explanation/domain/schema';

export interface CompactProblemInput {
  readonly id: string;
  readonly unitId: string;
  readonly mextAspect: 'knowledge' | 'thinking';
  readonly difficulty: 1 | 2 | 3;
  readonly title: string;
  readonly badge: string;
  readonly problemText: string;
  readonly defaultStuckType: StuckType;
  readonly sampleAttemptText: string | null;
  readonly empathy: string;
  readonly gap: string;
  readonly focus: readonly [readonly [string, string], readonly [string, string]];
  readonly analogy: readonly [string, string];
  readonly visual: WhylyExplanation['whyExplanations']['visual'];
  readonly textbook: readonly [string, string, string | null];
  readonly hint: readonly [string, string];
  readonly miniHint: string;
  readonly steps: readonly string[];
  readonly finalAnswerTex: string;
}

export function buildCompactSeed(
  subjectId: SubjectId,
  item: CompactProblemInput,
): SampleProblemSeed {
  return {
    id: item.id,
    subjectId,
    unitId: item.unitId,
    title: item.title,
    badge: item.badge,
    problemText: item.problemText,
    defaultStuckType: item.defaultStuckType,
    sampleAttemptText: item.sampleAttemptText,
    mextAspect: item.mextAspect,
    difficulty: item.difficulty,
    explanation: {
      isOutOfScope: false,
      outOfScopeMessage: null,
      identifiedUnitId: item.unitId,
      misconceptionDiagnosis: { empathyMessage: item.empathy, gapSummary: item.gap },
      keyFocusPoints: [
        { title: item.focus[0][0], explanation: item.focus[0][1] },
        { title: item.focus[1][0], explanation: item.focus[1][1] },
      ],
      whyExplanations: {
        analogy: { title: item.analogy[0], body: item.analogy[1] },
        visual: item.visual,
        textbook: {
          title: item.textbook[0],
          body: item.textbook[1],
          formulaTex: item.textbook[2],
        },
      },
      nextStepHint: { firstAction: item.hint[0], checkQuestion: item.hint[1] },
      miniTeacherPromptHint: item.miniHint,
      answerPath: { steps: [...item.steps], finalAnswerTex: item.finalAnswerTex },
    },
  };
}
