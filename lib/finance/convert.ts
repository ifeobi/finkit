import { round2 } from "./round";
import type { ConvertInput } from "./types";

/**
 * Convert an amount between two currencies using a shared rate table.
 *
 * Rates are expressed as "units per 1 unit of a common base", so the
 * conversion is base-agnostic:
 *
 *   result = amount / rates[from] × rates[to]
 *
 * @example
 * convert({ amount: 100, from: "USD", to: "EUR", rates: { USD: 1, EUR: 0.92 } }) // 92
 */
export function convert(input: ConvertInput): number {
  const { amount, from, to, rates } = input;

  const fromRate = rates[from];
  const toRate = rates[to];

  if (fromRate === undefined) throw new Error(`missing rate for "${from}"`);
  if (toRate === undefined) throw new Error(`missing rate for "${to}"`);
  if (fromRate <= 0 || toRate <= 0) throw new Error("rates must be > 0");

  return round2((amount / fromRate) * toRate);
}
