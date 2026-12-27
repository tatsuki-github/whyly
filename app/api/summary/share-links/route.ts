import { env } from 'cloudflare:workers';
import {
  attachGuestCookie,
  findGuestLearnerIdReadOnly,
  resolveGuestLearner,
} from '@/shared/auth/resolve-learner';
import {
  computeShareExpiryIso,
  generateParentShareToken,
  hashParentShareToken,
  isShareLinkActive,
} from '@/shared/auth/sync-and-share';
import { createDb } from '@/shared/db/client';
import { parentShareLinks } from '@/shared/db/schema';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { enforceDailyRateLimit } from '@/shared/security/rate-limit';
import { desc, eq } from 'drizzle-orm';
import { z } from 'zod';

const CreateShareLinkSchema = z.object({
  ttlDays: z.union([z.literal(7), z.literal(30)]).default(30),
});

export async function GET(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const db = createDb(env.DB);
    const learnerId = await findGuestLearnerIdReadOnly(request.headers.get('cookie'), db);
    if (!learnerId) {
      return Response.json(
        { links: [] },
        { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
      );
    }

    const rows = await db
      .select({
        id: parentShareLinks.id,
        expiresAt: parentShareLinks.expiresAt,
        revokedAt: parentShareLinks.revokedAt,
        viewCount: parentShareLinks.viewCount,
        createdAt: parentShareLinks.createdAt,
      })
      .from(parentShareLinks)
      .where(eq(parentShareLinks.learnerId, learnerId))
      .orderBy(desc(parentShareLinks.createdAt))
      .limit(10)
      .all();

    const now = new Date();
    const activeLinks = rows
      .filter((row) => isShareLinkActive(row, now))
      .map(({ id, expiresAt, viewCount, createdAt }) => ({
        id,
        expiresAt,
        viewCount,
        createdAt,
      }));

    return Response.json(
      { links: activeLinks },
      { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
    );
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}

export async function POST(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const body = await request.json().catch(() => ({}));
    const parsed = CreateShareLinkSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 400,
        title: '有効期限の指定が不正です',
        detail: '7日または30日を選択してください。',
      });
    }

    const db = createDb(env.DB);
    const learner = await resolveGuestLearner(request, db);

    await enforceDailyRateLimit({
      d1: env.DB,
      scope: 'parent_share_create',
      identifier: learner.learnerId,
      maxPerDay: 10,
    });

    const rawToken = generateParentShareToken();
    const tokenHash = await hashParentShareToken(rawToken);
    const id = crypto.randomUUID();
    const now = new Date();
    const createdAt = now.toISOString();
    const expiresAt = computeShareExpiryIso(parsed.data.ttlDays, now);

    await db.insert(parentShareLinks).values({
      id,
      learnerId: learner.learnerId,
      tokenHash,
      expiresAt,
      revokedAt: null,
      viewCount: 0,
      createdAt,
    });

    const origin = new URL(request.url).origin;
    const shareUrl = `${origin}/s/${rawToken}`;

    const response = Response.json(
      { id, shareUrl, expiresAt, viewCount: 0, createdAt },
      {
        status: 201,
        headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' },
      },
    );
    return attachGuestCookie(response, learner.setCookieHeader);
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
