import { env } from 'cloudflare:workers';
import {
  WEEKLY_PRIVACY_GUARANTEE,
  buildHomeEncouragementTips,
  getWeeklyWindow,
} from '@/features/summary/domain/weekly-summary';
import { getWeeklySummary } from '@/features/summary/repositories/summary-repository';
import { findGuestLearnerIdReadOnly } from '@/shared/auth/resolve-learner';
import { createDb } from '@/shared/db/client';
import { createRequestId, toProblemResponse } from '@/shared/errors/app-error';

export async function GET(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const url = new URL(request.url);
    const requestedDays = url.searchParams.get('days');
    const db = createDb(env.DB);
    const learnerId = await findGuestLearnerIdReadOnly(request.headers.get('cookie'), db);
    if (!learnerId) {
      const { windowStartIso, windowEndIso } = getWeeklyWindow(new Date(), 7);
      const emptyMetrics = {
        weeklySessionCount: 0,
        explainedCount: 0,
        masteredCount: 0,
        twinSolvedCount: 0,
        topStumbleUnits: [],
      };
      return Response.json(
        {
          windowStartIso,
          windowEndIso,
          windowDays: 7,
          ...emptyMetrics,
          homeTips: buildHomeEncouragementTips(emptyMetrics, 7),
          lookaheadAlerts: [],
          privacyGuarantee: WEEKLY_PRIVACY_GUARANTEE,
        },
        { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
      );
    }

    const summary = await getWeeklySummary(env.DB, learnerId, new Date(), requestedDays);
    return Response.json(summary, {
      headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' },
    });
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
