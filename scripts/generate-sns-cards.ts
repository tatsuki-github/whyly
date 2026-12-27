import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { SAMPLE_PROBLEMS_SEED } from '@/features/curriculum/data/samples.seed';
import { UNITS_SEED } from '@/features/curriculum/data/units.seed';
import {
  CURATED_SNS_MISTAKE_IDS,
  SNS_CARD_HEIGHT,
  SNS_CARD_WIDTH,
  buildSnsMistakeCardHtml,
  buildSnsPostCaption,
} from '@/features/curriculum/domain/sns-mistake-card';
import { chromium } from '@playwright/test';

const OUT_DIR = resolve(process.cwd(), 'docs/sns-cards');
const ICON_PATH = resolve(process.cwd(), 'public/icon.svg');

async function main(): Promise<void> {
  const start = performance.now();
  mkdirSync(OUT_DIR, { recursive: true });
  const iconSvg = readFileSync(ICON_PATH, 'utf8');
  const unitMap = new Map(UNITS_SEED.map((u) => [u.id, u]));
  const sampleMap = new Map(SAMPLE_PROBLEMS_SEED.map((s) => [s.id, s]));

  const browser = await chromium.launch();
  const captions: string[] = [
    '# SNS 発信テンプレート（「よくある間違い 1分図解」・全10枚）',
    '',
    '和紙×罫線デザイン（`1080×1350` 4:5 縦型 JPEG）の投稿素材です。X / Instagram / note / TikTok カルーセルにそのまま添付できます。',
    '',
  ];

  try {
    const context = await browser.newContext({
      viewport: { width: SNS_CARD_WIDTH, height: SNS_CARD_HEIGHT },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    for (const [index, sampleId] of CURATED_SNS_MISTAKE_IDS.entries()) {
      const sample = sampleMap.get(sampleId);
      if (!sample) {
        throw new Error(`Missing curated SNS sample: ${sampleId}`);
      }
      const unit = unitMap.get(sample.unitId);
      if (!unit) {
        throw new Error(`Missing unit "${sample.unitId}" for sample "${sampleId}"`);
      }

      const mistakeText =
        sample.sampleAttemptText ?? sample.explanation.misconceptionDiagnosis.gapSummary;
      const html = buildSnsMistakeCardHtml({
        sampleId: sample.id,
        subjectId: sample.subjectId,
        unitId: unit.id,
        gradeLevel: unit.gradeLevel,
        unitTitle: unit.title,
        title: sample.title,
        mistakeText,
        keyPointText: unit.summary30s,
        formulaTex: unit.keyFormulaTex,
        problemText: sample.problemText,
        iconSvg,
      });

      const fileName = `${String(index + 1).padStart(2, '0')}-${sample.subjectId}-${sample.id}.jpg`;
      await page.setContent(html, { waitUntil: 'load' });
      await page.screenshot({
        path: resolve(OUT_DIR, fileName),
        type: 'jpeg',
        quality: 86,
      });

      const caption = buildSnsPostCaption({
        subjectId: sample.subjectId,
        unitId: unit.id,
        sampleId: sample.id,
        gradeLevel: unit.gradeLevel,
        unitTitle: unit.title,
        title: sample.title,
        mistakeText,
      });
      captions.push(
        `## ${index + 1}. ${sample.title}（\`${fileName}\`）`,
        '',
        '```text',
        caption,
        '```',
        '',
      );
    }
    await context.close();
  } finally {
    await browser.close();
  }

  writeFileSync(resolve(OUT_DIR, 'POST_CAPTIONS.md'), `${captions.join('\n')}\n`, 'utf8');
  const elapsed = ((performance.now() - start) / 1000).toFixed(2);
  console.log(
    `Generated ${CURATED_SNS_MISTAKE_IDS.length} SNS mistake cards + POST_CAPTIONS.md in ${elapsed}s → docs/sns-cards/`,
  );
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
