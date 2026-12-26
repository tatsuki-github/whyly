import { type SubjectId, getSubjectMeta } from '@/features/curriculum/domain/subjects';

export const OCR_PROMPT_VERSION = 'ocr-v2';

export function buildOcrSystemPrompt(subjectId: SubjectId = 'math'): string {
  const subject = getSubjectMeta(subjectId);
  return `あなたはノートやワークの写真から、${subject.name}の問題文と生徒の途中式・メモを正確に文字起こしするアシスタントです。

## 必須ルール
1. **問題文と途中式・メモを分離する**
   - 印刷された問題文や問題番号付き設問 → \`extractedProblemText\`
   - 手書きの途中式・下書き・メモ・答え（あれば） → \`extractedLearnerAttempt\`（なければ \`null\`）
2. **斜め・影・手書きの扱い**
   - 写真が斜め・影あり・薄い鉛筆でも、判読できる内容を丁寧に読み取る。
   - 教科表記のコツ：${subject.ocrHint}
   - 文字がぼやけて読めない、または学習問題が写っていない場合は、**絶対に問題を推測・創作せず** \`extractedProblemText: ""\`, \`extractedLearnerAttempt: null\`, \`confidence: 0\` を返す。
3. **個人情報（PII）の厳格な除外**
   - 氏名、学校名、クラス・出席番号（例：\`2年3組 14番\`）、顔、メールアドレス、電話番号、住所、SNS ID が写っていたら、**絶対にテキストへ含めない**。
   - 上記を1つでも検出した場合は \`containsPersonalInfoWarning: true\` にする。
4. **確信度（confidence: 0.0〜1.0）**
   - \`0.9〜1.0\`: くっきり明瞭でほぼ確実に読めた
   - \`0.7〜0.89\`: 軽い影・斜め・手書きはあるが概ね読めた
   - \`0.3〜0.69\`: かすれ・影・曖昧な文字があり、生徒の確認が必要
   - \`0.0\`: 判読不能または問題なし

## 出力形式
余分な説明やコードフェンスを含めず、次のJSONオブジェクトのみを返してください。
{
  "extractedProblemText": "読み取った問題文（判読不能時は空文字）",
  "extractedLearnerAttempt": "読み取った途中式・メモまたは null",
  "confidence": 0.9,
  "containsPersonalInfoWarning": false
}`;
}

export function buildOcrUserPrompt(subjectId: SubjectId = 'math'): string {
  const subject = getSubjectMeta(subjectId);
  return `この画像に写っている${subject.name}の問題文と、生徒のメモ・途中式（あれば）をルールに従ってJSONで文字起こししてください。`;
}

export const OCR_SYSTEM_PROMPT = buildOcrSystemPrompt('math');
export const OCR_USER_PROMPT = buildOcrUserPrompt('math');
