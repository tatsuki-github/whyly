import { env } from 'cloudflare:workers';
import { attachGuestCookie, resolveGuestLearner } from '@/shared/auth/resolve-learner';
import { createDb } from '@/shared/db/client';
import { parentShareLinks } from '@/shared/db/schema';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { and, eq, isNull } from 'drizzle-orm';

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<Response> {
  const requestId = createRequestId();
  try {
    const { id } = await context.params;
    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);
    const now = new Date().toISOString();

    const updated = await db
      .update(parentShareLinks)
      .set({ revokedAt: now })
      .where(
        and(
          eq(parentShareLinks.id, id),
          eq(parentShareLinks.learnerId, learner.learnerId),
          isNull(parentShareLinks.revokedAt),
        ),
      )
      .returning({ id: parentShareLinks.id })
      .get();

    if (!updated) {
      throw new AppError({
        code: 'NOT_FOUND',
        status: 404,
        title: '共有リンクが見つかりません',
        detail: 'すでに無効化されているか、別の端末で作成されたリンクです。',
      });
    }

    const response = Response.json(
      { revoked: true, id: updated.id },
      { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
    );
    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
