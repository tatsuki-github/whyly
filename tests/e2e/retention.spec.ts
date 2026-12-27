import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) re-visit & retention UX', () => {
  test('初回訪問は非表示・再訪問時のみ「つづきから」1行が表示される（375px）', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');
    await expect(page.getByText('つづきから：')).toBeHidden();

    // Create 1 unfinished sample session (step 1)
    const createRes = await page.request.post('/api/sessions', {
      data: {
        subjectId: 'math',
        inputMode: 'sample',
        sampleProblemId: 'sample_j2_linear_func',
        problemText:
          '一次関数 y = 2x − 3 のグラフの特徴を説明し、x = 0 のときと x = 2 のときの y の値を求めなさい。',
        stuckType: 'dont_understand_problem',
      },
    });
    expect(createRes.status()).toBe(201);
    const { sessionId } = (await createRes.json()) as { sessionId: string };

    await page.goto('/');
    const resumeLink = page.getByRole('link', { name: /つづきから：/ });
    await expect(resumeLink).toBeVisible();
    await expect(resumeLink).toHaveAttribute('href', `/sessions/${sessionId}`);
    await expect(resumeLink).toContainText('一次関数とグラフ');

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
    expect(pageErrors).toEqual([]);
  });

  test('テスト範囲クリア数・.icsカレンダー登録・ホーム画面ガイド（375px）', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/practice');

    // Pin 1 unit -> scoped progress shows (0 / 3 問クリア)
    const pinBtn = page.getByRole('button', { name: /をテスト範囲に追加/ }).first();
    await expect(async () => {
      if ((await pinBtn.getAttribute('aria-pressed')) !== 'true') {
        await pinBtn.click();
      }
      await expect(page.getByText('（0 / 3 問クリア）')).toBeVisible({ timeout: 500 });
    }).toPass();

    // Set test date to +14 days and download .ics reminder
    const target = new Date();
    target.setDate(target.getDate() + 14);
    const ymd = `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, '0')}-${String(target.getDate()).padStart(2, '0')}`;

    await page.getByRole('button', { name: 'テスト日を設定' }).click();
    await page.locator('#exam-date-input').fill(ymd);
    await expect(page.getByRole('button', { name: 'あと 14 日' })).toBeVisible();

    await page.getByRole('button', { name: 'あと 14 日' }).click();
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'カレンダーに復習メモを入れる' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('whyly-exam-reminder.ics');
    await expect(
      page.getByText('カレンダー用メモを保存しました（7日前・2日前の19:00）。'),
    ).toBeVisible();

    // Add-to-home modal opens cleanly and closes on Escape
    await page.getByRole('button', { name: 'ホーム画面に残す' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('テスト前にすぐ開けるよう残す');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
    expect(pageErrors).toEqual([]);
  });

  test('LINE 内ブラウザでは「ブラウザで開く」案内を表示する', async ({ browser }) => {
    const ctx = await browser.newContext({
      viewport: { width: 375, height: 812 },
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Line/14.0.0',
    });
    try {
      const page = await ctx.newPage();
      await page.goto('/practice');
      await expect(page.getByRole('button', { name: 'ブラウザで開く' })).toBeVisible();
      await page.getByRole('button', { name: 'ブラウザで開く' }).click();
      await expect(page.getByRole('dialog')).toContainText('LINE内ブラウザをお使いです');
    } finally {
      await ctx.close();
    }
  });
});
