import { CONSTANTS } from './constants';

/** Schwarzschild radius r_s = 2 G M / c² in kilometers for a mass given in solar masses. */
export function schwarzschildRadiusKm(massSolar: number): number {
  const M = Math.max(0, massSolar) * CONSTANTS.SOLAR_MASS_KG;
  const rsMeters = (2 * CONSTANTS.G * M) / (CONSTANTS.C * CONSTANTS.C);
  return rsMeters / 1000;
}

/** Photon sphere radius (1.5 r_s) for a non-rotating Schwarzschild black hole (km). */
export function photonSphereRadiusKm(massSolar: number): number {
  return 1.5 * schwarzschildRadiusKm(massSolar);
}

/** Innermost stable circular orbit (ISCO = 3 r_s) for a Schwarzschild black hole (km). */
export function iscoRadiusKm(massSolar: number): number {
  return 3.0 * schwarzschildRadiusKm(massSolar);
}

/**
 * Weak-field gravitational deflection angle α = 4GM / (c² b) in arcseconds.
 * @param massSolar Lens mass in solar masses
 * @param impactParamKm Closest approach impact parameter b in km
 */
export function deflectionAngleArcsec(massSolar: number, impactParamKm: number): number {
  const rsKm = schwarzschildRadiusKm(massSolar);
  const rad = (2 * rsKm) / Math.max(impactParamKm, rsKm * 1.5);
  return rad * (180 / Math.PI) * 3600;
}

/**
 * Einstein ring angular radius θ_E in arcseconds for a point-mass gravitational lens.
 * Distances given in kiloparsecs (kpc).
 */
export function einsteinRadiusArcsec(
  massSolar: number,
  distanceLensKpc: number,
  distanceSourceKpc: number,
): number {
  const dL = Math.max(0.01, distanceLensKpc) * 1000 * CONSTANTS.PARSEC_M;
  const dS = Math.max(distanceLensKpc + 0.01, distanceSourceKpc) * 1000 * CONSTANTS.PARSEC_M;
  const dLS = dS - dL;
  const rsM = schwarzschildRadiusKm(massSolar) * 1000;
  const thetaRad = Math.sqrt((2 * rsM * dLS) / (dL * dS));
  return thetaRad * (180 / Math.PI) * 3600;
}
