import { env } from 'cloudflare:workers';
import { UpdateTwinSelfCheckRequestSchema } from '@/features/twin-challenge/domain/schema';
import {
  createOrGetTwinChallenge,
  updateTwinSelfCheck,
} from '@/features/twin-challenge/services/twin-challenge-service';
import { attachGuestCookie, resolveGuestLearner } from '@/shared/auth/resolve-learner';
import { getHashedClientIpIdentifier } from '@/shared/auth/sync-and-share';
import { createDb } from '@/shared/db/client';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<Response> {
  const requestId = createRequestId();
  try {
    const { id } = await context.params;
    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);
    const ipHash = await getHashedClientIpIdentifier(request);

    const twin = await createOrGetTwinChallenge({
      d1: env.DB,
      db,
      learnerId: learner.learnerId,
      ipHash,
      sessionId: id,
      requestId,
    });

    const response = Response.json({ twin }, { headers: { 'x-request-id': requestId } });
    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<Response> {
  const requestId = createRequestId();
  try {
    const { id } = await context.params;
    const body = await request.json().catch(() => null);
    const parsed = UpdateTwinSelfCheckRequestSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 422,
        title: 'チェック内容を確認してね',
        detail: parsed.error.issues[0]?.message ?? '入力形式が正しくありません。',
      });
    }

    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);

    const twin = await updateTwinSelfCheck({
      db,
      learnerId: learner.learnerId,
      sessionId: id,
      selfCheck: parsed.data.selfCheck,
    });

    const response = Response.json({ twin }, { headers: { 'x-request-id': requestId } });
    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
