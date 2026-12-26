export default function Loading() {
  return (
    <div aria-live="polite" aria-busy="true" className="space-y-6 motion-safe:animate-pulse">
      <span className="sr-only">読み込み中です…</span>
      <div className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-card)]">
        <div className="h-5 w-40 rounded-full bg-surface-muted" />
        <div className="mt-4 h-8 w-3/4 rounded-xl bg-surface-muted" />
        <div className="mt-3 h-4 w-full rounded-lg bg-surface-muted" />
        <div className="mt-2 h-4 w-5/6 rounded-lg bg-surface-muted" />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="h-36 rounded-2xl border border-border-subtle bg-surface" />
        <div className="h-36 rounded-2xl border border-border-subtle bg-surface" />
        <div className="h-36 rounded-2xl border border-border-subtle bg-surface" />
        <div className="h-36 rounded-2xl border border-border-subtle bg-surface" />
      </div>
    </div>
  );
}
