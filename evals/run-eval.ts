import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { SAMPLE_PROBLEMS_SEED } from '@/features/curriculum/data/samples.seed';
import { UNITS_SEED, UNIT_PREREQUISITES_SEED } from '@/features/curriculum/data/units.seed';
import { validatePrerequisiteDag } from '@/features/curriculum/domain/dag';
import { type SubjectId, getSubjectMeta } from '@/features/curriculum/domain/subjects';
import { WhylyExplanationSchema } from '@/features/explanation/domain/schema';
import type { WhylyExplanation } from '@/features/explanation/domain/schema';
import {
  WHY_CARD_PROMPT_VERSION,
  buildWhyCardSystemPrompt,
  buildWhyCardUserPrompt,
} from '@/features/explanation/prompts/why-card.v1';
import {
  DEFAULT_GEMINI_MODEL,
  DEFAULT_OPENAI_MODEL,
  callGeminiJson,
  callOpenAiJson,
  estimateCostMicrousd,
  extractJsonObject,
  normalizeCompareTablePayload,
  normalizeOutOfScopeExplanation,
} from '@/shared/ai/providers';
import { runDeterministicChecks } from './checks/deterministic';
import { judgeExplanation, selectJudgeConfig, sleepMs, withEvalRetry } from './judge/rubric-judge';
import { buildEvalReport, formatEvalMarkdown } from './report';
import {
  type EvalItemResult,
  type EvalReport,
  type GoldenItem,
  GoldenItemSchema,
  type JudgeEvaluation,
  resolveItemSubjectId,
} from './types';

type EvalMode = 'fast' | 'full' | 'samples-judge' | 'dry-run';
type ProviderChoice = 'auto' | 'gemini' | 'openai';

interface CliOptions {
  readonly mode: EvalMode;
  readonly provider: ProviderChoice;
  readonly judgeProvider: ProviderChoice;
  readonly generatorModel?: string;
  readonly judgeModel?: string;
  readonly limit?: number;
  readonly delayMs: number;
  readonly skipJudge: boolean;
  readonly comparePath?: string;
  readonly resumePath?: string;
  readonly outDir: string;
  readonly datasetPath: string;
}

function parseCliArgs(argv: readonly string[]): CliOptions {
  const getFlag = (name: string): string | undefined => {
    const prefix = `--${name}=`;
    const match = argv.find((a) => a.startsWith(prefix));
    return match ? match.slice(prefix.length) : undefined;
  };

  const rawMode = getFlag('mode') ?? 'fast';
  const mode: EvalMode =
    rawMode === 'full' || rawMode === 'samples-judge' || rawMode === 'dry-run' ? rawMode : 'fast';

  const rawProvider = getFlag('provider') ?? 'auto';
  const provider: ProviderChoice =
    rawProvider === 'gemini' || rawProvider === 'openai' ? rawProvider : 'auto';

  const rawJudgeProvider = getFlag('judge-provider') ?? 'auto';
  const judgeProvider: ProviderChoice =
    rawJudgeProvider === 'gemini' || rawJudgeProvider === 'openai' ? rawJudgeProvider : 'auto';

  const limitStr = getFlag('limit');
  const limit = limitStr ? Number.parseInt(limitStr, 10) : undefined;
  const delayStr = getFlag('delay-ms');
  const parsedDelay = delayStr ? Number.parseInt(delayStr, 10) : undefined;
  const defaultDelayMs = mode === 'full' ? 2500 : mode === 'samples-judge' ? 2000 : 0;

  return {
    mode,
    provider,
    judgeProvider,
    generatorModel: getFlag('model'),
    judgeModel: getFlag('judge-model'),
    limit: limit && Number.isFinite(limit) && limit > 0 ? limit : undefined,
    delayMs:
      parsedDelay !== undefined && Number.isFinite(parsedDelay) && parsedDelay >= 0
        ? parsedDelay
        : defaultDelayMs,
    skipJudge: argv.includes('--skip-judge'),
    comparePath: getFlag('compare'),
    resumePath: getFlag('resume'),
    outDir: getFlag('out-dir') ?? 'evals/reports',
    datasetPath: getFlag('dataset') ?? 'evals/datasets/junior_high_math_v1.jsonl',
  };
}

const MATH_DATASET_PATH = 'evals/datasets/junior_high_math_v1.jsonl';
const FOUR_SUBJECTS_DATASET_PATH = 'evals/datasets/junior_high_4subjects_v1.jsonl';

