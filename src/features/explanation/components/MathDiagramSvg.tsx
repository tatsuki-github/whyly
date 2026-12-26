'use client';

import type { MathDiagram } from '@/features/explanation/domain/schema';
import { MathInline } from '@/shared/ui/MathMarkdown';
import { ArrowRight } from 'lucide-react';

function NumberLineSvg({
  diagram,
}: {
  diagram: Extract<MathDiagram, { kind: 'number_line' }>;
}) {
  const width = 340;
  const height = 132;
  const padX = 28;
  const axisY = 76;
  const span = diagram.max - diagram.min || 1;
  const toX = (val: number) => padX + ((val - diagram.min) / span) * (width - padX * 2);

  const ticks: number[] = [];
  const rawStep = span <= 16 ? 1 : span <= 40 ? 2 : 5;
  for (let v = Math.ceil(diagram.min); v <= Math.floor(diagram.max); v += rawStep) {
    ticks.push(v);
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={diagram.caption}
      className="h-auto w-full"
    >
      <defs>
        <marker
          id="whyly-arrow-indigo"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="4"
          orient="auto"
        >
          <path d="M0,1 L7,4 L0,7 Z" fill="#4338ca" />
        </marker>
        <marker
          id="whyly-arrow-amber"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="4"
          orient="auto"
        >
          <path d="M0,1 L7,4 L0,7 Z" fill="#d97706" />
        </marker>
      </defs>

      <line x1={14} y1={axisY} x2={width - 14} y2={axisY} stroke="#64748b" strokeWidth="2" />
      <polygon
        points={`${width - 14},${axisY - 4} ${width - 6},${axisY} ${width - 14},${axisY + 4}`}
        fill="#64748b"
      />

      {ticks.map((t) => {
        const x = toX(t);
        const isZero = t === 0;
        return (
          <g key={`tick-${t}`}>
            <line
              x1={x}
              y1={axisY - (isZero ? 8 : 5)}
              x2={x}
              y2={axisY + (isZero ? 8 : 5)}
              stroke={isZero ? '#0f172a' : '#94a3b8'}
              strokeWidth={isZero ? 2.5 : 1.5}
            />
            <text
              x={x}
              y={axisY + 23}
              textAnchor="middle"
              fontSize="10"
              fill={isZero ? '#0f172a' : '#64748b'}
              fontWeight={isZero ? '700' : '400'}
            >
              {t}
            </text>
          </g>
        );
      })}

      {diagram.arrows.map((arrow, idx) => {
        const x1 = toX(arrow.from);
        const x2 = toX(arrow.to);
        const midX = (x1 + x2) / 2;
        const arcY = axisY - 26 - idx * 24;
        const isPrimary = idx === diagram.arrows.length - 1;
        const color = isPrimary ? '#4338ca' : '#d97706';
        const marker = isPrimary ? 'url(#whyly-arrow-indigo)' : 'url(#whyly-arrow-amber)';

        return (
          <g key={`arrow-${arrow.from}-${arrow.to}-${idx}`}>
            <path
              d={`M ${x1} ${axisY - 6} Q ${midX} ${arcY} ${x2} ${axisY - 6}`}
              fill="none"
              stroke={color}
              strokeWidth="2.5"
              strokeDasharray={isPrimary ? undefined : '4 3'}
              markerEnd={marker}
            />
            {arrow.label.trim().length > 0 ? (
              <>
                <rect
                  x={Math.max(6, Math.min(width - 98, midX - 46))}
                  y={arcY - 4}
                  width="92"
                  height="18"
                  rx="9"
                  fill={isPrimary ? '#eef2ff' : '#fffbeb'}
                  stroke={color}
                  strokeWidth="1"
                />
                <text
                  x={Math.max(52, Math.min(width - 52, midX))}
                  y={arcY + 9}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill={color}
                >
                  {arrow.label}
                </text>
              </>
            ) : null}
          </g>
        );
      })}

      {diagram.points.map((pt) => {
        const x = toX(pt.value);
        return (
          <g key={`pt-${pt.value}-${pt.label}`}>
            <circle cx={x} cy={axisY} r="5.5" fill="#059669" stroke="#ffffff" strokeWidth="2" />
            <text
              x={x}
              y={axisY + 40}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#047857"
              paintOrder="stroke"
              stroke="#ffffff"
              strokeWidth="3.5"
              strokeLinejoin="round"
            >
              {pt.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function BalanceScaleView({
  diagram,
}: {
  diagram: Extract<MathDiagram, { kind: 'balance_scale' }>;
}) {
  return (
    <div className="flex flex-col items-center gap-3 py-2">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
        <span>操作: {diagram.operationNote}</span>
      </div>
      <div className="grid w-full grid-cols-[1fr_auto_1fr] items-end gap-2">
        <div className="flex flex-col items-center">
          <div className="flex min-h-[54px] w-full items-center justify-center rounded-xl border-2 border-brand-500 bg-brand-50 px-2 py-2 text-base font-bold text-ink shadow-sm">
            <MathInline tex={diagram.leftSideTex} />
          </div>
          <div className="h-3 w-1 bg-slate-400" />
          <div className="h-2 w-full rounded-b-full bg-slate-300" />
        </div>
        <div className="pb-5 text-lg font-extrabold text-brand-700" aria-hidden="true">
          =
        </div>
        <div className="flex flex-col items-center">
          <div className="flex min-h-[54px] w-full items-center justify-center rounded-xl border-2 border-insight-600 bg-insight-50 px-2 py-2 text-base font-bold text-ink shadow-sm">
            <MathInline tex={diagram.rightSideTex} />
          </div>
          <div className="h-3 w-1 bg-slate-400" />
          <div className="h-2 w-full rounded-b-full bg-slate-300" />
        </div>
      </div>
      <div className="flex flex-col items-center" aria-hidden="true">
        <div className="h-1.5 w-3/4 rounded-full bg-slate-500" />
        <div className="h-0 w-0 border-b-[18px] border-l-[14px] border-r-[14px] border-b-slate-600 border-l-transparent border-r-transparent" />
      </div>
    </div>
  );
}

function CoordinatePlaneSvg({
  diagram,
}: {
  diagram: Extract<MathDiagram, { kind: 'coordinate_plane' }>;
}) {
  const size = 240;
  const minC = -5;
  const maxC = 5;
  const pad = 22;
  const scale = (size - pad * 2) / (maxC - minC);
  const toX = (x: number) => pad + (x - minC) * scale;
  const toY = (y: number) => pad + (maxC - y) * scale;

  // Clip line y = mx + b into [minC, maxC] x [minC, maxC]
  const pts: { x: number; y: number }[] = [];
  for (let x = minC; x <= maxC; x += 0.25) {
    const y = diagram.slope * x + diagram.intercept;
    if (y >= minC && y <= maxC) pts.push({ x, y });
  }
  const lineStart = pts[0];
  const lineEnd = pts[pts.length - 1];

  const gridVals = [-4, -2, 0, 2, 4];

  return (
    <div className="mx-auto max-w-[260px]">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={diagram.caption}
        className="h-auto w-full rounded-xl bg-surface"
      >
        {gridVals.map((g) => (
          <g key={`grid-${g}`}>
            <line
              x1={toX(g)}
              y1={pad}
              x2={toX(g)}
              y2={size - pad}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
            <line
              x1={pad}
              y1={toY(g)}
              x2={size - pad}
              y2={toY(g)}
              stroke="#e2e8f0"
              strokeWidth="1"
            />
          </g>
        ))}
        {/* Axes */}
        <line
          x1={pad - 6}
          y1={toY(0)}
          x2={size - pad + 8}
          y2={toY(0)}
          stroke="#475569"
          strokeWidth="1.75"
        />
        <line
          x1={toX(0)}
          y1={size - pad + 6}
          x2={toX(0)}
          y2={pad - 8}
          stroke="#475569"
          strokeWidth="1.75"
        />
        <text x={size - pad + 10} y={toY(0) + 4} fontSize="11" fontWeight="700" fill="#475569">
          x
        </text>
        <text x={toX(0) - 4} y={pad - 10} fontSize="11" fontWeight="700" fill="#475569">
          y
        </text>

        {/* Line */}
        {lineStart && lineEnd ? (
          <line
            x1={toX(lineStart.x)}
            y1={toY(lineStart.y)}
            x2={toX(lineEnd.x)}
            y2={toY(lineEnd.y)}
            stroke="#4338ca"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ) : null}

        {/* Highlight points */}
        {diagram.highlightPoints.map((pt, idx) => {
          const cx = toX(Math.max(minC, Math.min(maxC, pt.x)));
          const cy = toY(Math.max(minC, Math.min(maxC, pt.y)));
          const offsetX = cx > size * 0.68 ? -6 : 8;
          const anchor = cx > size * 0.68 ? 'end' : 'start';
          return (
            <g key={`hp-${pt.x}-${pt.y}-${idx}`}>
              <circle
                cx={cx}
                cy={cy}
                r="5"
                fill={idx === 0 ? '#d97706' : '#059669'}
                stroke="#ffffff"
                strokeWidth="2"
              />
              <text
                x={cx + offsetX}
                y={cy - 4}
                textAnchor={anchor}
                fontSize="10"
                fontWeight="700"
                fill={idx === 0 ? '#b45309' : '#047857'}
                paintOrder="stroke"
                stroke="#ffffff"
                strokeWidth="3.5"
                strokeLinejoin="round"
              >
                {pt.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function StepFlowView({
  diagram,
}: {
  diagram: Extract<MathDiagram, { kind: 'step_flow' }>;
}) {
  return (
    <div className="flex flex-col gap-2 py-1 sm:flex-row sm:items-stretch">
      {diagram.steps.map((step, idx) => (
        <div
          key={`sf-${step.title}-${idx}`}
          className="flex flex-1 flex-col items-center gap-2 sm:flex-row"
        >
          <div className="flex h-full w-full flex-col rounded-xl border border-brand-100 bg-surface p-3 shadow-xs">
            <span className="text-xs font-bold text-brand-700">{step.title}</span>
            <span className="mt-1 text-xs leading-relaxed text-ink-secondary">{step.detail}</span>
          </div>
          {idx < diagram.steps.length - 1 ? (
            <ArrowRight
              className="h-4 w-4 shrink-0 rotate-90 text-brand-500 sm:rotate-0"
              aria-hidden="true"
            />
          ) : null}
        </div>
      ))}
    </div>
  );
}

function CompareTableView({
  diagram,
}: {
  diagram: Extract<MathDiagram, { kind: 'compare_table' }>;
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border-subtle bg-surface">
      <table className="w-full border-collapse text-left text-xs">
        <thead>
          <tr className="border-b border-border-subtle bg-brand-50/70">
            <th scope="col" className="px-2.5 py-2 font-bold text-ink-secondary">
              比べる点
            </th>
            {diagram.columns.map((col) => (
              <th key={col} scope="col" className="px-2.5 py-2 font-bold text-brand-700">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {diagram.rows.map((row) => (
            <tr
              key={row.label}
              className="border-b border-border-subtle/70 transition-colors last:border-b-0 hover:bg-brand-50/25"
            >
              <th scope="row" className="bg-canvas px-2.5 py-2 font-bold text-ink">
                {row.label}
              </th>
              {row.values.map((val, colIdx) => (
                <td
                  key={`${row.label}-${diagram.columns[colIdx] ?? colIdx}`}
                  className="px-2.5 py-2 leading-relaxed text-ink-secondary"
                >
                  {val}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TimelineView({
  diagram,
}: {
  diagram: Extract<MathDiagram, { kind: 'timeline' }>;
}) {
  return (
    <ol className="space-y-2.5 py-1">
      {diagram.events.map((event, idx) => (
        <li key={`${event.marker}-${event.title}`} className="flex items-stretch gap-3">
          <div className="flex flex-col items-center">
            <span className="mt-1 flex h-6 min-w-[24px] shrink-0 items-center justify-center rounded-full bg-brand-600 px-1.5 text-[10px] font-bold text-white">
              {idx + 1}
            </span>
            {idx < diagram.events.length - 1 ? (
              <span className="my-1 w-0.5 flex-1 bg-brand-200" aria-hidden="true" />
            ) : null}
          </div>
          <div className="min-w-0 flex-1 rounded-xl border border-brand-100 bg-surface p-3 shadow-xs">
            <span className="inline-block rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold tabular-nums text-brand-700">
              {event.marker}
            </span>
            <p className="mt-1 text-xs font-bold text-ink">{event.title}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">{event.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function MathDiagramSvg({ diagram }: { diagram: MathDiagram }) {
  return (
    <figure className="rounded-2xl border border-border-subtle bg-canvas/90 p-3.5 shadow-xs ring-1 ring-border-subtle/40">
      {diagram.kind === 'number_line' ? <NumberLineSvg diagram={diagram} /> : null}
      {diagram.kind === 'balance_scale' ? <BalanceScaleView diagram={diagram} /> : null}
      {diagram.kind === 'coordinate_plane' ? <CoordinatePlaneSvg diagram={diagram} /> : null}
      {diagram.kind === 'step_flow' ? <StepFlowView diagram={diagram} /> : null}
      {diagram.kind === 'compare_table' ? <CompareTableView diagram={diagram} /> : null}
      {diagram.kind === 'timeline' ? <TimelineView diagram={diagram} /> : null}
      <figcaption className="mt-2 text-center text-xs font-medium text-ink-secondary">
        {diagram.caption}
      </figcaption>
    </figure>
  );
}
