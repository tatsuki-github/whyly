import { env } from 'cloudflare:workers';
import {
  loadPlusStudyContext,
  revealMockTestAnswers,
} from '@/features/plus/repositories/plus-study-repository';
import { createDb } from '@/shared/db/client';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { z } from 'zod';

const RevealRequestSchema = z.object({
  sampleIds: z
    .array(z.string().regex(/^[a-zA-Z0-9_-]{1,80}$/))
    .min(1)
    .max(5),
});

export async function POST(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const body = await request.json().catch(() => null);
    const parsed = RevealRequestSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 400,
        title: '採点リクエストの形式を確認してください',
        detail: '1〜5問の問題を指定してください。',
      });
    }

    const db = createDb(env.DB);
    const context = await loadPlusStudyContext({
      cookieHeader: request.headers.get('cookie'),
      d1: env.DB,
      db,
    });

    if (context.planTier !== 'plus' && parsed.data.sampleIds.length > 1) {
      throw new AppError({
        code: 'FORBIDDEN',
        status: 403,
        title: 'Whyly Plus 限定機能です',
        detail: '5問まとめて本番形式の採点は Whyly Plus（月額 ¥480）でご利用いただけます。',
      });
    }

    const answers = await revealMockTestAnswers({
      db,
      sampleIds: parsed.data.sampleIds,
    });

    return Response.json(
      { answers },
      { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
    );
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
