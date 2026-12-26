import { z } from 'zod';

export const UnderstandingLevelSchema = z.enum(['mastered', 'almost', 'needs_review']);
export type UnderstandingLevel = z.infer<typeof UnderstandingLevelSchema>;

export const MiniTeacherRequestSchema = z.object({
  explanationText: z
    .string()
    .trim()
    .min(3, '一言でいいので、3文字以上書いてみよう！')
    .max(500, '500文字以内にまとめてみよう'),
});

export const MiniTeacherFeedbackSchema = z.object({
  understandingLevel: UnderstandingLevelSchema,
  praise: z.string().min(1).max(160),
  gentleTip: z.string().max(180).nullable(),
  summaryNote: z.string().min(1).max(140),
});
export type MiniTeacherFeedback = z.infer<typeof MiniTeacherFeedbackSchema>;
