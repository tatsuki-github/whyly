import { WHYLY_PLUS_PLAN, formatJpy } from '@/features/billing/domain/plans';
import { LEGAL_META } from '@/features/legal/data/legal-info';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '利用規約｜ワイリー（Whyly）',
  description: 'ワイリー（Whyly）の利用規約。',
};

export default function TermsPage() {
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
          <h1 className="font-editorial text-[26px] font-bold tracking-tight text-ink">利用規約</h1>
          <p className="mt-1 text-xs text-ink-muted">制定日：{LEGAL_META.establishedDate}</p>
        </div>
      </div>

      <article className="space-y-7 rounded-xl border border-border-subtle bg-surface p-6 text-sm leading-[1.85] text-ink-secondary">
        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">1. 適用</h2>
          <p>
            本規約は、{LEGAL_META.operatorName} が提供する学習サービス「{LEGAL_META.serviceName}
            」（以下「本サービス」）の利用条件を定めるものです。本サービスをご利用いただくことで、本規約に同意いただいたものとみなします。
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">
            2. サービス内容と AI 生成物
          </h2>
          <p>
            本サービスは、中学生向けの 5
            教科（数学・英語・理科・社会・国語）において、答えを直接教えるのではなく原理や考え方を段階的に示す
            AI 学習ノートです。収録問題（495 問・類題 495 問）および AI
            が生成する解説・図解・類題・フィードバックは学習支援を目的とした参考情報であり、その完全性・正確性を常に保証するものではありません。試験や提出物の最終判断はご自身・教科書・学校の先生の指導を優先してください。
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">
            3. 有料プラン（Whyly Plus）および保護者の同意
          </h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              有料プラン「{WHYLY_PLUS_PLAN.name}」（月額 {formatJpy(WHYLY_PLUS_PLAN.priceJpy)}
              ・税込、1 か月ごとの自動更新）は、
              <strong className="text-ink">
                保護者（法定代理人）または保護者の同意を得た利用者のみ
              </strong>
              お申し込みいただけます。
            </li>
            <li>
              決済は外部決済サービス Stripe を通じて処理されます。カード情報および請求情報は Stripe
              側でのみ管理され、本サービスのデータベースには保存しません。
            </li>
            <li>
              解約は料金プランページ（
              <Link href="/pricing" className="font-semibold text-brand-700 underline">
                /pricing
              </Link>
              ）の「プランを管理・解約する」からいつでも行えます。次回更新日時の前（目安：日本時間の前日）までに手続きすると翌月以降の課金が停止され、支払い済み期間の終了まで利用できます。
            </li>
            <li>
              デジタルサービスの性質上、決済完了後の返金および日割り返金は原則お受けできません（当方のシステム障害などによる場合を除きます）。通信販売のため特定商取引法上のクーリングオフは適用されません。
            </li>
            <li>
              詳細は
              <Link href="/tokutei" className="font-semibold text-brand-700 underline">
                特定商取引法に基づく表記
              </Link>
              をご確認ください。
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">
            4. ゲスト利用と引き継ぎコードの管理
          </h2>
          <p>
            本サービスは個人情報を極力保持しないため、匿名 Cookie と任意の 80bit
            引き継ぎコード（WHLY-…）で学習記録およびプラン利用権限を識別します。引き継ぎコードは第三者へ共有せず、利用者・保護者の責任において保管してください。
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">5. 禁止事項</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>不正アクセス、API の自動大量リクエスト、システムへの過度な負荷付与</li>
            <li>本サービスの解説・データ・プログラムの無断転載や商用再配布</li>
            <li>第三者の個人情報や著作権を侵害する画像・テキストの送信</li>
            <li>法令または公序良俗に反する行為、その他運営者が不適切と判断する行為</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">
            6. 送信コンテンツの取り扱い
          </h2>
          <p>
            利用者が入力した問題文・説明文および送信したノート画像は、段階的解説カード・類題・フィードバックの生成および学習記録の表示のためにのみ処理し、運営者が広告配信や第三者への販売・無断公開に利用することはありません。外部
            AI API での取り扱い（米国等での処理・学習利用の有無）は各提供事業者の API
            利用規約・契約プランに従います。なお、市販教材等の著作権で保護された内容の第三者への再配布は行わないでください。
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">
            7. サービスの変更・停止・終了および規約の変更
          </h2>
          <p>
            運営者は、システム保守・外部 API
            障害・やむを得ない事由により、本サービスの内容を変更または一時停止することがあります。有料プランに重大な影響がある変更またはサービス終了を行う場合は、合理的な期間を設けて本サービス上で告知します。また、民法第
            548 条の 4
            の定めに従い、法令改正や機能追加等に応じて本規約を変更することがあります。重要な変更を行う場合は、効力発生時期と変更内容を本サービス上で事前に周知します。
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">8. 免責事項・準拠法</h2>
          <p>
            本サービスの利用により生じた損害について、運営者の故意または重過失による場合を除き、有料プラン利用者は過去
            1 か月間に受領した利用料金、無料プラン利用者は 1 か月分の {WHYLY_PLUS_PLAN.name}
            料金（税込 {formatJpy(WHYLY_PLUS_PLAN.priceJpy)}
            ）を上限として責任を負います。本規約は日本法を準拠法とし、紛争が生じた場合は日本の法令（民事訴訟法等）に基づき管轄権を有する裁判所を第一審の管轄裁判所とします。
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">9. お問い合わせ</h2>
          <p>
            本規約に関するご質問は、
            <Link href="/contact" className="font-semibold text-brand-700 underline">
              お問い合わせ窓口
            </Link>
            （{LEGAL_META.supportEmail}）までご連絡ください。
          </p>
        </section>
      </article>
    </div>
  );
}
