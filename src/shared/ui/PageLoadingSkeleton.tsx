export function PageLoadingSkeleton() {
  return (
    <div aria-live="polite" aria-busy="true" className="space-y-6 motion-safe:animate-pulse">
      <span className="sr-only">読み込み中です…</span>
      <div className="space-y-3 border-b border-border-subtle pb-6">
        <div className="h-4 w-28 rounded bg-surface-muted" />
        <div className="h-9 w-2/3 rounded bg-surface-muted" />
        <div className="h-4 w-full max-w-lg rounded bg-surface-muted" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="h-36 rounded-xl border border-border-subtle bg-surface" />
        <div className="h-36 rounded-xl border border-border-subtle bg-surface" />
        <div className="h-36 rounded-xl border border-border-subtle bg-surface" />
        <div className="h-36 rounded-xl border border-border-subtle bg-surface" />
      </div>
    </div>
  );
}
