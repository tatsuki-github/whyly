# ADR-001: Cloudflare Workers（vinext + D1 + Workers AI）構成の採用

## ステータス
Accepted（2026-12-26）

## コンテキスト
初期計画（`docs/mvp-plan.md`）では Vercel + Neon（PostgreSQL）を候補としていたが、ユーザー要望により **Cloudflare へのネイティブデプロイ** が確定した。外部APIキー（Gemini / OpenAI）が未設定の状態でも即座に本番公開・体験できる構成が必要。

## 決定
- **フレームワーク / ランタイム**: `vinext`（Cloudflare公式の Vite ベース Next.js App Router 実装）で Cloudflare Workers に直接デプロイする。
- **データベース**: **Cloudflare D1（SQLite互換）+ Drizzle ORM**。単元依存グラフ（DAG）のさかのぼり走査は SQLite の `WITH RECURSIVE` 再帰CTE（循環防御付き）で1クエリ実行する。
- **AI オーケストレーション**: 統一ラッパー `src/shared/ai/llm-client.ts` で、環境変数に応じて自動切替する：
  1. `GEMINI_API_KEY`（または `GOOGLE_GENERATIVE_AI_API_KEY`）設定時 → Google Gemini `gemini-3.5-flash-lite`（混雑・失敗時は `gemini-3.8-flash` へ自動フォールバック）
  2. `OPENAI_API_KEY` 設定時 → OpenAI `gpt-4o-mini`
  3. 外部キー未設定時／一時障害時 → Cloudflare **Workers AI**（`env.AI` / JSON Schema Structured Outputs）
- **観測性 & 互換性**: `compatibility_date: "2026-12-26"`, `compatibility_flags: ["nodejs_compat"]`, `observability.enabled: true`, `observability.traces.enabled: true` を設定。

## 影響
- 単一プラットフォーム（Cloudflare Workers + D1 + Workers AI）で完結し、運用コスト・外部アカウント依存を極小化できる。
- `GEMINI_API_KEY` を `wrangler secret put` することで Gemini 3.5 Flash-Lite / マルチモーダル OCR が有効化され、Google 側の一時的な 503 スパイク時も Workers AI がゼロダウンタイムで受け止める。
- `wrangler types` で `worker-configuration.d.ts` を自動生成し、バインディング型ドリフトを防止する。
