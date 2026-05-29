import { round2 } from "./round";
import type { AmortizationPlan, AmortizationRow, AmortizeInput } from "./types";

/**
 * Build a fixed-payment loan amortization schedule.
 *
 * Monthly payment uses the standard annuity formula:
 *
 *   P = principal × r / (1 − (1 + r)^−n)
 *
 * where r = monthly rate and n = number of months. When the rate is 0
 * the payment is simply principal / months.
 *
 * @example
 * amortize({ principal: 10_000, annualRatePct: 12, months: 12 }).monthlyPayment // 888.49
 */
export function amortize(input: AmortizeInput): AmortizationPlan {
  const { principal, annualRatePct, months } = input;

  if (principal <= 0) throw new Error("principal must be > 0");
  if (annualRatePct < 0) throw new Error("annualRatePct must be >= 0");
  if (!Number.isInteger(months) || months <= 0) {
    throw new Error("months must be a positive integer");
  }

  const monthlyRate = annualRatePct / 100 / 12;
  const rawPayment =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));

  const monthlyPayment = round2(rawPayment);

  const schedule: AmortizationRow[] = [];
  let balance = principal;
  let totalPaid = 0;
  let totalInterest = 0;

  for (let month = 1; month <= months; month++) {
    const interest = round2(balance * monthlyRate);

    // On the final row, pay off whatever is left so the balance lands on 0
    // instead of leaving a few cents of rounding drift.
    const isLast = month === months;
    const principalPaid = isLast ? balance : round2(monthlyPayment - interest);
    const payment = round2(principalPaid + interest);

    balance = round2(balance - principalPaid);
    totalPaid = round2(totalPaid + payment);
    totalInterest = round2(totalInterest + interest);

    schedule.push({ month, payment, principal: principalPaid, interest, balance });
  }

  return { monthlyPayment, totalPaid, totalInterest, schedule };
}
