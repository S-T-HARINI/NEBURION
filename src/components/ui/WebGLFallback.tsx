import React from 'react';
import Link from 'next/link';
import { MonitorOff, BookOpen, Compass } from 'lucide-react';

interface WebGLFallbackProps {
  title?: string;
  description?: string;
}

export function WebGLFallback({
  title = '3D WebGL Rendering Unavailable',
  description = 'Your browser or device does not currently expose a WebGL context. You can still explore every verified dataset, scientific lab readout, mission timeline, and astronomical dossier in 2D mode.',
}: WebGLFallbackProps) {
  return (
    <div className="flex h-full min-h-[360px] w-full items-center justify-center rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-navy)]/80 p-8 text-center">
      <div className="max-w-md space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--accent-blue)]/30 bg-[var(--accent-blue)]/10 text-[var(--accent-cyan)]">
          <MonitorOff className="h-6 w-6" />
        </div>
        <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">{title}</h2>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{description}</p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-blue)] px-4 py-2 text-xs font-medium text-white hover:bg-[#3f7df5] transition-colors"
          >
            <Compass className="h-3.5 w-3.5" />
            Explore Catalogue
          </Link>
          <Link
            href="/methodology"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border-hover)] bg-white/5 px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-white/10 transition-colors"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Scientific Models
          </Link>
        </div>
      </div>
    </div>
  );
}
