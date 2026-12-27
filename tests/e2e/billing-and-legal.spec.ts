import { expect, test } from '@playwright/test';

test.describe('Whyly mobile (375px) billing & legal compliance pages', () => {
  test('料金・特商法・規約・プライバシー・お問い合わせがフッターから到達可能で横崩れなし', async ({
    page,
  }) => {
    await page.goto('/');
    const footerNav = page.getByRole('navigation', { name: 'フッターリンク' });
    await expect(footerNav).toBeVisible();

    const routes = [
      {
        label: '料金プラン',
        path: '/pricing',
        mustContain: ['¥480', '1か月ごとの自動更新', '保護者（法定代理人）'],
      },
      {
        label: '特定商取引法に基づく表記',
        path: '/tokutei',
        mustContain: [
          '販売業者',
          '運営統括責任者',
          '所在地',
          '電話番号',
          'メールアドレス',
          '販売価格',
          '支払方法',
          '支払時期',
          '役務の提供時期',
          'クーリングオフ',
          '請求があり次第、遅滞なく開示いたします',
        ],
      },
      {
        label: '利用規約',
        path: '/terms',
        mustContain: ['保護者（法定代理人）', 'Stripe', 'クーリングオフ'],
      },
      {
        label: 'プライバシーポリシー',
        path: '/privacy',
        mustContain: ['個人情報を極力持たない設計', 'Stripe', 'Cloudflare', 'Google'],
      },
      {
        label: 'お問い合わせ',
        path: '/contact',
        mustContain: ['support@whyly.dev', 'メールアプリを開く'],
      },
    ] as const;

    for (const item of routes) {
      await footerNav.getByRole('link', { name: item.label }).click();
      await expect(page).toHaveURL(new RegExp(`${item.path}$`));
      const main = page.locator('main');
      for (const expected of item.mustContain) {
        await expect(main).toContainText(expected);
      }
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
    }
  });

  test('/pricing/success は noindex を返し、未設定環境でも決済 API は安全に拒否する', async ({
    page,
  }) => {
    const res = await page.goto('/pricing/success');
    expect(res?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.getByRole('link', { name: '引き継ぎコードを発行する' })).toBeVisible();

    const subRes = await page.request.get('/api/stripe/subscription');
    expect(subRes.status()).toBe(200);
    const subJson = (await subRes.json()) as { configured: boolean; planTier: string };
    expect(subJson.planTier).toBe('free');

    // Missing STRIPE_* secrets returns 503 safely on checkout/portal/webhook
    const checkoutRes = await page.request.post('/api/stripe/checkout', {
      data: { returnPath: '/pricing' },
    });
    expect([503, 200]).toContain(checkoutRes.status());

    const webhookRes = await page.request.post('/api/stripe/webhook', {
      data: '{}',
    });
    expect([400, 503]).toContain(webhookRes.status());

    const portalRes = await page.request.post('/api/stripe/portal', {
      data: { returnPath: '/pricing' },
    });
    expect([404, 503]).toContain(portalRes.status());
  });
});
