import { integer, primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const subjects = sqliteTable('subjects', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  displayOrder: integer('display_order').notNull().default(0),
});

export const units = sqliteTable('units', {
  id: text('id').primaryKey(),
  subjectId: text('subject_id')
    .notNull()
    .references(() => subjects.id),
  gradeLevel: integer('grade_level').notNull(),
  domainCategory: text('domain_category').notNull(),
  title: text('title').notNull(),
  summary30s: text('summary_30s').notNull(),
  keyFormulaTex: text('key_formula_tex'),
  curriculumVersion: text('curriculum_version').notNull().default('mext-2017'),
});

export const unitPrerequisites = sqliteTable(
  'unit_prerequisites',
  {
    unitId: text('unit_id')
      .notNull()
      .references(() => units.id, { onDelete: 'cascade' }),
    prerequisiteUnitId: text('prerequisite_unit_id')
      .notNull()
      .references(() => units.id, { onDelete: 'cascade' }),
    strength: integer('strength').notNull(),
    reasonTemplate: text('reason_template').notNull(),
  },
  (table) => [primaryKey({ columns: [table.unitId, table.prerequisiteUnitId] })],
);

export const learners = sqliteTable('learners', {
  id: text('id').primaryKey(),
  kind: text('kind', { enum: ['guest', 'registered'] }).notNull(),
  anonymousTokenHash: text('anonymous_token_hash').unique(),
  authUserId: text('auth_user_id').unique(),
  gradeHint: integer('grade_hint'),
  planTier: text('plan_tier', { enum: ['free', 'plus'] })
    .notNull()
    .default('free'),
  createdAt: text('created_at').notNull(),
  lastActiveAt: text('last_active_at').notNull(),
});

export const sampleProblems = sqliteTable('sample_problems', {
  id: text('id').primaryKey(),
  subjectId: text('subject_id')
    .notNull()
    .references(() => subjects.id),
  unitId: text('unit_id')
    .notNull()
    .references(() => units.id),
  title: text('title').notNull(),
  problemText: text('problem_text').notNull(),
  defaultStuckType: text('default_stuck_type', {
    enum: ['dont_understand_problem', 'stuck_midway', 'unconvinced_by_answer'],
  }).notNull(),
  sampleAttemptText: text('sample_attempt_text'),
  precomputedCacheKey: text('precomputed_cache_key'),
  mextAspect: text('mext_aspect', { enum: ['knowledge', 'thinking'] })
    .notNull()
    .default('thinking'),
  difficulty: integer('difficulty').notNull().default(2),
  displayOrder: integer('display_order').notNull().default(0),
  isActive: integer('is_active').notNull().default(1),
});

export const explanationCache = sqliteTable('explanation_cache', {
  cacheKey: text('cache_key').primaryKey(),
  subjectId: text('subject_id')
    .notNull()
    .references(() => subjects.id),
  identifiedUnitId: text('identified_unit_id')
    .notNull()
    .references(() => units.id),
  promptVersion: text('prompt_version').notNull(),
  modelName: text('model_name').notNull(),
  payloadJson: text('payload_json').notNull(),
  hitCount: integer('hit_count').notNull().default(0),
  createdAt: text('created_at').notNull(),
  expiresAt: text('expires_at').notNull(),
});

