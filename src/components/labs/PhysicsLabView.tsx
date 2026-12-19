'use client';

import React, { useCallback, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowLeft, Play, Pause, RotateCcw } from 'lucide-react';
import { useLabStore } from '@/store/useLabStore';
import { computeOrbitalTelemetry } from '@/lib/physics/gravity';
import { analyzeSolarEclipse } from '@/lib/physics/eclipses';
import { analyzeTidalForces } from '@/lib/physics/tides';
import {
  einsteinRadiusArcsec,
  iscoRadiusKm,
  photonSphereRadiusKm,
  schwarzschildRadiusKm,
} from '@/lib/physics/relativity';
import { formatScientific } from '@/lib/physics/units';
import { ROUTES } from '@/lib/routes';
import type { OrbitalSandboxBody, PhysicsLabModule } from '@/types/simulation';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { ScaleDisclaimer } from '@/components/ui/ScaleDisclaimer';
import { OrbitalDynamicsCanvas } from '@/components/three/labs/OrbitalDynamicsCanvas';
import { GravitationalLensingScene } from '@/components/three/labs/GravitationalLensingScene';

const EclipseScene = dynamic(
  () => import('@/components/three/labs/EclipseScene').then((m) => m.EclipseScene),
  { ssr: false },
);
const TidalForceScene = dynamic(
  () => import('@/components/three/labs/TidalForceScene').then((m) => m.TidalForceScene),
  { ssr: false },
);

const MODULES: Array<{ id: PhysicsLabModule; label: string }> = [
  { id: 'orbits', label: 'Orbital Dynamics' },
  { id: 'eclipses', label: 'Eclipses' },
  { id: 'tides', label: 'Tidal Forces & Roche Limit' },
  { id: 'lensing', label: 'Gravitational Lensing' },
];

