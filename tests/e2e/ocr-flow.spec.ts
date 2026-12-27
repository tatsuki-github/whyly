import { expect, test } from '@playwright/test';

// Valid 1x1 PNG buffer for exercising browser canvas compression + file input upload
const TINY_PNG_BUFFER = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64',
);

test.describe('Whyly mobile (375px) OCR input flows', () => {
  test('成功＋低確信度＋PII警告：文字起こし結果を確認・編集できる', async ({ page }) => {
    await page.route('**/api/ocr', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          extractedProblemText: '次の方程式を解きなさい。\n2x + 3 = 11',
          extractedLearnerAttempt: '2x = 11 + 3',
          confidence: 0.58,
          containsPersonalInfoWarning: true,
          isEmpty: false,
          isLowConfidence: true,
        }),
      });
    });

    await page.goto('/ask');
    await page.getByRole('tab', { name: 'ノート写真から' }).click();

    await page.locator('#note-photo-input').setInputFiles({
      name: 'notebook.png',
      mimeType: 'image/png',
      buffer: TINY_PNG_BUFFER,
    });

    await expect(page.getByRole('main').getByRole('status')).toContainText('文字起こししたよ');
    await expect(page.getByText('影やかすれで読み取りの自信が低めです')).toBeVisible();
    await expect(page.getByText('個人情報がないか確認してね')).toBeVisible();
    await expect(page.getByLabel(/問題文/)).toHaveValue('次の方程式を解きなさい。\n2x + 3 = 11');
    await expect(page.getByLabel(/自分の途中式/)).toHaveValue('2x = 11 + 3');

    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
  });

  test('判読不能（isEmpty=true）でもPII警告を隠さず再撮影ガイダンスを出す', async ({ page }) => {
    await page.route('**/api/ocr', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          extractedProblemText: '',
          extractedLearnerAttempt: null,
          confidence: 0,
          containsPersonalInfoWarning: true,
          isEmpty: true,
          isLowConfidence: false,
        }),
      });
    });

    await page.goto('/ask');
    await page.getByRole('tab', { name: 'ノート写真から' }).click();
    await page.locator('#note-photo-input').setInputFiles({
      name: 'blurry.png',
      mimeType: 'image/png',
      buffer: TINY_PNG_BUFFER,
    });

    await expect(page.getByRole('main').getByRole('alert')).toContainText(
      '文字を読み取れませんでした',
    );
    await expect(page.getByText('個人情報がないか確認してね')).toBeVisible();
  });

  test('非対応形式は送信前に拒否し、サーバーエラー時はテキスト入力へ誘導する', async ({ page }) => {
    let ocrCalled = false;
    await page.route('**/api/ocr', async (route) => {
      ocrCalled = true;
      await route.fulfill({
        status: 502,
        contentType: 'application/json',
        body: JSON.stringify({
          detail: 'うまく読み取れませんでした。時間をおいてもう一度試してね。',
        }),
      });
    });

    await page.goto('/ask');
    await page.getByRole('tab', { name: 'ノート写真から' }).click();

    await page.locator('#note-photo-input').setInputFiles({
      name: 'vector.svg',
      mimeType: 'image/svg+xml',
      buffer: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>'),
    });
    await expect(page.getByRole('main').getByRole('alert')).toContainText(
      'JPEG / PNG / WebP の画像を選んでね。',
    );
    expect(ocrCalled).toBe(false);

    await page.locator('#note-photo-input').setInputFiles({
      name: 'retry.png',
      mimeType: 'image/png',
      buffer: TINY_PNG_BUFFER,
    });
    await expect(page.getByRole('main').getByRole('alert')).toContainText(
      'うまく読み取れませんでした',
    );
    expect(ocrCalled).toBe(true);
    await expect(page.getByLabel(/問題文/)).toBeEditable();
  });

  test('図あり検出（hasDiagram=true）：PIIなしは初期オンで送信され、PII警告ありは初期オフになる', async ({
    page,
  }) => {
    let sentDiagramUrl = '';
    await page.route('**/api/ocr', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          extractedProblemText: '右の図で ∠x の大きさを求めなさい。',
          extractedLearnerAttempt: null,
          hasDiagram: true,
          confidence: 0.9,
          containsPersonalInfoWarning: false,
          isEmpty: false,
          isLowConfidence: false,
        }),
      });
    });
    await page.route('**/api/sessions', async (route) => {
      const body = route.request().postDataJSON() as { diagramImageDataUrl?: string };
      sentDiagramUrl = body.diagramImageDataUrl ?? '';
      await route.fulfill({
        status: 422,
        contentType: 'application/json',
        body: JSON.stringify({ detail: 'テスト用停止' }),
      });
    });

    await page.goto('/ask');
    await page.getByRole('tab', { name: 'ノート写真から' }).click();
    await page.locator('#note-photo-input').setInputFiles({
      name: 'triangle.png',
      mimeType: 'image/png',
      buffer: TINY_PNG_BUFFER,
    });

    const toggle = page.getByRole('checkbox', { name: /図・グラフを解説AIにも一時送信する/ });
    await expect(toggle).toBeChecked();
    await page.getByRole('button', { name: /段階的『なぜ』カードを作る/ }).click();
    await expect.poll(() => sentDiagramUrl.length > 0).toBe(true);
    expect(sentDiagramUrl).toMatch(/^data:image\//);

    // 写真を外す button removes preview & stops sending diagramImageDataUrl
    await page.getByRole('button', { name: '写真を外す' }).click();
    await expect(toggle).toHaveCount(0);

    // With PII warning, default must remain UNCHECKED for child-privacy protection
    await page.route('**/api/ocr', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          extractedProblemText: '右の図で ∠x を求めなさい。',
          extractedLearnerAttempt: null,
          hasDiagram: true,
          confidence: 0.85,
          containsPersonalInfoWarning: true,
          isEmpty: false,
          isLowConfidence: false,
        }),
      });
    });
    await page.locator('#note-photo-input').setInputFiles({
      name: 'triangle-pii.png',
      mimeType: 'image/png',
      buffer: TINY_PNG_BUFFER,
    });
    await expect(toggle).not.toBeChecked();
    await expect(
      page.getByText('個人情報が含まれる可能性があるため初期設定はオフです'),
    ).toBeVisible();

    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
  });
});
