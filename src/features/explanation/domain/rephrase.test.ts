import { describe, expect, it } from 'vitest';
import {
  RephraseOutputSchema,
  RephraseRequestSchema,
  detectRephraseSpoiler,
  getRephraseButtonsForSubject,
} from './rephrase';

describe('rephrase domain helpers', () => {
  it('validates mode requests and structured outputs', () => {
    expect(RephraseRequestSchema.safeParse({ mode: 'another_analogy' }).success).toBe(true);
    expect(RephraseRequestSchema.safeParse({ mode: 'shorter' }).success).toBe(true);
    expect(RephraseRequestSchema.safeParse({ mode: 'one_step_hint' }).success).toBe(true);
    expect(RephraseRequestSchema.safeParse({ mode: 'free_chat' }).success).toBe(false);

    expect(
      RephraseOutputSchema.safeParse({
        title: 'エレベーターで考えてみよう',
        body: '基準の階から上へ進むイメージだよ。',
        checkPrompt: 'まずスタートの位置はどこだろう？',
      }).success,
    ).toBe(true);
  });

  it('returns subject-aware labels for the third 1-tap button', () => {
    const mathBtns = getRephraseButtonsForSubject('math');
    const sciBtns = getRephraseButtonsForSubject('science');
    const engBtns = getRephraseButtonsForSubject('english');

    expect(mathBtns).toHaveLength(3);
    expect(mathBtns[2]?.label).toBe('途中式を1行だけ');
    expect(sciBtns[2]?.label).toBe('途中式を1行だけ');
    expect(engBtns[2]?.label).toBe('最初の一歩だけ');
  });

  it('detects explicit spoiler declarations and exact final answer leaks', () => {
    expect(
      detectRephraseSpoiler(
        {
          title: '見出し',
          body: '答えは x = 4 です。',
          checkPrompt: 'わかった？',
        },
        'x = 4',
      ),
    ).toBe(true);

    expect(
      detectRephraseSpoiler(
        {
          title: '見出し',
          body: '両辺から3を引くと x=4 になる。',
          checkPrompt: '次は何をする？',
        },
        'x = 4',
      ),
    ).toBe(true);

    expect(
      detectRephraseSpoiler(
        {
          title: '1行だけ見よう',
          body: 'まず両辺から同じ数 3 をひいてみよう。',
          checkPrompt: '左辺の文字だけ残すにはどうする？',
        },
        'x = 4',
      ),
    ).toBe(false);
  });
});
