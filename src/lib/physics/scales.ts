import type { CelestialCategory } from '@/types/celestial';
import type { ScaleMode } from '@/types/simulation';

/**
 * Map heliocentric distance in AU into Three.js scene units.
 *
 * - `observatory`: Power-law compression (10 + 18 * AU^0.42) keeping inner and outer planets clear.
 * - `logarithmic`: Logarithmic scaling (8 + 26 * ln(1 + 2.2 * AU)) for wide dynamic range.
 * - `proportional`: Linear relative orbital distance (22 scene units per AU).
 */
export function mapDistanceAU(au: number, mode: ScaleMode = 'observatory'): number {
  const d = Math.max(0, au);
  if (d === 0) return 0;

  switch (mode) {
    case 'logarithmic':
      return 8 + 26 * Math.log(1 + 2.2 * d);
    case 'proportional':
      return 22 * d;
    case 'observatory':
    default:
      return 10 + 18 * Math.pow(d, 0.42);
  }
}

/**
 * Map physical radius (km) to display sphere radius in scene units.
 * Radii are intentionally non-linearly inflated compared to orbital spans
 * so planets remain selectable and visually legible in 3D space.
 */
export function mapBodyRadius(
  radiusKm: number | undefined,
  category: CelestialCategory,
  mode: ScaleMode = 'observatory',
): number {
  if (category === 'star') {
    return mode === 'proportional' ? 3.2 : 4.2;
  }
  if (!radiusKm || radiusKm <= 0) {
    return 0.35;
  }
  const base = Math.pow(radiusKm / 6371, 0.42) * 0.85;
  if (mode === 'proportional') {
    return Math.max(0.28, Math.min(2.4, base * 0.72));
  }
  return Math.max(0.24, Math.min(3.1, base));
}

export function getScaleModeLabel(mode: ScaleMode): string {
  switch (mode) {
    case 'logarithmic':
      return 'Logarithmic';
    case 'proportional':
      return 'Proportional Orbits';
    case 'observatory':
    default:
      return 'Observatory (Compressed)';
  }
}
