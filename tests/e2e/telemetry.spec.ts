import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) zero-PII client telemetry & stale-tab guard', () => {
  test('client-error API はトークン/パスと PII を正規化・マスクして保存し不正種別を 400 拒否する', async ({
    page,
  }) => {
    const okRes = await page.request.post('/api/client-error', {
      data: {
        errorKind: 'window_error',
        pathname: '/s/super-secret-token?x=1',
        message: 'Failed for user student@example.com or 090-1111-2222',
      },
    });
    expect(okRes.status()).toBe(201);
    const json = (await okRes.json()) as { ok: boolean; routePattern: string };
    expect(json.ok).toBe(true);
    expect(json.routePattern).toBe('/s/:token');

    const badRes = await page.request.post('/api/client-error', {
      data: { errorKind: 'invalid_kind', message: 'boom' },
    });
    expect(badRes.status()).toBe(400);
  });

  test('events API は許可イベントを受け入れ未許可イベントを 400 拒否する', async ({ page }) => {
    const okRes = await page.request.post('/api/events', {
      data: {
        eventName: 'specimen_tab_switch',
        pathname: '/?utm=test',
        detailTag: 'diagram',
      },
    });
    expect(okRes.status()).toBe(201);

    const spacedRes = await page.request.post('/api/events', {
      data: {
        eventName: 'spaced_next_click',
        pathname: '/sessions/abc-123',
        detailTag: 'deck_interleaved',
      },
    });
    expect(spacedRes.status()).toBe(201);

    const badRes = await page.request.post('/api/events', {
      data: { eventName: 'arbitrary_custom_event' },
    });
    expect(badRes.status()).toBe(400);
  });

  test('ChunkLoadError 発生時に再読み込み案内バーが表示され、375px で横崩れしない', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(async () => {
      await page.evaluate(() => {
        window.dispatchEvent(
          new ErrorEvent('error', { message: 'ChunkLoadError: Loading chunk 999 failed.' }),
        );
      });
      await expect(page.getByText('アプリが更新されました')).toBeVisible({ timeout: 500 });
    }).toPass({ timeout: 10000 });
    await expect(page.getByRole('button', { name: '再読み込み' })).toBeVisible();

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
  });

  test('プライバシーポリシーに匿名エラー・導線ログの記載がある', async ({ page }) => {
    await page.goto('/privacy');
    await expect(page.locator('main')).toContainText('画面の不具合検知・改善用の匿名ログ');
  });
});
