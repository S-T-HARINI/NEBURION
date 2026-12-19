import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { REFERENCE_LIST } from '@/data/references';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { EpistemicBadge, EPISTEMIC_META } from '@/components/ui/EpistemicBadge';
import type { EpistemicStatus } from '@/types/scientific';

const STATUS_KEYS: EpistemicStatus[] = [
  'verified',
  'estimated',
  'inferred',
  'unknown',
  'artistic',
];

const MODELS = [
  {
    name: 'Keplerian Solar System Ephemeris (J2000.0)',
    equation: 'M = E − e sin(E),  v = √[μ (2/r − 1/a)]',
    description:
      'Uses Standish (1992) Table 1 orbital elements with secular centennial rates solved via damped Newton–Raphson iteration and transformed into J2000 heliocentric ecliptic coordinates.',
    limitation: 'Two-body approximation without N-body perturbations; accurate to arcminute/sub-degree scale across several centuries.',
  },
  {
    name: 'Distance & Size Compression',
    equation: 'r_obs = 10 + 18 × AU^0.42   |   r_log = 8 + 26 × ln(1 + 2.2 × AU)',
    description:
      'Maps five orders of magnitude of heliocentric distance cleanly into interactive 3D space. Proportional Orbits mode restores linear orbital ratios (22 units/AU).',
    limitation: 'Visual planetary radii are non-linearly inflated so worlds remain visible and clickable; all numeric readouts stay unscaled.',
  },
  {
    name: 'Symplectic Orbital Integrator',
    equation: 'a(t) = −μ r / |r|³   (Velocity Verlet)',
    description:
      'Time-reversible second-order integrator preserving orbital energy and angular momentum accurately during interactive gravity experiments.',
    limitation: '2D Newtonian point-mass model without relativistic precession or third-body perturbations.',
  },
  {
    name: 'Tidal Forces & Roche Limits',
    equation: 'd_fluid ≈ 2.44 R_M (ρ_M / ρ_m)^(1/3)',
    description:
      'Computes both rigid and fluid Roche thresholds alongside differential tidal acceleration a_tide = 2 G M r / d³.',
    limitation: 'Assumes homogeneous spherical bodies lacking tensile rock cohesion.',
  },
  {
    name: 'Schwarzschild Gravitational Lensing',
    equation: 'r_s = 2GM / c²,   θ_E = √[(4GM / c²)(D_LS / D_L D_S)]',
    description:
      'Computes event horizon radius, photon sphere (1.5 r_s), ISCO (3 r_s), and point-mass Einstein ring mapping for visual deflection demonstrations.',
    limitation: 'Non-rotating Schwarzschild weak-field lensing approximation; does not solve full Kerr ray-tracing geodesics.',
  },
  {
    name: 'Stellar Evolution Scaling',
    equation: 'τ_MS ≈ 10¹⁰ (M / M_☉) / (L / L_☉) yr',
    description:
      'Piecewise empirical mass–luminosity and mass–radius relations paired with Stefan–Boltzmann temperature scaling to generate educational Hertzsprung–Russell tracks.',
    limitation: 'Simplified solar-metallicity tracks without binary mass transfer or detailed pulsation loops.',
  },
];

export function MethodologyView() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 space-y-12">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--accent-cyan)]">
          Scientific Integrity
        </p>
        <h1 className="font-display text-3xl md:text-5xl font-semibold tracking-tight text-white">
          Methodology & Citations
        </h1>
        <p className="max-w-2xl text-sm md:text-base text-[var(--text-secondary)]">
          NEBURION distinguishes verified observations from inferred models, unknown quantities, and artistic visualizations across every page and simulation.
        </p>
      </header>

      {/* Epistemic Taxonomy */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-white flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-400" />
          Data Certainty Labels
        </h2>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {STATUS_KEYS.map((status) => (
            <GlassPanel key={status} className="space-y-2">
              <EpistemicBadge status={status} />
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {EPISTEMIC_META[status].description}
              </p>
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* Physical Models */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-white">
          Physical & Simulation Models
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {MODELS.map((m) => (
            <GlassPanel key={m.name} className="space-y-2.5">
              <h3 className="font-display text-lg font-semibold text-white">{m.name}</h3>
              <p className="rounded-lg border border-[var(--glass-border)] bg-black/40 px-3 py-2 font-mono text-xs text-[var(--accent-cyan)]">
                {m.equation}
              </p>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{m.description}</p>
              <p className="text-[11px] leading-relaxed text-amber-200/80">
                <strong>Limitation:</strong> {m.limitation}
              </p>
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* Authoritative References */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-white">
          Authoritative References & Asset Attributions
        </h2>
        <div className="grid gap-3">
          {REFERENCE_LIST.map((ref) => (
            <GlassPanel key={ref.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
                  {ref.organization} · {ref.year} · ID: {ref.id}
                </p>
                <h3 className="text-sm font-medium text-white">{ref.title}</h3>
                <p className="text-xs text-[var(--text-secondary)]">{ref.citation}</p>
              </div>
              {ref.url && (
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--glass-border-hover)] px-3 py-1.5 text-xs text-[var(--accent-cyan)] hover:bg-white/5"
                >
                  Open Source
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </GlassPanel>
          ))}
        </div>
      </section>
    </div>
  );
}
