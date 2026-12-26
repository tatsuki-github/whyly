export interface PiiCheckResult {
  readonly hasPotentialPii: boolean;
  readonly maskedText: string;
  readonly kinds: readonly ('email' | 'phone')[];
}

const EMAIL_PATTERN = '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}';
const PHONE_PATTERN = '(?:0\\d{1,4}-\\d{1,4}-\\d{3,4}|0[789]0\\d{8})';

export function detectAndMaskPii(text: string): PiiCheckResult {
  const kinds: ('email' | 'phone')[] = [];
  let maskedText = text;

  if (new RegExp(EMAIL_PATTERN).test(maskedText)) {
    kinds.push('email');
    maskedText = maskedText.replace(new RegExp(EMAIL_PATTERN, 'g'), '[メールアドレス非表示]');
  }
  if (new RegExp(PHONE_PATTERN).test(maskedText)) {
    kinds.push('phone');
    maskedText = maskedText.replace(new RegExp(PHONE_PATTERN, 'g'), '[電話番号非表示]');
  }

  return {
    hasPotentialPii: kinds.length > 0,
    maskedText,
    kinds,
  };
}
