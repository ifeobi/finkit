# FinKit — Build Roadmap

FinKit is a deliberately small finance toolkit used as a vehicle to build up a
**modern production toolchain one layer at a time**. Each step adds a real,
demonstrable capability on top of the last.

| # | Step | What it adds | Status |
|---|------|--------------|--------|
| 1 | Foundation + package managers | pnpm, `lib/finance` pure logic, Next.js app consuming it | ✅ Done |
| 2 | Unit testing | Vitest over the pure finance logic (the base of the testing pyramid) | ⬜ Next |
| 3 | Integration + E2E testing | API route tests + Playwright browser flow | ⬜ |
| 4 | CI — GitHub Actions | Automated gate on every push/PR: typecheck → test → build | ⬜ |
| 5 | CD + Docker | Containerize + automated deploy + preview deployments | ⬜ |
| 6 | Agile in practice | GitHub Issues, a Projects (Kanban) board, milestones, PR review flow | ⬜ |

## Why this shape

`lib/finance` is pure, framework-free logic with zero runtime dependencies.
`app/` is the Next.js UI (and, later, API routes) that consume it. Keeping the
logic separate from the framework means:

- the logic can be unit-tested in complete isolation (Step 2),
- the same functions power the UI **and** the API routes **and** the tests —
  one source of truth,
- it stays simple to deploy while still showing a clean architecture.
