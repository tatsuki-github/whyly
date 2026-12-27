export type PlanTier = 'free' | 'plus';

export type SubscriptionStatus =
  | 'active'
  | 'trialing'
  | 'past_due'
  | 'canceled'
  | 'unpaid'
  | 'incomplete'
  | 'incomplete_expired'
  | 'paused'
  | 'none';

export type BillingRateLimitScope =
  | 'explain'
  | 'ocr'
  | 'rephrase'
  | 'mini_teacher'
  | 'twin_challenge'
  | 'sync_code'
  | 'sync_restore'
  | 'share_links'
  | 'billing_checkout';

export type SummaryWindowDays = 7 | 30 | 90;

export interface PlanDefinition {
  readonly id: 'free' | 'whyly-plus-monthly';
  readonly name: string;
  readonly tagline: string;
  readonly priceJpy: number;
  readonly intervalLabel: string;
  readonly features: readonly string[];
}

export const FREE_PLAN: PlanDefinition = {
  id: 'free',
  name: '無料プラン',
  tagline: 'まずは気軽に試したい方向け',
  priceJpy: 0,
  intervalLabel: 'ずっと無料',
  features: [
    '中学5教科 168単元・504問（類題504問・無制限・即応答）',
    '段階的『なぜ』カード・安全図解6種・教科横断ナビ',
    '自由質問・ノートの写真から質問・1回深掘り（1日の回数上限あり）',
    '直近 7 日間の保護者向け見守りサマリー & 共有リンク',
    '引き継ぎコードで別のスマホ・端末へ記録を移動',
  ],
};

export const WHYLY_PLUS_PLAN: PlanDefinition = {
  id: 'whyly-plus-monthly',
  name: 'Whyly Plus',
  tagline: '定期テスト前や毎日の継続学習をしっかり支える保護者向けプラン',
  priceJpy: 480,
  intervalLabel: '月額（税込・1か月自動更新）',
  features: [
    '新規 AI 解説生成：1日 100 回まで（無料の 10 倍）',
    'ノート写真の文字読み取り：1日 100 回まで（無料の約 6.7 倍）',
    '1回だけかみ砕く説明・もう1問（類題）作成：各 1日 100 回まで',
    'ミニ先生チェック：1日 150 回まで（無料の 6 倍）',
    '保護者向けふりかえりサマリー期間拡張（7日 / 30日 / 90日 切替）',
    '今後の新機能への早期アクセス',
  ],
};

export const CHECKOUT_TOS_MESSAGE =
  '私は保護者（法定代理人）または保護者の同意を得た利用者として、[利用規約](https://whyly.dev/terms)・[特定商取引法に基づく表記](https://whyly.dev/tokutei)・[プライバシーポリシー](https://whyly.dev/privacy)（月額自動更新・解約条件）に同意します。';

export const ALLOWED_SUBSCRIPTION_STATUSES: ReadonlySet<string> = new Set([
  'active',
  'trialing',
  'past_due',
  'canceled',
  'unpaid',
  'incomplete',
  'incomplete_expired',
  'paused',
]);

export function normalizeStripeSubscriptionStatus(
  raw: string,
): Exclude<SubscriptionStatus, 'none'> {
  if (ALLOWED_SUBSCRIPTION_STATUSES.has(raw)) {
    return raw as Exclude<SubscriptionStatus, 'none'>;
  }
  return 'incomplete';
}

export function isEntitledStatus(status: SubscriptionStatus): boolean {
  return status === 'active' || status === 'trialing';
}

export function mapStripeStatusToPlanTier(status: SubscriptionStatus): PlanTier {
  return isEntitledStatus(status) ? 'plus' : 'free';
}

export function formatJpy(amount: number): string {
  return `¥${amount.toLocaleString('ja-JP')}`;
}

export function isBillingCheckoutFlagEnabled(raw: string | undefined): boolean {
  return raw?.trim() === 'true';
}

export function sanitizeReturnPath(raw: unknown, fallback = '/pricing'): string {
  if (typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return fallback;
  }
  if (trimmed.length > 200) return fallback;
  return trimmed;
}

export interface SubscriptionSummaryDto {
  readonly configured: boolean;
  readonly planTier: PlanTier;
  readonly status: SubscriptionStatus;
  readonly currentPeriodEnd: string | null;
  readonly cancelAtPeriodEnd: boolean;
}
