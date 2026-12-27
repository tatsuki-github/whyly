import type { SubjectId } from '@/features/curriculum/domain/subjects';

const STARTER_CHIPS_BY_SUBJECT: Readonly<Record<SubjectId, readonly string[]>> = {
  math: ['ポイントは＿＿だから、', 'つまり＿＿と考えると、', '符号や単位のコツは＿＿'],
  english: ['使い分けは＿＿のときが', '語順のルールは＿＿で、', 'つまり＿＿という意味だから'],
  science: ['原因は＿＿だから、', 'つまり＿＿が起きるので、', 'ちがいは＿＿のところ'],
  social: ['いちばんの理由は＿＿で、', 'つまり＿＿につながったから', 'ちがいは＿＿のところ'],
  japanese: ['見分けるコツは＿＿で、', 'つまり＿＿という働きだから', 'ポイントは＿＿'],
};

const DEFAULT_CHIPS: readonly string[] = [
  'つまり＿＿だから、',
  'ちがいは＿＿のところ',
  'ポイントは＿＿',
];

export function getMiniTeacherStarterChips(subjectId: string | undefined): readonly string[] {
  if (!subjectId) return DEFAULT_CHIPS;
  return STARTER_CHIPS_BY_SUBJECT[subjectId as SubjectId] ?? DEFAULT_CHIPS;
}

/**
 * Inserts a starter chip without silently overwriting existing learner text.
 */
export function appendStarterChip(currentText: string, chip: string): string {
  const trimmed = currentText.trimEnd();
  if (trimmed.length === 0) return chip;
  if (trimmed.includes(chip)) return currentText;
  const separator = /[、。！？\s]$/.test(trimmed) ? '' : ' ';
  const next = `${trimmed}${separator}${chip}`;
  return next.slice(0, 500);
}
