import { env } from 'cloudflare:workers';
import { getHashedClientIpIdentifier } from '@/shared/auth/sync-and-share';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { logWarn } from '@/shared/logging/logger';
import { enforceDailyRateLimit } from '@/shared/security/rate-limit';
import {
  ClientErrorPayloadSchema,
  detectBrowserFamily,
  normalizeRoutePattern,
  sanitizeErrorMessage,
} from '@/shared/telemetry/telemetry';

export async function POST(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const ipHash = await getHashedClientIpIdentifier(request);
    await enforceDailyRateLimit({
      d1: env.DB,
      scope: 'client_error',
      identifier: ipHash,
      maxPerDay: 40,
    });

    const body = await request.json().catch(() => null);
    const parsed = ClientErrorPayloadSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 400,
        title: 'エラーレポート形式が不正です',
        detail: '入力形式を確認してください。',
      });
    }

    const routePattern = normalizeRoutePattern(parsed.data.pathname);
    const browserFamily = detectBrowserFamily(request.headers.get('user-agent'));
    const messageMasked = sanitizeErrorMessage(parsed.data.message);
    const now = new Date().toISOString();
    const id = crypto.randomUUID();

    await env.DB.prepare(
      `INSERT INTO client_error_logs (id, error_kind, route_pattern, browser_family, message_masked, created_at)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6)`,
    )
      .bind(id, parsed.data.errorKind, routePattern, browserFamily, messageMasked, now)
      .run();

    logWarn({
      event: 'client_error_reported',
      requestId,
      errorCode: parsed.data.errorKind,
      detail: `${browserFamily} ${routePattern} ${messageMasked}`,
    });

    return Response.json(
      { ok: true, id, routePattern, browserFamily },
      { status: 201, headers: { 'x-request-id': requestId, 'cache-control': 'no-store' } },
    );
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
