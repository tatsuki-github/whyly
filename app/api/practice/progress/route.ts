import { env } from 'cloudflare:workers';
import { getLearnerSampleProgressMap } from '@/features/history/repositories/history-repository';
import { findGuestLearnerIdReadOnly } from '@/shared/auth/resolve-learner';
import { createDb } from '@/shared/db/client';

export async function GET(request: Request): Promise<Response> {
  const db = createDb(env.DB);
  const learnerId = await findGuestLearnerIdReadOnly(request.headers.get('cookie'), db);
  if (!learnerId) {
    return Response.json({ progressBySampleId: {} }, { headers: { 'cache-control': 'no-store' } });
  }
  const progressBySampleId = await getLearnerSampleProgressMap(env.DB, learnerId);
  return Response.json({ progressBySampleId }, { headers: { 'cache-control': 'no-store' } });
}
