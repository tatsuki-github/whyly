import { describe, expect, it } from 'vitest';
import {
  ExplanationFeedbackInputSchema,
  MAX_FEEDBACK_COMMENT_LENGTH,
  normalizeFeedbackInput,
} from './feedback';

describe('ExplanationFeedbackInputSchema', () => {
  it('accepts valid ratings with optional reason and comment', () => {
    expect(ExplanationFeedbackInputSchema.safeParse({ rating: 'helpful' }).success).toBe(true);
    expect(
      ExplanationFeedbackInputSchema.safeParse({
        rating: 'issue',
        reasonTag: 'factual_error',
        comment: '符号が逆に見えます。',
      }).success,
    ).toBe(true);
  });

  it('rejects unknown ratings, invalid reason tags, and overly long comments', () => {
    expect(ExplanationFeedbackInputSchema.safeParse({ rating: 'bad' }).success).toBe(false);
    expect(
      ExplanationFeedbackInputSchema.safeParse({ rating: 'issue', reasonTag: 'unknown_tag' })
        .success,
    ).toBe(false);
    expect(
      ExplanationFeedbackInputSchema.safeParse({
        rating: 'unclear',
        comment: 'あ'.repeat(MAX_FEEDBACK_COMMENT_LENGTH + 1),
      }).success,
    ).toBe(false);
  });
});

describe('normalizeFeedbackInput', () => {
  it('clears reasonTag and comment when rating is helpful', () => {
    const res = normalizeFeedbackInput({
      rating: 'helpful',
      reasonTag: 'spoiler',
      comment: '前の選択の残り',
    });
    expect(res).toEqual({
      rating: 'helpful',
      reasonTag: null,
      commentMasked: null,
      hasPotentialPii: false,
    });
  });

  it('masks emails and phone numbers in feedback comments', () => {
    const res = normalizeFeedbackInput({
      rating: 'issue',
      reasonTag: 'factual_error',
      comment: '連絡先は test@example.com か 09012345678 です',
    });
    expect(res.hasPotentialPii).toBe(true);
    expect(res.commentMasked).not.toContain('test@example.com');
    expect(res.commentMasked).not.toContain('09012345678');
    expect(res.commentMasked).toContain('[メールアドレス非表示]');
    expect(res.commentMasked).toContain('[電話番号非表示]');
  });

  it('stores null commentMasked when comment is whitespace only', () => {
    const res = normalizeFeedbackInput({
      rating: 'unclear',
      reasonTag: 'hard_to_understand',
      comment: '   ',
    });
    expect(res.commentMasked).toBeNull();
    expect(res.hasPotentialPii).toBe(false);
  });
});
