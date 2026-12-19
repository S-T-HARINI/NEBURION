import { describe, expect, it } from 'vitest';
import { OBJECT_BY_ID } from '@/data';
import {
  computeHeliocentricPositionAU,
  dateToJulianDate,
  julianDateToDate,
  solveKeplerEquation,
} from '@/lib/physics';

describe('Julian Date & Keplerian Orbital Mechanics', () => {
  it('computes exact J2000.0 epoch Julian Date', () => {
    const j2000 = new Date('2000-01-01T12:00:00Z');
    const jd = dateToJulianDate(j2000);
    expect(jd).toBeCloseTo(2451545.0, 5);
    expect(julianDateToDate(jd).toISOString()).toBe('2000-01-01T12:00:00.000Z');
  });

  it('converges Kepler solver across low and high eccentricities', () => {
    const testCases = [
      { M: 0.4, e: 0.0167 },
      { M: 1.8, e: 0.2056 },
      { M: -2.1, e: 0.641 },
      { M: 0.7, e: 0.967 },
    ];
    for (const { M, e } of testCases) {
      const E = solveKeplerEquation(M, e);
      const residual = Math.abs(E - e * Math.sin(E) - M);
      expect(residual).toBeLessThan(1e-7);
    }
  });

  it('places Earth near 1.00 AU moving near 29.8 km/s', () => {
    const earth = OBJECT_BY_ID['earth'];
    expect(earth.orbitalElements).toBeDefined();
    const pos = computeHeliocentricPositionAU(earth.orbitalElements!, 2451545.0);
    expect(pos.distanceAU).toBeGreaterThan(0.98);
    expect(pos.distanceAU).toBeLessThan(1.02);
    expect(pos.speedKmS).toBeGreaterThan(29.0);
    expect(pos.speedKmS).toBeLessThan(30.6);
  });

  it('places Mars and Jupiter inside valid perihelion-aphelion bounds', () => {
    const mars = OBJECT_BY_ID['mars'].orbitalElements!;
    const jupiter = OBJECT_BY_ID['jupiter'].orbitalElements!;
    const pMars = computeHeliocentricPositionAU(mars, 2461000);
    const pJup = computeHeliocentricPositionAU(jupiter, 2461000);
    expect(pMars.distanceAU).toBeGreaterThan(1.37);
    expect(pMars.distanceAU).toBeLessThan(1.68);
    expect(pJup.distanceAU).toBeGreaterThan(4.9);
    expect(pJup.distanceAU).toBeLessThan(5.5);
  });
});
