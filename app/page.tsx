import { amortize, convert, lateInterest } from "@/lib/finance";

export default function Home() {
  // These three calls run at build/request time using the SAME logic
  // module the tests (Step 2) and API routes (later) will use.
  const interest = lateInterest({
    principal: 10_000,
    annualRatePct: 12,
    daysOverdue: 30,
  });

  const plan = amortize({ principal: 10_000, annualRatePct: 12, months: 12 });

  const eur = convert({
    amount: 10_000,
    from: "USD",
    to: "EUR",
    rates: { USD: 1, EUR: 0.92, NGN: 1600 },
  });

  return (
    <main className="wrap">
      <header className="head">
        <h1>FinKit</h1>
        <p className="sub">
          A small, well-tested finance toolkit. The math lives in{" "}
          <code>lib/finance</code> — pure, dependency-free functions the UI, the
          API, and the tests all share.
        </p>
      </header>

      <section className="grid">
        <Card
          title="Late-payment interest"
          value={usd(interest)}
          note="$10,000 · 12%/yr · 30 days overdue"
        />
        <Card
          title="Monthly payment"
          value={usd(plan.monthlyPayment)}
          note={`$10,000 · 12%/yr · 12 months · ${usd(
            plan.totalInterest,
          )} total interest`}
        />
        <Card
          title="FX conversion"
          value={eur.toLocaleString("en-US", {
            style: "currency",
            currency: "EUR",
          })}
          note="$10,000 → EUR @ 0.92"
        />
      </section>

      <footer className="foot">
        Step 1 of 6 — foundation &amp; package managers. Tests, CI, Docker, and
        an agile workflow are layered on next.
      </footer>
    </main>
  );
}

function Card({
  title,
  value,
  note,
}: {
  title: string;
  value: string;
  note: string;
}) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p className="value">{value}</p>
      <p className="note">{note}</p>
    </div>
  );
}

function usd(n: number): string {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}
