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
            本規約は、{LEGAL_META.operatorName} が提供する無料学習サービス「
            {LEGAL_META.serviceName}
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
            AI 学習ノートです。収録問題（504 問・類題 504 問）および AI
            が生成する解説・図解・類題・フィードバックは学習支援を目的とした参考情報であり、その完全性・正確性を常に保証するものではありません。試験や提出物の最終判断はご自身・教科書・学校の先生の指導を優先してください。
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">
            3. 無料提供と利用回数の上限
          </h2>
          <p>
            本サービスはアカウント登録不要・無料で提供します。安定運用のため、自由入力・写真読み取り等の
            AI 機能には 1 日あたりの回数上限を設けています。収録 504 問・類題 504
            問・プリント・ミニテスト・ふりかえりサマリーは回数上限なくご利用いただけます。
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">
            4. ゲスト利用と引き継ぎコードの管理
          </h2>
          <p>
            本サービスは個人情報を極力保持しないため、匿名の識別情報（Cookie）と任意の引き継ぎコード（WHLY-…）で学習記録を識別します。引き継ぎコードは第三者へ共有せず、利用者・保護者の責任において保管してください。
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">5. 禁止事項</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>不正アクセス、システムへの自動の大量アクセス、過度な負荷付与</li>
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
            AI
            サービスでの取り扱い（米国等での処理・学習利用の有無）は各提供事業者の利用規約・契約プランに従います。なお、市販教材等の著作権で保護された内容の第三者への再配布は行わないでください。
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">
            7. サービスの変更・停止・終了および規約の変更
          </h2>
          <p>
            運営者は、システム保守・外部サービスの障害・やむを得ない事由により、本サービスの内容を変更または一時停止・終了することがあります。また、民法第
            548 条の 4
            の定めに従い、法令改正や機能追加等に応じて本規約を変更することがあります。重要な変更を行う場合は、効力発生時期と変更内容を本サービス上で事前に周知します。
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-editorial text-base font-bold text-ink">8. 免責事項・準拠法</h2>
          <p>
            本サービスは無料かつ現状有姿で提供されます。運営者の故意または重過失による場合を除き、本サービスの利用または利用不能により生じた損害について運営者は責任を負いません。本規約は日本法を準拠法とし、紛争が生じた場合は日本の法令（民事訴訟法等）に基づき管轄権を有する裁判所を第一審の管轄裁判所とします。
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
