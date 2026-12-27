import { CreateSessionRequestSchema } from '@/features/explanation/domain/schema';
import { describe, expect, it } from 'vitest';
import {
  ImageExtractionSchema,
  MAX_OCR_DATA_URL_LENGTH,
  MAX_OCR_RAW_FILE_BYTES,
  OcrRequestSchema,
  postProcessOcrExtraction,
  validateImageFile,
} from './ocr-schema';

describe('OcrRequestSchema', () => {
  it('accepts valid JPEG/PNG/WebP base64 data URLs', () => {
    expect(
      OcrRequestSchema.safeParse({ imageDataUrl: 'data:image/jpeg;base64,/9j/4AAQ' }).success,
    ).toBe(true);
    expect(
      OcrRequestSchema.safeParse({ imageDataUrl: 'data:image/png;base64,iVBORw0K' }).success,
    ).toBe(true);
    expect(
      OcrRequestSchema.safeParse({ imageDataUrl: 'data:image/webp;base64,UklGRhAA' }).success,
    ).toBe(true);
  });

  it('rejects unsupported MIME types and oversized payloads', () => {
    const svg = OcrRequestSchema.safeParse({ imageDataUrl: 'data:image/svg+xml;base64,PHN2Zz4=' });
    expect(svg.success).toBe(false);

    const oversized = OcrRequestSchema.safeParse({
      imageDataUrl: `data:image/jpeg;base64,${'A'.repeat(MAX_OCR_DATA_URL_LENGTH)}`,
    });
    expect(oversized.success).toBe(false);
    expect(oversized.error?.issues[0]?.message).toContain('大きすぎます');
  });
});

describe('validateImageFile', () => {
  it('accepts JPEG, PNG, and WebP files under 20MB', () => {
    expect(validateImageFile({ type: 'image/jpeg', size: 120_000 })).toEqual({ ok: true });
    expect(validateImageFile({ type: 'image/png', size: 500_000 })).toEqual({ ok: true });
    expect(validateImageFile({ type: 'image/webp', size: 80_000 })).toEqual({ ok: true });
  });

  it('gives clear guidance for HEIC, unsupported types, empty files, and oversized files', () => {
    const heic = validateImageFile({ type: 'image/heic', size: 200_000 });
    expect(heic.ok).toBe(false);
    if (!heic.ok) expect(heic.message).toContain('HEIC');

    const empty = validateImageFile({ type: 'image/jpeg', size: 0 });
    expect(empty.ok).toBe(false);

    const huge = validateImageFile({ type: 'image/jpeg', size: MAX_OCR_RAW_FILE_BYTES + 1 });
    expect(huge.ok).toBe(false);
    if (!huge.ok) expect(huge.message).toContain('20MB');
  });
});

describe('postProcessOcrExtraction', () => {
  it('masks leaked PII in both problem text and learner attempt consecutively', () => {
    const result = postProcessOcrExtraction({
      extractedProblemText: '連絡 yamada@example.com 2x + 3 = 11',
      extractedLearnerAttempt: '電話 090-1234-5678 / 2x = 14',
      hasDiagram: true,
      confidence: 0.92,
      containsPersonalInfoWarning: false,
    });

    expect(result.extractedProblemText).toBe('連絡 [メールアドレス非表示] 2x + 3 = 11');
    expect(result.extractedLearnerAttempt).toBe('電話 [電話番号非表示] / 2x = 14');
    expect(result.hasDiagram).toBe(true);
    expect(result.containsPersonalInfoWarning).toBe(true);
    expect(result.piiMasked).toBe(true);
    expect(result.isEmpty).toBe(false);
    expect(result.isLowConfidence).toBe(false);
  });

  it('flags empty unreadable responses without marking them as low-confidence edits', () => {
    const result = postProcessOcrExtraction({
      extractedProblemText: '   ',
      extractedLearnerAttempt: '  ',
      hasDiagram: false,
      confidence: 0,
      containsPersonalInfoWarning: true,
    });

    expect(result.extractedProblemText).toBe('');
    expect(result.extractedLearnerAttempt).toBeNull();
    expect(result.isEmpty).toBe(true);
    expect(result.isLowConfidence).toBe(false);
    expect(result.containsPersonalInfoWarning).toBe(true);
  });

  it('flags low-confidence handwritten/shadowed extractions for user verification', () => {
    const result = postProcessOcrExtraction({
      extractedProblemText: 'x^2 - 5x + 6 = 0',
      extractedLearnerAttempt: null,
      hasDiagram: false,
      confidence: 0.55,
      containsPersonalInfoWarning: false,
    });

    expect(result.isEmpty).toBe(false);
    expect(result.isLowConfidence).toBe(true);
    expect(result.piiMasked).toBe(false);
  });

  it('defaults hasDiagram to false for backward compatibility and validates diagramImageDataUrl', () => {
    const parsed = ImageExtractionSchema.parse({
      extractedProblemText: '問題',
      extractedLearnerAttempt: null,
      confidence: 0.9,
      containsPersonalInfoWarning: false,
    });
    expect(parsed.hasDiagram).toBe(false);

    expect(
      CreateSessionRequestSchema.safeParse({
        problemText: '右の図で∠xを求めよ',
        stuckType: 'stuck_midway',
        diagramImageDataUrl: 'data:image/png;base64,iVBORw0K',
      }).success,
    ).toBe(true);

    expect(
      CreateSessionRequestSchema.safeParse({
        problemText: '右の図で∠xを求めよ',
        stuckType: 'stuck_midway',
        diagramImageDataUrl: 'data:image/svg+xml;base64,PHN2Zz4=',
      }).success,
    ).toBe(false);
  });
});
