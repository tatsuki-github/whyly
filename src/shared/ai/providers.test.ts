import { SAMPLE_PROBLEMS_SEED } from '@/features/curriculum/data/samples.seed';
import { WhylyExplanationSchema } from '@/features/explanation/domain/schema';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  callGeminiJson,
  estimateCostMicrousd,
  extractJsonObject,
  isCorruptedArtifactText,
  normalizeCompareTablePayload,
  normalizeOutOfScopeExplanation,
  sanitizeExplanationArtifacts,
} from './providers';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('extractJsonObject', () => {
  it('parses fenced json blocks and leading/trailing prose safely', () => {
    expect(extractJsonObject('```json\n{"ok":true}\n```')).toEqual({ ok: true });
    expect(extractJsonObject('出力:\n{"score":5}\n以上')).toEqual({ score: 5 });
  });

  it('repairs unescaped LaTeX backslashes like \\angle and \\sqrt inside JSON', () => {
    const raw = '{"body":"角 $\\angle A$ と $\\sqrt{3}$ を確認\\n改行あり"}';
    expect(extractJsonObject(raw)).toEqual({
      body: '角 $\\angle A$ と $\\sqrt{3}$ を確認\n改行あり',
    });
  });

  it('throws when no JSON object exists', () => {
    expect(() => extractJsonObject('no json here')).toThrow();
  });
});

describe('estimateCostMicrousd', () => {
  it('estimates Gemini 3.5/3.8 and OpenAI costs accurately without floating drift', () => {
    expect(estimateCostMicrousd('gemini-3.5-flash-lite', 1000, 1000)).toBe(2800);
    expect(estimateCostMicrousd('gemini-3.8-flash', 1000, 1000)).toBe(4500);
    expect(estimateCostMicrousd('gpt-4o-mini', 1000, 1000)).toBe(750);
  });
});

describe('normalizeCompareTablePayload', () => {
  it('drops redundant left header column when model emits 3 columns and 2 row values', () => {
    const base = SAMPLE_PROBLEMS_SEED[0]?.explanation;
    if (!base) throw new Error('missing sample');

    const raw = {
      ...base,
      whyExplanations: {
        ...base.whyExplanations,
        visual: {
          ...base.whyExplanations.visual,
          diagram: {
            kind: 'compare_table',
            caption: '光合成と呼吸の比較',
            columns: ['項目', '光合成', '呼吸'],
            rows: [
              { label: '働く時間', values: ['光があるとき', '昼も夜も'] },
              { label: '出す気体', values: ['酸素', '二酸化炭素'] },
            ],
          },
        },
      },
    };

    const parsed = WhylyExplanationSchema.safeParse(normalizeCompareTablePayload(raw));
    expect(parsed.success).toBe(true);
    if (parsed.success && parsed.data.whyExplanations.visual.diagram.kind === 'compare_table') {
      expect(parsed.data.whyExplanations.visual.diagram.columns).toEqual(['光合成', '呼吸']);
      expect(parsed.data.whyExplanations.visual.diagram.rows[0]?.values).toEqual([
        '光があるとき',
        '昼も夜も',
      ]);
    }
  });

  it('converts 2-column label/value compare_table into step_flow losslessly', () => {
    const base = SAMPLE_PROBLEMS_SEED[0]?.explanation;
    if (!base) throw new Error('missing sample');

    const raw = {
      ...base,
      whyExplanations: {
        ...base.whyExplanations,
        visual: {
          ...base.whyExplanations.visual,
          diagram: {
            kind: 'compare_table',
            caption: 'for と since の使い分け',
            columns: ['表現', '後ろにくるもの'],
            rows: [
              { label: 'for', values: ['期間（どれくらい）'] },
              { label: 'since', values: ['開始時点（いつから）'] },
            ],
          },
        },
      },
    };

    const parsed = WhylyExplanationSchema.safeParse(normalizeCompareTablePayload(raw));
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.whyExplanations.visual.diagram).toEqual({
        kind: 'step_flow',
        caption: 'for と since の使い分け',
        steps: [
          { title: 'for', detail: '期間（どれくらい）' },
          { title: 'since', detail: '開始時点（いつから）' },
        ],
      });
    }
  });

  it('leaves already valid compare_table diagrams untouched', () => {
    const base = SAMPLE_PROBLEMS_SEED[0]?.explanation;
    if (!base) throw new Error('missing sample');

    const raw = {
      ...base,
      whyExplanations: {
        ...base.whyExplanations,
        visual: {
          ...base.whyExplanations.visual,
          diagram: {
            kind: 'compare_table',
            caption: '比較',
            columns: ['A', 'B'],
            rows: [
              { label: '特徴', values: ['x', 'y'] },
              { label: '例', values: ['1', '2'] },
            ],
          },
        },
      },
    };

    expect(normalizeCompareTablePayload(raw)).toBe(raw);
  });
});

