import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) device sync & parent share links', () => {
  test('引き継ぎコードで別端末へ学習記録とテスト範囲を同期でき、元端末も維持される', async ({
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
      await pageA.goto('/history');

      // Seed 1 learning session + 1 exam-scope pin on Device A
      const createRes = await pageA.request.post('/api/sessions', {
        data: {
          subjectId: 'math',
          inputMode: 'sample',
          sampleProblemId: 'sample_j2_linear_func',
          problemText:
            '一次関数 y = 2x − 3 のグラフの特徴を説明し、x = 0 のときと x = 2 のときの y の値を求めなさい。',
          stuckType: 'dont_understand_problem',
          learnerAttemptText: '秘密メモ_SYNC_TEST',
        },
      });
      expect(createRes.status()).toBe(201);

      const pinRes = await pageA.request.put('/api/practice/exam-scope', {
        data: { unitIds: ['j2_linear_function'] },
      });
      expect(pinRes.status()).toBe(200);

      // Issue sync code on Device A
      const issueBtn = pageA.getByRole('button', { name: '引き継ぎコードを発行する' });
      await expect(async () => {
        if (
          !(await pageA
            .locator('#sync code')
            .isVisible()
            .catch(() => false))
        ) {
          await issueBtn.click();
        }
        await expect(pageA.locator('#sync code')).toBeVisible({ timeout: 500 });
      }).toPass();
      const syncCode = (await pageA.locator('#sync code').innerText()).trim();
      expect(syncCode).toMatch(/^WHLY-/);

      const overflowA = await pageA.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(overflowA.scrollWidth).toBeLessThanOrEqual(overflowA.clientWidth);

      // Restore on Device B (completely fresh browser context)
      const pageB = await ctxB.newPage();
      await pageB.goto('/history');
      const badRestore = await pageB.request.post('/api/sync/restore', {
        data: { syncCode: 'WHLY-AAAA-BBBB-CCCC-DDDD' },
      });
      expect(badRestore.status()).toBe(401);

      const restoreTab = pageB.getByRole('tab', { name: '別端末の記録をひきつぐ' });
      await expect(async () => {
        await restoreTab.click();
        await expect(pageB.locator('#sync-code-input')).toBeVisible({ timeout: 500 });
      }).toPass();
      await pageB.locator('#sync-code-input').fill(syncCode);
      const [restoreRes] = await Promise.all([
        pageB.waitForResponse(
          (res) =>
            new URL(res.url()).pathname === '/api/sync/restore' &&
            res.request().method() === 'POST',
        ),
        pageB.getByRole('button', { name: 'この端末にひきつぐ' }).click(),
      ]);
      expect(restoreRes.status()).toBe(200);
      const restoreJson = (await restoreRes.json()) as { sessionCount: number };
      expect(restoreJson.sessionCount).toBe(1);

      // DeviceSyncCard auto-reloads after 650ms; wait directly for restored session & synced exam scope
      await expect(pageB.getByText('一次関数 y = 2x − 3')).toBeVisible({ timeout: 10_000 });
      await pageB.goto('/practice');
      await expect(pageB.getByText('テスト範囲 1 単元')).toBeVisible();

      // Device A MUST remain logged in (multi-device tokens do not clobber primary cookie)
      await pageA.reload();
      await expect(pageA.getByText('一次関数 y = 2x − 3')).toBeVisible();
    } finally {
      await ctxA.close();
      await ctxB.close();
    }
  });

  test('保護者向け共有リンク /s/[token]：閲覧可・生テキスト非露出・IDOR 404・即時無効化', async ({
    browser,
  }) => {
    const studentCtx = await browser.newContext({
      viewport: { width: 375, height: 812 },
      isMobile: true,
      hasTouch: true,
    });
    const parentCtx = await browser.newContext({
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
      const studentPage = await studentCtx.newPage();
      await studentPage.goto('/');

      const createRes = await studentPage.request.post('/api/sessions', {
        data: {
          subjectId: 'math',
          inputMode: 'sample',
          sampleProblemId: 'sample_j2_linear_func',
          problemText:
            '一次関数 y = 2x − 3 のグラフの特徴を説明し、x = 0 のときと x = 2 のときの y の値を求めなさい。',
          stuckType: 'dont_understand_problem',
          learnerAttemptText: '秘密の回答テキスト_PARENT_SHARE',
        },
      });
      expect(createRes.status()).toBe(201);
      const { sessionId } = (await createRes.json()) as { sessionId: string };

      await studentPage.goto('/summary');

      const issueBtn = studentPage.getByRole('button', { name: '共有リンクを発行' });
      await expect(async () => {
        if (
          !(await studentPage
            .getByText(/\/s\//)
            .isVisible()
            .catch(() => false))
        ) {
          await issueBtn.click();
        }
        await expect(studentPage.getByText(/\/s\//)).toBeVisible({ timeout: 500 });
      }).toPass();

      const sharedUrl = (
        await studentPage
          .locator('section[aria-label="保護者のスマホへ送る専用リンク"] p.font-mono')
          .innerText()
      ).trim();
      const sharePath = new URL(sharedUrl).pathname;

      // Parent opens link from a completely separate device/context
      const parentPage = await parentCtx.newPage();
      const res = await parentPage.goto(sharePath);
      expect(res?.status()).toBe(200);
      await expect(parentPage.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
      await expect(
        parentPage.getByRole('heading', { name: '今週のふりかえりサマリー' }),
      ).toBeVisible();
      const bodyText = await parentPage.locator('body').innerText();
      expect(bodyText).toContain('1回');
      expect(bodyText).not.toContain('秘密の回答テキスト');
      expect(bodyText).not.toContain(sessionId);

      const overflow = await parentPage.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

      // Stranger cannot revoke the student's link (IDOR -> 404)
      const listRes = await studentPage.request.get('/api/summary/share-links');
      const { links } = (await listRes.json()) as { links: Array<{ id: string }> };
      expect(links.length).toBeGreaterThanOrEqual(1);
      const linkId = links[0]?.id;

      const strangerPage = await strangerCtx.newPage();
      await strangerPage.goto('/');
      const idorRes = await strangerPage.request.delete(`/api/summary/share-links/${linkId}`);
      expect(idorRes.status()).toBe(404);

      // Nonexistent token returns real 404
      const missingRes = await parentPage.goto(`/s/${'a'.repeat(43)}`);
      expect(missingRes?.status()).toBe(404);

      // Student revokes -> link immediately returns 404
      await studentPage.getByRole('button', { name: '無効化する' }).click();
      await expect(studentPage.getByText(/有効な共有リンク/)).toBeHidden();
      const revokedRes = await parentPage.goto(sharePath);
      expect(revokedRes?.status()).toBe(404);
    } finally {
      await studentCtx.close();
      await parentCtx.close();
      await strangerCtx.close();
    }
  });
});
