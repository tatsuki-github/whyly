'use client';

import type { SampleProblemRecord } from '@/features/curriculum/repositories/unit-repository';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function StartSampleProblemButton({
  sample,
  label = 'この問題の『なぜ』カードを開く',
}: {
  sample: Pick<
    SampleProblemRecord,
    'id' | 'subjectId' | 'problemText' | 'defaultStuckType' | 'sampleAttemptText'
  >;
  label?: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleStart(): Promise<void> {
    if (loading) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          subjectId: sample.subjectId,
          inputMode: 'sample',
          sampleProblemId: sample.id,
          problemText: sample.problemText,
          stuckType: sample.defaultStuckType,
          learnerAttemptText: sample.sampleAttemptText ?? undefined,
        }),
      });
      const data = (await res.json()) as { sessionId?: string; detail?: string };
      if (!res.ok || !data.sessionId) {
        setErrorMsg(data.detail ?? 'カードを開けませんでした。もう一度試してください。');
        setLoading(false);
        return;
      }
      router.push(`/sessions/${data.sessionId}`);
    } catch {
      setErrorMsg('通信に失敗しました。少し時間をおいて試してください。');
      setLoading(false);
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        disabled={loading}
        onClick={() => void handleStart()}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 sm:w-auto"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            カードを準備中…
          </>
        ) : (
          <>
            <span>{label}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </>
        )}
      </button>
      {errorMsg ? (
        <p role="alert" className="text-xs font-medium text-vermilion-700">
          {errorMsg}
        </p>
      ) : null}
    </div>
  );
}
