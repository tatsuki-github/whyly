import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) home camera shortcut & 1-tap rephrase', () => {
  test('ホーム「ノートを撮る」直結 → /ask?mode=ocr でカメラ撮影ボタンが開き、生成中3段階表示を確認', async ({
    page,
  }) => {
    await page.goto('/');
    const cameraLink = page.getByRole('link', { name: 'ノートの写真をそのまま撮って質問する' });
    await expect(cameraLink).toBeVisible();
    await cameraLink.click();

    await expect(page).toHaveURL(/\/ask\?mode=ocr/);
    await expect(page.getByRole('tab', { name: 'ノート写真から' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page.locator('#note-camera-input')).toHaveAttribute('capture', 'environment');
    await expect(page.getByText('カメラで撮る')).toBeVisible();
    await expect(page.getByText('写真を選ぶ')).toBeVisible();

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

    // Verify 3-stage generation card renders while POST /api/sessions is in flight
    let releaseSubmit: (() => void) | undefined;
    const submitGate = new Promise<void>((resolve) => {
      releaseSubmit = resolve;
    });
    await page.route('**/api/sessions', async (route) => {
      if (route.request().method() === 'POST') {
        await submitGate;
        await route.fulfill({
          status: 503,
          contentType: 'application/json',
          body: JSON.stringify({ detail: 'テスト用の一時エラー' }),
        });
        return;
      }
      await route.continue();
    });

    const sampleProblem = '2x + 3 = 11 を解きなさい。';
    const problemInput = page.locator('#problem-text');
    await expect(async () => {
      await problemInput.click();
      await problemInput.fill(sampleProblem);
      await expect(page.getByText(`${sampleProblem.length} / 2000`)).toBeVisible({
        timeout: 2000,
      });
    }).toPass({ timeout: 15_000 });

    try {
      await page.getByRole('button', { name: '段階的『なぜ』カードを作る' }).click();
      const progressCard = page.getByRole('status').filter({
        hasText: '『なぜ』カードを準備しています',
      });
      await expect(progressCard).toBeVisible();
      await expect(progressCard).toContainText('単元とつまずき箇所を特定');
      await expect(progressCard).toContainText('思考のズレ診断と図解を作成');
      await expect(progressCard).toContainText('答えが漏れていないか最終確認');
    } finally {
      releaseSubmit?.();
    }
    await expect(page.getByRole('main').getByRole('alert')).toContainText('テスト用の一時エラー');
  });

  test('Card 3：3種「1回だけかみ砕く」UI・キャッシュ再利用・不正モード/IDOR 拒否', async ({
    browser,
  }) => {
    const ctx = await browser.newContext({
      viewport: { width: 375, height: 812 },
      isMobile: true,
      hasTouch: true,
    });
    const strangerCtx = await browser.newContext({
      viewport: { width: 375, height: 812 },
      isMobile: true,
      hasTouch: true,
    });

    try {
      const page = await ctx.newPage();
      await page.goto('/p/sample_j2_linear_func');
      const launchBtn = page.getByRole('button', { name: 'この問題の『なぜ』カードを開く' });
      await expect(async () => {
        if (new URL(page.url()).pathname.startsWith('/p/')) {
          await launchBtn.click();
        }
        await expect(page).toHaveURL(/\/sessions\/[^/?]+$/, { timeout: 2000 });
      }).toPass();
      const sessionId = new URL(page.url()).pathname.split('/').pop() ?? '';

      // Direct API security checks (bad mode -> 400, stranger IDOR -> 404)
      const badModeRes = await page.request.post(`/api/sessions/${sessionId}/rephrase`, {
        data: { mode: 'free_chat' },
      });
      expect(badModeRes.status()).toBe(400);

      const strangerPage = await strangerCtx.newPage();
      await strangerPage.goto('/');
      const idorRes = await strangerPage.request.post(`/api/sessions/${sessionId}/rephrase`, {
        data: { mode: 'shorter' },
      });
      expect(idorRes.status()).toBe(404);

      // UI verification with mocked LLM rephrase response
      let callCount = 0;
      await page.route(`**/api/sessions/${sessionId}/rephrase`, async (route) => {
        callCount += 1;
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            mode: 'another_analogy',
            title: 'エレベーターで考えてみよう',
            body: 'まず地下3階からスタートして、1階分右に動くたびに2階ずつ上がるよ。',
            checkPrompt: 'x = 0 のとき、スタートは何階かな？',
            cached: false,
            modelName: 'test-mock',
          }),
        });
      });

      await page.getByRole('button', { name: /次へ：着眼点を見る/ }).click();
      await page.getByRole('button', { name: /次へ：「なぜそうなるの？」を開く/ }).click();

      await expect(page.getByText('まだモヤモヤする？（1回だけかみ砕く）')).toBeVisible();
      await expect(page.getByRole('button', { name: '途中式を1行だけ' })).toBeVisible();

      // Primary "Next: Hint" CTA must sit above secondary rescue tools to prevent Step 3->4 drop-off
      const nextHintBox = await page
        .getByRole('button', { name: '次へ：次の一手ヒントを見る' })
        .boundingBox();
      const rephraseHeadingBox = await page
        .getByText('まだモヤモヤする？（1回だけかみ砕く）')
        .boundingBox();
      expect(nextHintBox).not.toBeNull();
      expect(rephraseHeadingBox).not.toBeNull();
      expect((nextHintBox?.y ?? 0) < (rephraseHeadingBox?.y ?? 0)).toBe(true);

      const analogyBtn = page.getByRole('button', { name: '別のたとえで' });
      await analogyBtn.click();
      await expect(page.getByText('エレベーターで考えてみよう')).toBeVisible();
      expect(callCount).toBe(1);

      // Toggle off and back on -> uses client cache (no extra API call)
      await analogyBtn.click();
      await expect(page.getByText('エレベーターで考えてみよう')).toBeHidden();
      await analogyBtn.click();
      await expect(page.getByText('エレベーターで考えてみよう')).toBeVisible();
      expect(callCount).toBe(1);

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
    } finally {
      await ctx.close();
      await strangerCtx.close();
    }
  });
});
