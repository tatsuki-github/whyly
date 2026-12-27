import { env } from 'cloudflare:workers';
import type { SubscriptionSummaryDto } from '@/features/billing/domain/plans';
import { getStoredSubscriptionSummary } from '@/features/billing/repositories/billing-repository';
import { findGuestLearnerIdReadOnly } from '@/shared/auth/resolve-learner';
import { isStripeBillingConfigured } from '@/shared/config/runtime-env';
import { createDb } from '@/shared/db/client';
import { createRequestId, toProblemResponse } from '@/shared/errors/app-error';

export async function GET(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const configured = isStripeBillingConfigured();
    const db = createDb(env.DB);
    const learnerId = await findGuestLearnerIdReadOnly(request.headers.get('cookie'), db);

    if (!learnerId) {
      const payload: SubscriptionSummaryDto = {
        configured,
        planTier: 'free',
        status: 'none',
        currentPeriodEnd: null,
        cancelAtPeriodEnd: false,
      };
      return Response.json(payload, {
        headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' },
      });
    }

    const stored = await getStoredSubscriptionSummary(db, learnerId);
    const payload: SubscriptionSummaryDto = {
      configured,
      ...stored,
    };
    return Response.json(payload, {
      headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' },
    });
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
