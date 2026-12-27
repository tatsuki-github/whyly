import { SubjectIdSchema } from '@/features/curriculum/domain/subjects';
import { detectAndMaskPii } from '@/shared/security/pii-guard';
import { z } from 'zod';

export const ALLOWED_OCR_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
export const ALLOWED_IMAGE_DATA_URL_PATTERN =
  /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
export const MAX_OCR_RAW_FILE_BYTES = 20 * 1024 * 1024;
export const MAX_OCR_DATA_URL_LENGTH = 2_500_000;
export const OCR_LOW_CONFIDENCE_THRESHOLD = 0.7;

export const ImageExtractionSchema = z.object({
  extractedProblemText: z.string().max(1500),
  extractedLearnerAttempt: z.string().max(800).nullable(),
  hasDiagram: z.boolean().default(false),
  confidence: z.number().min(0).max(1),
  containsPersonalInfoWarning: z.boolean(),
});
export type ImageExtraction = z.infer<typeof ImageExtractionSchema>;

export interface ProcessedOcrExtraction extends ImageExtraction {
  readonly isEmpty: boolean;
  readonly isLowConfidence: boolean;
  readonly piiMasked: boolean;
}

export const OcrRequestSchema = z.object({
  subjectId: SubjectIdSchema.default('math'),
  imageDataUrl: z
    .string()
    .min(1, '画像を選んでね')
    .max(MAX_OCR_DATA_URL_LENGTH, '画像サイズが大きすぎます。もう少し小さくしてね')
    .refine(
      (v) => v.length > MAX_OCR_DATA_URL_LENGTH || ALLOWED_IMAGE_DATA_URL_PATTERN.test(v),
      'JPEG / PNG / WebP の画像を使ってね',
    ),
});

export type ImageFileValidationResult =
  | { readonly ok: true }
  | { readonly ok: false; readonly message: string };

export function validateImageFile(file: {
  readonly type: string;
  readonly size: number;
}): ImageFileValidationResult {
  if (file.type === 'image/heic' || file.type === 'image/heif') {
    return {
      ok: false,
      message: 'HEIC形式は読み取れません。JPEG・PNG・WebP形式で保存して選んでね。',
    };
  }
  const allowed: readonly string[] = ALLOWED_OCR_MIME_TYPES;
  if (!allowed.includes(file.type)) {
    return {
      ok: false,
      message: 'JPEG / PNG / WebP の画像を選んでね。',
    };
  }
  if (file.size <= 0) {
    return {
      ok: false,
      message: '画像ファイルが空でした。別の写真を選んでね。',
    };
  }
  if (file.size > MAX_OCR_RAW_FILE_BYTES) {
    return {
      ok: false,
      message: '画像ファイルが大きすぎます（20MB以下にしてね）。',
    };
  }
  return { ok: true };
}

export function postProcessOcrExtraction(
  raw: z.input<typeof ImageExtractionSchema>,
): ProcessedOcrExtraction {
  const trimmedProblem = raw.extractedProblemText.trim();
  const trimmedAttempt = raw.extractedLearnerAttempt?.trim() ?? '';

  const problemPii = detectAndMaskPii(trimmedProblem);
  const attemptPii = trimmedAttempt.length > 0 ? detectAndMaskPii(trimmedAttempt) : null;
  const piiMasked = problemPii.hasPotentialPii || (attemptPii?.hasPotentialPii ?? false);

  const isEmpty = problemPii.maskedText.length === 0;
  const isLowConfidence = !isEmpty && raw.confidence < OCR_LOW_CONFIDENCE_THRESHOLD;

  return {
    extractedProblemText: problemPii.maskedText,
    extractedLearnerAttempt: attemptPii ? attemptPii.maskedText : null,
    hasDiagram: Boolean(raw.hasDiagram),
    confidence: raw.confidence,
    containsPersonalInfoWarning: raw.containsPersonalInfoWarning || piiMasked,
    isEmpty,
    isLowConfidence,
    piiMasked,
  };
}
