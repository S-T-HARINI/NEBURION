import { CONSTANTS } from './constants';

export interface TidalAnalysis {
  rigidRocheLimitKm: number;
  fluidRocheLimitKm: number;
  rigidRocheRatio: number;
  fluidRocheRatio: number;
  differentialAccelMS2: number;
  status: 'Intact (Safe)' | 'Severe Tidal Stress' | 'Disrupted (Inside Fluid Roche)';
}

/**
 * Compute classical rigid and fluid Roche limits plus differential tidal acceleration.
 *
 * Rigid Roche: d_R = R_M * (2 * ρ_M / ρ_m)^(1/3)
 * Fluid Roche: d_R ≈ 2.44 * R_M * (ρ_M / ρ_m)^(1/3)
 * Tidal accel: a_t = 2 * G * M_primary * r_satellite / d³
 */
export function analyzeTidalForces(params: {
  primaryMassKg: number;
  primaryRadiusKm: number;
  primaryDensityKgM3: number;
  satelliteRadiusKm: number;
  satelliteDensityKgM3: number;
  orbitalDistanceKm: number;
}): TidalAnalysis {
  const {
    primaryMassKg,
    primaryRadiusKm,
    primaryDensityKgM3,
    satelliteRadiusKm,
    satelliteDensityKgM3,
    orbitalDistanceKm,
  } = params;

  const densityRatio = primaryDensityKgM3 / Math.max(satelliteDensityKgM3, 1);
  const rigidRocheLimitKm = primaryRadiusKm * Math.cbrt(2 * densityRatio);
  const fluidRocheLimitKm = 2.44 * primaryRadiusKm * Math.cbrt(densityRatio);

  const dM = Math.max(orbitalDistanceKm * 1000, primaryRadiusKm * 1000);
  const rSatM = satelliteRadiusKm * 1000;
  const differentialAccelMS2 = (2 * CONSTANTS.G * primaryMassKg * rSatM) / Math.pow(dM, 3);

  let status: TidalAnalysis['status'] = 'Intact (Safe)';
  if (orbitalDistanceKm <= fluidRocheLimitKm) {
    status = 'Disrupted (Inside Fluid Roche)';
  } else if (orbitalDistanceKm <= fluidRocheLimitKm * 1.35) {
    status = 'Severe Tidal Stress';
  }

  return {
    rigidRocheLimitKm,
    fluidRocheLimitKm,
    rigidRocheRatio: rigidRocheLimitKm / primaryRadiusKm,
    fluidRocheRatio: fluidRocheLimitKm / primaryRadiusKm,
    differentialAccelMS2,
    status,
  };
}
