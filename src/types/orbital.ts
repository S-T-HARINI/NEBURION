/**
 * J2000.0 Keplerian orbital elements following Standish (1992) / JPL SSD Table 1
 * conventions for heliocentric orbits, and parent-relative elements for moons.
 *
 * Units:
 * - Semi-major axis `a` in AU (heliocentric) or km (planetocentric moon).
 * - Eccentricity `e` dimensionless.
 * - Angles (`i`, `L`, `longPeri`, `longNode`) in degrees.
 * - Secular rates (`*Dot`) in units per Julian century (36525 days) from J2000.0.
 */
export interface KeplerianElements {
  a: number;
  aDot: number;
  e: number;
  eDot: number;
  i: number;
  iDot: number;
  L: number;
  LDot: number;
  longPeri: number;
  longPeriDot: number;
  longNode: number;
  longNodeDot: number;
  epochJD: number;
  orbitalPeriodDays: number;
  rotationPeriodHours: number;
  axialTiltDeg: number;
  parentId?: string;
  isRetrograde?: boolean;
  /** True when `a` is measured in kilometers around a parent planet instead of AU. */
  isPlanetocentric?: boolean;
  /** Optional display radius scaling override for moons in compressed solar system view. */
  displayOrbitRadius?: number;
}

export interface HeliocentricPosition {
  x: number;
  y: number;
  z: number;
  distanceAU: number;
  speedKmS: number;
  trueAnomalyRad: number;
  eccentricAnomalyRad: number;
  meanAnomalyRad: number;
}
