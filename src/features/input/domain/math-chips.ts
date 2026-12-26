export interface MathSymbolChip {
  readonly label: string;
  readonly insert: string;
  readonly ariaLabel: string;
}

export const MATH_SYMBOL_CHIPS: readonly MathSymbolChip[] = [
  { label: 'x²', insert: '^2', ariaLabel: '2乗を挿入' },
  { label: '√', insert: '√', ariaLabel: 'ルートを挿入' },
  { label: 'a/b', insert: ' / ', ariaLabel: '分数のスラッシュを挿入' },
  { label: '×', insert: '×', ariaLabel: 'かける記号を挿入' },
  { label: '÷', insert: '÷', ariaLabel: 'わる記号を挿入' },
  { label: '−', insert: '-', ariaLabel: 'マイナス記号を挿入' },
  { label: 'π', insert: 'π', ariaLabel: '円周率パイを挿入' },
  { label: '≦', insert: '≦', ariaLabel: '以下記号を挿入' },
  { label: '°', insert: '°', ariaLabel: '度記号を挿入' },
];
