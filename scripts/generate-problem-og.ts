import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { SAMPLE_PROBLEMS_SEED } from '@/features/curriculum/data/samples.seed';
import { UNITS_SEED } from '@/features/curriculum/data/units.seed';
import {
  PROBLEM_OG_HEIGHT,
  PROBLEM_OG_TEMPLATE_VERSION,
  PROBLEM_OG_WIDTH,
  buildProblemOgCardHtml,
} from '@/features/curriculum/domain/problem-og';
import { chromium } from '@playwright/test';

const OUT_DIR = resolve(process.cwd(), 'public/og/p');
const MANIFEST_PATH = resolve(process.cwd(), '.vinext/problem-og-manifest.json');
const ICON_PATH = resolve(process.cwd(), 'public/icon.svg');
const CONCURRENCY = 4;
const JPEG_QUALITY = 84;

function loadManifest(): Record<string, string> {
  if (!existsSync(MANIFEST_PATH)) return {};
  try {
    const parsed = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function saveManifest(manifest: Record<string, string>): void {
  mkdirSync(resolve(process.cwd(), '.vinext'), { recursive: true });
  writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
}

function parseFlags(): { force: boolean; onlyIds: Set<string> | null } {
  let force = false;
  let onlyIds: Set<string> | null = null;
  for (const arg of process.argv.slice(2)) {
    if (arg === '--force') force = true;
    if (arg.startsWith('--ids=')) {
      const list = arg
        .slice('--ids='.length)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      if (list.length > 0) onlyIds = new Set(list);
    }
  }
  return { force, onlyIds };
}

async function main(): Promise<void> {
  const start = performance.now();
  const { force, onlyIds } = parseFlags();
  const iconSvg = readFileSync(ICON_PATH, 'utf8');
  const unitMap = new Map(UNITS_SEED.map((u) => [u.id, u]));

  mkdirSync(OUT_DIR, { recursive: true });
  const prevManifest = force ? {} : loadManifest();
  const nextManifest: Record<string, string> = {};
  const validIds = new Set(SAMPLE_PROBLEMS_SEED.map((s) => s.id));

  const tasks: Array<{ id: string; hash: string; html: string; outPath: string }> = [];
  let skipped = 0;

  for (const sample of SAMPLE_PROBLEMS_SEED) {
    const unit = unitMap.get(sample.unitId);
    if (!unit) {
      throw new Error(`Missing unit "${sample.unitId}" for sample "${sample.id}"`);
    }
    const input = {
      subjectId: sample.subjectId,
      gradeLevel: unit.gradeLevel,
      unitTitle: unit.title,
      mextAspect: sample.mextAspect ?? 'thinking',
      difficulty: sample.difficulty ?? 2,
      title: sample.title,
      problemText: sample.problemText,
      iconSvg,
    } as const;
    const hash = createHash('sha256')
      .update(PROBLEM_OG_TEMPLATE_VERSION)
      .update(JSON.stringify(input))
      .digest('hex')
      .slice(0, 16);

    const outPath = resolve(OUT_DIR, `${sample.id}.jpg`);
    nextManifest[sample.id] = hash;

    if (onlyIds && !onlyIds.has(sample.id)) {
      if (prevManifest[sample.id]) nextManifest[sample.id] = prevManifest[sample.id];
      skipped += 1;
      continue;
    }

    if (!force && prevManifest[sample.id] === hash && existsSync(outPath)) {
      skipped += 1;
      continue;
    }

    tasks.push({ id: sample.id, hash, html: buildProblemOgCardHtml(input), outPath });
  }

  let removed = 0;
  if (!onlyIds) {
    for (const file of readdirSync(OUT_DIR)) {
      if (!file.endsWith('.jpg')) continue;
      const id = file.slice(0, -4);
      if (!validIds.has(id)) {
        rmSync(resolve(OUT_DIR, file));
        removed += 1;
      }
    }
  }

  let generated = 0;
  if (tasks.length > 0) {
    const browser = await chromium.launch();
    try {
      const workers = Array.from({ length: Math.min(CONCURRENCY, tasks.length) }, async () => {
        const page = await browser.newPage({
          viewport: { width: PROBLEM_OG_WIDTH, height: PROBLEM_OG_HEIGHT },
          deviceScaleFactor: 1,
        });
        while (tasks.length > 0) {
          const item = tasks.pop();
          if (!item) break;
          await page.setContent(item.html, { waitUntil: 'domcontentloaded' });
          await page.screenshot({
            path: item.outPath,
            type: 'jpeg',
            quality: JPEG_QUALITY,
          });
          generated += 1;
        }
        await page.close();
      });
      await Promise.all(workers);
    } finally {
      await browser.close();
    }
  }

  saveManifest(nextManifest);
  const elapsedSec = ((performance.now() - start) / 1000).toFixed(2);
  console.log(
    `Generated ${generated} OGP cards (skipped ${skipped}, removed ${removed}) in ${elapsedSec}s → public/og/p/`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
