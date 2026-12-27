import { type Page, expect, test } from '@playwright/test';

const SAMPLE_LINEAR_FUNC_TITLE = '傾きと切片、どっちがどっち？';

async function assertNoHorizontalOverflow(page: Page): Promise<void> {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(
    scrollWidth,
    `Horizontal overflow detected at 375px viewport (${scrollWidth} > ${clientWidth})`,
  ).toBeLessThanOrEqual(clientWidth);
}

test.describe('Whyly mobile (375px) critical user journeys', () => {
  test('1分デモ完走：数式描画・答え分離・図解/教科書切替・さかのぼり・ミニ先生・履歴反映', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const cspViolations: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' && msg.text().toLowerCase().includes('content security policy')) {
        cspViolations.push(msg.text());
      }
    });

    // Stub only external LLM boundary (Mini-Teacher evaluation) to avoid quota flakiness
    await page.route('**/api/sessions/*/mini-teacher', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          feedback: {
            understandingLevel: 'mastered',
            praise: '「スタート地点（切片）」と「進み方（傾き）」を自分の言葉で説明できたね！',
            gentleTip: '$x = 0$ のとき $y = -3$ になる点も一緒に伝えるとさらに分かりやすいよ。',
            summaryNote: '切片 $b$ はスタートの高さ、傾き $a$ は右に $1$ 進んだときの変化量。',
          },
        }),
      });
    });

    const homeRes = await page.goto('/');
    expect(homeRes?.headers()['x-content-type-options']).toBe('nosniff');
    expect(homeRes?.headers()['x-frame-options']).toBe('DENY');
    expect(homeRes?.headers()['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(homeRes?.headers()['content-security-policy']).toContain("default-src 'self'");
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /\/og-image\.png$/,
    );
    await expect(page.getByRole('heading', { name: /答えを写さない/ })).toBeVisible();
    // Interactive 3-second specimen card is visible & switchable on 375px mobile hero
    const specimen = page.getByRole('figure', { name: '触れる3秒ミニ体験カード' });
    await expect(specimen).toBeVisible();
    const analogyTab = specimen.getByRole('tab', { name: 'たとえ話' });
    await expect(async () => {
      await analogyTab.click();
      await expect(analogyTab).toHaveAttribute('aria-selected', 'true', { timeout: 500 });
    }).toPass();
    await expect(specimen.getByText('借りていたお金')).toBeVisible();
    await specimen.getByRole('tab', { name: '図解' }).click();
    await expect(
      specimen.getByRole('img', { name: '数直線上で3から右へ5進むと答えの方向がわかる図' }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: '今週のふりかえりを見る' })).toHaveAttribute(
      'href',
      '/summary',
    );
    await assertNoHorizontalOverflow(page);

    // Start 1-min demo sample (linear function) and verify initial GET strips answerPath
    const sessionGetPromise = page.waitForResponse(
      (res) =>
        res.request().method() === 'GET' &&
        /\/api\/sessions\/[^/?]+$/.test(new URL(res.url()).pathname),
    );
    const linearFuncCard = page.getByRole('article').filter({ hasText: SAMPLE_LINEAR_FUNC_TITLE });
    const startBtn = linearFuncCard.getByRole('button', { name: /1分で(試す|学ぶ)/ });
    await expect(async () => {
      if (new URL(page.url()).pathname === '/' && !(await startBtn.isDisabled())) {
        await startBtn.click();
      }
      await expect(page).toHaveURL(/\/sessions\/[^/?]+$/, { timeout: 2000 });
    }).toPass();

    const sessionGetRes = await sessionGetPromise;
    expect(sessionGetRes.ok()).toBe(true);
    const initialSession = (await sessionGetRes.json()) as {
      id: string;
      explanation: Record<string, unknown>;
      revealedAnswerPath: unknown;
      prerequisites: unknown[];
    };
    expect('answerPath' in initialSession.explanation).toBe(false);
    expect(initialSession.revealedAnswerPath).toBeNull();
    expect(initialSession.prerequisites.length).toBeGreaterThan(0);

    // Card 1: KaTeX renders inline math without raw "$2$" / "$-3$" leakage
    const card1 = page
      .locator('section')
      .filter({ has: page.getByRole('heading', { name: '1. 思考のズレ診断' }) });
    await expect(card1).toBeVisible();
    await expect(card1.locator('.katex').first()).toBeVisible();
    const card1Text = await card1.innerText();
    expect(card1Text).not.toMatch(/\$[^$]+\$/);
    await assertNoHorizontalOverflow(page);

    // Cards 1 + 2 open immediately by default so 1 tap reaches Card 3 (diagram SVG + textbook KaTeX display)
    await expect(page.getByRole('heading', { name: '2. 着眼点（ここを見よう）' })).toBeVisible();
    await assertNoHorizontalOverflow(page);

    await page.getByRole('button', { name: '次へ：「なぜそうなるの？」を開く' }).click();
    const card3 = page
      .locator('section')
      .filter({ has: page.getByRole('heading', { name: '3. なぜそうなるの？' }) });
    await expect(card3).toBeVisible();
    // Card 3 opens straight on diagram-first ("図解イメージ")
    await expect(page.getByRole('tab', { name: '図解イメージ' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(
      page.getByRole('img', { name: '例：切片(0, -1)から「右1・上3」で伸びる直線' }),
    ).toBeVisible();
    await page.getByRole('tab', { name: 'たとえ話' }).click();
    const analogyText = await card3.innerText();
    expect(analogyText).not.toMatch(/\$[^$]+\$/);

    await page.getByRole('tab', { name: '図解イメージ' }).click();
    await expect(
      page.getByRole('img', { name: '例：切片(0, -1)から「右1・上3」で伸びる直線' }),
    ).toBeVisible();
    await assertNoHorizontalOverflow(page);

    await page.getByRole('tab', { name: '教科書どおり' }).click();
    await expect(card3.locator('.katex-display').first()).toBeVisible();
    const textbookText = await card3.innerText();
    expect(textbookText).not.toMatch(/\$[^$]+\$/);
    await assertNoHorizontalOverflow(page);

    // Prerequisite 30s quick review native <dialog> open & Escape close
    await page
      .getByRole('button', { name: /30秒おさらい/ })
      .first()
      .click();
    const reviewDialog = page.getByRole('dialog');
    await expect(reviewDialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(reviewDialog).toBeHidden();

    // Card 4: on-demand answer path reveal via dedicated POST endpoint
    await page.getByRole('button', { name: '次へ：次の一手ヒントを見る' }).click();
    await expect(
      page.getByRole('heading', { name: '4. 次の一手ヒント（まだ答えは秘密！）' }),
    ).toBeVisible();
    await page.getByRole('button', { name: '考えおわったので「答えの道筋」を確認する' }).click();

    const revealPromise = page.waitForResponse(
      (res) =>
        res.request().method() === 'POST' &&
        new URL(res.url()).pathname === `/api/sessions/${initialSession.id}/reveal-answer`,
    );
    await page.getByRole('button', { name: '道筋を見る' }).click();
    expect((await revealPromise).ok()).toBe(true);
    await expect(page.getByText('答えまでの道筋（確認用）')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    // Card 5: persist step 5 to real D1, submit stubbed Mini-Teacher, verify feedback KaTeX
    const patchStep5Promise = page.waitForResponse(
      (res) =>
        res.request().method() === 'PATCH' &&
        new URL(res.url()).pathname === `/api/sessions/${initialSession.id}`,
    );
    await page.getByRole('button', { name: 'ラスト：ミニ先生チェックへ' }).click();
    expect((await patchStep5Promise).ok()).toBe(true);

    await page.getByRole('button', { name: 'ポイントは＿＿だから、' }).click();
    await expect(page.getByLabel('友達への一言説明')).toHaveValue('ポイントは＿＿だから、');
    await page
      .getByLabel('友達への一言説明')
      .fill('切片はxが0のときのスタート地点で、傾きは右に1進むと上にいくつ動くかだよ。');
    await page.getByRole('button', { name: 'ワイリーに説明してみる' }).click();
    await expect(page.getByText('バッチリ説明できた！')).toBeVisible();
    await expect(page.getByText('この記録は履歴ノートに残ったよ。')).toBeVisible();
    await expect(page.getByRole('button', { name: 'ホーム画面に残す' })).toBeVisible();
    const card5 = page
      .locator('section')
      .filter({ has: page.getByRole('heading', { name: '5. ミニ先生チェック' }) });
    await expect(card5.locator('.katex').first()).toBeVisible();
    const card5Text = await card5.innerText();
    expect(card5Text).not.toMatch(/\$[^$]+\$/);

    // Post-mini-teacher Twin Challenge loop (answer physically hidden until reveal)
    const twinPostPromise = page.waitForResponse(
      (res) =>
        res.request().method() === 'POST' &&
        new URL(res.url()).pathname === `/api/sessions/${initialSession.id}/twin-challenge`,
    );
    await page.getByRole('button', { name: '類題でもう1問チャレンジする' }).click();
    const twinPostJson = (await (await twinPostPromise).json()) as {
      twin: { revealed: boolean; revealedAnswerPath: unknown; source: string };
    };
    expect(twinPostJson.twin.revealed).toBe(false);
    expect(twinPostJson.twin.revealedAnswerPath).toBeNull();
    expect(twinPostJson.twin.source).toBe('curated');
    await expect(page.getByText('確認チャレンジ（類題）')).toBeVisible();

    await page.getByRole('button', { name: 'ヒントを見る（答えは秘密）' }).click();
    await expect(card5.getByText(/後ろの数/)).toBeVisible();

    const twinRevealPromise = page.waitForResponse(
      (res) =>
        res.request().method() === 'POST' &&
        new URL(res.url()).pathname === `/api/sessions/${initialSession.id}/twin-challenge/reveal`,
    );
    await page.getByRole('button', { name: '解きおわったので答え合わせをする' }).click();
    expect((await twinRevealPromise).ok()).toBe(true);
    await expect(page.getByText('答え合わせ')).toBeVisible();

    const twinPatchPromise = page.waitForResponse(
      (res) =>
        res.request().method() === 'PATCH' &&
        new URL(res.url()).pathname === `/api/sessions/${initialSession.id}/twin-challenge`,
    );
    await page.getByRole('button', { name: '自力で解けた！' }).click();
    expect((await twinPatchPromise).ok()).toBe(true);
    await expect(page.getByText('自力クリア！もう自分の武器になっているよ。')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    // Navigate to /history and verify real D1 persistence, TOP3 QuickReviewModal & subject filter
    await page.getByRole('link', { name: 'ふりかえりを見る' }).click();
    await expect(page).toHaveURL(/\/history$/);
    await expect(
      page.getByRole('heading', { name: 'よくさかのぼった土台単元 TOP3' }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'これまでの『なぜ』ノート' })).toBeVisible();
    await expect(page.getByText('一次関数 y = 2x − 3 のグラフの特徴を説明し')).toBeVisible();
    await expect(page.getByText('カード 5 / 5 完了')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    // Tap TOP3 foundation unit card to open 30s QuickReviewModal inline
    await page
      .getByRole('button', { name: /の30秒おさらいを開く$/ })
      .first()
      .click();
    const trendReviewDialog = page.getByRole('dialog');
    await expect(trendReviewDialog).toBeVisible();
    await expect(trendReviewDialog.getByText(/よくさかのぼった土台単元：/)).toBeVisible();
    await trendReviewDialog.getByRole('button', { name: 'わかった！ふりかえりに戻る' }).click();
    await expect(trendReviewDialog).toBeHidden();

    // Filter history notes by subject and verify Empty State + reset
    const subjectGroup = page.getByRole('group', { name: '教科で絞り込み' });
    await expect(subjectGroup.getByRole('button', { name: '全教科 (1)' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await subjectGroup.getByRole('button', { name: '英語 (0)' }).click();
    await expect(page.getByRole('status')).toContainText('英語のノートはまだ読み込まれていません');
    await page.getByRole('button', { name: '全教科を表示' }).click();
    await expect(page.getByText('一次関数 y = 2x − 3 のグラフの特徴を説明し')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    expect(pageErrors).toEqual([]);
    expect(cspViolations).toEqual([]);
  });

  test('新規ゲスト：/history Empty State と /ask バリデーション・数式チップ・OCRタブ（375px）', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    const cspViolations: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error' && msg.text().toLowerCase().includes('content security policy')) {
        cspViolations.push(msg.text());
      }
    });

    await page.goto('/history');
    await expect(page.getByRole('status')).toContainText('まだふりかえり記録がありません');
    await expect(page.getByRole('link', { name: 'サンプル問題を試す' })).toBeVisible();
    await assertNoHorizontalOverflow(page);

    await page.goto('/ask');
    await expect(page.getByRole('tab', { name: 'テキストで入力' })).toBeVisible();
    await assertNoHorizontalOverflow(page);

    await page.getByRole('button', { name: '段階的『なぜ』カードを作る' }).click();
    await expect(page.getByRole('main').getByRole('alert')).toContainText(
      '問題文を2文字以上入力してね',
    );

    await page.getByRole('tab', { name: 'ノート写真から' }).click();
    await expect(page.getByText('写真を選ぶ')).toBeVisible();
    await assertNoHorizontalOverflow(page);

    await page.getByRole('tab', { name: 'テキストで入力' }).click();
    await page.getByRole('button', { name: '2乗を挿入' }).click();
    await expect(page.getByLabel(/問題文/)).toHaveValue('^2');

    expect(pageErrors).toEqual([]);
    expect(cspViolations).toEqual([]);
  });

  test('IDOR 保護：別ゲストからはセッション閲覧・答え開示ともに 404 で拒否される', async ({
    browser,
    baseURL,
  }) => {
    const contextA = await browser.newContext({ baseURL });
    const contextB = await browser.newContext({ baseURL });
    try {
      const createRes = await contextA.request.post('/api/sessions', {
        data: {
          subjectId: 'math',
          inputMode: 'sample',
          sampleProblemId: 'sample_j1_linear_eq',
          problemText: '次の方程式を解きなさい。\n2x + 3 = 11',
          stuckType: 'stuck_midway',
        },
      });
      expect(createRes.status()).toBe(201);
      const { sessionId } = (await createRes.json()) as { sessionId: string };

      const ownerGet = await contextA.request.get(`/api/sessions/${sessionId}`);
      expect(ownerGet.status()).toBe(200);
      const ownerPayload = (await ownerGet.json()) as {
        explanation: Record<string, unknown>;
        revealedAnswerPath: unknown;
      };
      expect('answerPath' in ownerPayload.explanation).toBe(false);
      expect(ownerPayload.revealedAnswerPath).toBeNull();

      const otherGet = await contextB.request.get(`/api/sessions/${sessionId}`);
      expect(otherGet.status()).toBe(404);

      const otherReveal = await contextB.request.post(`/api/sessions/${sessionId}/reveal-answer`);
      expect(otherReveal.status()).toBe(404);
    } finally {
      await contextA.close();
      await contextB.close();
    }
  });

  test('回帰：問題文バーと展開表示で $x^2 = 5x$ の生ドル記号を出さず KaTeX 描画する', async ({
    page,
  }) => {
    const createRes = await page.request.post('/api/sessions', {
      data: {
        subjectId: 'math',
        inputMode: 'sample',
        sampleProblemId: 'sample_j3_quadratic_eq_ta',
        problemText: '次の方程式を間違えずに解きなさい。\n$x^2 = 5x$',
        stuckType: 'unconvinced_by_answer',
        learnerAttemptText: '$x = 5$ だと思った',
      },
    });
    expect(createRes.status()).toBe(201);
    const { sessionId } = (await createRes.json()) as { sessionId: string };

    await page.goto(`/sessions/${sessionId}`);
    const toggleBtn = page.getByRole('button', { name: /問題：次の方程式を間違えずに解きなさい/ });
    await expect(toggleBtn).toBeVisible();
    await expect(toggleBtn.locator('.katex').first()).toBeVisible();
    expect(await toggleBtn.innerText()).not.toContain('$');

    await toggleBtn.click();
    const bodyText = await page.locator('main').innerText();
    expect(bodyText).not.toMatch(/\$[^$]+\$/);
    expect(bodyText).not.toContain('$x^2 = 5x$');
    expect(bodyText).not.toContain('$x = 5$');
    await assertNoHorizontalOverflow(page);
  });
});
