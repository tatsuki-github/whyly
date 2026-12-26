import { env } from 'cloudflare:workers';
import { revealTwinChallengeAnswer } from '@/features/twin-challenge/services/twin-challenge-service';
import { attachGuestCookie, resolveGuestLearner } from '@/shared/auth/resolve-learner';
import { createDb } from '@/shared/db/client';
import { createRequestId, toProblemResponse } from '@/shared/errors/app-error';

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<Response> {
  const requestId = createRequestId();
  try {
    const { id } = await context.params;
    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);

    const answerPath = await revealTwinChallengeAnswer({
      db,
      learnerId: learner.learnerId,
      sessionId: id,
    });

    const response = Response.json({ answerPath }, { headers: { 'x-request-id': requestId } });
    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