export const learningSessions = sqliteTable('learning_sessions', {
  id: text('id').primaryKey(),
  learnerId: text('learner_id')
    .notNull()
    .references(() => learners.id, { onDelete: 'cascade' }),
  subjectId: text('subject_id')
    .notNull()
    .references(() => subjects.id),
  sampleProblemId: text('sample_problem_id').references(() => sampleProblems.id),
  inputMode: text('input_mode', { enum: ['text', 'image_ocr', 'sample'] }).notNull(),
  problemText: text('problem_text').notNull(),
  stuckType: text('stuck_type', {
    enum: ['dont_understand_problem', 'stuck_midway', 'unconvinced_by_answer'],
  }).notNull(),
  learnerAttemptText: text('learner_attempt_text'),
  identifiedUnitId: text('identified_unit_id')
    .notNull()
    .references(() => units.id),
  explanationPayload: text('explanation_payload').notNull(),
  answerPathPayload: text('answer_path_payload').notNull(),
  maxRevealedStep: integer('max_revealed_step').notNull().default(1),
  preferredStyle: text('preferred_style', { enum: ['analogy', 'visual', 'textbook'] }),
  revealedAnswerPath: integer('revealed_answer_path').notNull().default(0),
  promptVersion: text('prompt_version').notNull(),
  modelName: text('model_name').notNull(),
  cacheHit: integer('cache_hit').notNull().default(0),
  latencyMs: integer('latency_ms').notNull(),
  estimatedCostMicrousd: integer('estimated_cost_microusd').notNull().default(0),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const learnerSyncCodes = sqliteTable('learner_sync_codes', {
  learnerId: text('learner_id')
    .primaryKey()
    .references(() => learners.id, { onDelete: 'cascade' }),
  codeHash: text('code_hash').notNull().unique(),
  createdAt: text('created_at').notNull(),
  lastUsedAt: text('last_used_at'),
});

export const learnerDeviceTokens = sqliteTable('learner_device_tokens', {
  tokenHash: text('token_hash').primaryKey(),
  learnerId: text('learner_id')
    .notNull()
    .references(() => learners.id, { onDelete: 'cascade' }),
  createdAt: text('created_at').notNull(),
  lastActiveAt: text('last_active_at').notNull(),
});

export const parentShareLinks = sqliteTable('parent_share_links', {
  id: text('id').primaryKey(),
  learnerId: text('learner_id')
    .notNull()
    .references(() => learners.id, { onDelete: 'cascade' }),
  tokenHash: text('token_hash').notNull().unique(),
  expiresAt: text('expires_at').notNull(),
  revokedAt: text('revoked_at'),
  viewCount: integer('view_count').notNull().default(0),
  createdAt: text('created_at').notNull(),
});

export const learnerExamScopes = sqliteTable('learner_exam_scopes', {
  learnerId: text('learner_id')
    .primaryKey()
    .references(() => learners.id, { onDelete: 'cascade' }),
  unitIdsJson: text('unit_ids_json').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const sessionRephrases = sqliteTable(
  'session_rephrases',
  {
    sessionId: text('session_id')
      .notNull()
      .references(() => learningSessions.id, { onDelete: 'cascade' }),
    mode: text('mode', {
      enum: ['another_analogy', 'shorter', 'one_step_hint'],
    }).notNull(),
    learnerId: text('learner_id')
      .notNull()
      .references(() => learners.id, { onDelete: 'cascade' }),
    payloadJson: text('payload_json').notNull(),
    modelName: text('model_name').notNull(),
    createdAt: text('created_at').notNull(),
  },
  (table) => [primaryKey({ columns: [table.sessionId, table.mode] })],
);

export const miniTeacherAttempts = sqliteTable('mini_teacher_attempts', {
  id: text('id').primaryKey(),
  sessionId: text('session_id')
    .notNull()
    .references(() => learningSessions.id, { onDelete: 'cascade' }),
  learnerId: text('learner_id')
    .notNull()
    .references(() => learners.id, { onDelete: 'cascade' }),
  explanationText: text('explanation_text').notNull(),
  understandingLevel: text('understanding_level', {
    enum: ['mastered', 'almost', 'needs_review'],
  }).notNull(),
  feedbackJson: text('feedback_json').notNull(),
  createdAt: text('created_at').notNull(),
});

export const stumbleLogs = sqliteTable('stumble_logs', {
  id: text('id').primaryKey(),
  learnerId: text('learner_id')
    .notNull()
    .references(() => learners.id, { onDelete: 'cascade' }),
  sessionId: text('session_id')
    .notNull()
    .references(() => learningSessions.id, { onDelete: 'cascade' }),
  currentUnitId: text('current_unit_id')
    .notNull()
    .references(() => units.id),
  rootCauseUnitId: text('root_cause_unit_id')
    .notNull()
    .references(() => units.id),
  stuckType: text('stuck_type', {
    enum: ['dont_understand_problem', 'stuck_midway', 'unconvinced_by_answer'],
  }).notNull(),
  resolved: integer('resolved').notNull().default(0),
  createdAt: text('created_at').notNull(),
});

export const rateLimitBuckets = sqliteTable('rate_limit_buckets', {
  bucketKey: text('bucket_key').primaryKey(),
  requestCount: integer('request_count').notNull().default(0),
  windowEnd: text('window_end').notNull(),
});

export const twinChallenges = sqliteTable('twin_challenges', {
  id: text('id').primaryKey(),
  sessionId: text('session_id')
    .notNull()
    .unique()
    .references(() => learningSessions.id, { onDelete: 'cascade' }),
  learnerId: text('learner_id')
    .notNull()
    .references(() => learners.id, { onDelete: 'cascade' }),
  unitId: text('unit_id')
    .notNull()
    .references(() => units.id),
  problemText: text('problem_text').notNull(),
  hintText: text('hint_text').notNull(),
  answerPayload: text('answer_payload').notNull(),
  revealed: integer('revealed').notNull().default(0),
  selfCheck: text('self_check', { enum: ['solved', 'retry'] }),
  source: text('source', { enum: ['curated', 'llm'] }).notNull(),
  modelName: text('model_name').notNull(),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const stripeCustomers = sqliteTable('stripe_customers', {
  learnerId: text('learner_id')
    .primaryKey()
    .references(() => learners.id, { onDelete: 'cascade' }),
  stripeCustomerId: text('stripe_customer_id').notNull().unique(),
  createdAt: text('created_at').notNull(),
});

export const stripeSubscriptions = sqliteTable('stripe_subscriptions', {
  stripeSubscriptionId: text('stripe_subscription_id').primaryKey(),
  learnerId: text('learner_id')
    .notNull()
    .references(() => learners.id, { onDelete: 'cascade' }),
  stripeCustomerId: text('stripe_customer_id').notNull(),
  priceId: text('price_id').notNull(),
  status: text('status', {
    enum: [
      'active',
      'trialing',
      'past_due',
      'canceled',
      'unpaid',
      'incomplete',
      'incomplete_expired',
      'paused',
    ],
  }).notNull(),
  currentPeriodEnd: text('current_period_end'),
  cancelAtPeriodEnd: integer('cancel_at_period_end').notNull().default(0),
  tosAcceptedAt: text('tos_accepted_at'),
  updatedAt: text('updated_at').notNull(),
});

export const stripeWebhookEvents = sqliteTable('stripe_webhook_events', {
  eventId: text('event_id').primaryKey(),
  eventType: text('event_type').notNull(),
  processedAt: text('processed_at').notNull(),
});

export const explanationFeedback = sqliteTable('explanation_feedback', {
  sessionId: text('session_id')
    .primaryKey()
    .references(() => learningSessions.id, { onDelete: 'cascade' }),
  learnerId: text('learner_id')
    .notNull()
    .references(() => learners.id, { onDelete: 'cascade' }),
  subjectId: text('subject_id')
    .notNull()
    .references(() => subjects.id),
  unitId: text('unit_id')
    .notNull()
    .references(() => units.id),
  sampleProblemId: text('sample_problem_id').references(() => sampleProblems.id),
  source: text('source', { enum: ['cache', 'ai'] }).notNull(),
  modelName: text('model_name').notNull(),
  rating: text('rating', { enum: ['helpful', 'unclear', 'issue'] }).notNull(),
  reasonTag: text('reason_tag', {
    enum: ['hard_to_understand', 'spoiler', 'factual_error', 'diagram_issue', 'other'],
  }),
  commentMasked: text('comment_masked'),
  hasPotentialPii: integer('has_potential_pii').notNull().default(0),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const clientErrorLogs = sqliteTable('client_error_logs', {
  id: text('id').primaryKey(),
  errorKind: text('error_kind', {
    enum: ['chunk_load', 'window_error', 'unhandled_rejection', 'react_boundary', 'api_fetch'],
  }).notNull(),
  routePattern: text('route_pattern').notNull(),
  browserFamily: text('browser_family').notNull(),
  messageMasked: text('message_masked').notNull(),
  createdAt: text('created_at').notNull(),
});

export const uiEvents = sqliteTable('ui_events', {
  id: text('id').primaryKey(),
  eventName: text('event_name', {
    enum: [
      'specimen_tab_switch',
      'pricing_checkout_click',
      'pricing_portal_click',
      'print_worksheet_click',
      'mock_test_reveal_click',
      'exam_scope_pin_toggle',
      'share_click',
      'spaced_next_click',
    ],
  }).notNull(),
  routePattern: text('route_pattern').notNull(),
  browserFamily: text('browser_family').notNull(),
  detailTag: text('detail_tag'),
  createdAt: text('created_at').notNull(),
});
