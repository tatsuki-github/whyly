import { env } from 'cloudflare:workers';
import { getWeeklySummary } from '@/features/summary/repositories/summary-repository';
import { attachGuestCookie, resolveGuestLearner } from '@/shared/auth/resolve-learner';
import { createDb } from '@/shared/db/client';
import { createRequestId, toProblemResponse } from '@/shared/errors/app-error';

export async function GET(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);
    const summary = await getWeeklySummary(env.DB, learner.learnerId);

    const response = Response.json(summary, { headers: { 'x-request-id': requestId } });
    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
