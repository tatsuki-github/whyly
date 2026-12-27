'use client';

import { trackUiEvent } from '@/shared/telemetry/client';
import { ArrowRight, Lock } from 'lucide-react';
import { useRef, useState } from 'react';

type SpecimenTab = 'diagnosis' | 'analogy' | 'diagram';

const TABS: readonly { readonly id: SpecimenTab; readonly label: string }[] = [
  { id: 'diagnosis', label: 'ズレ診断' },
  { id: 'analogy', label: 'たとえ話' },
  { id: 'diagram', label: '図解' },
];

export function HomeSpecimenCard() {
  const [activeTab, setActiveTab] = useState<SpecimenTab>('diagnosis');
  const tabRefs = useRef<Record<SpecimenTab, HTMLButtonElement | null>>({
    diagnosis: null,
    analogy: null,
    diagram: null,
  });

  function handleKeyDown(event: React.KeyboardEvent, idx: number): void {
    const count = TABS.length;
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') nextIdx = (idx + 1) % count;
    if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + count) % count;
    if (event.key === 'Home') nextIdx = 0;
    if (event.key === 'End') nextIdx = count - 1;
    if (nextIdx === null) return;
    event.preventDefault();
    const next = TABS[nextIdx];
    if (!next) return;
    setActiveTab(next.id);
    trackUiEvent('specimen_tab_switch', next.id);
    tabRefs.current[next.id]?.focus();
  }

  return (
    <figure
      aria-label="触れる3秒ミニ体験カード"
      className="rounded-xl border border-border-strong/75 bg-surface p-4 shadow-[var(--shadow-card)] sm:p-5 md:rotate-[0.5deg]"
    >
      <div className="flex items-center justify-between gap-2 border-b border-ink/15 pb-2 text-[10px] font-semibold tracking-[0.1em] text-ink-muted">
        <span>数学 · 中1 · 正負の数</span>
        <span className="tabular-nums text-brand-700">3秒サンプル</span>
      </div>

      <p className="font-editorial mt-3 text-[15px] font-bold leading-snug text-ink">
        例：3 − (−5) は、なぜたし算になる？
      </p>

      <div
        role="tablist"
        aria-label="説明の見方を切り替える"
        className="mt-3 grid grid-cols-3 gap-1 rounded-lg bg-surface-muted p-1"
      >
        {TABS.map((tab, idx) => {
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              id={`specimen-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`specimen-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => {
                setActiveTab(tab.id);
                trackUiEvent('specimen_tab_switch', tab.id);
              }}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`min-h-[34px] rounded-md px-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                selected
                  ? 'bg-surface text-ink shadow-[var(--shadow-card)]'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        key={activeTab}
        id={`specimen-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`specimen-tab-${activeTab}`}
        className="whyly-card-enter notebook-rules mt-3 min-h-[112px] border-l-2 border-vermilion-600/35 bg-canvas/55 px-3 py-2.5 text-[12.5px] leading-[26px] text-ink-secondary"
      >
        {activeTab === 'diagnosis' ? (
          <div className="space-y-1">
            <p className="font-semibold text-vermilion-700">惜しいポイント</p>
            <p>
              「ひく記号（−）」と「数の向き（−5）」をまとめて1つに見ているだけ。ここを分けると一気にスッキリするよ。
            </p>
          </div>
        ) : null}

        {activeTab === 'analogy' ? (
          <div className="space-y-1">
            <p className="font-semibold text-brand-700">たとえ話：借りていたお金</p>
            <p>
              「500円返す約束（−5）」が
              <strong className="text-ink">取り消される（引く）</strong>
              と、自分の財布は
              <strong className="text-ink">実質 ＋500円</strong>
              得するのと同じ仕組み！
            </p>
          </div>
        ) : null}

        {activeTab === 'diagram' ? (
          <div className="space-y-1.5">
            <p className="font-semibold text-insight-700">数直線：「左へ5」の反対＝右へ5</p>
            <svg
              role="img"
              aria-label="数直線上で3から右へ5進むと答えの方向がわかる図"
              viewBox="0 0 280 58"
              className="h-auto w-full max-w-[280px]"
            >
              <line x1="16" y1="36" x2="264" y2="36" stroke="#8a8175" strokeWidth="1.5" />
              <path
                d="M 105 26 Q 165 2 225 26"
                fill="none"
                stroke="#1d4d77"
                strokeWidth="2"
                strokeDasharray="4 2"
              />
              <polygon points="229,28 220,27 224,20" fill="#1d4d77" />
              <text
                x="165"
                y="12"
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#1d4d77"
              >
                −(−5) ＝ 右へ5（＋5）
              </text>
              <circle cx="48" cy="36" r="3" fill="#8a8175" />
              <text x="48" y="52" textAnchor="middle" fontSize="10" fill="#6b6459">
                0
              </text>
              <circle cx="105" cy="36" r="4.5" fill="#181715" />
              <text
                x="105"
                y="52"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#181715"
              >
                3
              </text>
              <circle cx="229" cy="36" r="4.5" fill="#1f6b53" />
              <text
                x="229"
                y="52"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#1f6b53"
              >
                ？
              </text>
            </svg>
          </div>
        ) : null}
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-border-strong pt-2.5 text-[11px] text-ink-muted">
        <span className="inline-flex items-center gap-1">
          <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
          答えは、わかってから自分で開く
        </span>
        <a
          href="#demo-samples"
          className="inline-flex items-center gap-0.5 font-semibold text-brand-700 hover:underline"
        >
          他の教科も試す
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
}
