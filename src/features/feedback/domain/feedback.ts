import { detectAndMaskPii } from '@/shared/security/pii-guard';
import { z } from 'zod';

export const FEEDBACK_RATINGS = ['helpful', 'unclear', 'issue'] as const;
export type FeedbackRating = (typeof FEEDBACK_RATINGS)[number];

export const FEEDBACK_REASON_TAGS = [
  'hard_to_understand',
  'spoiler',
  'factual_error',
  'diagram_issue',
  'other',
] as const;
export type FeedbackReasonTag = (typeof FEEDBACK_REASON_TAGS)[number];

export const FEEDBACK_RATING_LABELS: Readonly<Record<FeedbackRating, string>> = {
  helpful: 'わかった',
  unclear: 'わかりにくい',
  issue: '誤り・ネタバレ報告',
};

export const FEEDBACK_REASON_OPTIONS: readonly {
  readonly id: FeedbackReasonTag;
  readonly label: string;
}[] = [
  { id: 'hard_to_understand', label: '説明がむずかしい' },
  { id: 'spoiler', label: '答えが先にわかった' },
  { id: 'factual_error', label: '誤字・内容の誤り' },
  { id: 'diagram_issue', label: '図解や数式が見づらい' },
  { id: 'other', label: 'その他' },
];

export const MAX_FEEDBACK_COMMENT_LENGTH = 300;

export const ExplanationFeedbackInputSchema = z.object({
  rating: z.enum(FEEDBACK_RATINGS),
  reasonTag: z.enum(FEEDBACK_REASON_TAGS).nullable().optional(),
  comment: z.string().trim().max(MAX_FEEDBACK_COMMENT_LENGTH).nullable().optional(),
});

export type ExplanationFeedbackInput = z.infer<typeof ExplanationFeedbackInputSchema>;

export interface ExplanationFeedbackPublic {
  readonly rating: FeedbackRating;
  readonly reasonTag: FeedbackReasonTag | null;
  readonly commentMasked: string | null;
  readonly updatedAt: string;
}

export interface NormalizedFeedbackRecord {
  readonly rating: FeedbackRating;
  readonly reasonTag: FeedbackReasonTag | null;
  readonly commentMasked: string | null;
  readonly hasPotentialPii: boolean;
}

export function normalizeFeedbackInput(input: ExplanationFeedbackInput): NormalizedFeedbackRecord {
  // Helpful 1-tap feedback drops reason/comment so stale negative tags never linger on re-vote
  if (input.rating === 'helpful') {
    return {
      rating: 'helpful',
      reasonTag: null,
      commentMasked: null,
      hasPotentialPii: false,
    };
  }

  const rawComment = input.comment?.trim() ?? '';
  if (rawComment.length === 0) {
    return {
      rating: input.rating,
      reasonTag: input.reasonTag ?? null,
      commentMasked: null,
      hasPotentialPii: false,
    };
  }

  const pii = detectAndMaskPii(rawComment);
  return {
    rating: input.rating,
    reasonTag: input.reasonTag ?? null,
    commentMasked: pii.maskedText,
    hasPotentialPii: pii.hasPotentialPii,
  };
}
