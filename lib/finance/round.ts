/**
 * Round to 2 decimal places (currency precision).
 *
 * The `+ Number.EPSILON` nudge corrects classic float drift so that
 * values like 1.005 round to 1.01 instead of 1.00.
 */
export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}