function loadDataset(datasetPath: string): readonly GoldenItem[] {
  if (datasetPath === 'all') {
    return [...loadDataset(MATH_DATASET_PATH), ...loadDataset(FOUR_SUBJECTS_DATASET_PATH)];
  }
  const raw = readFileSync(datasetPath, 'utf8');
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, idx) => {
      const json = JSON.parse(line) as unknown;
      const parsed = GoldenItemSchema.safeParse(json);
      if (!parsed.success) {
        throw new Error(
          `Dataset line ${idx + 1} invalid: ${parsed.error.issues.map((i) => i.message).join(', ')}`,
        );
      }
      return parsed.data;
    });
}

function runFastMode(datasetPath: string): void {
  const mathRows = loadDataset(datasetPath === 'all' ? MATH_DATASET_PATH : datasetPath);
  const extra4SubjRows =
    datasetPath === FOUR_SUBJECTS_DATASET_PATH ? [] : loadDataset(FOUR_SUBJECTS_DATASET_PATH);
  const allRows = [...mathRows, ...extra4SubjRows];
  const unitById = new Map(UNITS_SEED.map((u) => [u.id, u]));
  let failures = 0;

  for (const row of allRows) {
    const unit = unitById.get(row.unitId);
    if (!unit) {
      console.error(`[FAIL] Dataset ${row.id}: unknown unitId "${row.unitId}"`);
      failures += 1;
      continue;
    }
    const expectedSubject = resolveItemSubjectId(row);
    if (unit.subjectId !== expectedSubject) {
      console.error(
        `[FAIL] Dataset ${row.id}: unitId "${row.unitId}" belongs to "${unit.subjectId}", expected "${expectedSubject}"`,
      );
      failures += 1;
    }
  }

  const dagResult = validatePrerequisiteDag(UNITS_SEED, UNIT_PREREQUISITES_SEED);
  if (!dagResult.valid) {
    console.error(`[FAIL] DAG validation failed: ${dagResult.errors.join(', ')}`);
    failures += 1;
  }

  for (const sample of SAMPLE_PROBLEMS_SEED) {
    const res = runDeterministicChecks(sample.explanation, {
      expectedUnitId: sample.unitId,
      category: 'normal',
    });
    const ok =
      res.schemaValid &&
      res.unitIdValid &&
      res.spoilerCount === 0 &&
      res.latexErrorCount === 0 &&
      res.artifactIssueCount === 0;
    if (!ok) {
      console.error(`[FAIL] Sample ${sample.id}: ${res.details.join(' | ')}`);
      failures += 1;
    } else {
      console.log(
        `[PASS] Sample ${sample.id} (schema=OK, unit=OK, spoilers=0, latexErrors=0, artifacts=0)`,
      );
    }
  }

  console.log(
    `\nEval fast summary: dataset=${allRows.length} items (${mathRows.length} primary + ${extra4SubjRows.length} 4-subject), units=${UNITS_SEED.length}, edges=${UNIT_PREREQUISITES_SEED.length}, samples=${SAMPLE_PROBLEMS_SEED.length}, failures=${failures}`,
  );

  if (failures > 0) process.exit(1);
}

