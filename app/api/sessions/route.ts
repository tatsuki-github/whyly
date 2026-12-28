import { env } from 'cloudflare:workers';
import { CreateSessionRequestSchema } from '@/features/explanation/domain/schema';
import { createExplanationSession } from '@/features/explanation/services/generate-explanation';
import {
  getLearnerStumbleTrends,
  listLearnerSessionHistory,
} from '@/features/history/repositories/history-repository';
import { attachGuestCookie, resolveGuestLearner } from '@/shared/auth/resolve-learner';
import { getHashedClientIpIdentifier } from '@/shared/auth/sync-and-share';
import { createDb } from '@/shared/db/client';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';

export async function POST(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const body = await request.json().catch(() => null);
    const parsed = CreateSessionRequestSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 422,
        title: '入力内容を確認してね',
        detail: parsed.error.issues[0]?.message ?? '入力形式が正しくありません。',
        fieldErrors: parsed.error.issues.map((issue) => ({
          field: issue.path.join('.') || 'body',
          message: issue.message,
        })),
      });
    }

    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);
    const ipHash = await getHashedClientIpIdentifier(request);

    const created = await createExplanationSession({
      d1: env.DB,
      db,
      learnerId: learner.learnerId,
      ipHash,
      requestId,
      input: parsed.data,
    });

    const response = Response.json(
      {
        sessionId: created.sessionId,
        cacheHit: created.cacheHit,
        latencyMs: created.latencyMs,
        piiMasked: created.piiMasked,
        unitId: created.unitId,
      },
      {
        status: 201,
        headers: { 'x-request-id': requestId },
      },
    );

    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}

export async function GET(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const url = new URL(request.url);
    const limitParam = Number(url.searchParams.get('limit') ?? '20');
    const safeLimit = Number.isFinite(limitParam) ? Math.min(Math.max(limitParam, 1), 50) : 20;
    const cursor = url.searchParams.get('cursor') ?? undefined;

    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);

    const [history, trends] = await Promise.all([
      listLearnerSessionHistory({
        d1: env.DB,
        learnerId: learner.learnerId,
        limit: safeLimit,
        cursorCreatedAt: cursor,
      }),
      getLearnerStumbleTrends(env.DB, learner.learnerId),
    ]);

    const response = Response.json(
      {
        items: history.items,
        nextCursor: history.nextCursor,
        stumbleTrends: trends,
      },
      { headers: { 'x-request-id': requestId } },
    );

    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
