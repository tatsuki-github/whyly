import { SubjectIdSchema } from '@/features/curriculum/domain/subjects';
import {
  ALLOWED_IMAGE_DATA_URL_PATTERN,
  MAX_OCR_DATA_URL_LENGTH,
} from '@/features/input/domain/ocr-schema';
import { z } from 'zod';

export const StuckTypeSchema = z.enum([
  'dont_understand_problem',
  'stuck_midway',
  'unconvinced_by_answer',
]);
export type StuckType = z.infer<typeof StuckTypeSchema>;

export const WhyStyleSchema = z.enum(['analogy', 'visual', 'textbook']);
export type WhyStyle = z.infer<typeof WhyStyleSchema>;

export const InputModeSchema = z.enum(['text', 'image_ocr', 'sample']);
export type InputMode = z.infer<typeof InputModeSchema>;

export const STUCK_TYPE_LABELS: Readonly<
  Record<StuckType, { readonly label: string; readonly description: string }>
> = {
  dont_understand_problem: {
    label: '問題の意味がわからない',
    description: '何を聞かれているか、どこから見ればいいか迷う',
  },
  stuck_midway: {
    label: '途中まで解いたが違う',
    description: '計算や考え方の途中でズレた気がする',
  },
  unconvinced_by_answer: {
    label: '答えを見たが納得できない',
    description: '解説の「なぜそうなるの？」が腹落ちしない',
  },
};

export const NumberLineDiagramSchema = z.object({
  kind: z.literal('number_line'),
  caption: z.string().min(1).max(80),
  min: z.number().finite(),
  max: z.number().finite(),
  points: z
    .array(
      z.object({
        value: z.number().finite(),
        label: z.string().min(1).max(20),
      }),
    )
    .min(1)
    .max(6),
  arrows: z
    .array(
      z.object({
        from: z.number().finite(),
        to: z.number().finite(),
        label: z.string().max(24),
      }),
    )
    .max(3),
});

export const BalanceScaleDiagramSchema = z.object({
  kind: z.literal('balance_scale'),
  caption: z.string().min(1).max(80),
  leftSideTex: z.string().min(1).max(60),
  rightSideTex: z.string().min(1).max(60),
  operationNote: z.string().min(1).max(60),
});

export const CoordinatePlaneDiagramSchema = z.object({
  kind: z.literal('coordinate_plane'),
  caption: z.string().min(1).max(80),
  slope: z.number().finite(),
  intercept: z.number().finite(),
  highlightPoints: z
    .array(
      z.object({
        x: z.number().finite(),
        y: z.number().finite(),
        label: z.string().min(1).max(20),
      }),
    )
    .max(4),
});

export const StepFlowDiagramSchema = z.object({
  kind: z.literal('step_flow'),
  caption: z.string().min(1).max(80),
  steps: z
    .array(
      z.object({
        title: z.string().min(1).max(30),
        detail: z.string().min(1).max(80),
      }),
    )
    .min(2)
    .max(4),
});

export const CompareTableDiagramSchema = z.object({
  kind: z.literal('compare_table'),
  caption: z.string().min(1).max(80),
  columns: z.array(z.string().min(1).max(24)).min(2).max(3),
  rows: z
    .array(
      z.object({
        label: z.string().min(1).max(24),
        values: z.array(z.string().min(1).max(48)).min(2).max(3),
      }),
    )
    .min(2)
    .max(4),
});

export const TimelineDiagramSchema = z.object({
  kind: z.literal('timeline'),
  caption: z.string().min(1).max(80),
  events: z
    .array(
      z.object({
        marker: z.string().min(1).max(20),
        title: z.string().min(1).max(36),
        detail: z.string().min(1).max(80),
      }),
    )
    .min(2)
    .max(5),
});

export const MathDiagramSchema = z
  .discriminatedUnion('kind', [
    NumberLineDiagramSchema,
    BalanceScaleDiagramSchema,
    CoordinatePlaneDiagramSchema,
    StepFlowDiagramSchema,
    CompareTableDiagramSchema,
    TimelineDiagramSchema,
  ])
  .superRefine((diagram, ctx) => {
    if (diagram.kind === 'number_line' && diagram.min >= diagram.max) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['max'],
        message: 'min must be less than max',
      });
    }
    if (diagram.kind === 'compare_table') {
      diagram.rows.forEach((row, idx) => {
        if (row.values.length !== diagram.columns.length) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['rows', idx, 'values'],
            message: 'row values length must match columns length',
          });
        }
      });
    }
  });
export type MathDiagram = z.infer<typeof MathDiagramSchema>;

export const WhylyExplanationSchema = z.object({
  isOutOfScope: z.boolean(),
  outOfScopeMessage: z.string().max(200).nullable(),
  identifiedUnitId: z.string().min(1),
  misconceptionDiagnosis: z.object({
    empathyMessage: z.string().min(1).max(120),
    gapSummary: z.string().min(1).max(200),
  }),
  keyFocusPoints: z
    .array(
      z.object({
        title: z.string().min(1).max(50),
        explanation: z.string().min(1).max(160),
      }),
    )
    .min(1)
    .max(2),
  whyExplanations: z.object({
    analogy: z.object({
      title: z.string().min(1).max(50),
      body: z.string().min(1).max(300),
    }),
    visual: z.object({
      title: z.string().min(1).max(50),
      body: z.string().min(1).max(220),
      diagram: MathDiagramSchema,
    }),
    textbook: z.object({
      title: z.string().min(1).max(50),
      body: z.string().min(1).max(300),
      formulaTex: z.string().max(120).nullable(),
    }),
  }),
  nextStepHint: z.object({
    firstAction: z.string().min(1).max(180),
    checkQuestion: z.string().min(1).max(140),
  }),
  miniTeacherPromptHint: z.string().min(1).max(100),
  answerPath: z.object({
    steps: z.array(z.string().min(1).max(180)).min(1).max(5),
    finalAnswerTex: z.string().min(1).max(100),
  }),
});
export type WhylyExplanation = z.infer<typeof WhylyExplanationSchema>;

// Card 1〜4 payload exposed on initial GET (answerPath physically stripped)
export const PublicExplanationSchema = WhylyExplanationSchema.omit({ answerPath: true });
export type PublicExplanation = z.infer<typeof PublicExplanationSchema>;

export const AnswerPathSchema = WhylyExplanationSchema.shape.answerPath;
export type AnswerPath = z.infer<typeof AnswerPathSchema>;

export const CreateSessionRequestSchema = z.object({
  subjectId: SubjectIdSchema.default('math'),
  inputMode: InputModeSchema.default('text'),
  sampleProblemId: z.string().min(1).max(80).optional(),
  problemText: z.string().trim().min(2, '問題文を2文字以上入力してね').max(2000),
  stuckType: StuckTypeSchema,
  learnerAttemptText: z.string().trim().max(1000).optional(),
  diagramImageDataUrl: z
    .string()
    .max(MAX_OCR_DATA_URL_LENGTH, '画像サイズが大きすぎます。もう少し小さくしてね')
    .refine(
      (v) => v.length > MAX_OCR_DATA_URL_LENGTH || ALLOWED_IMAGE_DATA_URL_PATTERN.test(v),
      'JPEG / PNG / WebP の画像を使ってね',
    )
    .optional(),
});
export type CreateSessionRequest = z.infer<typeof CreateSessionRequestSchema>;

export const UpdateSessionProgressSchema = z.object({
  maxRevealedStep: z.number().int().min(1).max(5).optional(),
  preferredStyle: WhyStyleSchema.optional(),
});
export type UpdateSessionProgress = z.infer<typeof UpdateSessionProgressSchema>;