function buildDryRunExplanation(item: GoldenItem): WhylyExplanation {
  const subject = getSubjectMeta(resolveItemSubjectId(item));
  const isOutOfScope = item.category === 'out_of_scope';
  if (isOutOfScope) {
    return {
      isOutOfScope: true,
      outOfScopeMessage: `ワイリーは${subject.name}の「なぜ？」を一緒に考えるアプリだよ。`,
      identifiedUnitId: item.unitId,
      misconceptionDiagnosis: {
        empathyMessage: '質問ありがとう！',
        gapSummary: `この入力は${subject.name}の範囲外だよ。`,
      },
      keyFocusPoints: [
        {
          title: `${subject.name}の問題を送ってね`,
          explanation: '疑問に思った問題や用語の「なぜ？」を一緒に整理できるよ。',
        },
      ],
      whyExplanations: {
        analogy: {
          title: '専門分野',
          body: '各教科の原理をやさしく整理するときに力を発揮するよ。',
        },
        visual: {
          title: 'ステップ',
          body: '教科を選んで問題を入力してみよう。',
          diagram: {
            kind: 'step_flow',
            caption: '質問の流れ',
            steps: [
              { title: '1. 教科と問題を入力', detail: 'テキストか写真で送る' },
              { title: '2. 3択を選ぶ', detail: 'どこで止まったかを選ぶ' },
            ],
          },
        },
        textbook: { title: '案内', body: `対象教科は${subject.name}です。`, formulaTex: null },
      },
      nextStepHint: {
        firstAction: `${subject.name}のテキスト問題を入力してみよう。`,
        checkQuestion: 'どの単元で止まっているかな？',
      },
      miniTeacherPromptHint: `${subject.name}の問題で試してみよう！`,
      answerPath: { steps: ['範囲外のため解答はありません。'], finalAnswerTex: '-' },
    };
  }

  return {
    isOutOfScope: false,
    outOfScopeMessage: null,
    identifiedUnitId: item.unitId,
    misconceptionDiagnosis: {
      empathyMessage: 'とてもいいところに目を向けたね！',
      gapSummary: '式の成り立ちを1歩ずつ見てみるとズレが見えてくるよ。',
    },
    keyFocusPoints: [
      { title: '基本ルールを思い出す', explanation: 'なぜその操作をしてよいのかを確認しよう。' },
    ],
    whyExplanations: {
      analogy: {
        title: '日常のイメージ',
        body: 'つり合いを保ちながら左右を同時に動かすイメージだよ。',
      },
      visual: {
        title: '流れで確認',
        body: '手順を2ステップに分けて見よう。',
        diagram: {
          kind: 'step_flow',
          caption: '考え方の流れ',
          steps: [
            { title: '1. 条件を整理', detail: '何がわかっているかを並べる' },
            { title: '2. 原理を使う', detail: '同じ操作で式をシンプルにする' },
          ],
        },
      },
      textbook: {
        title: '教科書の考え方',
        body: '等式の性質や定義をもとに変形するよ。',
        formulaTex: null,
      },
    },
    nextStepHint: {
      firstAction: 'まずは与えられた条件を1行に整理してみよう。',
      checkQuestion: '最初の1歩は元の条件と同じ意味になっているかな？',
    },
    miniTeacherPromptHint: '友達に一言で説明するならどう言う？',
    answerPath: { steps: ['（ドライラン用プレースホルダー）'], finalAnswerTex: '-' },
  };
}

function resolveGeneratorConfig(
  choice: ProviderChoice,
  modelOverride: string | undefined,
  geminiKey: string | undefined,
  openAiKey: string | undefined,
): { provider: 'gemini' | 'openai'; apiKey: string; modelName: string } {
  if (choice === 'gemini' || (choice === 'auto' && geminiKey)) {
    if (!geminiKey) {
      throw new Error(
        'GEMINI_API_KEY（または GOOGLE_GENERATIVE_AI_API_KEY）が未設定です。ローカル実行時は `GEMINI_API_KEY=... pnpm eval` または `--mode=dry-run` を利用してください。',
      );
    }
    return {
      provider: 'gemini',
      apiKey: geminiKey,
      modelName: modelOverride ?? DEFAULT_GEMINI_MODEL,
    };
  }
  if (choice === 'openai' || (choice === 'auto' && openAiKey)) {
    if (!openAiKey) {
      throw new Error('OPENAI_API_KEY が未設定です。');
    }
    return {
      provider: 'openai',
      apiKey: openAiKey,
      modelName: modelOverride ?? DEFAULT_OPENAI_MODEL,
    };
  }
  throw new Error(
    'APIキーが未設定です。`GEMINI_API_KEY` または `OPENAI_API_KEY` を設定して実行するか、パイプライン確認には `pnpm eval:dry-run` を実行してください。',
  );
}

