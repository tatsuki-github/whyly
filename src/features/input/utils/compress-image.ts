import { MAX_OCR_DATA_URL_LENGTH } from '@/features/input/domain/ocr-schema';

function encodeResized(img: HTMLImageElement, maxDimension: number, quality: number): string {
  const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('画像処理に失敗しました');
  ctx.drawImage(img, 0, 0, width, height);

  return canvas.toDataURL('image/jpeg', quality);
}

/**
 * Resizes and compresses a notebook photo in-browser before sending to OCR,
 * ensuring fast uploads and keeping raw high-res images off the server.
 * Falls back to a tighter compression pass if a noisy photo still exceeds the API cap.
 */
export async function compressImageToDataUrl(file: File, maxDimension = 1280): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('画像の読み込みに失敗しました'));
      el.src = objectUrl;
    });

    const firstPass = encodeResized(img, maxDimension, 0.82);
    if (firstPass.length <= MAX_OCR_DATA_URL_LENGTH) return firstPass;

    const secondPass = encodeResized(img, 960, 0.68);
    if (secondPass.length <= MAX_OCR_DATA_URL_LENGTH) return secondPass;

    throw new Error('画像サイズが大きすぎます。問題の近くだけトリミングして試してね。');
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
