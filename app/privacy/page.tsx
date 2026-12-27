import { LEGAL_META } from '@/features/legal/data/legal-info';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'プライバシーポリシー｜ワイリー（Whyly）',
  description:
    'ワイリー（Whyly）のプライバシーポリシー（児童プライバシー配慮・外部送信・Stripe 連携）。',
};

export default function PrivacyPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <Link
          href="/"
          className="inline-flex min-h-[32px] items-center gap-1 text-xs font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          ホームへ戻る
        </Link>
        <div>
          <h1 className="font-editorial text-[26px] font-bold tracking-tight text-ink">
            プライバシーポリシー
          </h1>
          <p className="mt-1 text-xs text-ink-muted">制定日：{LEGAL_META.establishedDate}</p>
        </div>
      </div>

      <article className="space-y-7 rounded-xl border border-border-subtle bg-surface p-6 text-sm leading-[1.85] text-ink-secondary">
        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">
            1. 基本方針（個人情報を極力持たない設計）
          </h2>
          <p>
            {LEGAL_META.serviceName}（運営：{LEGAL_META.operatorName}
            ）は、中学生が安心して学べるよう、
            <strong className="text-ink">
              氏名・学校名・メールアドレスの登録欄を持たず、ノート元画像をワイリー側に保存しない設計
            </strong>
            を採用しています。自由入力欄にお名前や学校名などの個人情報を書かないようご注意ください（メールアドレス・電話番号は検出時に自動で伏せ字にします）。
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">2. 取り扱う情報</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-ink">端末の識別情報：</strong>偽造防止の署名付き Cookie
              および任意の引き継ぎコードを元の文字列に戻せない形へ変換した値（元のコードは非保存）
            </li>
            <li>
              <strong className="text-ink">学習記録：</strong>
              入力された問題文・ミニ先生チェックの短い説明文（メールアドレス・電話番号は検出時に自動で伏せ字化）、つまずき種別、カード進捗、1タップ深掘り結果、テスト範囲ピン留め情報、保護者向け共有リンク設定（リンクの鍵は元の文字列に戻せない形で保存）、類題の自己チェック結果、解説カードへの匿名フィードバック（評価・理由タグ・任意メモはメール・電話番号を自動で伏せ字化）
            </li>
            <li>
              <strong className="text-ink">ノート写真（写真からの文字読み取り利用時）：</strong>
              端末内で縮小後、外部の AI サービス（Google Gemini
              等）へ一時送信して文字起こし（図・グラフ付き問題では、利用者がオンにした場合のみ解説作成時にも一時参照）を行います。元画像はワイリー側に一切保存せず、処理後にすぐ破棄します
            </li>
            <li>
              <strong className="text-ink">有料プラン決済情報：</strong>本サービス側には Stripe
              の顧客 ID・契約 ID・価格
              ID・ステータス・更新日・規約同意日時のみを保存し、カード番号・保護者メールアドレス・請求先住所は
              Stripe 側でのみ管理します
            </li>
            <li>
              <strong className="text-ink">アクセス・運用記録：</strong>
              不正利用防止や回数制限のために元の値に戻せない形へ変換した IP
              アドレス、匿名の内部識別番号、処理時間・エラー記録、画面の不具合検知・改善用の匿名ログ（問題文・Cookie・個人情報は含めず、ページ種別・ブラウザ種別・主要ボタン押下回数のみ記録）
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">3. 利用目的</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>段階的解説カード・図解・類題・ふりかえりサマリーの提供</li>
            <li>端末間引き継ぎ・保護者向け期限付き共有リンクの提供</li>
            <li>有料プラン（Whyly Plus）の契約管理・利用上限の適用</li>
            <li>品質改善・不正アクセス防止・利用回数の管理</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">
            4. 外部サービスへの送信・委託先（国外処理を含む）
          </h2>
          <p>
            本サービスは機能提供のため以下の外部サービスを利用しており、米国等の日本国外のサーバーで処理される場合があります。各社のプライバシーポリシーおよびセキュリティ基準に基づき処理され、法令に基づく場合を除き、本人の同意なく第三者へ販売・提供することはありません。外部
            AI
            サービスにおける入力データの保持・モデル学習への利用有無は各提供事業者の利用規約・契約プランに従います（氏名・学校名・第三者の個人情報を含む問題や画像の送信はお控えください）。
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Cloudflare, Inc.（サイト配信・データ保管・Cookie 不要のアクセス計測・補助 AI
              処理／米国等）
            </li>
            <li>Google LLC（Gemini：解説文の作成・写真の文字読み取り／米国等）</li>
            <li>
              OpenAI, L.L.C.（予備の AI
              として利用する場合：解説文の作成・写真の文字読み取り／米国等）
            </li>
            <li>Stripe, Inc.（有料プラン決済・月額プラン管理・領収書発行／米国等）</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">
            5. Cookie・ブラウザ保存領域の利用
          </h2>
          <p>
            学習履歴およびプラン状態の識別に必須の{' '}
            <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
              HttpOnly; SameSite=Lax
            </code>{' '}
            Cookie、ならびにテスト範囲ピン留めの表示を保つ目的で{' '}
            <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
              localStorage
            </code>{' '}
            を使用します。広告トラッキング目的のサードパーティ Cookie
            は使用しません（アクセス状況の把握には Cookie 不要の Cloudflare Web Analytics
            を利用します）。
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">
            6. 保有期間・開示・削除請求・お問い合わせ窓口
          </h2>
          <p>
            学習記録はサービスの継続提供に必要な期間保有し、保護者向け共有リンクは設定した有効期限（7日または30日）の経過または無効化操作により利用不可となります。運用ログは障害調査・不正防止に必要な期間を超えて保有しません。学習データの削除、特商法に基づく情報開示、その他個人情報の取り扱いに関するご相談は、
            <Link href="/contact" className="font-semibold text-brand-700 underline">
              お問い合わせ窓口
            </Link>
            （{LEGAL_META.supportEmail}
            ）までご連絡ください。匿名ゲスト設計のため、本人確認には
            <strong className="text-ink">引き継ぎコード（WHLY-…）または Stripe の契約 ID</strong>
            をご提示いただいた上で、遅滞なく対応します。
          </p>
        </section>
      </article>
    </div>
  );
}
