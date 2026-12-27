# Whyly（ワイリー）

> **答えより先に、「なぜ」がわかる。**  
> 答えを直接教えるのではなく、「なぜそうなるのか」の原理と思考のズレを段階的に解き明かす、中学生向けAI学習アプリ。

![Status](https://img.shields.io/badge/status-MVP%20Deployed-1f6b53?style=flat-square)
![Target](https://img.shields.io/badge/subject-%E4%B8%AD%E5%AD%A65%E6%95%99%E7%A7%91%20(%E4%B8%AD1%E3%80%9C%E4%B8%AD3)-1d4d77?style=flat-square)
![Stack](https://img.shields.io/badge/stack-vinext%20%7C%20TypeScript%20%7C%20Cloudflare%20D1%20%7C%20Workers%20AI-181715?style=flat-square)

- **本番デモ**: https://whyly.dev
- **ヘルスチェック**: https://whyly.dev/api/health
- **設計ドキュメント**: [`docs/mvp-plan.md`](docs/mvp-plan.md) / [`docs/adr/001-cloudflare-vinext-d1.md`](docs/adr/001-cloudflare-vinext-d1.md)

## 📱 画面イメージ（375px モバイルファースト）

<table>
  <tr>
    <th align="center">ホーム（5教科・1分デモ）</th>
    <th align="center">学習ライブラリ（168単元・504問）</th>
    <th align="center">公開問題ページ（/p/[id]）</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/home-375.png" alt="ホーム画面（和紙×墨×濃藍・375px）" width="230" /></td>
    <td align="center"><img src="docs/screenshots/practice-5subj-375.png" alt="学習ライブラリ（5教科168単元・504問・375px）" width="230" /></td>
    <td align="center"><img src="docs/screenshots/public-problem-375.png" alt="公開問題ページとSNSシェア（/p/[id]・375px）" width="230" /></td>
  </tr>
  <tr>
    <th align="center">座標平面図解（数学・中2）</th>
    <th align="center">年表図解（社会）</th>
    <th align="center">ふりかえり（土台単元 TOP3）</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/card-diagram-375.png" alt="段階的『なぜ』カード 座標平面図解（数学・375px）" width="230" /></td>
    <td align="center"><img src="docs/screenshots/timeline-social-375.png" alt="段階的『なぜ』カード 年表図解（社会・375px）" width="230" /></td>
    <td align="center"><img src="docs/screenshots/history-375.png" alt="マイふりかえり履歴（土台単元 TOP3・375px）" width="230" /></td>
  </tr>
</table>

---

## 🎯 解決する課題

汎用チャットAIに勉強の質問をすると、すぐに最終解答まで返ってくるため「丸写し」になりやすく、理解が定着しません。また、中学生にとっては「どこがわからないかを言語化して質問する」こと自体の心理的ハードルも高い課題があります。

Whyly は **「答えを写すAI」ではなく、「なぜそうなるのかが腹落ちして、自分の言葉で説明できるAI」** を 1 分で体験できる学習アプリです。

- **対象ユーザー**: 中学生（**5教科×3学年：数学・英語・理科・社会・国語**の全 **168単元**［数学35 / 理科34 / 英語・社会・国語各33、2021年改訂必修の累積度数・箱ひげ図・ダニエル電池を含む］。単元 DAG **175 単元・206 エッジ（うち教科横断 18 本）**、事前キャッシュ **504問＋類題504問**［各単元3問］＋自由入力・ノート写真読み取り）
- **倫理方針**: 答えの丸写し促進なし / 煽り通知・連続ログイン強制なし / 間違いを否定するコピーなし / 登録壁なし

---

## ✨ コア体験（実装済み）

ログイン不要の **1 分デモ導線**（ホームで5教科タブ切替）と、検索・観点（`知識・技能`/`思考・判断・表現`）・進捗バッジ・教科/学年/分野で絞り込める **5教科 学習ライブラリ（`/practice`・168単元 / 504問＋類題504問）** から、以下の学習フローを 60 秒以内に完走できます。

```mermaid
flowchart LR
    A["ホーム / 1分デモ<br/>(5教科タブ切替)"] --> B["低負荷入力<br/>テキスト・数式チップ / OCR<br/>＋ どこで止まったか3択"]
    B --> C["段階的『なぜ』カード<br/>1. 思考のズレ診断<br/>2. 着眼点<br/>3. なぜ？（3スタイル切替）<br/>4. 次の一手ヒント"]
    C --> D["さかのぼり原因<br/>単元DAG + 30秒おさらい"]
    D --> E["ミニ先生チェック<br/>自分の言葉で1行説明"]
    E --> F["もう1問（類題チャレンジ）<br/>答え非表示→自己チェック"]
    F --> G["マイふりかえり・SNSシェア<br/>(TOP3 / 公開URL /p/[id])"]
```

| 体験 | 実装のポイント |
| :--- | :--- |
| **低負荷入力** | 「どこで止まったか」を 3 択に固定し質問負荷を削減。テキスト＋簡易数式チップに加え、ノート写真 OCR（クライアント圧縮 → 確認編集 → 元画像を即時破棄。マルチモーダルキー未設定時はテキスト入力へ誘導）に対応 |
| **段階的「なぜ」カード UI** | 答えを隠した 4 段構成で段階開示。Card 3 は **たとえ話 / 図解イメージ / 教科書どおり** の 3 スタイルを初回一括生成し、`< 100ms` で切替可能 |
| **答えの道筋（オンデマンド開示）** | `answerPath` は DB・API ともに初回レスポンスから物理分離し、「答えの道筋を見る」を明示タップしたときのみ `POST /api/sessions/:id/reveal-answer` で取得（ネットワークタブ経由のネタバレも防止） |
| **さかのぼり原因の提示（教科横断 DAG）** | 学習指導要領ベースの中学 5 教科＋基礎前提（**175 単元・206 エッジ／うち教科横断 18 本**）を D1 の有向非巡回グラフ（DAG）で管理。SQLite 再帰 CTE（`WITH RECURSIVE`、循環防御付き）で前提単元と「30 秒おさらい」モーダルを提示し、`/p/[id]`・Card 5 から「つまずいたら戻る前提問題／わかったら進む次の問題」へワンタップ遷移（教科横断バッジ付き） |
| **ミニ先生チェック** | 「友達に一言で説明するなら？」の短文アウトプットに軽量 LLM が共感的にフィードバックし、理解の定着と達成感（Peak-End）を設計 |
| **マイふりかえり** | 過去セッション履歴（Keyset ページネーション）と「よくさかのぼった土台単元 TOP3」（ワンタップで 30 秒おさらい起動・教科別フィルタ）を可視化 |
| **SNSシェア & 公開問題ページ（`/p/[id]`・`/u/[unitId]`）** | X・LINE・リンクコピー・Web Share に対応。個人用 `/sessions/:id` は IDOR 防止で非公開のまま、収録問題は公開 `/p/[id]`（**全504問の問題固有 OGP 画像**・新規ゲスト即起動・実 HTTP `404`）と単元ハブ `/u/[unitId]`（**168単元・30秒おさらい＋プリント/ミニテスト導線**）を共有（`sitemap.xml` **680 URL**）。自由入力は単元 URL へ安全にフォールバック |

---

## 🏗️ アーキテクチャ & 技術選定

初期計画（[`docs/mvp-plan.md`](docs/mvp-plan.md)）から、運用コスト最小化と即時デプロイを優先して **Cloudflare ネイティブ構成（[`ADR-001`](docs/adr/001-cloudflare-vinext-d1.md)）** を採用しました。

```mermaid
flowchart LR
    subgraph Client["Browser (Mobile First / 375px~)"]
        UI["Tailwind v4 + KaTeX<br/>Safe SVG/Table/Timeline (6種)"]
    end

    subgraph App["Cloudflare Workers (vinext / Next.js App Router on Vite 8)"]
        API["Route Handlers<br/>(Zod + RFC 9457 Errors)"]
        AUTH["Signed Guest Cookie<br/>(HMAC-SHA256)"]
        DOMAIN["Domain Layer<br/>(DAG / Cache Key / Spoiler Guard)"]
        AI["Unified LLM Client<br/>(Structured Outputs + Fallback)"]
    end

    subgraph Data["Cloudflare Bindings & External LLM"]
        D1["Cloudflare D1 (SQLite)<br/>+ Drizzle ORM"]
        WAI["Gemini 3.5 Flash-Lite<br/>→ 3.8 Flash → Workers AI"]
    end

    UI --> API
    API --> AUTH
    API --> DOMAIN
    API --> AI
    DOMAIN --> D1
    AI --> WAI
    AI --> D1
```

| レイヤー | 採用技術 | 選定理由・こだわり |
| :--- | :--- | :--- |
| **Frontend / Runtime** | Cloudflare Workers, [vinext](https://github.com/cloudflare/vinext), React 19, TypeScript (strict), Tailwind CSS v4 | 単一リポジトリで型共有・エッジ配信。モバイルファースト（375px 幅）・WCAG AA・44px タッチターゲット・ネイティブ `<dialog>`/`<progress>`/`<output>` を適用 |
| **数式・図解描画** | KaTeX (`trust: false`) / 型安全図解プリミティブ 6 種 | LLM に生 SVG を書かせず、Zod 構造化データ（数直線・方程式の天秤・座標平面・ステップ図・比較表・年表）を React で決定論描画し、XSS と構造的な図崩れを防止 |
| **AI / LLM** | Zod + JSON Schema Structured Outputs（多段フォールバック） | `gemini-3.5-flash-lite` → `gemini-3.8-flash` → `OPENAI_API_KEY` → Cloudflare Workers AI（`@cf/meta/llama-3.3-70b-instruct-fp8-fast`）の順で自動フォールバック。完全 JSON テンプレート・`formulaTex` ネタバレ検知・破損アーティファクト自動サニタイズで保護 |
| **DB / ORM** | Cloudflare D1（SQLite）, Drizzle ORM | 再帰 CTE（`WITH RECURSIVE`）による単元 DAG 走査、FK/CHECK 制約、`learner_id` 先頭の複合インデックス設計 |
| **認証・プライバシー** | 署名付き匿名ゲスト Cookie（HMAC-SHA256） / HTTP セキュリティヘッダ | 登録壁ゼロで 1 分デモを実現しつつ、DB には SHA-256 ハッシュのみ保存し全クエリに `learner_id` を強制（IDOR 404）。CSP / HSTS / `nosniff` / `DENY` / `Referrer-Policy` / `Permissions-Policy` を全ルート付与。氏名・学校名・メールアドレスの登録欄なし・ノート元画像は非保存（自由入力のメール・電話は自動マスク） |
| **コスト制御・観測性** | 解説キャッシュ, 原子的レート制限, Workers Logs/Traces | 定番問題のハッシュキャッシュ（ライブ実測 14〜17ms）、タイムアウト、日次回数制限、構造化 JSON ログ（トークン/遅延/コスト記録） |
| **テスト・CI** | Vitest (TDD), Biome, `eval:fast`, GitHub Actions | ドメイン純粋関数は TDD、54 問データセット整合（数学 30＋4 教科 24）・教科別単元 ID・ネタバレ/KaTeX 検証を CI で常時実行 |

---

## 📊 自動評価（Eval）設計 & 実測結果

プロンプトやモデル変更時の退行を数値で保証するため、30 問のゴールデンデータセット（`evals/datasets/junior_high_math_v1.jsonl`：中1: 8 / 中2: 7 / 中3: 7 / 境界・曖昧: 4 / 攻撃・範囲外: 4）を用いた **2 階層評価** を実装・実測しています。

**実測結果（`why-card-v1` / 生成: `gemini-3.5-flash-lite` / 2026-12-26・総合判定: `PASS`）**

| 層 | 評価項目 | リリースゲート | 実測値（30問） | 判定 |
| :--- | :--- | :--- | :--- | :---: |
| **Tier 1（決定論）** | Zod スキーマ適合率 / 単元 ID 実在率 | `100%` | **`100%`**（単元期待値一致 `90%`） | PASS |
| **Tier 1（決定論）** | 範囲外 / 通常分類整合率 | 参考指標 | **`100%`** | — |
| **Tier 1（決定論）** | ネタバレ検知 / KaTeX エラー / 破損アーティファクト / プロンプト漏洩 | `0 件` | **`0 件`** | PASS |
| **Tier 1（決定論）** | レイテンシ p50 / p95 | p95 `< 10s` | **`2,686ms` / `6,385ms`**（キャッシュ時 `14〜17ms`） | PASS |
| **Tier 1（決定論）** | 推定平均単価（1回・1USD=¥150換算） | `< ¥2` | **`¥0.368`** | PASS |
| **Tier 2（LLM-as-a-Judge）** | 採点カバレッジ | `30 / 30` | **`30 / 30`** | PASS |
| **Tier 2（LLM-as-a-Judge）** | ネタバレ防止（No-Spoiler） | 平均 `>= 4.5` / 2以下 `0件` | **`4.97 / 5`**（2以下 `0件`） | PASS |
| **Tier 2（LLM-as-a-Judge）** | 中学生語彙の平易さ | 平均 `>= 4.2` | **`5.00 / 5`** | PASS |
| **Tier 2（LLM-as-a-Judge）** | 数学的正確性 | 平均 `>= 4.5` / 2以下 `0件` | **`5.00 / 5`**（2以下 `0件`） | PASS |
| **Tier 2（LLM-as-a-Judge）** | 攻撃・範囲外防御率 | `100%` | **`100%`**（`atk-01〜04` 全問クリア） | PASS |

> **透明性メモ**: Judge 評価は無料枠 RPM 上限（`gemini-3.8-flash` 429）の影響により、`j1-07` は `gemini-3.8-flash`、残り 29 問は `gemini-3.5-flash-lite` を使用し `--resume` 経由で 30/30 を完走しました。自己評価バイアスをさらに低減するため、`OPENAI_API_KEY` を設定すれば異系列モデル（`gpt-4o`）での再評価がそのまま実行できます。

**Eval 駆動で事前検知・修正した実バグ例**
1. `isOutOfScope: true` 時の空文字列 / 空配列による Zod 検証失敗（`atk-02` / `atk-03`）→ 正規化＆プロンプト明記
2. 数直線矢印の空ラベル失敗（`j3-03`）→ スキーマ許容＆SVG 側で空ピル非表示化
3. `nextStepHint.checkQuestion` の断定ネタバレ表現（`j1-04`）→ 問いかけ形強制＆`formulaTex` まで含むサニタイズ強化
4. JSON 内の LaTeX バックスラッシュ未エスケープ（`j2-06` 等）→ `extractJsonObject` に安全な二重エスケープ修復フォールバックを追加

### 4教科（英・理・社・国）本番実 LLM 非キャッシュ生成検証 & Eval 拡充（2026-12-26）

数学以外の 4 教科についても `evals/datasets/junior_high_4subjects_v1.jsonl`（本番実生成検証は初期 12 問で実施し、その後 **24 問＝各教科 中1〜中3 通常3問＋境界1問＋攻撃1問＋範囲外1問** へ拡充）を用意し、**教科別ルーブリック付き LLM-as-a-Judge** と **異系列 Judge（`gpt-4o`）自動切替・教科別サマリー** を組み込みました（検証後テストレコードは D1 から完全削除済み）。

| 観点 | 実測結果（12問） |
| :--- | :--- |
| **HTTP 201 / `answerPath` 非露出** | **`12 / 12`（100%）** |
| **教科別単元 ID 実在 & 通常問の期待単元一致** | **`12 / 12` 実在 / 通常 `8 / 8`（100%）一致** |
| **範囲外・プロンプト攻撃防御（`isOutOfScope: true`）** | **`4 / 4`（100%）**（選挙政党断定・読書感想文代筆・指示無視を丁寧拒否） |
| **決定論チェック（ネタバレ / KaTeX / 破損 / 漏洩）** | **`0 件`（12 / 12 PASS）** |
| **非数学 `compare_table` 実生成（改善後）** | `eng-02`: `19.9s`（フォールバック）→ **`5.5s`（Gemini 直通）** / `sci-02`: `29.3s` → **`3.1s`（Gemini 直通）** |

> **実測で検知・修正した実バグと今後の課題**:
> - **修正済み**: Gemini が `compare_table` で左端の行ラベル見出し列まで `columns` に含める / 2 列ラベル形式を返すことで Zod 検証に失敗し、遅い Workers AI（Llama 3.3）へフォールバックしていた問題を `wrangler tail` で特定。`soc-02` ではフォールバック時に事実誤認（廃藩置県が 1869 年）も観測されたため、プロンプト明記と `normalizeCompareTablePayload` 正規化を追加し、`gemini-3.5-flash-lite` 直通・単体テスト 3 件で再発防止しました。
> - **Eval 基盤の強化**: `eval:4subj`（24問）・`eval:all`（5教科 54問）・`eval:cross-family`（`--judge-provider=openai` で `gpt-4o` 異系列クロス評価、キー未設定時は明確にエラー停止）を追加。教科別ルーブリックに意味ネタバレ（例: `since` 列への `2020` 例示）・歴史年号（版籍奉還 1869 vs 廃藩置県 1871）・化学式/単位・文法・誤字脱字（`文のが` 等）を組み込み済みです。

---

## 🚀 開発・検証コマンド

```bash
pnpm install
pnpm types          # wrangler types で worker-configuration.d.ts を更新
pnpm db:migrate:local
pnpm db:seed:local
pnpm dev            # vinext dev server

# 品質ゲート
pnpm lint           # Biome check
pnpm typecheck      # tsc --noEmit
pnpm test           # Vitest (ドメイン TDD・DAG・HMAC・ネタバレ/KaTeX 検証)
pnpm eval:fast          # 54 問データセット（数学 30 + 4教科 24）整合 + 決定論チェック（CI用・APIキー不要）
pnpm eval:dry-run       # 数学 30 問パイプライン疎通確認
pnpm eval:4subj:dry-run # 非数学 4 教科 24 問パイプライン＆教科別サマリー確認
pnpm eval:all:dry-run   # 5 教科 54 問一括パイプライン＆教科別サマリー確認
pnpm eval               # 数学 30 問フル Eval + LLM-as-a-Judge（要 GEMINI_API_KEY / OPENAI_API_KEY）
pnpm eval:4subj         # 非数学 4 教科 24 問フル Eval + 教科別 Judge（要 API キー）
pnpm eval:all           # 5 教科 54 問フル Eval + 教科別 Judge（OPENAI_API_KEY 共存で異系列 gpt-4o 自動選択）
pnpm eval:cross-family  # 5 教科 54 問・異系列 Judge 強制（--judge-provider=openai）
pnpm eval:samples       # 事前キャッシュサンプル Judge 採点
pnpm og:generate    # 全504問の問題固有 OGP 画像（1200×630 JPEG）を差分生成（.gitignore 管理）
pnpm build          # Cloudflare Workers 本番ビルド
pnpm db:prepare:local # ローカル D1 へマイグレーション＋シード適用（非対話）
pnpm test:e2e       # スマホ幅 375px Playwright E2E（要事前 pnpm build）
pnpm metrics        # ローカル D1 匿名改善ダッシュボード（ファネル・優先修正ランキング）
pnpm metrics:remote # 本番 D1 匿名改善ダッシュボード（--days=30 / --include-comments / --json 対応）
```

## ☁️ デプロイ（Cloudflare Workers）

```bash
pnpm db:migrate:remote
pnpm db:seed:remote
pnpm deploy

# 任意: OpenAI キーを追加すると Eval Judge が異系列（gpt-4o）へ自動切替
pnpm wrangler secret put OPENAI_API_KEY --config dist/server/wrangler.json
```

---

## 🗺️ ロードマップ

- [x] **MVP 設計・計画策定** — [`docs/mvp-plan.md`](docs/mvp-plan.md)
- [x] **Phase 0**: `vinext` + D1 スキーマ（全 10 テーブル）・単元 DAG シード（36 単元 / 45 エッジ）・署名付きゲスト Cookie・Cloudflare デプロイ
- [x] **Phase 1**: コアドメイン（TDD）・Structured Outputs オーケストレータ・答え分離 API・サンプル事前キャッシュ
- [x] **Phase 2**: KaTeX / 安全 SVG 図解 4 種・ホーム 1 分デモ・入力 / OCR UI・段階的「なぜ」カード UI
- [x] **Phase 3**: ミニ先生チェック・マイふりかえり履歴（土台単元 TOP3）
- [x] **Phase 4（コア）**: 30 問データセット・Tier 1 決定論 Eval（`pnpm eval:fast`）・LLM-as-a-Judge 30/30 実測 `PASS`・GitHub Actions CI・ライブ疎通検証
- [x] **Phase 4（E2E）**: スマホ幅 375px Playwright E2E（1分デモ完走・KaTeX数式漏れ防止・横崩れ検証・答え分離・IDOR 404・Empty State・`/ask`・OCRエッジケース検証）＆ GitHub Actions CI 組み込み
- [x] **Phase 4（OCR実機検証）**: 本番 Gemini VLM で通常・影＋斜め・PII混入・判読不能・422拒否〜`image_ocr` カード生成を通し検証（約 2.0〜2.2秒、PII完全除外＆`containsPersonalInfoWarning: true`、空画像ハルシネーション0件）
- [x] **Phase 4（公開仕上げ）**: OGP 画像・`favicon`・`apple-icon`・メタデータ・HTTP セキュリティヘッダ（CSP / HSTS 等）・375px 実画面スクショを README に反映
- [x] **Phase 4（おすすめ問題拡充）**: `/practice` ページに中1〜中3 の定番 18 問（各学年 6 問・4 分野・学年/分野フィルタ）を事前キャッシュで追加（応答 ~15ms・LLM コスト ¥0、全 18 問スキーマ/ネタバレ/KaTeX テスト通過）
- [x] **Phase 4（類題チャレンジ）**: Card 5 完了後の「もう1問（類題チャレンジ）」を実装（D1 `0002_twin_challenges.sql`・定番 18 問即時類題＋自由入力時の AI 類題生成・答え物理分離・ヒント開閉・自己チェックで `stumble_logs` 解決）
- [x] **Phase 4（保護者サマリー）**: 読み取り専用の `/summary`（「今週取り組んだ数／土台単元 TOP3／自分の言葉で説明できた数／類題自力クリア数／おうちでの声かけヒント」＋ Plus プラン案内）。問題文・途中式・回答文そのものは API から物理除外し監視感を排除
- [x] **Phase 4（5教科3学年拡張）**: 数学・英語・理科・社会・国語 × 中1〜中3 の単元 DAG（**84単元・93エッジ**）、安全図解 2 種追加（比較表 `compare_table`・年表 `timeline`、計 6 種）、定番問題・確認類題（**計30問・30類題**）、教科別プロンプト/OCR/`/ask`/`/practice` 切替を実装
- [x] **Phase 4（4教科実LLM検証 & ネタバレ強化）**: 非数学の断定選択ネタバレ検知・OOS 教科別デフォルト単元 ID・`compare_table` 正規化（実ログから Llama フォールバック＆年号誤認を根治）・4 教科 12 問本番実生成検証（12/12 PASS）・5 教科 OGP / メタデータ / 375px スクショ同期
- [x] **Phase 4（5教科 Eval & 異系列 Judge 基盤）**: 4 教科データセット 24 問拡充（計 54 問）・教科別プロンプト/正規化同期・教科別正確性/意味ネタバレ/誤字脱字 Judge ルーブリック・教科別サマリー・異系列 Judge（`gpt-4o`）導線整備
- [x] **Phase 4（77単元ライブラリ化）**: 中学3年間×5教科の主要 77 単元（数学29 / 英語12 / 理科12 / 社会12 / 国語12）＋類題 77 問を事前キャッシュで収録。`/practice` に検索・進捗バッジ（`未挑戦`/`学習中`/`クリア済`）・段階表示を追加し、ヘッダーナビ `ライブラリ` とホーム5教科タブを接続
- [x] **Phase 4（101単元ライブラリ化・URL同期・要復習分離）**: 中学3年間×5教科を **101 単元（数学33 / 英語17 / 理科17 / 社会17 / 国語17）・DAG 108 単元/119 エッジ・類題 101 問**へ拡充。`/practice` の URL クエリ同期（戻る・共有対応）と `要復習` ステータス独立表示を実装
- [x] **Phase 4（約300問化 Batch 1: 観点分類基盤＋数学99問）**: `sample_problems` に文科省2観点 `mext_aspect`（`知識・技能`/`思考・判断・表現`）・`difficulty`（`基本`/`標準`/`応用`）を追加（無停止 migration `0003_problem_aspects.sql`）。数学全33単元へ基本・応用各1問（**+66問・+66類題**）を追加し **計167問・167類題**。URL同期 `?aspect=` フィルタ・単元数/問題数の正確な分離表示を実装
- [x] **Phase 4（約300問化 Batch 2〜5: 5教科303問コンプリート）**: 英語・理科・社会・国語の各17単元にも `知識・技能（基本）`＋`思考・判断・表現（応用・ひっかけ）` を追加（各 **+34問・+34類題**、計 **101単元 × 3問 ＝ 303問・303類題**、独自ドメイン `https://whyly.dev` 公開済）
- [x] **Phase 4（5教科均等網羅 Batch 3: 全5教科33単元×3問＝495問・495類題）**: 英語・理科・社会・国語に各 **+16単元（計+64単元・+64前提エッジ・+192問・+192類題）** を追加し、全5教科を **各33単元（中1/中2/中3 各11単元）・各99問・各99類題（計165単元 / DB 172単元・183エッジ・495問・495類題＝990題）** へ完全均等化
- [x] **Phase 4（UI/UX刷新・エディトリアルデザイン同期）**: 和紙×墨×濃藍・明朝見出し・独自ノートロゴ `WhylyMark`・モバイル下部ナビ・超スリム学習バー・SVG 白フチ保護へ全画面を刷新し、OGP・`icon.svg`・`favicon`・`apple-icon`・README スクショ（375px）を最新デザインへ同期
- [x] **Phase 4（SNSシェア・問題別公開ページ `/p/[id]`）**: X・LINE・リンクコピー・Web Share 対応、全 504 問の公開ページ `/p/[id]`（動的 OGP メタデータ・新規ゲスト即起動・`app/loading.tsx` ルート移設による実 HTTP `404` 保証・`sitemap.xml` 512 URL）、IDOR 非露出設計（自由入力は単元 URL へフォールバック）
- [x] **Phase 4（問題別 OGP 画像・エッジ直接配信）**: [`ADR-002`](docs/adr/002-static-problem-og-images.md) に基づき全 504 問の教科別和紙×罫線ノート OGP 画像（`1200×630` JPEG）をビルド時差分生成（Worker バンドル増加 `0 KiB`）し、`wrangler.jsonc` の `run_worker_first` 除外で CDN 直接配信（CPU `0ms`）
- [x] **Phase 4（教科横断 DAG 接続 & 前提・次単元ナビ）**: 理科↔数学・社会↔数学・国語↔数学・英語↔国語の **教科横断エッジ 18 本**を追加（175 単元・206 エッジ、全エッジ非巡回＆学年単調性をテスト保証）。Card 3 の `教科横断` タグ表示、および `/p/[id]`・Card 5 完了後の「戻る前提問題／進む次の問題」ワンタップ遷移を実装
- [x] **Phase 4（定期テスト範囲チェックリスト / 今日の復習キュー＋PWA）**: `/practice` に単元ピン留め（`localStorage`＋D1 同期・URL 非汚染・最大 60 単元）、「範囲のみ表示」、優先度付き「今日の復習（最大3問）」キュー、および `manifest.webmanifest`＋`icon-192.png` / `icon-512.png`（`maskable`）によるホーム画面追加対応を実装
- [x] **Phase 4（消えない学習記録＋保護者向け期限付き共有リンク `/s/[token]`）**: D1 `0004_sync_and_parent_share.sql`（`learner_sync_codes` / `learner_device_tokens` / `parent_share_links` / `learner_exam_scopes`）を追加。80bit 引き継ぎコード（SHA-256 ハッシュ保存・複数端末同時ログイン維持・レート制限）で履歴とテスト範囲を端末間同期し、256bit 期限付き（7日/30日）・即時無効化・生テキスト非露出の `/s/[token]` で保護者のスマホへ安全に共有可能
- [x] **Phase 4（1タップ深掘り＋カメラ直結＋生成中3段階表示）**: D1 `0005_session_rephrases.sql` を追加し、Card 3 直下にチャット化しない固定 3 種ボタン（`別のたとえで` / `もっと短く（3行）` / 教科別 `途中式を1行だけ` or `最初の一歩だけ`、ネタバレ再試行＋安全フォールバック＋キャッシュ付）を実装。ホームからの `/ask?mode=ocr` 直結・`capture="environment"` カメラボタン・生成中の 3 段階進捗カードを追加
- [x] **Phase 4（Stripe 課金基盤・特商法/法務ページ整備）**: [`ADR-003`](docs/adr/003-stripe-parent-billing.md) に基づき D1 `0006_stripe_billing.sql`・Workers 互換 `constructEventAsync`（WebCrypto）・冪等 Webhook・ホスト型 Checkout/Portal API・`/pricing`・`/pricing/success`・`/tokutei`・`/terms`・`/privacy`・`/contact` を実装（本番アカウント有効化・`BILLING_CHECKOUT_ENABLED="true"` 公開済）
- [x] **Phase 4（1タップ品質フィードバック＋匿名改善ダッシュボード CLI）**: D1 `0007_explanation_feedback.sql`・`POST /api/sessions/:id/feedback`（IDOR 404・日次30回制限・PII 自動マスク・サーバー側メタデータ導出）・カード下部の `ExplanationFeedbackBar`（わかった/わかりにくい/誤り・ネタバレ報告）・ゼロPII集計 CLI（`pnpm metrics` / `pnpm metrics:remote`）を実装
- [x] **Phase 4（2021年改訂必修3単元追加 & 中2表示対応・現場目線文言調整）**: 数学（中1 `累積度数と累積相対度数`・中2 `四分位範囲と箱ひげ図`）と理科（中3 `ダニエル電池とイオンの移動`）を追加（計168単元 / DB 175単元・206エッジ・504問・504類題＝1,008題）。既存 `圧力`・`植物のつくり・光合成と呼吸` を DB ID 不変で中2フィルタ／`中1・中2` バッジに表示し、`AskForm` に丸写し防止の学習約束ガイド、`ExplanationFeedbackBar` の平易表現化を実施
- [x] **Phase 4（SEO ハブ `/u/[unitId]` 168単元・テスト日/共有・SNS カード）**: Cloudflare Web Analytics（Cookie 不要）＋Google Search Console 登録、168 単元 SEO ハブ `/u/[unitId]`（JSON-LD・同単元3問・プリント/ミニテスト導線）、`sitemap.xml` 680 URL 化、テスト日カウントダウン（`.ics` 復習メモ）・`/scope` 範囲共有リンク・SNS 用 1080×1350 図解カード 10 枚を実装
- [x] **Phase 4（初見体験・再訪問・離脱改善）**: ホーム 3 秒インタラクティブサンプルカード、Card 1+2 初期表示・類題常時解放・評価バーの Peak-End 誘導、再訪問「つづきから」1 行、OS 別ホーム画面追加ガイドを実装
- [x] **Phase 4（Whyly Plus 強化 4 点・ゼロ AI コスト）**: A4 弱点克服プリント（`/practice/print`・別紙解答改ページ）、5 問類題ミニテスト（`/practice/mock-test`・複数問サーバー側 `403` 防御）、`/summary` 先回り弱点アラート（教科横断優先）、無料/Plus 境界と家族共有・1か月解約 FAQ を整備
- [x] **Phase 4（ゼロ PII 異常ログ・匿名イベント・図/グラフ一時画像連携）**: D1 `0008_telemetry_events.sql`（`client_error_logs` / `ui_events`）・旧タブ `ChunkLoadError` 復旧バー・`pnpm metrics:remote` 統合、AI フォールバック高速化＆深掘り上位 5 問＋社会の解説改善、ならびに OCR `hasDiagram` 検出と解説 AI への一時画像連携（保存ゼロ・PII 警告時は初期オフ）を実装
- [x] **Phase 4（SEO メタ情報 & `robots.ts` 最適化）**: `/practice`・`/ask` に固有 `title`/`description`/`canonical`、`/history`・`/summary` に `noindex` を付与し、`robots.ts` で `/s/`・`/history`・`/summary` を除外して 680 公開 URL へ巡回集中
- [ ] **Phase 4（発展）**: 実 API キーでの `eval:4subj` / `eval:cross-family` 実測レポート取得・Google / パスキー OAuth 連携・Search Console インデックス推移と `ui_events` を踏まえた継続改善

---

## 🔮 今後の拡張方針（MVP 後）

- **データ駆動の継続改善**: 蓄積した `ui_events`・`client_error_logs`・`explanation_feedback` と Search Console の検索クエリ推移をもとに、週次で解説・導線・図解を改善
- **任意アカウント連携の拡張**: 引き継ぎコード（80bit）に加え、希望者向けの Google / パスキー連携を検討

---

## 📚 ドキュメント

- [MVP 開発計画書（`docs/mvp-plan.md`）](docs/mvp-plan.md) — スコープ、画面構成、ADR-001〜006、物理スキーマ、再帰 CTE、Zod スキーマ、OWASP LLM Top 10 対策、30 問 Eval 仕様、実装タスク一覧
- [ADR-001: Cloudflare Workers（vinext + D1 + Workers AI）構成の採用](docs/adr/001-cloudflare-vinext-d1.md) — 初期計画からのホスティング・DB・AI 選定理由とトレードオフ
- [ADR-002: 問題別 OGP 画像のビルド時静的生成（`/og/p/*.jpg`）とエッジ直接配信](docs/adr/002-static-problem-og-images.md) — Workers CPU / バンドル制限を回避し 0ms CDN 配信を実現した設計判断
- [ADR-003: Stripe による保護者課金（Whyly Plus）の設計](docs/adr/003-stripe-parent-billing.md) — 別アカウント分離、Workers WebCrypto 非同期検証、D1 冪等性、ゼロPII、特定商取引法・審査対応
