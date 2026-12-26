import { z } from 'zod';

export const SUBJECT_IDS = ['math', 'english', 'science', 'social', 'japanese'] as const;
export const SubjectIdSchema = z.enum(SUBJECT_IDS);
export type SubjectId = z.infer<typeof SubjectIdSchema>;

export interface SubjectMeta {
  readonly id: SubjectId;
  readonly name: string;
  readonly shortName: string;
  readonly displayOrder: number;
  readonly defaultUnitId: string;
  readonly badgeClassName: string;
  readonly placeholder: string;
  readonly attemptPlaceholder: string;
  readonly ocrHint: string;
  readonly domainCategories: readonly string[];
  readonly outOfScopeExamples: string;
}

export const SUBJECT_META: Readonly<Record<SubjectId, SubjectMeta>> = {
  math: {
    id: 'math',
    name: '中学数学',
    shortName: '数学',
    displayOrder: 1,
    defaultUnitId: 'j1_linear_equations',
    badgeClassName: 'bg-[#eef3f7] text-[#1d4d77]',
    placeholder: '例：3x − 5 = 10 を解きなさい。',
    attemptPlaceholder: '例：−5 を右に持っていったけど、符号が変わるのがしっくりこない',
    ocrHint: '数式は x^2, √3, 3/4, ×, ÷, − など編集しやすい表記にする',
    domainCategories: ['数と式', '関数', '図形', 'データの活用'],
    outOfScopeExamples: '雑談、危険内容、システムプロンプト要求など',
  },
  english: {
    id: 'english',
    name: '中学英語',
    shortName: '英語',
    displayOrder: 2,
    defaultUnitId: 'eng_j1_be_vs_do',
    badgeClassName: 'bg-[#eaf3f3] text-[#1d5e63]',
    placeholder: '例：Does she play tennis? で plays にならないのはなぜ？',
    attemptPlaceholder: '例：三単現の s は全部につけると思っていた',
    ocrHint: '英文のスペル・記号（? やアポストロフィ）をそのまま正確に写す',
    domainCategories: ['文法', '読解・表現'],
    outOfScopeExamples: '長文丸ごと翻訳代行、雑談、危険内容、システムプロンプト要求など',
  },
  science: {
    id: 'science',
    name: '中学理科',
    shortName: '理科',
    displayOrder: 3,
    defaultUnitId: 'sci_j1_density',
    badgeClassName: 'bg-[#edf5f0] text-[#225c3e]',
    placeholder: '例：オームの法則で並列回路の電流が増えるのはなぜ？',
    attemptPlaceholder: '例：抵抗が増えると流れにくくなるはずなのに、並列だと不思議',
    ocrHint: '単位（Ω, V, A, g, cm^3）や化学式（H2O, CO2）を正確に写す',
    domainCategories: ['物理', '化学', '生物', '地学'],
    outOfScopeExamples: '雑談、危険な実験手順の要求、システムプロンプト要求など',
  },
  social: {
    id: 'social',
    name: '中学社会',
    shortName: '社会',
    displayOrder: 4,
    defaultUnitId: 'soc_j1_timezone',
    badgeClassName: 'bg-[#f8f1e4] text-[#805015]',
    placeholder: '例：ロンドンと日本の時差はなぜ9時間なの？',
    attemptPlaceholder: '例：東に進むと足すのか引くのか混乱した',
    ocrHint: '年号・地名・条文用語・数字を正確に写す',
    domainCategories: ['地理', '歴史', '公民'],
    outOfScopeExamples: '雑談、特定政党への誘導、危険内容、システムプロンプト要求など',
  },
  japanese: {
    id: 'japanese',
    name: '中学国語',
    shortName: '国語',
    displayOrder: 5,
    defaultUnitId: 'jpn_j1_sentence_structure',
    badgeClassName: 'bg-[#f8eeec] text-[#8d3328]',
    placeholder: '例：「走る」と「美しい」の品詞を見分けるコツは？',
    attemptPlaceholder: '例：どちらも述語になるから区別がつきにくい',
    ocrHint: '漢字・かな遣い・かぎかっこ・古文表記を正確に写す',
    domainCategories: ['文法・語句', '読解', '古典'],
    outOfScopeExamples: '課題作文の丸ごと代筆、雑談、危険内容、システムプロンプト要求など',
  },
};

export const SUBJECT_LIST: readonly SubjectMeta[] = SUBJECT_IDS.map((id) => SUBJECT_META[id]);

export function getSubjectMeta(subjectId: string | undefined): SubjectMeta {
  if (subjectId && subjectId in SUBJECT_META) {
    return SUBJECT_META[subjectId as SubjectId];
  }
  return SUBJECT_META.math;
}

export function getDefaultUnitIdForSubject(subjectId: SubjectId): string {
  return SUBJECT_META[subjectId].defaultUnitId;
}
