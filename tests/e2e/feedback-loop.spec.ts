import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) explanation feedback loop', () => {
  test('1タップ評価・誤り報告（PII自動マスク）・リロード保持・IDOR 404・横崩れなし', async ({
    browser,
  }) => {
    const ctxA = await browser.newContext({
      viewport: { width: 375, height: 812 },
      isMobile: true,
      hasTouch: true,
    });
    const ctxB = await browser.newContext({
      viewport: { width: 375, height: 812 },
      isMobile: true,
      hasTouch: true,
    });

    try {
      const pageA = await ctxA.newPage();
      await pageA.goto('/');

      const createRes = await pageA.request.post('/api/sessions', {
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

      await pageA.goto(`/sessions/${sessionId}`);

      const fbSection = pageA.locator('section[aria-label="解説カードの品質フィードバック"]');
      await expect(fbSection).toBeVisible();

      // 1-tap helpful vote
      await fbSection.getByRole('button', { name: 'わかった' }).click();
      await expect(fbSection.getByRole('status')).toContainText('ありがとう');
      await expect(fbSection.getByRole('button', { name: 'わかった' })).toHaveAttribute(
        'aria-pressed',
        'true',
      );

      // Switch to issue report with reason tag + PII comment
      await fbSection.getByRole('button', { name: '誤り・ネタバレ報告' }).click();
      await fbSection.getByRole('button', { name: '答えが先にわかった' }).click();
      await fbSection
        .locator('textarea')
        .fill('テスト連絡先 student@example.com / 09012345678 を誤って記入');

      const [fbRes] = await Promise.all([
        pageA.waitForResponse(
          (res) =>
            new URL(res.url()).pathname === `/api/sessions/${sessionId}/feedback` &&
            res.request().method() === 'POST',
        ),
        fbSection.getByRole('button', { name: '送信する' }).click(),
      ]);
      expect(fbRes.status()).toBe(200);
      const fbJson = (await fbRes.json()) as {
        piiMasked: boolean;
        feedback: { rating: string; reasonTag: string; commentMasked: string };
      };
      expect(fbJson.piiMasked).toBe(true);
      expect(fbJson.feedback.rating).toBe('issue');
      expect(fbJson.feedback.reasonTag).toBe('spoiler');
      expect(fbJson.feedback.commentMasked).not.toContain('student@example.com');
      expect(fbJson.feedback.commentMasked).not.toContain('09012345678');
      expect(fbJson.feedback.commentMasked).toContain('[メールアドレス非表示]');
      expect(fbJson.feedback.commentMasked).toContain('[電話番号非表示]');
      await expect(fbSection.getByRole('status')).toContainText('伏せ字');

      const overflow = await pageA.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

      // Reload persists saved feedback state
      await pageA.reload();
      await expect(
        pageA
          .locator('section[aria-label="解説カードの品質フィードバック"]')
          .getByRole('button', { name: '誤り・ネタバレ報告' }),
      ).toHaveAttribute('aria-pressed', 'true');

      // Card 3 inline 1-tap pulse saves & stays synced with #feedback-bar
      await pageA.getByRole('button', { name: /次へ：「なぜそうなるの？」を開く/ }).click();
      const card3Pulse = pageA.locator('section[aria-label="なぜカードの1タップ評価"]');
      await expect(card3Pulse).toBeVisible();
      await card3Pulse.getByRole('button', { name: /わかった/ }).click();
      await expect(card3Pulse.getByRole('status')).toContainText('ありがとう');
      await expect(
        pageA
          .locator('section[aria-label="解説カードの品質フィードバック"]')
          .getByRole('button', { name: 'わかった' }),
      ).toHaveAttribute('aria-pressed', 'true');

      // IDOR: stranger cannot submit feedback to someone else's session
      const pageB = await ctxB.newPage();
      await pageB.goto('/');
      const idorRes = await pageB.request.post(`/api/sessions/${sessionId}/feedback`, {
        data: { rating: 'helpful' },
      });
      expect(idorRes.status()).toBe(404);

      // Validation: invalid rating rejected with 422
      const badRes = await pageA.request.post(`/api/sessions/${sessionId}/feedback`, {
        data: { rating: 'invalid_value' },
      });
      expect(badRes.status()).toBe(422);
    } finally {
      await ctxA.close();
      await ctxB.close();
    }
  });
});
