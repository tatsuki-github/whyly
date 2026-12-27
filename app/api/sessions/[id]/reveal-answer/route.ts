import { env } from 'cloudflare:workers';
import { AnswerPathSchema } from '@/features/explanation/domain/schema';
import { attachGuestCookie, resolveGuestLearner } from '@/shared/auth/resolve-learner';
import { createDb } from '@/shared/db/client';
import { learningSessions } from '@/shared/db/schema';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { and, eq } from 'drizzle-orm';

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<Response> {
  const requestId = createRequestId();
  try {
    const { id } = await context.params;
    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);

    const session = await db
      .select({
        id: learningSessions.id,
        answerPathPayload: learningSessions.answerPathPayload,
      })
      .from(learningSessions)
      .where(and(eq(learningSessions.id, id), eq(learningSessions.learnerId, learner.learnerId)))
      .get();

    if (!session) {
      throw new AppError({
        code: 'NOT_FOUND',
        status: 404,
        title: '学習カードが見つかりません',
        detail: '指定された学習カードは見つかりませんでした。',
      });
    }

    await db
      .update(learningSessions)
      .set({ revealedAnswerPath: 1, updatedAt: new Date().toISOString() })
      .where(and(eq(learningSessions.id, id), eq(learningSessions.learnerId, learner.learnerId)));

    const answerPath = AnswerPathSchema.parse(JSON.parse(session.answerPathPayload));
    const response = Response.json({ answerPath }, { headers: { 'x-request-id': requestId } });
    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
