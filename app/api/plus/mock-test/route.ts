import { env } from 'cloudflare:workers';
import { parseSharedScopeParams } from '@/features/curriculum/domain/exam-scope';
import { SUBJECT_IDS } from '@/features/curriculum/domain/subjects';
import {
  buildStudyItemsFromTwins,
  loadPlusStudyContext,
  toPublicMockQuestion,
} from '@/features/plus/repositories/plus-study-repository';
import { createDb } from '@/shared/db/client';
import { createRequestId, toProblemResponse } from '@/shared/errors/app-error';

export async function GET(request: Request): Promise<Response> {
  const requestId = createRequestId();
  try {
    const url = new URL(request.url);
    const rawSubject = url.searchParams.get('subject');
    const subjectId =
      rawSubject && (SUBJECT_IDS as readonly string[]).includes(rawSubject) ? rawSubject : null;
    const rawGrade = Number(url.searchParams.get('grade'));
    const gradeLevel = rawGrade === 7 || rawGrade === 8 || rawGrade === 9 ? rawGrade : null;
    const { unitIds } = parseSharedScopeParams({
      units: url.searchParams.get('units') ?? undefined,
    });

    const db = createDb(env.DB);
    const context = await loadPlusStudyContext({
      cookieHeader: request.headers.get('cookie'),
      d1: env.DB,
      db,
    });
    const { items } = await buildStudyItemsFromTwins({
      db,
      context,
      explicitUnitIds: unitIds,
      subjectId,
      gradeLevel,
      limit: 5,
    });

    const isPlus = context.planTier === 'plus';
    const questions = (isPlus ? items : items.slice(0, 1)).map(toPublicMockQuestion);

    return Response.json(
      {
        planTier: context.planTier,
        previewOnly: !isPlus,
        fullQuestionCount: items.length,
        pinnedUnitCount: context.pinnedUnitIds.length,
        questions,
      },
      { headers: { 'x-request-id': requestId, 'cache-control': 'private, no-store' } },
    );
  } catch (err) {
    return toProblemResponse(err, requestId);
  }
}
