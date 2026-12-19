/** Fundamental astronomical and physical constants (IAU 2015 / CODATA 2018). */
export const CONSTANTS = {
  /** Newtonian gravitational constant (m³ kg⁻¹ s⁻²). */
  G: 6.6743e-11,
  /** Speed of light in vacuum (m/s). */
  C: 299_792_458,
  /** Astronomical Unit (m, exact IAU 2012 definition). */
  AU_METERS: 149_597_870_700,
  /** Astronomical Unit (km). */
  AU_KM: 149_597_870.7,
  /** Light-year (m). */
  LIGHT_YEAR_M: 9.4607304725808e15,
  /** Parsec (m). */
  PARSEC_M: 3.0856775814913673e16,
  /** Solar mass (kg). */
  SOLAR_MASS_KG: 1.98847e30,
  /** Solar radius (km, IAU 2015 nominal). */
  SOLAR_RADIUS_KM: 695_700,
  /** Solar luminosity (W, IAU 2015 nominal). */
  SOLAR_LUMINOSITY_W: 3.828e26,
  /** Solar effective temperature (K, IAU 2015 nominal). */
  SOLAR_TEMP_K: 5_772,
  /** Standard gravitational parameter of the Sun (AU³ / day²). */
  MU_SUN_AU_DAY: 0.0002959122082855911,
  /** Standard gravitational parameter of the Sun (km³ / s²). */
  MU_SUN_KM_S: 1.32712440018e11,
  /** Earth mass (kg). */
  EARTH_MASS_KG: 5.9722e24,
  /** Earth mean radius (km). */
  EARTH_RADIUS_KM: 6_371,
  /** Moon mean radius (km). */
  MOON_RADIUS_KM: 1_737.4,
  /** Mean Earth–Moon distance (km). */
  EARTH_MOON_DISTANCE_KM: 384_400,
  /** Julian Date of J2000.0 epoch (2000-01-01T12:00:00Z). */
  J2000_JD: 2_451_545.0,
  /** Days per Julian century. */
  DAYS_PER_CENTURY: 36_525.0,
  /** Days per Julian year. */
  DAYS_PER_YEAR: 365.25,
  /** Seconds per day. */
  SECONDS_PER_DAY: 86_400,
} as const;
