import { describe, expect, it } from 'vitest';
import type { WhylyExplanation } from './schema';
import { detectSpoilerLeaks, isValidSingleLatex, validateLatexExpressions } from './spoiler-guard';

function makeSampleExplanation(overrides?: Partial<WhylyExplanation>): WhylyExplanation {
  return {
    isOutOfScope: false,
    outOfScopeMessage: null,
    identifiedUnitId: 'j1_linear_equations',
    misconceptionDiagnosis: {
      empathyMessage: 'ここまで立式できたのはすごいよ！',
      gapSummary: '右辺に移すときの符号の変化をもう一度見てみよう。',
    },
    keyFocusPoints: [
      {
        title: '両辺に同じ操作をする',
        explanation: '移項は「両辺から同じ数を引く」のショートカットだよ。',
      },
    ],
    whyExplanations: {
      analogy: {
        title: '天秤のイメージ',
        body: '左右のお皿から同じ重さのおもりを取るとつり合ったままだよ。',
      },
      visual: {
        title: '天秤で見る移項',
        body: '左辺の $+3$ を消すには両方から $3$ を引こう。',
        diagram: {
          kind: 'balance_scale',
          caption: '両辺から3を引く',
          leftSideTex: '2x + 3',
          rightSideTex: '11',
          operationNote: '両辺から 3 を引く',
        },
      },
      textbook: {
        title: '等式の性質',
        body: '等式の両辺から同じ数 $c$ を引いても等式は成り立つ。',
        formulaTex: 'A + c = B \\iff A = B - c',
      },
    },
    nextStepHint: {
      firstAction: 'まず両辺から 3 を引いて $2x = \\text{？}$ の形にしよう。',
      checkQuestion: 'そのあと、$x$ だけにするには何で割ればいいかな？',
    },
    miniTeacherPromptHint: '移項すると符号が変わる理由を一言で書いてみよう！',
    answerPath: {
      steps: ['両辺から 3 を引いて $2x = 8$', '両辺を 2 で割って $x = 4$'],
      finalAnswerTex: 'x = 4',
    },
    ...overrides,
  };
}

describe('detectSpoilerLeaks', () => {
  it('passes when public cards contain no final answer leak', () => {
    expect(detectSpoilerLeaks(makeSampleExplanation())).toEqual([]);
  });

  it('flags explicit Japanese answer phrasing', () => {
    const leaky = makeSampleExplanation({
      nextStepHint: {
        firstAction: '計算すると答えは4です。',
        checkQuestion: '確認してみよう。',
      },
    });
    const findings = detectSpoilerLeaks(leaky);
    expect(findings.length).toBeGreaterThan(0);
  });

  it('flags leaked finalAnswerTex equation in public cards', () => {
    const leaky = makeSampleExplanation({
      misconceptionDiagnosis: {
        empathyMessage: 'あと少し！',
        gapSummary: 'つまり $x = 4$ になるよ。',
      },
    });
    const findings = detectSpoilerLeaks(leaky);
    expect(findings.some((f) => f.location === 'misconceptionDiagnosis.gapSummary')).toBe(true);
  });
  it('flags leaked finalAnswerTex inside textbook.formulaTex', () => {
    const base = makeSampleExplanation();
    const leaky = makeSampleExplanation({
      whyExplanations: {
        ...base.whyExplanations,
        textbook: {
          title: '解説',
          body: '変形すると次のようになる',
          formulaTex: '2x = 8 \\Rightarrow x = 4',
        },
      },
    });
    const findings = detectSpoilerLeaks(leaky);
    expect(findings.some((f) => f.location === 'whyExplanations.textbook.formulaTex')).toBe(true);
  });

  it('flags declarative non-math choice spoilers (English/Japanese) without false positives', () => {
    const base = makeSampleExplanation();
    const leakyEnglish = makeSampleExplanation({
      identifiedUnitId: 'eng_j1_third_singular',
      nextStepHint: {
        firstAction: 'この場合は「play」を選ぼう。',
        checkQuestion: 'どうして原形になるのかな？',
      },
      answerPath: {
        steps: ['Doesが三単現のsを引き受けている'],
        finalAnswerTex: '\\text{play}',
      },
    });
    expect(
      detectSpoilerLeaks(leakyEnglish).some((f) => f.location === 'nextStepHint.firstAction'),
    ).toBe(true);

    const safeEnglish = makeSampleExplanation({
      identifiedUnitId: 'eng_j1_third_singular',
      nextStepHint: {
        firstAction: 'play と plays のどちらがたすきを渡したあとの形か見比べよう。',
        checkQuestion: 'Does があるとき、動詞はどんな形になるかな？',
      },
      answerPath: {
        steps: ['Doesが三単現のsを引き受けている'],
        finalAnswerTex: '\\text{play}',
      },
    });
    expect(detectSpoilerLeaks(safeEnglish)).toEqual([]);

    const leakyPhrase = makeSampleExplanation({
      ...base,
      nextStepHint: {
        firstAction: '正解の敬語は「いらっしゃる」です。',
        checkQuestion: '主語は誰かな？',
      },
    });
    expect(detectSpoilerLeaks(leakyPhrase).length).toBeGreaterThan(0);
  });
});

describe('validateLatexExpressions', () => {
  it('passes valid KaTeX expressions', () => {
    expect(validateLatexExpressions(makeSampleExplanation())).toEqual([]);
    expect(isValidSingleLatex('\\frac{1}{2} + \\sqrt{3}')).toBe(true);
  });

  it('detects broken LaTeX syntax', () => {
    const broken = makeSampleExplanation({
      whyExplanations: {
        ...makeSampleExplanation().whyExplanations,
        textbook: {
          title: '壊れた式',
          body: 'テスト',
          formulaTex: '\\frac{1}{2',
        },
      },
    });
    const errors = validateLatexExpressions(broken);
    expect(errors.length).toBe(1);
    expect(errors[0]?.location).toBe('whyExplanations.textbook.formulaTex');
  });
});
