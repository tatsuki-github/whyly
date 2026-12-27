'use client';

import {
  SUBJECT_LIST,
  type SubjectId,
  getSubjectMeta,
} from '@/features/curriculum/domain/subjects';
import type { StuckType } from '@/features/explanation/domain/schema';
import { STUCK_TYPE_LABELS } from '@/features/explanation/domain/schema';
import { MATH_SYMBOL_CHIPS } from '@/features/input/domain/math-chips';
import { validateImageFile } from '@/features/input/domain/ocr-schema';
import { compressImageToDataUrl } from '@/features/input/utils/compress-image';
import { AlertCircle, ArrowRight, Camera, Check, Loader2, PenLine, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const STUCK_OPTIONS: readonly StuckType[] = [
  'dont_understand_problem',
  'stuck_midway',
  'unconvinced_by_answer',
];

const SUBMIT_STAGE_LABELS = [
  '単元とつまずき箇所を特定',
  '思考のズレ診断と図解を作成',
  '答えが漏れていないか最終確認',
] as const;

export function AskForm({
  initialMode = 'text',
}: {
  initialMode?: 'text' | 'image_ocr';
}) {
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  const [subjectId, setSubjectId] = useState<SubjectId>('math');
  const [inputMode, setInputMode] = useState<'text' | 'image_ocr'>(initialMode);
  const subjectMeta = getSubjectMeta(subjectId);
  const [problemText, setProblemText] = useState('');
  const [learnerAttemptText, setLearnerAttemptText] = useState('');
  const [stuckType, setStuckType] = useState<StuckType>('stuck_midway');

  const [ocrStatus, setOcrStatus] = useState<'idle' | 'processing' | 'done' | 'error'>('idle');
  const [ocrMessage, setOcrMessage] = useState<string | null>(null);
  const [ocrLowConfidence, setOcrLowConfidence] = useState(false);
  const [piiWarning, setPiiWarning] = useState(false);
  const [hasDiagramDetected, setHasDiagramDetected] = useState(false);
  // Ephemeral in-memory image only for diagram/graph problems; never saved to storage.
  const [diagramImageDataUrl, setDiagramImageDataUrl] = useState<string | null>(null);
  const [attachDiagramImage, setAttachDiagramImage] = useState(false);

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'error'>('idle');
  const [submitStage, setSubmitStage] = useState(0);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  useEffect(() => {
    if (submitStatus !== 'submitting') {
      setSubmitStage(0);
      return;
    }
    const t1 = window.setTimeout(() => setSubmitStage(1), 1100);
    const t2 = window.setTimeout(() => setSubmitStage(2), 2600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [submitStatus]);

  const problemValidationError =
    hasAttemptedSubmit && problemText.trim().length < 2 ? '問題文を2文字以上入力してね' : null;

  function insertSymbol(symbol: string): void {
    const el = textareaRef.current;
    if (!el) {
      setProblemText((prev) => prev + symbol);
      return;
    }
    const start = el.selectionStart ?? problemText.length;
    const end = el.selectionEnd ?? problemText.length;
    const next = problemText.slice(0, start) + symbol + problemText.slice(end);
    setProblemText(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + symbol.length, start + symbol.length);
    });
  }

  async function handleFileSelected(event: React.ChangeEvent<HTMLInputElement>): Promise<void> {
    const file = event.target.files?.[0];
    if (!file) return;
    setOcrMessage(null);
    setOcrLowConfidence(false);
    setPiiWarning(false);
    setHasDiagramDetected(false);
    setDiagramImageDataUrl(null);
    setAttachDiagramImage(false);

    const fileCheck = validateImageFile({ type: file.type, size: file.size });
    if (!fileCheck.ok) {
      setOcrStatus('error');
      setOcrMessage(fileCheck.message);
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (cameraInputRef.current) cameraInputRef.current.value = '';
      return;
    }

    setOcrStatus('processing');

    try {
      const dataUrl = await compressImageToDataUrl(file);
      const res = await fetch('/api/ocr', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ subjectId, imageDataUrl: dataUrl }),
      });
      const data = (await res.json()) as {
        extractedProblemText?: string;
        extractedLearnerAttempt?: string | null;
        hasDiagram?: boolean;
        containsPersonalInfoWarning?: boolean;
        isEmpty?: boolean;
        isLowConfidence?: boolean;
        detail?: string;
      };

      if (!res.ok) {
        setOcrStatus('error');
        setOcrMessage(
          data.detail ?? '画像を読み取れませんでした。下のテキスト入力にそのまま書いてみてね。',
        );
        return;
      }

      const extractedText = data.extractedProblemText?.trim() ?? '';
      setPiiWarning(Boolean(data.containsPersonalInfoWarning));

      if (data.isEmpty || extractedText.length === 0) {
        setOcrStatus('error');
        setOcrMessage(
          '文字を読み取れませんでした。明るくてまっすぐな写真でもう一度試すか、下のテキスト欄に直接書いてね。',
        );
        return;
      }

      setProblemText(extractedText);
      if (data.extractedLearnerAttempt) {
        setLearnerAttemptText(data.extractedLearnerAttempt);
      }
      const detectedDiagram = Boolean(data.hasDiagram);
      const hasPii = Boolean(data.containsPersonalInfoWarning);
      setHasDiagramDetected(detectedDiagram);
      setDiagramImageDataUrl(dataUrl);
      // Privacy guard: auto-enable diagram forwarding ONLY when no PII warning was detected.
      setAttachDiagramImage(detectedDiagram && !hasPii);
      setOcrLowConfidence(Boolean(data.isLowConfidence));
      setOcrStatus('done');
      setOcrMessage(
        detectedDiagram
          ? '図やグラフを検出したよ！文字起こしを確認して、必要なら写真ごと解説AIへ一時送信してね（元画像は保存されません）。'
          : '文字起こししたよ！間違いがないか確認・修正してから送ってね（元画像は保存されません）。',
      );
    } catch (err) {
      setOcrStatus('error');
      setOcrMessage(
        err instanceof Error && err.message.length > 0
          ? err.message
          : '画像の読み込みに失敗しました。テキストで入力してね。',
      );
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (cameraInputRef.current) cameraInputRef.current.value = '';
    }
  }

  async function handleSubmit(event: React.FormEvent): Promise<void> {
    event.preventDefault();
    setHasAttemptedSubmit(true);
    setSubmitError(null);

    if (problemText.trim().length < 2 || submitStatus === 'submitting') return;

    setSubmitStatus('submitting');
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          subjectId,
          inputMode: ocrStatus === 'done' ? 'image_ocr' : 'text',
          problemText: problemText.trim(),
          stuckType,
          learnerAttemptText: learnerAttemptText.trim() || undefined,
          diagramImageDataUrl:
            inputMode === 'image_ocr' && attachDiagramImage && diagramImageDataUrl
              ? diagramImageDataUrl
              : undefined,
        }),
      });
      const data = (await res.json()) as { sessionId?: string; detail?: string };
      if (!res.ok || !data.sessionId) {
        setSubmitStatus('error');
        setSubmitError(data.detail ?? '解説の作成に失敗しました。もう一度試してね。');
        return;
      }
      router.push(`/sessions/${data.sessionId}`);
    } catch {
      setSubmitStatus('error');
      setSubmitError('通信に失敗しました。少し時間をおいてもう一度試してね。');
    }
  }

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-6">
      <p className="rounded-lg border border-border-subtle bg-canvas/80 px-3.5 py-2.5 text-xs leading-relaxed text-ink-secondary">
        提出物の丸写しではなく、自分の理解のためのノートです。
        <strong className="text-ink">1問ずつ・考えたメモと一緒</strong>
        に聞いてみよう。
      </p>

      {/* Subject selector */}
      <fieldset className="space-y-2">
        <legend className="text-sm font-bold text-ink">
          教科を選ぶ <span className="text-xs font-normal text-brand-600">（5教科対応）</span>
        </legend>
        <div className="flex flex-wrap gap-1.5">
          {SUBJECT_LIST.map((subj) => {
            const active = subjectId === subj.id;
            return (
              <button
                key={subj.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSubjectId(subj.id)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-md border px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 sm:px-4 ${
                  active
                    ? 'border-ink bg-ink text-white'
                    : 'border-border-subtle bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink'
                }`}
              >
                {subj.shortName}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Mode selector */}
      <div
        role="tablist"
        aria-label="問題の入力方法"
        className="grid grid-cols-2 gap-1 rounded-lg bg-surface-muted p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={inputMode === 'text'}
          onClick={() => {
            setInputMode('text');
            setDiagramImageDataUrl(null);
            setAttachDiagramImage(false);
          }}
          className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-md text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
            inputMode === 'text'
              ? 'bg-surface text-ink shadow-[var(--shadow-card)]'
              : 'text-ink-secondary hover:text-ink'
          }`}
        >
          <PenLine className="h-4 w-4" aria-hidden="true" />
          テキストで入力
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={inputMode === 'image_ocr'}
          onClick={() => setInputMode('image_ocr')}
          className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-md text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
            inputMode === 'image_ocr'
              ? 'bg-surface text-ink shadow-[var(--shadow-card)]'
              : 'text-ink-secondary hover:text-ink'
          }`}
        >
          <Camera className="h-4 w-4" aria-hidden="true" />
          ノート写真から
        </button>
      </div>

      {/* Image OCR Uploader */}
      {inputMode === 'image_ocr' ? (
        <div className="rounded-2xl border border-dashed border-brand-300 bg-brand-50/40 p-5 text-center">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => void handleFileSelected(e)}
            className="sr-only"
            id="note-photo-input"
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            capture="environment"
            onChange={(e) => void handleFileSelected(e)}
            className="sr-only"
            id="note-camera-input"
          />
          <Camera className="mx-auto h-7 w-7 text-brand-600" aria-hidden="true" />
          <p className="mt-2 text-sm font-bold text-ink">ノートやワークの問題を撮って選ぶ</p>
          <p className="mt-1 text-xs text-ink-muted">
            端末で小さくしてから文字起こし。元画像は保存されません。
          </p>
          <p className="mt-1 text-[11px] font-medium text-brand-700">コツ：{subjectMeta.ocrHint}</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <label
              htmlFor="note-camera-input"
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-ink px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
            >
              {ocrStatus === 'processing' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  読み取り中…
                </>
              ) : (
                <>
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  カメラで撮る
                </>
              )}
            </label>
            <label
              htmlFor="note-photo-input"
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-border-strong bg-surface px-4 text-xs font-semibold text-ink hover:bg-surface-muted"
            >
              写真を選ぶ
            </label>
          </div>
          {ocrMessage ? (
            <p
              role={ocrStatus === 'error' ? 'alert' : 'status'}
              className={`mt-3 rounded-xl px-3 py-2 text-xs ${
                ocrStatus === 'error'
                  ? 'bg-hint-50 text-hint-700'
                  : 'bg-insight-50 text-insight-700'
              }`}
            >
              {ocrMessage}
            </p>
          ) : null}
          {ocrLowConfidence ? (
            <p className="mt-2 flex items-center justify-center gap-1 rounded-xl bg-hint-50 px-3 py-2 text-xs font-medium text-hint-700">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              影やかすれで読み取りの自信が低めです。下の数字や符号が合っているか確認してね。
            </p>
          ) : null}
          {piiWarning ? (
            <p className="mt-2 flex items-center justify-center gap-1 rounded-xl bg-hint-50 px-3 py-2 text-xs font-medium text-hint-700">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              お名前や学校名・連絡先が写っていた可能性があります。下のテキストに個人情報がないか確認してね。
            </p>
          ) : null}
          {ocrStatus === 'done' && diagramImageDataUrl ? (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface p-3 text-left">
              <div className="flex min-w-0 flex-1 items-start gap-2.5">
                <img
                  src={diagramImageDataUrl}
                  alt="送信予定の問題写真プレビュー"
                  className="h-14 w-14 shrink-0 rounded-md border border-border-subtle bg-canvas object-contain"
                />
                <label className="min-w-0 flex-1 cursor-pointer space-y-1">
                  <span className="flex items-start gap-2 text-xs font-bold text-ink">
                    <input
                      type="checkbox"
                      checked={attachDiagramImage}
                      onChange={(e) => setAttachDiagramImage(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
                    />
                    <span>
                      {hasDiagramDetected
                        ? '図・グラフを解説AIにも一時送信する'
                        : '写真ごと解説AIにも一時送信する（図があるとき）'}
                    </span>
                  </span>
                  <span className="block pl-6 text-[11px] leading-relaxed text-ink-muted">
                    {piiWarning
                      ? '個人情報が含まれる可能性があるため初期設定はオフです。お名前や顔が写っていないか確認してから選んでね。'
                      : '角度やグラフを直接見て解説できます。元画像は保存されず処理後すぐ破棄されます。'}
                  </span>
                </label>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDiagramImageDataUrl(null);
                  setAttachDiagramImage(false);
                }}
                className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-md border border-border-strong bg-canvas px-2.5 text-[11px] font-semibold text-ink-secondary hover:bg-surface-muted hover:text-ink"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                写真を外す
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Problem text input */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="problem-text" className="block text-sm font-bold text-ink">
            問題文 <span className="text-xs font-normal text-brand-600">（必須）</span>
          </label>
          <div className="flex items-center gap-2">
            <span className="tabular-nums text-[11px] text-ink-muted">
              {problemText.length} / 2000
            </span>
            {problemText.length > 0 ? (
              <button
                type="button"
                onClick={() => setProblemText('')}
                className="inline-flex min-h-[26px] items-center gap-0.5 rounded-md px-1.5 text-[11px] font-semibold text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                クリア
              </button>
            ) : null}
          </div>
        </div>
        {subjectId === 'math' ? (
          <div className="flex flex-wrap gap-1.5" aria-label="よく使う数学記号">
            {MATH_SYMBOL_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                aria-label={chip.ariaLabel}
                onClick={() => insertSymbol(chip.insert)}
                className="min-h-[36px] min-w-[40px] rounded-lg border border-border-subtle bg-surface px-2.5 text-sm font-semibold text-ink hover:border-brand-300 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                {chip.label}
              </button>
            ))}
          </div>
        ) : null}
        <textarea
          ref={textareaRef}
          id="problem-text"
          rows={4}
          maxLength={2000}
          value={problemText}
          onChange={(e) => setProblemText(e.target.value)}
          aria-invalid={Boolean(problemValidationError)}
          aria-describedby={problemValidationError ? 'problem-text-error' : undefined}
          placeholder={subjectMeta.placeholder}
          className="w-full rounded-2xl border border-border-subtle bg-surface px-4 py-3 text-sm text-ink shadow-xs placeholder:text-ink-muted focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
        />
        {problemValidationError ? (
          <p id="problem-text-error" role="alert" className="text-xs font-medium text-red-600">
            {problemValidationError}
          </p>
        ) : null}
      </div>

      {/* 3-choice stuck selector */}
      <fieldset className="space-y-2.5">
        <legend className="text-sm font-bold text-ink">
          どこで止まった？ <span className="text-xs font-normal text-brand-600">（3択）</span>
        </legend>
        <div className="grid grid-cols-1 gap-2">
          {STUCK_OPTIONS.map((option) => {
            const selected = stuckType === option;
            const meta = STUCK_TYPE_LABELS[option];
            return (
              <label
                key={option}
                className={`flex min-h-[56px] cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition-colors ${
                  selected
                    ? 'border-ink bg-canvas ring-1 ring-ink'
                    : 'border-border-subtle bg-surface hover:border-border-strong'
                }`}
              >
                <input
                  type="radio"
                  name="stuckType"
                  value={option}
                  checked={selected}
                  onChange={() => setStuckType(option)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                    selected ? 'border-ink bg-ink text-white' : 'border-border-strong bg-surface'
                  }`}
                >
                  {selected ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-ink">{meta.label}</span>
                  <span className="mt-0.5 block text-xs text-ink-secondary">
                    {meta.description}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Optional learner attempt */}
      <div className="space-y-2">
        <label htmlFor="learner-attempt" className="block text-sm font-bold text-ink">
          自分の途中式やモヤモヤ{' '}
          <span className="text-xs font-normal text-ink-muted">（任意）</span>
        </label>
        <textarea
          id="learner-attempt"
          rows={2}
          maxLength={1000}
          value={learnerAttemptText}
          onChange={(e) => setLearnerAttemptText(e.target.value)}
          placeholder={subjectMeta.attemptPlaceholder}
          className="w-full rounded-2xl border border-border-subtle bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
        />
      </div>

      {submitError ? (
        <div
          role="alert"
          className="rounded-2xl border border-amber-200 bg-hint-50 px-4 py-3 text-sm text-hint-700"
        >
          {submitError}
        </div>
      ) : null}

      {submitStatus === 'submitting' ? (
        <output
          aria-live="polite"
          className="block space-y-2 rounded-xl border border-brand-200 bg-brand-50/60 p-4"
        >
          <p className="text-xs font-bold text-brand-700">
            『なぜ』カードを準備しています（通常 3〜6 秒）
          </p>
          <ol className="space-y-1.5 text-xs">
            {SUBMIT_STAGE_LABELS.map((label, idx) => {
              const done = idx < submitStage;
              const current = idx === submitStage;
              return (
                <li
                  key={label}
                  className={`flex items-center gap-2 ${
                    done
                      ? 'font-medium text-insight-700'
                      : current
                        ? 'font-bold text-ink'
                        : 'text-ink-muted'
                  }`}
                >
                  {done ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-insight-600" aria-hidden="true" />
                  ) : current ? (
                    <Loader2
                      className="h-3.5 w-3.5 shrink-0 animate-spin text-brand-600"
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="inline-block h-3.5 w-3.5 shrink-0 rounded-full border border-border-strong"
                    />
                  )}
                  <span>{label}</span>
                </li>
              );
            })}
          </ol>
        </output>
      ) : null}

      <button
        type="submit"
        disabled={submitStatus === 'submitting'}
        className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 sm:text-base"
      >
        {submitStatus === 'submitting' ? (
          <>
            <Loader2 className="h-5 w-5 shrink-0 animate-spin" aria-hidden="true" />
            <span>{SUBMIT_STAGE_LABELS[submitStage]}…</span>
          </>
        ) : (
          <>
            段階的『なぜ』カードを作る
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
