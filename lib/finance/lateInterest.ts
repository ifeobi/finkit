import { round2 } from "./round";
import type { LateInterestInput } from "./types";

/**
 * Simple interest accrued on an overdue balance.
 *
 *   interest = principal × (annualRate) × (daysOverdue / dayCountBasis)
 *
 * This mirrors the late-payment interest model used in real receivables
 * recovery — interest accrues per day the invoice is unpaid.
 *
 * @example
 * lateInterest({ principal: 10_000, annualRatePct: 12, daysOverdue: 30 }) // 98.63
 */
export function lateInterest(input: LateInterestInput): number {
  const { principal, annualRatePct, daysOverdue, dayCountBasis = 365 } = input;

  if (principal < 0) throw new Error("principal must be >= 0");
  if (annualRatePct < 0) throw new Error("annualRatePct must be >= 0");
  if (daysOverdue < 0) throw new Error("daysOverdue must be >= 0");

  const interest = principal * (annualRatePct / 100) * (daysOverdue / dayCountBasis);
  return round2(interest);
}
