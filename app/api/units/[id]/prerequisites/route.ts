import { env } from 'cloudflare:workers';
import {
  getPrerequisiteTrace,
  getUnitById,
} from '@/features/curriculum/repositories/unit-repository';
import { createDb } from '@/shared/db/client';
import { AppError, createRequestId, toProblemResponse } from '@/shared/errors/app-error';

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
): Promise<Response> {
  const requestId = createRequestId();
  try {
    const { id } = await context.params;
    const db = createDb(env.DB);
    const unit = await getUnitById(db, id);
    if (!unit) {
      throw new AppError({
        code: 'NOT_FOUND',
        status: 404,
        title: '単元が見つかりません',
        detail: '指定された単元は登録されていません。',
      });
    }

    const prerequisites = await getPrerequisiteTrace(env.DB, id, 3);
    return Response.json({ unit, prerequisites }, { headers: { 'x-request-id': requestId } });
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
