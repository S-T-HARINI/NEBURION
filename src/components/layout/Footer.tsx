import React from 'react';
import Link from 'next/link';
import { NeburionLogo } from '@/components/ui/NeburionLogo';
import { ROUTES } from '@/lib/routes';

export function Footer() {
  return (
    <footer className="border-t border-[var(--glass-border)] bg-[var(--bg-void)]/90 px-6 py-12">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div className="space-y-3">
          <NeburionLogo size="sm" showTagline />
          <p className="max-w-xs text-xs leading-relaxed text-[var(--text-secondary)]">
            An interactive 3D digital observatory grounded in authoritative NASA, JPL, ESA, IAU, and EHT astronomical data.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Explore
            </p>
            <ul className="space-y-1.5 text-[var(--text-secondary)]">
              <li><Link href={ROUTES.explore} className="hover:text-white">Cosmic Explorer</Link></li>
              <li><Link href={ROUTES.solarSystem} className="hover:text-white">Solar System</Link></li>
              <li><Link href={ROUTES.catalogue} className="hover:text-white">Catalogue</Link></li>
              <li><Link href={ROUTES.missions} className="hover:text-white">Missions</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Science
            </p>
            <ul className="space-y-1.5 text-[var(--text-secondary)]">
              <li><Link href={ROUTES.labInteriors} className="hover:text-white">Planetary Interiors</Link></li>
              <li><Link href={ROUTES.labStellar} className="hover:text-white">Stellar Evolution</Link></li>
              <li><Link href={ROUTES.labPhysics} className="hover:text-white">Cosmic Physics Lab</Link></li>
              <li><Link href={ROUTES.timeline} className="hover:text-white">Cosmic Timeline</Link></li>
              <li><Link href={ROUTES.methodology} className="hover:text-white">Methodology</Link></li>
            </ul>
          </div>
        </div>

        <div className="space-y-2 text-xs text-[var(--text-muted)]">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em]">Scientific Transparency</p>
          <p className="leading-relaxed">
            Visualizations use procedural shaders and compressed scales for legibility. Every object distinguishes verified measurements, estimates, inferred models, unknowns, and artistic representations.
          </p>
        </div>
      </div>
    </footer>
  );
}
