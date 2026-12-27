# ADR-003: Stripe による保護者課金（Whyly Plus）の設計

- **Status**: Accepted
- **Date**: 2026-12-27
- **Context**: `runners-kit` の Stripe 構成をベースにしつつ、Whyly（Cloudflare Workers / `vinext` / D1 / ゼロPII ゲスト Cookie ＋ 80bit 引き継ぎコード）上で安全かつ日本法令準拠のサブスクリプション課金を実装する必要がある。

## Decision

1. **別 Stripe アカウント分離**: 既存 Google ログイン配下の「新しいアカウント（New account）」機能で `Whyly（ワイリー）` を独立作成し、事業情報・明細表記・API キー・Webhook・審査を `runners-kit` から完全分離する。
2. **Workers 互換の非同期署名検証と Fetch クライアント**: `runners-kit` の同期版 `constructEvent` を流用せず、`Stripe.createFetchHttpClient()` および `stripe.webhooks.constructEventAsync(..., Stripe.createSubtleCryptoProvider())` を使用する。API バージョンは `2026-12-16.endive` に固定し、`current_period_end` は `subscription.items.data[0].current_period_end` から取得する。
3. **D1 正本・冪等性・順序逆転防御**: メモリキャッシュではなく `stripe_customers`, `stripe_subscriptions`, `stripe_webhook_events`, `learners.plan_tier` を単一情報源とする。Webhook 受信時は `INSERT OR IGNORE` で `event.id` を原子的確保し、処理エラー時は解放して Stripe リトライで復旧する。更新時は常に `stripe.subscriptions.retrieve()` で最新状態を再取得する。
4. **ゼロPII の維持**: カード情報・保護者メールアドレス・請求先住所は Stripe 側のみで保持し、Whyly D1 には保存しない。生徒端末と課金単位の紐付けには既存の 80bit 引き継ぎコード（`WHLY-`）を使用する。
5. **ホスト型リダイレクトで CSP 維持**: 埋め込み決済（Stripe.js / Elements）を使わず、サーバー生成 URL による Stripe ホスト型 Checkout / Customer Portal リダイレクトを採用することで、`next.config.ts` の厳格な CSP（`script-src 'self' 'unsafe-inline'`）を緩和しない。
6. **特定商取引法・改正特商法・審査整合**: 1 か月単位自動更新（月額 ¥480 税込・最低期間なし）により特定継続的役務提供の規制対象外とする。`/tokutei`・`/terms`・`/privacy`・`/contact`・`/pricing` の最終確認 6 項目・Stripe `consent_collection: { terms_of_service: 'required' }` で法定同意を取得し、公開時点では実提供できる機能（AI 上限緩和・サマリー 30/90 日・早期アクセス）のみを表示する。

## Consequences

- `STRIPE_*` 未設定環境では既存機能および E2E を一切壊さず「準備中」として安全に縮退動作する。
- Stripe 本番審査前に `/tokutei` `/terms` `/privacy` `/contact` `/pricing` を `https://whyly.dev` 上で公開・確認可能。
- 将来「保護者メールによるプラン復元」が必要になった場合は、`stripe_customers` に変更を加えず別認証テーブルを追加して拡張できる。
