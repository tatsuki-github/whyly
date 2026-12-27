import { env } from 'cloudflare:workers';
import { getHashedClientIpIdentifier } from '@/shared/auth/sync-and-share';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';
import { enforceDailyRateLimit } from '@/shared/security/rate-limit';
import {
  UiEventPayloadSchema,
  detectBrowserFamily,
  normalizeRoutePattern,
} from '@/shared/telemetry/telemetry';

export async function POST(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const ipHash = await getHashedClientIpIdentifier(request);
    await enforceDailyRateLimit({
      d1: env.DB,
      scope: 'ui_event',
      identifier: ipHash,
      maxPerDay: 120,
    });

    const body = await request.json().catch(() => null);
    const parsed = UiEventPayloadSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError({
        code: 'VALIDATION_ERROR',
        status: 400,
        title: 'イベント形式が不正です',
        detail: '許可されたイベント名を指定してください。',
      });
    }

    const routePattern = normalizeRoutePattern(parsed.data.pathname);
    const browserFamily = detectBrowserFamily(request.headers.get('user-agent'));
    const detailTag = parsed.data.detailTag ?? null;
    const now = new Date().toISOString();
    const id = crypto.randomUUID();

    await env.DB.prepare(
      `INSERT INTO ui_events (id, event_name, route_pattern, browser_family, detail_tag, created_at)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6)`,
    )
      .bind(id, parsed.data.eventName, routePattern, browserFamily, detailTag, now)
      .run();

    return Response.json(
      { ok: true, id },
      { status: 201, headers: { 'x-request-id': requestId, 'cache-control': 'no-store' } },
    );
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
