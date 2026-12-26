export interface PiiCheckResult {
  readonly hasPotentialPii: boolean;
  readonly maskedText: string;
  readonly kinds: readonly ('email' | 'phone')[];
}

const EMAIL_REGEX = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const PHONE_REGEX = /(?:0\d{1,4}-\d{1,4}-\d{3,4}|0[789]0\d{8})/g;

export function detectAndMaskPii(text: string): PiiCheckResult {
  const kinds: ('email' | 'phone')[] = [];
  let maskedText = text;

  if (EMAIL_REGEX.test(maskedText)) {
    kinds.push('email');
    maskedText = maskedText.replace(EMAIL_REGEX, '[メールアドレス非表示]');
  }
  if (PHONE_REGEX.test(maskedText)) {
    kinds.push('phone');
    maskedText = maskedText.replace(PHONE_REGEX, '[電話番号非表示]');
  }

  return {
    hasPotentialPii: kinds.length > 0,
    maskedText,
    kinds,
  };
}
