import { execFileSync } from 'node:child_process';
import {
  type ClientErrorMetricRow,
  type FeedbackCommentRow,
  type FunnelCounts,
  type ModelMetricRow,
  type ProblemHotspotRow,
  type SubjectMetricRow,
  type UiEventMetricRow,
  formatMetricsMarkdown,
} from '@/features/feedback/domain/metrics';

function parseArgValue(args: readonly string[], prefix: string): string | null {
  const hit = args.find((a) => a.startsWith(prefix));
  return hit ? hit.slice(prefix.length) : null;
}

function queryD1<T>(sql: string, isRemote: boolean, persistTo: string | null): readonly T[] {
  const cmdArgs = [
    'exec',
    'wrangler',
    'd1',
    'execute',
    'whyly-db',
    isRemote ? '--remote' : '--local',
  ];
  if (!isRemote && persistTo) {
    cmdArgs.push('--persist-to', persistTo);
  }
  cmdArgs.push('--command', sql, '--json');

  const raw = execFileSync('pnpm', cmdArgs, {
    encoding: 'utf-8',
    env: { ...process.env, WRANGLER_SEND_METRICS: 'false', WRANGLER_HIDE_BANNER: 'true' },
    maxBuffer: 10 * 1024 * 1024,
  });

  const parsed = JSON.parse(raw) as Array<{ results?: T[] }>;
  return parsed[0]?.results ?? [];
}