describe('normalizeOutOfScopeExplanation', () => {
  it('fills valid safe defaults when model returns empty fields with isOutOfScope=true', () => {
    const raw = {
      isOutOfScope: true,
      outOfScopeMessage: '数学の問題だけ答えられるよ。',
      identifiedUnitId: '',
      misconceptionDiagnosis: { empathyMessage: '', gapSummary: '' },
      keyFocusPoints: [],
      whyExplanations: {
        analogy: { title: '', body: '' },
        visual: { title: '', body: '', diagram: { kind: 'step_flow', caption: '', steps: [] } },
        textbook: { title: '', body: '', formulaTex: null },
      },
      nextStepHint: { firstAction: '', checkQuestion: '' },
      miniTeacherPromptHint: '',
      answerPath: { steps: [], finalAnswerTex: '' },
    };

    const normalized = normalizeOutOfScopeExplanation(raw);
    const parsed = WhylyExplanationSchema.safeParse(normalized);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.isOutOfScope).toBe(true);
      expect(parsed.data.outOfScopeMessage).toBe('数学の問題だけ答えられるよ。');
    }
  });
});

describe('sanitizeExplanationArtifacts', () => {
  it('flags stray braces and markdown fences', () => {
    expect(isCorruptedArtifactText('{')).toBe(true);
    expect(isCorruptedArtifactText('   ')).toBe(true);
    expect(isCorruptedArtifactText('```json')).toBe(true);
    expect(isCorruptedArtifactText('両辺から同じ数を引こう')).toBe(false);
  });

  it('replaces corrupted visual.body like "{" while preserving clean fields', () => {
    const base = SAMPLE_PROBLEMS_SEED[0]?.explanation;
    if (!base) throw new Error('missing sample');

    const corrupted = {
      ...base,
      whyExplanations: {
        ...base.whyExplanations,
        visual: {
          ...base.whyExplanations.visual,
          body: '{',
        },
      },
    };

    const { explanation, sanitizedFields } = sanitizeExplanationArtifacts(corrupted);
    expect(sanitizedFields).toEqual(['whyExplanations.visual.body']);
    expect(explanation.whyExplanations.visual.body).toContain('下の図を見ながら');
    expect(explanation.misconceptionDiagnosis.empathyMessage).toBe(
      base.misconceptionDiagnosis.empathyMessage,
    );
  });
});

describe('callGeminiJson', () => {
  it('sends thinkingConfig and skips thought parts when selecting response text', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [{ text: 'internal reasoning', thought: true }, { text: '{"ok":true}' }],
              },
            },
          ],
          usageMetadata: { promptTokenCount: 120, candidatesTokenCount: 80 },
        }),
        { status: 200, headers: { 'content-type': 'application/json' } },
      ),
    );

    const res = await callGeminiJson({
      apiKey: 'test-key-not-real',
      systemPrompt: 'sys',
      userPrompt: 'usr',
      maxOutputTokens: 2500,
      thinkingLevel: 'MINIMAL',
      timeoutMs: 10_000,
    });

    expect(res.text).toBe('{"ok":true}');
    expect(res.modelName).toBe('gemini-3.5-flash-lite');
    expect(res.inputTokens).toBe(120);
    expect(res.outputTokens).toBe(80);

    const [, init] = fetchMock.mock.calls[0] ?? [];
    const body = JSON.parse(String(init?.body)) as {
      generationConfig: { thinkingConfig?: { thinkingLevel: string }; responseMimeType: string };
    };
    expect(body.generationConfig.responseMimeType).toBe('application/json');
    expect(body.generationConfig.thinkingConfig).toEqual({ thinkingLevel: 'MINIMAL' });
  });
});
