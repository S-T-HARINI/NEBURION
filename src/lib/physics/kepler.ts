import type { HeliocentricPosition, KeplerianElements } from '@/types/orbital';
import { CONSTANTS } from './constants';
import { julianCenturiesSinceJ2000 } from './julian';

const DEG_TO_RAD = Math.PI / 180;

/** Wrap an angle in degrees into [-180, 180). */
export function normalizeDeg180(deg: number): number {
  let a = ((deg + 180) % 360 + 360) % 360 - 180;
  if (a === -180) a = 180;
  return a;
}

/**
 * Solve Kepler's equation M = E - e * sin(E) for eccentric anomaly E (radians)
 * using damped Newton-Raphson iteration. Handles eccentricities up to e < 1.
 */
export function solveKeplerEquation(
  meanAnomalyRad: number,
  eccentricity: number,
  tolerance = 1e-8,
  maxIterations = 40,
): number {
  // Normalize M to [-pi, pi] for faster, safer convergence
  const M = Math.atan2(Math.sin(meanAnomalyRad), Math.cos(meanAnomalyRad));
  const e = Math.min(Math.max(eccentricity, 0), 0.9999);

  // Initial guess: E = M for low e, pi for high e
  let E = e < 0.8 ? M + e * Math.sin(M) : Math.PI;

  for (let iter = 0; iter < maxIterations; iter++) {
    const f = E - e * Math.sin(E) - M;
    const fPrime = 1 - e * Math.cos(E);
    const delta = f / fPrime;
    E -= delta;
    if (Math.abs(delta) < tolerance) {
      return E;
    }
  }
  return E;
}

/**
 * Compute heliocentric J2000 ecliptic coordinates (AU) and vis-viva orbital speed (km/s)
 * from Standish (1992) / JPL SSD Keplerian elements at Julian Date `jd`.
 */
export function computeHeliocentricPositionAU(
  elements: KeplerianElements,
  jd: number,
): HeliocentricPosition {
  const T = julianCenturiesSinceJ2000(jd);

  const a = elements.a + elements.aDot * T;
  const e = Math.min(Math.max(elements.e + elements.eDot * T, 0), 0.995);
  const incRad = (elements.i + elements.iDot * T) * DEG_TO_RAD;
  const L = elements.L + elements.LDot * T;
  const longPeri = elements.longPeri + elements.longPeriDot * T;
  const longNode = elements.longNode + elements.longNodeDot * T;

  // Argument of perihelion (ω) and mean anomaly (M)
  const omegaRad = (longPeri - longNode) * DEG_TO_RAD;
  const nodeRad = longNode * DEG_TO_RAD;
  const meanAnomalyRad = normalizeDeg180(L - longPeri) * DEG_TO_RAD;

  // Solve Kepler's equation for eccentric anomaly E
  const eccentricAnomalyRad = solveKeplerEquation(meanAnomalyRad, e);

  // Perifocal (orbital plane) coordinates (AU)
  const xPrime = a * (Math.cos(eccentricAnomalyRad) - e);
  const yPrime = a * Math.sqrt(1 - e * e) * Math.sin(eccentricAnomalyRad);

  const distanceAU = Math.hypot(xPrime, yPrime);
  const trueAnomalyRad = Math.atan2(yPrime, xPrime);

  // Rotate from perifocal frame to J2000 heliocentric ecliptic frame
  const cosO = Math.cos(nodeRad);
  const sinO = Math.sin(nodeRad);
  const cosW = Math.cos(omegaRad);
  const sinW = Math.sin(omegaRad);
  const cosI = Math.cos(incRad);
  const sinI = Math.sin(incRad);

  const x =
    (cosW * cosO - sinW * sinO * cosI) * xPrime +
    (-sinW * cosO - cosW * sinO * cosI) * yPrime;
  const y =
    (cosW * sinO + sinW * cosO * cosI) * xPrime +
    (-sinW * sinO + cosW * cosO * cosI) * yPrime;
  const z = sinW * sinI * xPrime + cosW * sinI * yPrime;

  // Vis-viva equation: v = sqrt(mu_sun * (2/r - 1/a))
  const rKm = distanceAU * CONSTANTS.AU_KM;
  const aKm = a * CONSTANTS.AU_KM;
  const speedKmS = Math.sqrt(Math.max(0, CONSTANTS.MU_SUN_KM_S * (2 / rKm - 1 / aKm)));

  return {
    x,
    y,
    z,
    distanceAU,
    speedKmS,
    trueAnomalyRad,
    eccentricAnomalyRad,
    meanAnomalyRad,
  };
}

/** Sample a closed elliptical orbit path in J2000 ecliptic AU coordinates. */
export function sampleOrbitPathAU(
  elements: KeplerianElements,
  jd: number,
  segments = 160,
): Array<[number, number, number]> {
  const T = julianCenturiesSinceJ2000(jd);
  const a = elements.a + elements.aDot * T;
  const e = Math.min(Math.max(elements.e + elements.eDot * T, 0), 0.995);
  const incRad = (elements.i + elements.iDot * T) * DEG_TO_RAD;
  const longPeri = elements.longPeri + elements.longPeriDot * T;
  const longNode = elements.longNode + elements.longNodeDot * T;

  const omegaRad = (longPeri - longNode) * DEG_TO_RAD;
  const nodeRad = longNode * DEG_TO_RAD;
  const cosO = Math.cos(nodeRad);
  const sinO = Math.sin(nodeRad);
  const cosW = Math.cos(omegaRad);
  const sinW = Math.sin(omegaRad);
  const cosI = Math.cos(incRad);
  const sinI = Math.sin(incRad);
  const b = a * Math.sqrt(1 - e * e);

  const points: Array<[number, number, number]> = [];
  for (let s = 0; s <= segments; s++) {
    const E = (s / segments) * Math.PI * 2;
    const xPrime = a * (Math.cos(E) - e);
    const yPrime = b * Math.sin(E);

    const x =
      (cosW * cosO - sinW * sinO * cosI) * xPrime +
      (-sinW * cosO - cosW * sinO * cosI) * yPrime;
    const y =
      (cosW * sinO + sinW * cosO * cosI) * xPrime +
      (-sinW * sinO + cosW * cosO * cosI) * yPrime;
    const z = sinW * sinI * xPrime + cosW * sinI * yPrime;
    points.push([x, y, z]);
  }
  return points;
}

/**
 * Convert ecliptic (X, Y, Z) in AU to Three.js Y-up scene coordinates (x, y, z)
 * using the selected distance compression mapping function.
 */
export function eclipticToSceneVector(
  posAU: { x: number; y: number; z: number },
  mapDistanceAUFn: (au: number) => number,
): [number, number, number] {
  const r = Math.hypot(posAU.x, posAU.y, posAU.z);
  if (r < 1e-9) return [0, 0, 0];
  const mappedR = mapDistanceAUFn(r);
  const factor = mappedR / r;
  return [posAU.x * factor, posAU.z * factor, -posAU.y * factor];
}
