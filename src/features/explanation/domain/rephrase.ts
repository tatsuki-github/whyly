import type { SubjectId } from '@/features/curriculum/domain/subjects';
import { z } from 'zod';

export const REPHRASE_MODES = ['another_analogy', 'shorter', 'one_step_hint'] as const;
export const RephraseModeSchema = z.enum(REPHRASE_MODES);
export type RephraseMode = z.infer<typeof RephraseModeSchema>;

export const RephraseRequestSchema = z.object({
  mode: RephraseModeSchema,
});

export const RephraseOutputSchema = z.object({
  title: z.string().trim().min(1).max(80),
  body: z.string().trim().min(4).max(480),
  checkPrompt: z.string().trim().min(2).max(160),
});
export type RephraseOutput = z.infer<typeof RephraseOutputSchema>;

export interface RephraseButtonMeta {
  readonly mode: RephraseMode;
  readonly label: string;
}

export function getRephraseButtonsForSubject(subjectId: SubjectId): readonly RephraseButtonMeta[] {
  const stepLabel =
    subjectId === 'math' || subjectId === 'science' ? '途中式を1行だけ' : '最初の一歩だけ';
  return [
    { mode: 'another_analogy', label: '別のたとえで' },
    { mode: 'shorter', label: 'もっと短く（3行）' },
    { mode: 'one_step_hint', label: stepLabel },
  ];
}

export const REPHRASE_JSON_SCHEMA: Record<string, unknown> = {
  type: 'object',
  additionalProperties: false,
  required: ['title', 'body', 'checkPrompt'],
  properties: {
    title: { type: 'string', description: '中学生向けの短い見出し（10〜24文字目安）' },
    body: {
      type: 'string',
      description: '最終解答を書かずに、指定モードでわかりやすくかみ砕いた解説本文（2〜4文）',
    },
    checkPrompt: {
      type: 'string',
      description: '自分で考えるためのやさしい1行の問いかけ（疑問文）',
    },
  },
};

const EXPLICIT_SPOILER_PATTERNS: readonly RegExp[] = [
  /答えは\s*[^\s。！？、]{1,20}(です|になる|だよ)/,
  /正解は\s*[^\s。！？、]{1,20}(です|になる|だよ)/,
  /最終的な答えは/,
  /正解の(?:選択肢|語句|単語|敬語|品詞)は/,
];

function stripForMatch(text: string): string {
  return text
    .replace(/\\(text|mathrm|mathbf|left|right|quad|qquad|,|;)/g, '')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, '')
    .normalize('NFKC')
    .toLowerCase();
}

export function detectRephraseSpoiler(output: RephraseOutput, finalAnswerTex: string): boolean {
  const combined = `${output.title}\n${output.body}\n${output.checkPrompt}`;
  for (const pattern of EXPLICIT_SPOILER_PATTERNS) {
    if (pattern.test(combined)) return true;
  }

  const normalizedAnswer = stripForMatch(finalAnswerTex);
  if (
    normalizedAnswer.length >= 3 &&
    (/[=<>]/.test(normalizedAnswer) || /\\frac/.test(finalAnswerTex))
  ) {
    if (stripForMatch(combined).includes(normalizedAnswer)) {
      return true;
    }
  }
  return false;
}
