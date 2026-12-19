/** Format large numbers concisely using scientific notation or locale grouping. */
export function formatScientific(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  if (abs === 0) return '0';
  if (abs >= 1e5 || abs < 1e-3) {
    return value.toExponential(decimals).replace('e+', ' × 10^').replace('e', ' × 10^');
  }
  if (abs >= 100) return value.toLocaleString('en-US', { maximumFractionDigits: 1 });
  return value.toFixed(decimals);
}

/** Format stellar lifetimes cleanly across millions, billions, or trillions of years. */
export function formatDurationYears(years: number): string {
  if (years >= 1e12) return `${(years / 1e12).toFixed(2)} trillion yr`;
  if (years >= 1e9) return `${(years / 1e9).toFixed(2)} Gyr`;
  if (years >= 1e6) return `${(years / 1e6).toFixed(1)} Myr`;
  if (years >= 1e3) return `${(years / 1e3).toFixed(1)} kyr`;
  return `${years.toFixed(0)} yr`;
}