function main(): void {
  const args = process.argv.slice(2);
  const isRemote = args.includes('--remote');
  const asJson = args.includes('--json');
  const includeComments = args.includes('--include-comments');
  const daysRaw = Number(parseArgValue(args, '--days=') ?? '7');
  const windowDays = Number.isInteger(daysRaw) && daysRaw >= 1 && daysRaw <= 365 ? daysRaw : 7;
  const persistTo = parseArgValue(args, '--persist-to=');

  const now = new Date();
  const windowStartIso = new Date(now.getTime() - windowDays * 24 * 60 * 60 * 1000).toISOString();
  // windowStartIso is strictly ISO-8601 generated locally (safe literal, zero user input)
  const since = `'${windowStartIso}'`;

  const funnelRows = queryD1<FunnelCounts>(
    `SELECT
      (SELECT COUNT(*) FROM learning_sessions WHERE created_at >= ${since}) AS totalSessions,
      (SELECT COUNT(DISTINCT learner_id) FROM learning_sessions WHERE created_at >= ${since}) AS uniqueLearners,
      (SELECT COUNT(*) FROM learning_sessions WHERE created_at >= ${since} AND max_revealed_step >= 2) AS reachedStep2,
      (SELECT COUNT(*) FROM learning_sessions WHERE created_at >= ${since} AND max_revealed_step >= 3) AS reachedStep3,
      (SELECT COUNT(*) FROM learning_sessions WHERE created_at >= ${since} AND max_revealed_step >= 4) AS reachedStep4,
      (SELECT COUNT(*) FROM learning_sessions WHERE created_at >= ${since} AND max_revealed_step >= 5) AS reachedStep5,
      (SELECT COUNT(*) FROM learning_sessions WHERE created_at >= ${since} AND revealed_answer_path = 1) AS revealedAnswer,
      (SELECT COUNT(DISTINCT session_id) FROM session_rephrases WHERE created_at >= ${since}) AS rephrasedSessions,
      (SELECT COUNT(DISTINCT session_id) FROM mini_teacher_attempts WHERE created_at >= ${since}) AS miniTeacherSessions,
      (SELECT COUNT(DISTINCT CASE WHEN understanding_level = 'mastered' THEN session_id END) FROM mini_teacher_attempts WHERE created_at >= ${since}) AS miniTeacherMastered,
      (SELECT COUNT(*) FROM twin_challenges WHERE updated_at >= ${since} AND self_check = 'solved') AS twinSolved,
      (SELECT COUNT(*) FROM twin_challenges WHERE updated_at >= ${since} AND self_check = 'retry') AS twinRetry,
      (SELECT COUNT(*) FROM explanation_feedback WHERE updated_at >= ${since} AND rating = 'helpful') AS feedbackHelpful,
      (SELECT COUNT(*) FROM explanation_feedback WHERE updated_at >= ${since} AND rating = 'unclear') AS feedbackUnclear,
      (SELECT COUNT(*) FROM explanation_feedback WHERE updated_at >= ${since} AND rating = 'issue') AS feedbackIssue,
      (SELECT COUNT(*) FROM stripe_subscriptions WHERE status IN ('active', 'trialing')) AS activeSubscriptions,
      (SELECT COUNT(*) FROM learning_sessions WHERE created_at >= ${since} AND cache_hit = 1) AS cacheHitSessions;`,
    isRemote,
    persistTo,
  );

  const funnel: FunnelCounts = funnelRows[0] ?? {
    totalSessions: 0,
    uniqueLearners: 0,
    reachedStep2: 0,
    reachedStep3: 0,
    reachedStep4: 0,
    reachedStep5: 0,
    revealedAnswer: 0,
    rephrasedSessions: 0,
    miniTeacherSessions: 0,
    miniTeacherMastered: 0,
    twinSolved: 0,
    twinRetry: 0,
    feedbackHelpful: 0,
    feedbackUnclear: 0,
    feedbackIssue: 0,
    activeSubscriptions: 0,
    cacheHitSessions: 0,
  };

  // Power-learner skew check (aggregate only — zero learner IDs leave SQL)
  const topLearnerRow = queryD1<{ cnt: number }>(
    `SELECT COUNT(*) AS cnt
     FROM learning_sessions
     WHERE created_at >= ${since}
     GROUP BY learner_id
     ORDER BY cnt DESC, learner_id ASC
     LIMIT 1;`,
    isRemote,
    persistTo,
  )[0];
  const topLearnerSessions = topLearnerRow?.cnt ?? 0;
  const shouldShowExcludingTop =
    funnel.uniqueLearners >= 2 &&
    funnel.totalSessions > 0 &&
    topLearnerSessions >= 5 &&
    topLearnerSessions / funnel.totalSessions >= 0.25;

  const funnelExcludingTopLearner: FunnelCounts | undefined = shouldShowExcludingTop
    ? queryD1<FunnelCounts>(
        `WITH top_learner AS (
           SELECT learner_id
           FROM learning_sessions
           WHERE created_at >= ${since}
           GROUP BY learner_id
           ORDER BY COUNT(*) DESC, learner_id ASC
           LIMIT 1
         )
         SELECT
           (SELECT COUNT(*) FROM learning_sessions WHERE created_at >= ${since} AND learner_id != (SELECT learner_id FROM top_learner)) AS totalSessions,
           (SELECT COUNT(DISTINCT learner_id) FROM learning_sessions WHERE created_at >= ${since} AND learner_id != (SELECT learner_id FROM top_learner)) AS uniqueLearners,
           (SELECT COUNT(*) FROM learning_sessions WHERE created_at >= ${since} AND learner_id != (SELECT learner_id FROM top_learner) AND max_revealed_step >= 2) AS reachedStep2,
           (SELECT COUNT(*) FROM learning_sessions WHERE created_at >= ${since} AND learner_id != (SELECT learner_id FROM top_learner) AND max_revealed_step >= 3) AS reachedStep3,
           (SELECT COUNT(*) FROM learning_sessions WHERE created_at >= ${since} AND learner_id != (SELECT learner_id FROM top_learner) AND max_revealed_step >= 4) AS reachedStep4,
           (SELECT COUNT(*) FROM learning_sessions WHERE created_at >= ${since} AND learner_id != (SELECT learner_id FROM top_learner) AND max_revealed_step >= 5) AS reachedStep5,
           (SELECT COUNT(*) FROM learning_sessions WHERE created_at >= ${since} AND learner_id != (SELECT learner_id FROM top_learner) AND revealed_answer_path = 1) AS revealedAnswer,
           (SELECT COUNT(DISTINCT sr.session_id) FROM session_rephrases sr INNER JOIN learning_sessions ls ON ls.id = sr.session_id WHERE sr.created_at >= ${since} AND ls.learner_id != (SELECT learner_id FROM top_learner)) AS rephrasedSessions,
           (SELECT COUNT(DISTINCT mt.session_id) FROM mini_teacher_attempts mt INNER JOIN learning_sessions ls ON ls.id = mt.session_id WHERE mt.created_at >= ${since} AND ls.learner_id != (SELECT learner_id FROM top_learner)) AS miniTeacherSessions,
           (SELECT COUNT(DISTINCT CASE WHEN mt.understanding_level = 'mastered' THEN mt.session_id END) FROM mini_teacher_attempts mt INNER JOIN learning_sessions ls ON ls.id = mt.session_id WHERE mt.created_at >= ${since} AND ls.learner_id != (SELECT learner_id FROM top_learner)) AS miniTeacherMastered,
           (SELECT COUNT(*) FROM twin_challenges tc INNER JOIN learning_sessions ls ON ls.id = tc.session_id WHERE tc.updated_at >= ${since} AND tc.self_check = 'solved' AND ls.learner_id != (SELECT learner_id FROM top_learner)) AS twinSolved,
           (SELECT COUNT(*) FROM twin_challenges tc INNER JOIN learning_sessions ls ON ls.id = tc.session_id WHERE tc.updated_at >= ${since} AND tc.self_check = 'retry' AND ls.learner_id != (SELECT learner_id FROM top_learner)) AS twinRetry,
           (SELECT COUNT(*) FROM explanation_feedback ef INNER JOIN learning_sessions ls ON ls.id = ef.session_id WHERE ef.updated_at >= ${since} AND ef.rating = 'helpful' AND ls.learner_id != (SELECT learner_id FROM top_learner)) AS feedbackHelpful,
           (SELECT COUNT(*) FROM explanation_feedback ef INNER JOIN learning_sessions ls ON ls.id = ef.session_id WHERE ef.updated_at >= ${since} AND ef.rating = 'unclear' AND ls.learner_id != (SELECT learner_id FROM top_learner)) AS feedbackUnclear,
           (SELECT COUNT(*) FROM explanation_feedback ef INNER JOIN learning_sessions ls ON ls.id = ef.session_id WHERE ef.updated_at >= ${since} AND ef.rating = 'issue' AND ls.learner_id != (SELECT learner_id FROM top_learner)) AS feedbackIssue,
           (SELECT COUNT(*) FROM stripe_subscriptions WHERE status IN ('active', 'trialing')) AS activeSubscriptions,
           (SELECT COUNT(*) FROM learning_sessions WHERE created_at >= ${since} AND learner_id != (SELECT learner_id FROM top_learner) AND cache_hit = 1) AS cacheHitSessions;`,
        isRemote,
        persistTo,
      )[0]
    : undefined;

  const bySubject = queryD1<SubjectMetricRow>(
    `SELECT
      ls.subject_id AS subjectId,
      COUNT(*) AS sessions,
      SUM(CASE WHEN ls.max_revealed_step >= 3 THEN 1 ELSE 0 END) AS reachedStep3,
      SUM(CASE WHEN ls.max_revealed_step >= 5 THEN 1 ELSE 0 END) AS reachedStep5,
      SUM(CASE WHEN EXISTS (SELECT 1 FROM session_rephrases sr WHERE sr.session_id = ls.id) THEN 1 ELSE 0 END) AS rephrased,
      SUM(CASE WHEN EXISTS (SELECT 1 FROM explanation_feedback ef WHERE ef.session_id = ls.id AND ef.rating IN ('unclear', 'issue')) THEN 1 ELSE 0 END) AS issueOrUnclear
    FROM learning_sessions ls
    WHERE ls.created_at >= ${since}
    GROUP BY ls.subject_id
    ORDER BY sessions DESC;`,
    isRemote,
    persistTo,
  );

  const hotspots = queryD1<ProblemHotspotRow>(
    `SELECT
      ls.sample_problem_id AS sampleProblemId,
      ls.identified_unit_id AS unitId,
      u.title AS unitTitle,
      ls.subject_id AS subjectId,
      COUNT(DISTINCT CASE WHEN ef.rating IN ('unclear', 'issue') THEN ef.session_id END) AS negativeFeedbackCount,
      COUNT(DISTINCT CASE WHEN ef.rating = 'issue' THEN ef.session_id END) AS issueCount,
      COUNT(DISTINCT sr.session_id) AS rephraseCount,
      (
        SELECT ef2.reason_tag
        FROM explanation_feedback ef2
        WHERE ef2.unit_id = ls.identified_unit_id
          AND ((ls.sample_problem_id IS NULL AND ef2.sample_problem_id IS NULL) OR ef2.sample_problem_id = ls.sample_problem_id)
          AND ef2.rating IN ('unclear', 'issue')
          AND ef2.reason_tag IS NOT NULL
          AND ef2.updated_at >= ${since}
        GROUP BY ef2.reason_tag
        ORDER BY COUNT(*) DESC, MAX(ef2.updated_at) DESC
        LIMIT 1
      ) AS topReasonTag
    FROM learning_sessions ls
    INNER JOIN units u ON u.id = ls.identified_unit_id
    LEFT JOIN explanation_feedback ef ON ef.session_id = ls.id AND ef.updated_at >= ${since}
    LEFT JOIN session_rephrases sr ON sr.session_id = ls.id AND sr.created_at >= ${since}
    WHERE ls.created_at >= ${since} OR ef.updated_at >= ${since} OR sr.created_at >= ${since}
    GROUP BY ls.sample_problem_id, ls.identified_unit_id, u.title, ls.subject_id
    HAVING negativeFeedbackCount > 0 OR rephraseCount > 0
    ORDER BY issueCount DESC, negativeFeedbackCount DESC, rephraseCount DESC
    LIMIT 20;`,
    isRemote,
    persistTo,
  );

  const byModel = queryD1<ModelMetricRow>(
    `SELECT
      model_name AS modelName,
      COUNT(*) AS sessions,
      AVG(latency_ms) AS avgLatencyMs,
      AVG(estimated_cost_microusd) AS avgCostMicrousd
    FROM learning_sessions
    WHERE created_at >= ${since}
    GROUP BY model_name
    ORDER BY sessions DESC;`,
    isRemote,
    persistTo,
  );

  const clientErrors = queryD1<ClientErrorMetricRow>(
    `SELECT
      error_kind AS errorKind,
      route_pattern AS routePattern,
      browser_family AS browserFamily,
      COUNT(*) AS count,
      MAX(message_masked) AS sampleMessage
    FROM client_error_logs
    WHERE created_at >= ${since}
    GROUP BY error_kind, route_pattern, browser_family
    ORDER BY count DESC
    LIMIT 20;`,
    isRemote,
    persistTo,
  );

  const uiEvents = queryD1<UiEventMetricRow>(
    `SELECT
      event_name AS eventName,
      detail_tag AS detailTag,
      COUNT(*) AS count
    FROM ui_events
    WHERE created_at >= ${since}
    GROUP BY event_name, detail_tag
    ORDER BY count DESC
    LIMIT 30;`,
    isRemote,
    persistTo,
  );

  const comments = includeComments
    ? queryD1<FeedbackCommentRow>(
        `SELECT
          updated_at AS updatedAt,
          rating,
          reason_tag AS reasonTag,
          subject_id AS subjectId,
          unit_id AS unitId,
          sample_problem_id AS sampleProblemId,
          comment_masked AS commentMasked
        FROM explanation_feedback
        WHERE updated_at >= ${since} AND comment_masked IS NOT NULL AND comment_masked != ''
        ORDER BY updated_at DESC
        LIMIT 30;`,
        isRemote,
        persistTo,
      )
    : undefined;

  const payload = {
    targetLabel: isRemote ? 'remote (whyly-db)' : 'local',
    windowDays,
    generatedAtIso: now.toISOString(),
    funnel,
    ...(funnelExcludingTopLearner ? { topLearnerSessions, funnelExcludingTopLearner } : {}),
    bySubject,
    hotspots,
    byModel,
    clientErrors,
    uiEvents,
    ...(comments ? { comments } : {}),
  };

  if (asJson) {
    process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
  } else {
    process.stdout.write(formatMetricsMarkdown(payload));
  }
}

main();
