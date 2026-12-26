import { env } from 'cloudflare:workers';
import { getActiveLlmProviderName } from '@/shared/config/runtime-env';
import { createRequestId, toProblemResponse } from '@/shared/errors/app-error';

export async function GET(): Promise<Response> {
  const requestId = createRequestId();
  try {
    const unitCountRow = await env.DB.prepare('SELECT COUNT(*) AS count FROM units').first<{
      count: number;
    }>();

    return Response.json(
      {
        status: 'ok',
        service: 'whyly',
        db: 'connected',
        unitCount: unitCountRow?.count ?? 0,
        llmProvider: getActiveLlmProviderName(),
        timestamp: new Date().toISOString(),
        requestId,
      },
      { headers: { 'x-request-id': requestId } },
    );
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
