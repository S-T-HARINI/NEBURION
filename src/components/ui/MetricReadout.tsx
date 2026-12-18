import React from 'react';
import type { ScientificMetric } from '@/types/scientific';
import { EPISTEMIC_META } from './EpistemicBadge';

interface MetricReadoutProps {
  metric: ScientificMetric;
  compact?: boolean;
  showCitation?: boolean;
}

export function MetricReadout({ metric, compact = false, showCitation = false }: MetricReadoutProps) {
  const meta = EPISTEMIC_META[metric.status];
  const displayValue = metric.value === null ? 'Unmeasured' : String(metric.value);

  return (
    <div
      className={`rounded-xl border border-[var(--glass-border)] bg-white/[0.025] ${compact ? 'p-3' : 'p-3.5'} transition-colors hover:border-[var(--glass-border-hover)]`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
          {metric.label}
        </span>
        <span
          className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--text-muted)]"
          title={meta.description}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} aria-hidden="true" />
          {meta.shortLabel}
        </span>
      </div>
      <div className={`mt-1.5 flex items-baseline gap-1.5 flex-wrap tabular-nums ${compact ? 'text-sm' : 'text-base'}`}>
        <span className={`font-medium ${metric.value === null ? 'italic text-[var(--text-muted)]' : 'text-[var(--text-primary)]'}`}>
          {displayValue}
        </span>
        {metric.uncertainty && metric.value !== null && (
          <span className="font-mono text-[11px] text-[var(--text-muted)]">{metric.uncertainty}</span>
        )}
        {metric.unit && metric.value !== null && (
          <span className="font-mono text-xs text-[var(--accent-cyan)]">{metric.unit}</span>
        )}
      </div>
      {metric.note && !compact && (
        <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">{metric.note}</p>
      )}
      {showCitation && metric.referenceId && (
        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
          Ref: {metric.referenceId}
        </p>
      )}
    </div>
  );
}
