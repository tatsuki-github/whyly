import { CheckoutSuccessClient } from '@/features/billing/components/CheckoutSuccessClient';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'お申し込み確認｜ワイリー（Whyly）',
  robots: { index: false, follow: false },
};

export default function PricingSuccessPage() {
  return (
    <div className="py-8">
      <CheckoutSuccessClient />
    </div>
  );
}
