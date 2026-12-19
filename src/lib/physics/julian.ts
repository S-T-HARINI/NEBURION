import { CONSTANTS } from './constants';

/** Convert a JavaScript Date (UTC) to Julian Date (JD). */
export function dateToJulianDate(date: Date): number {
  return date.getTime() / (CONSTANTS.SECONDS_PER_DAY * 1000) + 2_440_587.5;
}

/** Convert a Julian Date (JD) back to a JavaScript Date (UTC). */
export function julianDateToDate(jd: number): Date {
  return new Date((jd - 2_440_587.5) * CONSTANTS.SECONDS_PER_DAY * 1000);
}

/** Julian centuries elapsed since J2000.0 (2000-01-01T12:00:00Z). */
export function julianCenturiesSinceJ2000(jd: number): number {
  return (jd - CONSTANTS.J2000_JD) / CONSTANTS.DAYS_PER_CENTURY;
}

/** Format a Julian Date as a clean ISO date string (YYYY-MM-DD). */
export function formatDateISO(jd: number): string {
  const d = julianDateToDate(jd);
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Format a Julian Date for observatory display (e.g. "19 Dec 2026"). */
export function formatDisplayDate(jd: number): string {
  const d = julianDateToDate(jd);
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
