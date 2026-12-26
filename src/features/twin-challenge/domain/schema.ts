import { AnswerPathSchema } from '@/features/explanation/domain/schema';
import type { AnswerPath } from '@/features/explanation/domain/schema';
import { z } from 'zod';

export const TwinSelfCheckSchema = z.enum(['solved', 'retry']);
export type TwinSelfCheck = z.infer<typeof TwinSelfCheckSchema>;

export const TwinChallengeGeneratedSchema = z.object({
  problemText: z.string().trim().min(4).max(600),
  hintText: z.string().trim().min(2).max(300),
  answerPath: AnswerPathSchema,
});
export type TwinChallengeGenerated = z.infer<typeof TwinChallengeGeneratedSchema>;

export const UpdateTwinSelfCheckRequestSchema = z.object({
  selfCheck: TwinSelfCheckSchema,
});

export interface TwinChallengePublic {
  readonly id: string;
  readonly sessionId: string;
  readonly unitId: string;
  readonly problemText: string;
  readonly hintText: string;
  readonly revealed: boolean;
  readonly selfCheck: TwinSelfCheck | null;
  readonly revealedAnswerPath: AnswerPath | null;
  readonly source: 'curated' | 'llm';
}
