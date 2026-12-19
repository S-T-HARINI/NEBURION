import React from 'react';
import Link from 'next/link';
import { Layers, Flame, Atom, ArrowRight } from 'lucide-react';
import { ROUTES } from '@/lib/routes';
import { GlassPanel } from '@/components/ui/GlassPanel';

const LAB_CARDS = [
  {
    href: ROUTES.labInteriors,
    icon: Layers,
    color: 'text-amber-300',
    accent: 'border-amber-400/25 bg-amber-400/10',
    tag: 'Geophysics & Seismology',
    title: 'Planetary Interior Explorer',
    description:
      'Interactive 3D cutaway models of Earth, Mars, Moon, Jupiter, Saturn, Europa, and the Sun—complete with depth ranges, state, pressure, temperature, and inferred-model transparency.',
  },
  {
    href: ROUTES.labStellar,
    icon: Flame,
    color: 'text-orange-300',
    accent: 'border-orange-400/25 bg-orange-400/10',
    tag: 'Stellar Astrophysics',
    title: 'Stellar Evolution Lab',
    description:
      'Adjust initial stellar mass from 0.1 to 40 solar masses, scrub across a star’s life cycle, watch its 3D envelope evolve, and track its path on an interactive Hertzsprung–Russell diagram.',
  },
  {
    href: ROUTES.labPhysics,
    icon: Atom,
    color: 'text-cyan-300',
    accent: 'border-cyan-400/25 bg-cyan-400/10',
    tag: 'Interactive Mathematics',
    title: 'Cosmic Physics Lab',
    description:
      'Hands-on simulations for Velocity Verlet orbital dynamics, Sun–Moon–Earth eclipse geometry, Roche-limit tidal disruption, and Schwarzschild black hole gravitational lensing.',
  },
];

export function LabsHubView() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 space-y-10">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--accent-cyan)]">
          Phase 2 · Interactive Science
        </p>
        <h1 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-white">
          Scientific Labs
        </h1>
        <p className="max-w-2xl text-sm md:text-base text-[var(--text-secondary)]">
          Explore the physical laws shaping planets, stars, and spacetime using real-time numerical models paired with explicit assumptions and limitations.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-3">
        {LAB_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.href} href={card.href} className="group block">
              <GlassPanel className="flex h-full flex-col justify-between space-y-6 transition-all hover:border-[var(--glass-border-hover)] hover:-translate-y-0.5">
                <div className="space-y-4">
                  <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${card.accent}`}>
                    <Icon className={`h-5 w-5 ${card.color}`} />
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      {card.tag}
                    </p>
                    <h2 className="font-display text-xl font-semibold text-white">
                      {card.title}
                    </h2>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {card.description}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-cyan)]">
                  Open Laboratory
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </GlassPanel>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
