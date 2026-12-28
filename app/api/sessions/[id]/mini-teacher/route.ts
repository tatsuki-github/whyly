import { env } from 'cloudflare:workers';
import { MiniTeacherRequestSchema } from '@/features/mini-teacher/domain/schema';
import { evaluateMiniTeacherAttempt } from '@/features/mini-teacher/services/evaluate-mini-teacher';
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
    const body = await request.json().catch(() => null);
    const parsed = MiniTeacherRequestSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 422,
        title: '入力を確認してね',
        detail: parsed.error.issues[0]?.message ?? '入力内容が正しくありません。',
      });
    }

    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);
    const ipHash = await getHashedClientIpIdentifier(request);

    const feedback = await evaluateMiniTeacherAttempt({
      d1: env.DB,
      db,
      learnerId: learner.learnerId,
      ipHash,
      sessionId: id,
      explanationText: parsed.data.explanationText,
      requestId,
    });

    const response = Response.json({ feedback }, { headers: { 'x-request-id': requestId } });
    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
