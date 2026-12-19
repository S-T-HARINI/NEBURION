import { CONSTANTS } from './constants';

export interface EclipseAnalysis {
  earthMoonDistanceKm: number;
  sunAngularDiameterDeg: number;
  moonAngularDiameterDeg: number;
  umbraLengthKm: number;
  penumbraRadiusAtEarthKm: number;
  eclipseType: 'Total Solar' | 'Annular Solar' | 'Partial Solar' | 'No Eclipse';
  ratioMoonToSun: number;
}

/**
 * Compute Sun–Moon–Earth solar eclipse geometry from Moon distance (km),
 * Earth–Sun distance (AU), and angular offset from syzygy alignment (degrees).
 */
export function analyzeSolarEclipse(
  earthMoonDistanceKm: number = CONSTANTS.EARTH_MOON_DISTANCE_KM,
  sunDistanceAU = 1.0,
  alignmentOffsetDeg = 0.0,
): EclipseAnalysis {
  const sunDistKm = sunDistanceAU * CONSTANTS.AU_KM;
  const rSun = CONSTANTS.SOLAR_RADIUS_KM;
  const rMoon = CONSTANTS.MOON_RADIUS_KM;

  const sunAngularDiameterDeg = (2 * Math.atan(rSun / sunDistKm) * 180) / Math.PI;
  const moonAngularDiameterDeg =
    (2 * Math.atan(rMoon / earthMoonDistanceKm) * 180) / Math.PI;
  const ratioMoonToSun = moonAngularDiameterDeg / sunAngularDiameterDeg;

  // Umbra cone length behind the Moon: L_u = d_SM * R_m / (R_s - R_m)
  const umbraLengthKm = ((sunDistKm - earthMoonDistanceKm) * rMoon) / (rSun - rMoon);

  // Penumbra radius projected at Earth's center distance
  const penumbraRadiusAtEarthKm =
    rMoon + ((rSun + rMoon) / (sunDistKm - earthMoonDistanceKm)) * earthMoonDistanceKm;

  const absOffset = Math.abs(alignmentOffsetDeg);
  const halfSum = 0.5 * (sunAngularDiameterDeg + moonAngularDiameterDeg);
  const halfDiff = 0.5 * Math.abs(moonAngularDiameterDeg - sunAngularDiameterDeg);

  let eclipseType: EclipseAnalysis['eclipseType'] = 'No Eclipse';
  if (absOffset <= halfSum) {
    if (umbraLengthKm >= earthMoonDistanceKm && absOffset <= Math.max(0.05, halfDiff)) {
      eclipseType = 'Total Solar';
    } else if (umbraLengthKm < earthMoonDistanceKm && absOffset <= Math.max(0.05, halfDiff)) {
      eclipseType = 'Annular Solar';
    } else {
      eclipseType = 'Partial Solar';
    }
  }

  return {
    earthMoonDistanceKm,
    sunAngularDiameterDeg,
    moonAngularDiameterDeg,
    umbraLengthKm,
    penumbraRadiusAtEarthKm,
    eclipseType,
    ratioMoonToSun,
  };
}
