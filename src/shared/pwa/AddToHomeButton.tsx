'use client';

import { type InstallHintState, detectInstallHintState } from '@/shared/pwa/install-hint';
import { Check, Copy, ExternalLink, Smartphone, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  readonly userChoice: Promise<{ readonly outcome: 'accepted' | 'dismissed' }>;
}

export function AddToHomeButton({
  variant = 'pill',
  label = 'ホーム画面に残す',
}: {
  readonly variant?: 'pill' | 'inline';
  readonly label?: string;
}) {
  const [hintState, setHintState] = useState<InstallHintState>({ mode: 'standalone' });
  const [copied, setCopied] = useState(false);
  const promptRef = useRef<BeforeInstallPromptEvent | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const isStandalone =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    const refresh = () => {
      setHintState(
        detectInstallHintState({
          userAgent: window.navigator.userAgent ?? '',
          isStandalone: Boolean(isStandalone),
          hasInstallPrompt: promptRef.current !== null,
        }),
      );
    };

    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      promptRef.current = event as BeforeInstallPromptEvent;
      refresh();
    };

    refresh();
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
    };
  }, []);

  if (hintState.mode === 'standalone') return null;

  async function handleTrigger(): Promise<void> {
    if (hintState.mode === 'android_prompt' && promptRef.current) {
      await promptRef.current.prompt();
      const choice = await promptRef.current.userChoice.catch(() => ({ outcome: 'dismissed' }));
      if (choice.outcome === 'accepted') {
        promptRef.current = null;
        setHintState({ mode: 'standalone' });
      }
      return;
    }
    setCopied(false);
    dialogRef.current?.showModal();
  }

  async function handleCopyUrl(): Promise<void> {
    try {
      await window.navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const buttonClass =
    variant === 'inline'
      ? 'inline-flex shrink-0 items-center gap-1 font-semibold text-brand-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600'
      : 'inline-flex min-h-[30px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-border-subtle bg-surface px-2.5 text-[11px] font-semibold text-ink-secondary transition-colors hover:border-border-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600';

  return (
    <>
      <button type="button" onClick={() => void handleTrigger()} className={buttonClass}>
        {hintState.mode === 'in_app' ? (
          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
        ) : (
          <Smartphone className="h-3 w-3 shrink-0" aria-hidden="true" />
        )}
        <span>{hintState.mode === 'in_app' ? 'ブラウザで開く' : label}</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="add-to-home-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') dialogRef.current?.close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-xl border border-border-strong bg-surface p-5 text-ink shadow-xl backdrop:bg-ink/40"
      >
        <div className="flex items-start justify-between gap-3">
          <h3 id="add-to-home-title" className="font-editorial text-base font-bold text-ink">
            {hintState.mode === 'in_app'
              ? `${hintState.appName ?? 'アプリ'}内ブラウザをお使いです`
              : 'テスト前にすぐ開けるよう残す'}
          </h3>
          <button
            type="button"
            aria-label="閉じる"
            onClick={() => dialogRef.current?.close()}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-3 space-y-3 text-xs leading-relaxed text-ink-secondary">
          {hintState.mode === 'in_app' ? (
            <>
              <p>
                アプリ内の画面から開くと、次に開いたとき記録が別になりやすいです。
                <strong className="text-ink">Safari や Chrome</strong>
                で開いておくと、履歴やテスト範囲がそのまま残ります。
              </p>
              <button
                type="button"
                onClick={() => void handleCopyUrl()}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg bg-ink px-4 text-xs font-semibold text-white hover:bg-brand-700"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    URL をコピーしました
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    URL をコピーしてブラウザで開く
                  </>
                )}
              </button>
            </>
          ) : hintState.mode === 'ios' ? (
            <ol className="list-decimal space-y-2 pl-5">
              <li>
                Safari の画面下にある <strong className="text-ink">「共有」ボタン</strong>
                （□に↑）を押す
              </li>
              <li>
                メニューから <strong className="text-ink">「ホーム画面に追加」</strong>
                を選ぶと、次回から 1 タップで開けます
              </li>
            </ol>
          ) : (
            <ol className="list-decimal space-y-2 pl-5">
              <li>
                ブラウザのメニュー（︙ や ★）から{' '}
                <strong className="text-ink">「ホーム画面に追加」</strong> または{' '}
                <strong className="text-ink">ブックマーク</strong> を選ぶ
              </li>
              <li>次回からテスト前やスキマ時間にすぐ開けます</li>
            </ol>
          )}
        </div>
      </dialog>
    </>
  );
}
