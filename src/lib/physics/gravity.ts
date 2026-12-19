import type { OrbitalSandboxBody, OrbitalTelemetry } from '@/types/simulation';
import { CONSTANTS } from './constants';

/**
 * Gravitational parameter μ in normalized AU³ / yr² where G * M_sun = 4π² AU³ / yr².
 * For a central mass of `massSolar` solar masses: μ = 4π² * massSolar.
 */
export function muNormalized(massSolar: number): number {
  return 4 * Math.PI * Math.PI * Math.max(0.05, massSolar);
}

/**
 * Advance a 2D test particle around a central mass using the symplectic
 * Velocity Verlet integrator, which conserves orbital energy accurately over long runs.
 * Units: x, y in AU; vx, vy in AU/yr; dt in yr.
 */
export function stepOrbitalBody(
  body: OrbitalSandboxBody,
  dtYears: number,
  massSolar = 1,
): OrbitalSandboxBody {
  const mu = muNormalized(massSolar);
  const softeningSq = 1e-4;

  const r1Sq = body.x * body.x + body.y * body.y + softeningSq;
  const r1Inv3 = 1 / Math.pow(r1Sq, 1.5);
  const ax1 = -mu * body.x * r1Inv3;
  const ay1 = -mu * body.y * r1Inv3;

  const nx = body.x + body.vx * dtYears + 0.5 * ax1 * dtYears * dtYears;
  const ny = body.y + body.vy * dtYears + 0.5 * ay1 * dtYears * dtYears;

  const r2Sq = nx * nx + ny * ny + softeningSq;
  const r2Inv3 = 1 / Math.pow(r2Sq, 1.5);
  const ax2 = -mu * nx * r2Inv3;
  const ay2 = -mu * ny * r2Inv3;

  const nvx = body.vx + 0.5 * (ax1 + ax2) * dtYears;
  const nvy = body.vy + 0.5 * (ay1 + ay2) * dtYears;

  return { x: nx, y: ny, vx: nvx, vy: nvy };
}

/** Compute instantaneous orbital telemetry for a 2D body orbiting a central star. */
export function computeOrbitalTelemetry(
  body: OrbitalSandboxBody,
  massSolar = 1,
): OrbitalTelemetry {
  const mu = muNormalized(massSolar);
  const r = Math.hypot(body.x, body.y);
  const vSq = body.vx * body.vx + body.vy * body.vy;
  const speedAUYr = Math.sqrt(vSq);
  // 1 AU/yr ≈ 4.74047 km/s
  const speedKmS = speedAUYr * (CONSTANTS.AU_KM / (CONSTANTS.DAYS_PER_YEAR * CONSTANTS.SECONDS_PER_DAY));

  const specificEnergy = 0.5 * vSq - mu / Math.max(r, 1e-6);
  const angularMomentum = Math.abs(body.x * body.vy - body.y * body.vx);

  // Eccentricity vector magnitude: e = sqrt(1 + 2 * ε * h² / μ²)
  const disc = Math.max(0, 1 + (2 * specificEnergy * angularMomentum * angularMomentum) / (mu * mu));
  const eccentricity = Math.sqrt(disc);

  let orbitType: OrbitalTelemetry['orbitType'] = 'Elliptical';
  if (eccentricity < 0.02) orbitType = 'Circular';
  else if (Math.abs(eccentricity - 1) < 0.02) orbitType = 'Parabolic';
  else if (eccentricity > 1.02) orbitType = 'Hyperbolic';

  const periapsisAU = (angularMomentum * angularMomentum) / (mu * (1 + eccentricity));
  const apoapsisAU =
    eccentricity < 0.995
      ? (angularMomentum * angularMomentum) / (mu * (1 - eccentricity))
      : null;

  return {
    radiusAU: r,
    speedKmS,
    specificEnergy,
    angularMomentum,
    eccentricity,
    orbitType,
    periapsisAU,
    apoapsisAU,
  };
}

/** Circular orbital velocity in AU/yr for radius rAU around massSolar. */
export function circularSpeedAUYr(rAU: number, massSolar = 1): number {
  return Math.sqrt(muNormalized(massSolar) / Math.max(rAU, 0.05));
}
