export type ScaleMode = 'observatory' | 'logarithmic' | 'proportional';

export type GraphicsQuality = 'low' | 'medium' | 'high';

export type PhysicsLabModule = 'orbits' | 'eclipses' | 'tides' | 'lensing';

export type SpecimenTab =
  | 'overview'
  | 'structure'
  | 'motion'
  | 'properties'
  | 'related'
  | 'citations';

export interface OrbitalSandboxBody {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export interface OrbitalTelemetry {
  radiusAU: number;
  speedKmS: number;
  specificEnergy: number;
  angularMomentum: number;
  eccentricity: number;
  orbitType: 'Circular' | 'Elliptical' | 'Parabolic' | 'Hyperbolic';
  periapsisAU: number;
  apoapsisAU: number | null;
}
