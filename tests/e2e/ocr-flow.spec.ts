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
});
