/**
 * FinKit finance logic — pure, framework-free, dependency-free.
 *
 * Every export here is a deterministic function with no side effects,
 * which is exactly what makes them trivial to unit-test (Step 2).
 */
export { lateInterest } from "./lateInterest";
export { amortize } from "./amortize";
export { convert } from "./convert";
export { round2 } from "./round";

export type {
  LateInterestInput,
  AmortizeInput,
  AmortizationRow,
  AmortizationPlan,
  ConvertInput,
} from "./types";
