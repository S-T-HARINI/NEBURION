import { describe, expect, it } from 'vitest';
import {
  analyzeSolarEclipse,
  analyzeTidalForces,
  circularSpeedAUYr,
  computeOrbitalTelemetry,
  computeStellarEvolution,
  schwarzschildRadiusKm,
  stepOrbitalBody,
} from '@/lib/physics';

describe('Astrophysics & Simulation Models', () => {
  it('Velocity Verlet conserves orbital energy over 1,000 steps', () => {
    let body = { x: 1.0, y: 0.0, vx: 0.0, vy: circularSpeedAUYr(1.0, 1.0) * 1.12 };
    const e0 = computeOrbitalTelemetry(body, 1.0).specificEnergy;
    for (let i = 0; i < 1000; i++) {
      body = stepOrbitalBody(body, 0.002, 1.0);
    }
    const e1 = computeOrbitalTelemetry(body, 1.0).specificEnergy;
    expect(Math.abs((e1 - e0) / e0)).toBeLessThan(0.001);
  });

  it('computes accurate Schwarzschild radii for 1 solar mass and Sgr A*', () => {
    expect(schwarzschildRadiusKm(1)).toBeCloseTo(2.953, 2);
    const sgrA = schwarzschildRadiusKm(4.297e6);
    expect(sgrA).toBeGreaterThan(1.25e7);
    expect(sgrA).toBeLessThan(1.30e7);
  });

  it('distinguishes total vs annular solar eclipses across Moon distance', () => {
    const perigee = analyzeSolarEclipse(360000, 1.0, 0);
    const apogee = analyzeSolarEclipse(405000, 1.0, 0);
    expect(perigee.eclipseType).toBe('Total Solar');
    expect(apogee.eclipseType).toBe('Annular Solar');
  });

  it('computes fluid Roche ratio near 2.44 for equal densities', () => {
    const tides = analyzeTidalForces({
      primaryMassKg: 5.683e26,
      primaryRadiusKm: 58232,
      primaryDensityKgM3: 1000,
      satelliteRadiusKm: 500,
      satelliteDensityKgM3: 1000,
      orbitalDistanceKm: 120000,
    });
    expect(tides.fluidRocheRatio).toBeCloseTo(2.44, 2);
    expect(tides.status).toBe('Disrupted (Inside Fluid Roche)');
  });

  it('scales stellar evolution lifetimes and remnants correctly with mass', () => {
    const sunModel = computeStellarEvolution(1.0);
    const massive = computeStellarEvolution(28.0);
    expect(sunModel.remnant).toBe('White Dwarf');
    expect(massive.remnant).toBe('Black Hole');
    expect(massive.mainSequenceLifetimeYears).toBeLessThan(sunModel.mainSequenceLifetimeYears);
  });
});
