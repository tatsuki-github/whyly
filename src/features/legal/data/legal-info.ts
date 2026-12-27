import { WHYLY_PLUS_PLAN, formatJpy } from '@/features/billing/domain/plans';

export const LEGAL_META = {
  serviceName: 'ワイリー（Whyly）',
  serviceUrl: 'https://whyly.dev',
  operatorName: '土山竜輝',
  supportEmail: 'support@whyly.dev',
  supportHours: '平日 10:00〜18:00（メール窓口のみ・通常 2 営業日以内に返信）',
  establishedDate: '2026年12月27日',
  statementDescriptor: 'WHYLY',
} as const;

export interface LegalKeyValueItem {
  readonly label: string;
  readonly value: string;
}

export const TOKUSHOHO_ITEMS: readonly LegalKeyValueItem[] = [
  { label: '販売業者', value: LEGAL_META.operatorName },
  { label: '運営統括責任者', value: LEGAL_META.operatorName },
  {
    label: '所在地',
    value: '請求があり次第、遅滞なく開示いたします（下記メールアドレス宛にご連絡ください）',
  },
  {
    label: '電話番号',
    value: '請求があり次第、遅滞なく開示いたします（下記メールアドレス宛にご連絡ください）',
  },
  { label: 'メールアドレス', value: LEGAL_META.supportEmail },
  { label: 'お問い合わせ受付時間', value: LEGAL_META.supportHours },
  {
    label: '販売価格',
    value: `Whyly Plus：月額 ${formatJpy(WHYLY_PLUS_PLAN.priceJpy)}（消費税込み）。詳細は料金プランページ（/pricing）に記載します。`,
  },
  {
    label: '商品代金以外の必要料金',
    value: 'なし（インターネット接続料金・通信料はお客様のご負担となります）',
  },
  {
    label: '支払方法',
    value:
      'クレジットカード・デビットカード（Visa / Mastercard / JCB / American Express 等・Stripe 経由）',
  },
  {
    label: '支払時期',
    value: '初回申込時に即時決済されます。以降、1か月ごとの更新日に自動決済されます。',
  },
  {
    label: '役務の提供時期',
    value: '決済完了後、ただちに Whyly Plus の機能をご利用いただけます。',
  },
  {
    label: '申込有効期限・契約期間',
    value: '申込期限はありません。1か月単位の自動更新契約で、最低利用期間・回数縛りはありません。',
  },
  {
    label: '解約・キャンセル・返金（特約）',
    value:
      '料金プランページ（/pricing）の「プランを管理・解約する」（Stripe カスタマーポータル）からいつでも解約できます。次回更新日時の前（目安：日本時間の前日）までに解約手続きを完了いただくと、次回以降の課金が停止され、お支払い済みの請求期間終了まで引き続き利用できます。デジタルサービスの性質上、決済完了後の返金および日割り返金は原則お受けできません（当方のシステム障害等の事由による場合を除きます）。通信販売のため、特定商取引法上のクーリングオフ制度は適用されません。',
  },
  {
    label: '動作環境',
    value:
      '最新版の Google Chrome / Safari / Microsoft Edge / Firefox（スマートフォン・タブレット・PC）',
  },
];

export const FINAL_CONFIRMATION_ITEMS: readonly LegalKeyValueItem[] = [
  {
    label: '契約種別・分量',
    value: `${WHYLY_PLUS_PLAN.name}（1か月ごとの自動更新プラン・1アカウント）`,
  },
  {
    label: '販売価格（税込）',
    value: `月額 ${formatJpy(WHYLY_PLUS_PLAN.priceJpy)}（消費税込み・追加料金なし）`,
  },
  {
    label: '支払時期・方法',
    value:
      '申込時に初回決済、以降1か月ごとの更新日（月末申込時は月末日）に自動決済 ／ クレジットカード（Stripe）',
  },
  { label: '提供時期', value: '決済完了後、すぐにご利用いただけます' },
  { label: '申込期限・最低期間', value: '申込期限なし・最低利用期間なし' },
  {
    label: '解約・返金条件',
    value:
      '次回更新日時の前（目安：日本時間の前日）までに「プランを管理・解約する」からいつでも停止可能。残りの期間終了まで利用でき、日割り返金はありません。',
  },
];

export const BILLING_FAQ_ITEMS: readonly { readonly q: string; readonly a: string }[] = [
  {
    q: 'いつでも解約できますか？',
    a: 'はい。ご契約後はこのページの「プランを管理・解約する」から Stripe の管理画面を開き、いつでも解約予約ができます。次回更新日時の前（目安：日本時間の前日）までに手続きすれば翌月以降は課金されず、支払い済みの期間終了まで引き続き使えます。',
  },
  {
    q: '保護者が子どもの代わりに申し込めますか？',
    a: 'はい。Whyly Plus のお申し込み・お支払いは、保護者（法定代理人）または保護者の同意を得た方に限られます。カード情報・請求先メールは Stripe 側でのみ安全に管理され、ワイリー側には保存しません。',
  },
  {
    q: 'ブラウザを変えたり端末を買い替えたら記録やプランは消えますか？',
    a: 'マイふりかえり画面（/history#sync）で「引き継ぎコード（WHLY-…）」を発行して控えておけば、新しい端末や別のブラウザでも学習記録と Whyly Plus の利用権限をそのまま引き継げます。',
  },
  {
    q: 'テスト期間だけ 1 か月使ったり、家族・兄弟で一緒に使えますか？',
    a: 'はい。最低利用期間はないため、テスト前の 1 か月だけ利用して次回更新前に解約予約すれば追加課金なく期間終了まで使えます。また、同じ引き継ぎコードを家族のスマホや兄弟の端末で共有すれば追加料金なしで利用できます（学習記録・テスト範囲は同じコード内で共有されます）。',
  },
  {
    q: '支払い方法と領収書について',
    a: 'Stripe を通じたクレジットカード・デビットカード決済に対応しています。決済後の領収書・請求履歴は「プランを管理・解約する」からいつでも確認・ダウンロードできます。',
  },
  {
    q: '日割り返金やクーリングオフはありますか？',
    a: '通信販売およびデジタルサービスの性質上、原則として返金・日割り返金・クーリングオフは適用されません（当方のシステム障害などによる場合を除きます）。無料プラン（504問＋類題504問・直近7日サマリー）で十分お試しいただいてからご検討ください。',
  },
];
