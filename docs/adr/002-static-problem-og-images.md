# ADR-002: 問題別 OGP 画像のビルド時静的生成（`/og/p/*.jpg`）とエッジ直接配信

## ステータス
Accepted（2026-12-27）

## コンテキスト
公開問題ページ `/p/[id]`（全 495 問）を X・LINE・Slack 等でシェアした際、全問題が共通の `public/og-image.png` を返すため、タイムライン上で「どの問題か」が識別できなかった。
一方で、Cloudflare Workers 本番ランタイム上で `satori` + `@resvg/resvg-wasm` + 日本語フォントを動かす構成には以下の制約がある：
- WASM＋CJK フォントで Worker バンドルが `+5〜15 MB` 膨張し、Free プラン上限（3 MB gzip）超過リスクがある
- 初回描画が `100〜400 ms` CPU 程度かかり、Workers Free CPU 制限（10 ms）に抵触しやすい
- 外部 Google Fonts 動的取得を挟むと X/LINE クローラーのタイムアウト要因になる
- SVG 動的エンドポイントは X（`Twitterbot`）/ LINE / Discord 等でプレビュー描画されない

## 決定
- **方式**: `scripts/generate-problem-og.ts`（Playwright Chromium 4並列）により、全 495 問の問題固有 OGP 画像（`1200×630` JPEG・`quality: 84`・和紙×墨×教科インクの罫線ノートデザイン）をビルド時に `public/og/p/${id}.jpg` へ静的生成する。
- **差分キャッシュ & Git 軽量化**:
  - `public/og/p/` は `.gitignore` で除外し、リポジトリ肥大化（約 22〜25 MB）を防ぐ。
  - `.vinext/problem-og-manifest.json` にテンプレートバージョン＋問題内容の SHA-256 ハッシュを保存し、未変更の問題はスキップ、削除済み ID の `.jpg` は自動掃除する。
  - `pnpm deploy` に `pnpm og:generate` を組み込む。
- **エッジ直接配信**: `wrangler.jsonc` の `assets.run_worker_first` に `"!/og/*"` を追加し、クローラー集中時も **Worker 起動ゼロ・CPU 0ms** で Cloudflare Assets CDN から直接配信する。
- **フォールバック**: `resolveProblemOgImageUrl` で ID を検証し、不正 ID・未生成時は `/og-image.png` へフォールバックする。

## 影響
- Worker バンドル増加 `0 KiB`、クローラーアクセス時の Worker CPU/課金 `0`、Hiragino Mincho ProN 等の実フォント品質をそのままタイムラインへ届けられる。
- 将来、自由入力問題やユーザー別共有ページに動的 OGP が必要になった場合のみ、R2 キャッシュまたは外部画像変換サービスの導入を検討する。
