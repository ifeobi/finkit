/** Shared shapes for the FinKit finance functions. */

export interface LateInterestInput {
  /** The overdue amount the interest accrues on. */
  principal: number;
  /** Annual interest rate as a percentage, e.g. 12 means 12%/year. */
  annualRatePct: number;
  /** How many days the payment is overdue. */
  daysOverdue: number;
  /** Day-count convention. 365 (actual) or 360 (banker's year). Defaults to 365. */
  dayCountBasis?: 360 | 365;
}

export interface AmortizeInput {
  /** Loan principal. */
  principal: number;
  /** Annual interest rate as a percentage, e.g. 12 means 12%/year. */
  annualRatePct: number;
  /** Number of monthly payments. */
  months: number;
}

export interface AmortizationRow {
  /** 1-based payment number. */
  month: number;
  /** Total payment this month (principal + interest). */
  payment: number;
  /** Portion of the payment that reduces the balance. */
  principal: number;
  /** Portion of the payment that is interest. */
  interest: number;
  /** Remaining balance after this payment. */
  balance: number;
}

export interface AmortizationPlan {
  /** Fixed monthly payment. */
  monthlyPayment: number;
  /** Sum of every payment over the life of the loan. */
  totalPaid: number;
  /** Total interest paid over the life of the loan. */
  totalInterest: number;
  /** The full month-by-month breakdown. */
  schedule: AmortizationRow[];
}

export interface ConvertInput {
  /** Amount to convert, expressed in the `from` currency. */
  amount: number;
  /** Source currency code, e.g. "USD". */
  from: string;
  /** Target currency code, e.g. "EUR". */
  to: string;
  /** Rate table: units of each currency per 1 unit of a common base. */
  rates: Record<string, number>;
}