export function PhysicsLabView() {
  const active = useLabStore((s) => s.activePhysicsModule);
  const setActive = useLabStore((s) => s.setActivePhysicsModule);

  // Orbit sandbox state
  const [starMass, setStarMass] = useState(1.0);
  const [speedFactor, setSpeedFactor] = useState(1.0);
  const [initRadius, setInitRadius] = useState(1.4);
  const [orbitPlaying, setOrbitPlaying] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const [bodyState, setBodyState] = useState<OrbitalSandboxBody>({
    x: 1.4,
    y: 0,
    vx: 0,
    vy: 5.3,
  });

  // Eclipse state
  const [moonDistKm, setMoonDistKm] = useState(384400);
  const [alignOffset, setAlignOffset] = useState(0);

  // Tides state
  const [satDistRatio, setSatDistRatio] = useState(3.1);
  const [satDensity, setSatDensity] = useState(1000);

  // Lensing state
  const [bhMassLog, setBhMassLog] = useState(6.6);
  const [sourceY, setSourceY] = useState(0.08);

  const handleTelemetry = useCallback((b: OrbitalSandboxBody) => setBodyState(b), []);
  const orbitTel = useMemo(() => computeOrbitalTelemetry(bodyState, starMass), [bodyState, starMass]);
  const eclipse = useMemo(() => analyzeSolarEclipse(moonDistKm, 1.0, alignOffset), [moonDistKm, alignOffset]);
  const tides = useMemo(
    () =>
      analyzeTidalForces({
        primaryMassKg: 5.683e26,
        primaryRadiusKm: 58232,
        primaryDensityKgM3: 687,
        satelliteRadiusKm: 500,
        satelliteDensityKgM3: satDensity,
        orbitalDistanceKm: satDistRatio * 58232,
      }),
    [satDistRatio, satDensity],
  );

  const bhMassSolar = Math.pow(10, bhMassLog);
  const rsKm = schwarzschildRadiusKm(bhMassSolar);
  const photonKm = photonSphereRadiusKm(bhMassSolar);
  const iscoKm = iscoRadiusKm(bhMassSolar);
  const einsteinArcsec = einsteinRadiusArcsec(bhMassSolar, 8.178, 16.0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 space-y-8">
      <header className="space-y-3">
        <Link
          href={ROUTES.labs}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Labs
        </Link>
        <h1 className="font-display text-3xl md:text-4xl font-semibold text-white">
          Cosmic Physics Lab
        </h1>
        <p className="max-w-2xl text-sm text-[var(--text-secondary)]">
          Manipulate physical parameters directly and observe how real astrophysical equations respond.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {MODULES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setActive(m.id)}
            className={`rounded-full px-4 py-2 text-xs font-medium border transition-colors ${
              active === m.id
                ? 'border-[var(--accent-cyan)]/50 bg-[var(--accent-cyan)]/15 text-[var(--accent-cyan)]'
                : 'border-[var(--glass-border)] bg-white/[0.03] text-[var(--text-secondary)] hover:text-white'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {active === 'orbits' && (
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3 h-[420px]">
            <OrbitalDynamicsCanvas
              massSolar={starMass}
              initialSpeedFactor={speedFactor}
              initialRadiusAU={initRadius}
              playing={orbitPlaying}
              resetSignal={resetSignal}
              onTelemetry={handleTelemetry}
            />
          </div>
          <GlassPanel className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-white">Velocity Verlet Orbit</h2>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setOrbitPlaying((p) => !p)}
                  className="rounded-full bg-[var(--accent-blue)] p-2 text-white"
                  aria-label="Toggle orbital playback"
                >
                  {orbitPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setResetSignal((n) => n + 1)}
                  className="rounded-full border border-[var(--glass-border)] p-2 text-white"
                  aria-label="Reset orbit"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <label className="block space-y-1">
                <span className="flex justify-between text-[var(--text-muted)]">
                  <span>Star Mass</span><span className="text-white">{starMass.toFixed(2)} M☉</span>
                </span>
                <input type="range" min={0.4} max={2.5} step={0.05} value={starMass} onChange={(e) => setStarMass(Number(e.target.value))} className="observatory-slider w-full" />
              </label>
              <label className="block space-y-1">
                <span className="flex justify-between text-[var(--text-muted)]">
                  <span>Launch Speed Ratio (v / v_circ)</span><span className="text-white">{speedFactor.toFixed(2)}×</span>
                </span>
                <input type="range" min={0.55} max={1.5} step={0.02} value={speedFactor} onChange={(e) => setSpeedFactor(Number(e.target.value))} className="observatory-slider w-full" />
              </label>
              <label className="block space-y-1">
                <span className="flex justify-between text-[var(--text-muted)]">
                  <span>Initial Radius</span><span className="text-white">{initRadius.toFixed(2)} AU</span>
                </span>
                <input type="range" min={0.7} max={2.4} step={0.05} value={initRadius} onChange={(e) => setInitRadius(Number(e.target.value))} className="observatory-slider w-full" />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-xs tabular-nums pt-2 border-t border-[var(--glass-border)]">
              <div className="rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Orbit Type</p><p className="text-[var(--accent-cyan)]">{orbitTel.orbitType}</p></div>
              <div className="rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Eccentricity</p><p className="text-white">{orbitTel.eccentricity.toFixed(3)}</p></div>
              <div className="rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Radius</p><p className="text-white">{orbitTel.radiusAU.toFixed(2)} AU</p></div>
              <div className="rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Speed</p><p className="text-white">{orbitTel.speedKmS.toFixed(1)} km/s</p></div>
            </div>
            <ScaleDisclaimer context="lab" />
          </GlassPanel>
        </div>
      )}

      {active === 'eclipses' && (
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3 h-[420px] overflow-hidden rounded-2xl border border-[var(--glass-border)]">
            <EclipseScene earthMoonDistanceKm={moonDistKm} alignmentOffsetDeg={alignOffset} />
          </div>
          <GlassPanel className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">Solar Eclipse Geometry</h2>
            <div className="space-y-3 font-mono text-xs">
              <label className="block space-y-1">
                <span className="flex justify-between text-[var(--text-muted)]">
                  <span>Earth–Moon Distance</span><span className="text-white">{moonDistKm.toLocaleString()} km</span>
                </span>
                <input type="range" min={356500} max={406700} step={500} value={moonDistKm} onChange={(e) => setMoonDistKm(Number(e.target.value))} className="observatory-slider w-full" />
              </label>
              <label className="block space-y-1">
                <span className="flex justify-between text-[var(--text-muted)]">
                  <span>Alignment Offset</span><span className="text-white">{alignOffset.toFixed(2)}°</span>
                </span>
                <input type="range" min={-1.2} max={1.2} step={0.02} value={alignOffset} onChange={(e) => setAlignOffset(Number(e.target.value))} className="observatory-slider w-full" />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-xs tabular-nums border-t border-[var(--glass-border)] pt-3">
              <div className="col-span-2 rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Classification</p><p className="text-base text-[var(--accent-gold)]">{eclipse.eclipseType}</p></div>
              <div className="rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Sun Ang. Dia.</p><p className="text-white">{eclipse.sunAngularDiameterDeg.toFixed(3)}°</p></div>
              <div className="rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Moon Ang. Dia.</p><p className="text-white">{eclipse.moonAngularDiameterDeg.toFixed(3)}°</p></div>
              <div className="col-span-2 rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Umbra Cone Length</p><p className="text-white">{Math.round(eclipse.umbraLengthKm).toLocaleString()} km</p></div>
            </div>
            <ScaleDisclaimer context="lab" />
          </GlassPanel>
        </div>
      )}

      {active === 'tides' && (
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3 h-[420px] overflow-hidden rounded-2xl border border-[var(--glass-border)]">
            <TidalForceScene distanceRatio={satDistRatio} fluidRocheRatio={tides.fluidRocheRatio} />
          </div>
          <GlassPanel className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">Tidal Disruption (Saturn Model)</h2>
            <div className="space-y-3 font-mono text-xs">
              <label className="block space-y-1">
                <span className="flex justify-between text-[var(--text-muted)]">
                  <span>Orbital Distance (R_saturn)</span><span className="text-white">{satDistRatio.toFixed(2)} R</span>
                </span>
                <input type="range" min={1.3} max={4.2} step={0.05} value={satDistRatio} onChange={(e) => setSatDistRatio(Number(e.target.value))} className="observatory-slider w-full" />
              </label>
              <label className="block space-y-1">
                <span className="flex justify-between text-[var(--text-muted)]">
                  <span>Moon Density</span><span className="text-white">{satDensity} kg/m³</span>
                </span>
                <input type="range" min={500} max={3500} step={50} value={satDensity} onChange={(e) => setSatDensity(Number(e.target.value))} className="observatory-slider w-full" />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-xs tabular-nums border-t border-[var(--glass-border)] pt-3">
              <div className="col-span-2 rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Moon Status</p><p className={`text-sm ${tides.status.includes('Disrupted') ? 'text-rose-400' : 'text-emerald-300'}`}>{tides.status}</p></div>
              <div className="rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Fluid Roche</p><p className="text-white">{tides.fluidRocheRatio.toFixed(2)} R</p></div>
              <div className="rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Rigid Roche</p><p className="text-white">{tides.rigidRocheRatio.toFixed(2)} R</p></div>
              <div className="col-span-2 rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Differential Tidal Accel</p><p className="text-white">{formatScientific(tides.differentialAccelMS2)} m/s²</p></div>
            </div>
            <ScaleDisclaimer context="lab" />
          </GlassPanel>
        </div>
      )}

      {active === 'lensing' && (
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3 h-[380px]">
            <GravitationalLensingScene massSolarLog10={bhMassLog} sourceOffsetY={sourceY} />
          </div>
          <GlassPanel className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">Einstein Ring & Black Hole Lens</h2>
            <div className="space-y-3 font-mono text-xs">
              <label className="block space-y-1">
                <span className="flex justify-between text-[var(--text-muted)]">
                  <span>Black Hole Mass</span><span className="text-white">{formatScientific(bhMassSolar)} M☉</span>
                </span>
                <input type="range" min={5} max={9.5} step={0.1} value={bhMassLog} onChange={(e) => setBhMassLog(Number(e.target.value))} className="observatory-slider w-full" />
              </label>
              <label className="block space-y-1">
                <span className="flex justify-between text-[var(--text-muted)]">
                  <span>Background Source Alignment</span><span className="text-white">{sourceY.toFixed(2)}</span>
                </span>
                <input type="range" min={-0.75} max={0.75} step={0.01} value={sourceY} onChange={(e) => setSourceY(Number(e.target.value))} className="observatory-slider w-full" />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-xs tabular-nums border-t border-[var(--glass-border)] pt-3">
              <div className="rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Event Horizon rₛ</p><p className="text-white">{formatScientific(rsKm)} km</p></div>
              <div className="rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Photon Sphere</p><p className="text-white">{formatScientific(photonKm)} km</p></div>
              <div className="rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">ISCO (3 rₛ)</p><p className="text-white">{formatScientific(iscoKm)} km</p></div>
              <div className="rounded-lg bg-white/[0.03] p-2.5"><p className="text-[9px] text-[var(--text-muted)]">Einstein Angle θ_E</p><p className="text-[var(--accent-cyan)]">{einsteinArcsec.toFixed(2)}&Prime;</p></div>
            </div>
            <ScaleDisclaimer context="lab" />
          </GlassPanel>
        </div>
      )}
    </div>
  );
}
