export type StellarRemnant =
  | 'Red Dwarf (Trillion-Year Main Sequence)'
  | 'White Dwarf'
  | 'Neutron Star'
  | 'Black Hole';

export interface HRPoint {
  stage: string;
  ageFraction: number;
  logTeff: number;
  logL: number;
  tempK: number;
  luminositySolar: number;
  radiusSolar: number;
  color: string;
  description: string;
}

export interface StellarEvolutionModel {
  initialMassSolar: number;
  spectralClass: string;
  zamsTempK: number;
  zamsLuminositySolar: number;
  zamsRadiusSolar: number;
  mainSequenceLifetimeYears: number;
  remnant: StellarRemnant;
  track: HRPoint[];
}

function tempToColor(tempK: number): string {
  if (tempK >= 25000) return '#93c5fd';
  if (tempK >= 10000) return '#bfdbfe';
  if (tempK >= 7500) return '#f1f5f9';
  if (tempK >= 5800) return '#fef3c7';
  if (tempK >= 4800) return '#fde68a';
  if (tempK >= 3800) return '#fdba74';
  return '#f97316';
}

function classifyZAMS(mass: number): string {
  if (mass >= 16) return 'O-type';
  if (mass >= 2.1) return 'B-type';
  if (mass >= 1.5) return 'A-type';
  if (mass >= 1.05) return 'F-type';
  if (mass >= 0.8) return 'G-type';
  if (mass >= 0.45) return 'K-type';
  return 'M-type';
}

/**
 * Piecewise mass–luminosity and mass–radius relations producing an educational,
 * physically grounded evolutionary track on the Hertzsprung–Russell diagram.
 */
export function computeStellarEvolution(initialMassSolar: number): StellarEvolutionModel {
  const M = Math.min(40, Math.max(0.1, initialMassSolar));

  // Piecewise mass-luminosity relation (approximate empirical scaling)
  let L: number;
  if (M < 0.43) L = 0.23 * Math.pow(M, 2.3);
  else if (M < 2.0) L = Math.pow(M, 4.0);
  else if (M < 20.0) L = 1.4 * Math.pow(M, 3.5);
  else L = 32000 * M;

  // Approximate ZAMS radius (R/R_sun)
  const R = M < 1 ? Math.pow(M, 0.8) : Math.pow(M, 0.57);

  // Stefan–Boltzmann relation: T_eff = T_sun * (L / R²)^(1/4)
  const T = 5772 * Math.pow(L / (R * R), 0.25);

  // Main-sequence lifetime: τ_MS ≈ 10^10 * M / L years
  const mainSequenceLifetimeYears = Math.min(1.2e13, 1e10 * (M / L));

  let remnant: StellarRemnant = 'White Dwarf';
  if (M < 0.45) remnant = 'Red Dwarf (Trillion-Year Main Sequence)';
  else if (M >= 20) remnant = 'Black Hole';
  else if (M >= 8) remnant = 'Neutron Star';

  const makePoint = (
    stage: string,
    ageFraction: number,
    tempK: number,
    lum: number,
    radiusSolar: number,
    description: string,
  ): HRPoint => ({
    stage,
    ageFraction,
    tempK,
    luminositySolar: lum,
    radiusSolar,
    logTeff: Number(Math.log10(Math.max(1000, tempK)).toFixed(3)),
    logL: Number(Math.log10(Math.max(1e-4, lum)).toFixed(3)),
    color: tempToColor(tempK),
    description,
  });

  const track: HRPoint[] = [
    makePoint(
      'Protostar / Molecular Cloud Collapse',
      0.0,
      Math.max(2800, T * 0.55),
      L * 2.2,
      R * 4.5,
      'Gravitational collapse heats the core until hydrogen fusion ignites.',
    ),
    makePoint(
      'Main Sequence (ZAMS)',
      0.28,
      T,
      L,
      R,
      'Hydrostatic equilibrium sustained by stable core hydrogen fusion.',
    ),
    makePoint(
      'Late Main Sequence (Subgiant)',
      0.62,
      T * 0.9,
      L * 1.65,
      R * 1.6,
      'Core hydrogen depletes; shell burning expands and slightly cools outer layers.',
    ),
  ];

  if (M < 0.45) {
    track.push(
      makePoint(
        'Ultra-Long-Lived Red Dwarf',
        1.0,
        T * 1.08,
        L * 1.4,
        R * 0.92,
        'Fully convective interior fuses nearly all hydrogen over trillions of years before fading slowly.',
      ),
    );
  } else if (M < 8) {
    track.push(
      makePoint(
        'Red Giant Branch',
        0.78,
        Math.max(3300, T * 0.62),
        L * 85,
        R * 32,
        'Outer envelope swells dramatically while core contracts toward helium ignition.',
      ),
      makePoint(
        'Planetary Nebula Ejection',
        0.9,
        18000,
        L * 140,
        R * 2.2,
        'Thermal pulses shed ionized shells into space, illuminating a glowing planetary nebula.',
      ),
      makePoint(
        'White Dwarf Cooling Track',
        1.0,
        28000,
        Math.max(0.01, L * 0.04),
        0.012,
        'Degenerate carbon–oxygen remnant roughly Earth-sized, radiating leftover thermal energy.',
      ),
    );
  } else {
    track.push(
      makePoint(
        'Red / Blue Supergiant',
        0.78,
        Math.max(3500, T * 0.35),
        L * 18,
        R * 85,
        'Successive fusion shells build carbon, oxygen, neon, silicon, and finally an iron core.',
      ),
      makePoint(
        'Core-Collapse Supernova',
        0.92,
        35000,
        L * 2200,
        R * 120,
        'Iron core collapses in milliseconds, triggering a shockwave forging elements heavier than iron.',
      ),
      makePoint(
        M >= 20 ? 'Stellar-Mass Black Hole' : 'Neutron Star / Pulsar',
        1.0,
        M >= 20 ? 15000 : 120000,
        M >= 20 ? 0.001 : 0.15,
        M >= 20 ? 0.0005 : 0.00002,
        M >= 20
          ? 'Core exceeds the Tolman–Oppenheimer–Volkoff limit and collapses inside an event horizon.'
          : 'Neutron degeneracy pressure halts collapse into a city-sized spinning magnetosphere.',
      ),
    );
  }

  return {
    initialMassSolar: M,
    spectralClass: classifyZAMS(M),
    zamsTempK: T,
    zamsLuminositySolar: L,
    zamsRadiusSolar: R,
    mainSequenceLifetimeYears,
    remnant,
    track,
  };
}