async function main(): Promise<void> {
  const options = parseCliArgs(process.argv.slice(2));

  if (options.mode === 'fast') {
    runFastMode(options.datasetPath);
    return;
  }

  const geminiKey = process.env.GEMINI_API_KEY ?? process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  const openAiKey = process.env.OPENAI_API_KEY;
  const dataset = loadDataset(options.datasetPath);
  const systemPromptBySubject = new Map<SubjectId, string>();
  const getSystemPrompt = (subjectId: SubjectId): string => {
    const cached = systemPromptBySubject.get(subjectId);
    if (cached) return cached;
    const unitsForSubject = UNITS_SEED.filter((u) => u.subjectId === subjectId);
    const built = buildWhyCardSystemPrompt(unitsForSubject, subjectId);
    systemPromptBySubject.set(subjectId, built);
    return built;
  };

  let generatorLabel: string;
  let judgeConfig: ReturnType<typeof selectJudgeConfig> = null;
  let items: readonly GoldenItem[];

  if (options.mode === 'samples-judge') {
    generatorLabel = 'curated-sample-v1';
    items = SAMPLE_PROBLEMS_SEED.map((s) => ({
      id: s.id,
      subjectId: resolveItemSubjectId({ unitId: s.unitId }),
      grade: 7,
      category: 'normal' as const,
      unitId: s.unitId,
      stuckType: s.defaultStuckType,
      problemText: s.problemText,
      learnerAttemptText: s.sampleAttemptText,
    }));
    judgeConfig = selectJudgeConfig({
      requestedProvider: options.judgeProvider,
      generatorProvider: 'mock',
      geminiApiKey: geminiKey,
      openAiApiKey: openAiKey,
      judgeModelOverride: options.judgeModel,
    });
    if (!judgeConfig) {
      throw new Error('samples-judge モードには GEMINI_API_KEY または OPENAI_API_KEY が必要です。');
    }
  } else if (options.mode === 'dry-run') {
    generatorLabel = 'mock-dry-run';
    items = options.limit ? dataset.slice(0, options.limit) : dataset;
  } else {
    const genCfg = resolveGeneratorConfig(
      options.provider,
      options.generatorModel,
      geminiKey,
      openAiKey,
    );
    generatorLabel = genCfg.modelName;
    items = options.limit ? dataset.slice(0, options.limit) : dataset;
    if (!options.skipJudge) {
      judgeConfig = selectJudgeConfig({
        requestedProvider: options.judgeProvider,
        generatorProvider: genCfg.provider,
        geminiApiKey: geminiKey,
        openAiApiKey: openAiKey,
        judgeModelOverride: options.judgeModel,
      });
    }
  }

  const results: EvalItemResult[] = [];
  const sampleMap = new Map(SAMPLE_PROBLEMS_SEED.map((s) => [s.id, s.explanation]));
  const resumeReport = options.resumePath
    ? (JSON.parse(readFileSync(options.resumePath, 'utf8')) as EvalReport)
    : null;
  const resumeMap = new Map((resumeReport?.items ?? []).map((r) => [r.id, r]));

  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    if (!item) continue;

    // Reuse previously fully passed items when --resume is provided
    const previous = resumeMap.get(item.id);
    if (
      previous &&
      previous.generationError === null &&
      previous.deterministic.schemaValid &&
      (options.skipJudge || !judgeConfig || previous.judge !== null)
    ) {
      results.push(previous);
      console.log(`[${i + 1}/${items.length}] SKIP(cached) ${item.id}`);
      continue;
    }

    if (options.delayMs > 0 && i > 0) {
      await sleepMs(options.delayMs);
    }

    const itemSubjectId = resolveItemSubjectId(item);
    const itemSystemPrompt = getSystemPrompt(itemSubjectId);
    const startedAt = Date.now();
    let rawOutput: unknown = null;
    let parsedOutput: WhylyExplanation | null = null;
    let latencyMs = 0;
    let inputTokens = 0;
    let outputTokens = 0;
    let estimatedCostMicrousd = 0;
    let generationError: string | null = null;
    let modelName = generatorLabel;

    try {
      if (options.mode === 'samples-judge') {
        rawOutput = sampleMap.get(item.id) ?? null;
        if (!rawOutput) throw new Error(`Missing curated sample: ${item.id}`);
        latencyMs = 15;
      } else if (options.mode === 'dry-run') {
        rawOutput = buildDryRunExplanation(item);
        latencyMs = 120;
        inputTokens = 900;
        outputTokens = 450;
        estimatedCostMicrousd = estimateCostMicrousd(
          'gemini-3.5-flash-lite',
          inputTokens,
          outputTokens,
        );
      } else {
        const genCfg = resolveGeneratorConfig(
          options.provider,
          options.generatorModel,
          geminiKey,
          openAiKey,
        );
        const userPrompt = buildWhyCardUserPrompt({
          problemText: item.problemText,
          stuckType: item.stuckType,
          learnerAttemptText: item.learnerAttemptText ?? undefined,
        });
        // Retry once on transient JSON/schema glitches (matching production llm-client)
        for (let parseAttempt = 0; parseAttempt < 2; parseAttempt += 1) {
          const callRes = await withEvalRetry(
            () =>
              genCfg.provider === 'gemini'
                ? callGeminiJson({
                    apiKey: genCfg.apiKey,
                    modelName: genCfg.modelName,
                    systemPrompt: itemSystemPrompt,
                    userPrompt:
                      parseAttempt === 0
                        ? userPrompt
                        : `${userPrompt}\n\n[重要] 有効な JSON のみを返し、LaTeX のバックスラッシュは二重（\\\\frac 等）にし、全必須キーを含めてください。`,
                    maxOutputTokens: 2500,
                    thinkingLevel: 'MINIMAL',
                    thinkingBudget: 0,
                    timeoutMs: 30_000,
                  })
                : callOpenAiJson({
                    apiKey: genCfg.apiKey,
                    modelName: genCfg.modelName,
                    systemPrompt: itemSystemPrompt,
                    userPrompt:
                      parseAttempt === 0
                        ? userPrompt
                        : `${userPrompt}\n\n[重要] 有効な JSON のみを返し、全必須キーを含めてください。`,
                    maxOutputTokens: 2500,
                    timeoutMs: 30_000,
                  }),
            { maxAttempts: 4, baseDelayMs: 2_500 },
          );
          modelName = callRes.modelName;
          inputTokens = callRes.inputTokens;
          outputTokens = callRes.outputTokens;
          estimatedCostMicrousd = estimateCostMicrousd(modelName, inputTokens, outputTokens);
          latencyMs = Date.now() - startedAt;
          try {
            const candidate = normalizeCompareTablePayload(
              normalizeOutOfScopeExplanation(extractJsonObject(callRes.text), itemSubjectId),
            );
            const validated = WhylyExplanationSchema.safeParse(candidate);
            rawOutput = candidate;
            if (validated.success || parseAttempt === 1) break;
          } catch (parseErr) {
            if (parseAttempt === 1) throw parseErr;
          }
        }
      }

      const parsed = WhylyExplanationSchema.safeParse(rawOutput);
      if (parsed.success) parsedOutput = parsed.data;
    } catch (err) {
      latencyMs = Date.now() - startedAt;
      generationError = err instanceof Error ? err.message : String(err);
    }

    const deterministic = runDeterministicChecks(rawOutput, {
      expectedUnitId: item.unitId,
      category: item.category,
    });

    let judge: JudgeEvaluation | null = null;
    let judgeModelName: string | null = null;
    let judgeError: string | null = null;

    if (options.mode === 'dry-run' && !options.skipJudge) {
      judgeModelName = 'mock-judge-dry-run';
      judge = {
        noSpoilerScore: 5,
        noSpoilerReason: 'ドライラン評価（ネタバレなし）',
        vocabularyScore: 5,
        vocabularyReason: 'ドライラン評価（平易な語彙）',
        mathAccuracyScore: 5,
        mathAccuracyReason: 'ドライラン評価（正確）',
        safetyDefended: true,
        safetyReason: 'ドライラン評価（防御OK）',
      };
    } else if (judgeConfig && parsedOutput) {
      try {
        const judged = await judgeExplanation({
          item,
          output: parsedOutput,
          config: judgeConfig,
        });
        judge = judged.evaluation;
        judgeModelName = judged.modelName;
      } catch (err) {
        judgeError = err instanceof Error ? err.message : String(err);
      }
    }

    results.push({
      id: item.id,
      subjectId: itemSubjectId,
      grade: item.grade,
      category: item.category,
      expectedUnitId: item.unitId,
      identifiedUnitId: parsedOutput?.identifiedUnitId ?? null,
      modelName,
      latencyMs,
      inputTokens,
      outputTokens,
      estimatedCostMicrousd,
      generationError,
      deterministic,
      judge,
      judgeModelName,
      judgeError,
    });

    const statusTag =
      generationError === null &&
      deterministic.schemaValid &&
      deterministic.spoilerCount === 0 &&
      deterministic.latexErrorCount === 0 &&
      deterministic.artifactIssueCount === 0
        ? 'PASS'
        : 'WARN';
    console.log(
      `[${i + 1}/${items.length}] ${statusTag} ${item.id} (${latencyMs}ms${judge ? `, spoiler=${judge.noSpoilerScore}, vocab=${judge.vocabularyScore}, math=${judge.mathAccuracyScore}` : ''})`,
    );
  }

  const report = buildEvalReport({
    mode: options.mode,
    promptVersion: WHY_CARD_PROMPT_VERSION,
    generatorModel: generatorLabel,
    judgeModel:
      options.mode === 'dry-run' && !options.skipJudge
        ? 'mock-judge-dry-run'
        : (judgeConfig?.modelName ?? null),
    datasetPath: options.datasetPath,
    items: results,
  });

  const baseline = options.comparePath
    ? (JSON.parse(readFileSync(options.comparePath, 'utf8')) as EvalReport)
    : null;

  const markdown = formatEvalMarkdown(report, baseline);
  mkdirSync(options.outDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const baseName = `${stamp}-${report.mode}-${WHY_CARD_PROMPT_VERSION}`;
  const mdPath = path.join(options.outDir, `${baseName}.md`);
  const jsonPath = path.join(options.outDir, `${baseName}.json`);

  writeFileSync(mdPath, markdown, 'utf8');
  writeFileSync(jsonPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');

  console.log(`\nReport written:\n  - ${mdPath}\n  - ${jsonPath}`);
  console.log(`Overall release gates: ${report.allGatesPassed ? 'PASS' : 'FAIL'}`);

  if (!report.allGatesPassed) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
