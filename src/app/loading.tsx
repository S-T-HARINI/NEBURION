export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-void)] px-6">
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-14 w-14">
          <div className="absolute inset-0 rounded-full border border-[var(--accent-blue)]/25" />
          <div className="absolute inset-0 rounded-full border-t border-[var(--accent-cyan)] animate-spin" />
          <div className="absolute inset-3 rounded-full border border-[var(--accent-violet)]/35 animate-pulse" />
        </div>
        <div className="text-center space-y-1">
          <p className="font-display text-sm tracking-[0.28em] uppercase text-[var(--text-primary)]">
            NEBURION
          </p>
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--text-muted)]">
            Calibrating Observatory
          </p>
        </div>
      </div>
    </div>
  );
}
