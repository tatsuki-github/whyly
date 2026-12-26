import { z } from 'zod';

export const ImageExtractionSchema = z.object({
  extractedProblemText: z.string().max(1500),
  extractedLearnerAttempt: z.string().max(800).nullable(),
  confidence: z.number().min(0).max(1),
  containsPersonalInfoWarning: z.boolean(),
});
export type ImageExtraction = z.infer<typeof ImageExtractionSchema>;

export const OcrRequestSchema = z.object({
  imageDataUrl: z
    .string()
    .min(1)
    .max(2_500_000, '画像サイズが大きすぎます。もう少し小さくしてね')
    .refine(
      (v) => /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v),
      'JPEG / PNG / WebP の画像を使ってね',
    ),
});
