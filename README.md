# FinKit

A small, well-tested **finance toolkit** — late-payment interest, loan
amortization, and FX conversion — built to demonstrate a modern, production-grade
TypeScript toolchain end to end.

> This repo is built up in layers. See [`ROADMAP.md`](./ROADMAP.md) for the full
> arc: foundation → testing → CI → CD/Docker → agile workflow.

## Structure

```
finkit/
├── app/                 Next.js (App Router) — UI now, API routes later
│   ├── page.tsx         home page, consumes lib/finance
│   ├── layout.tsx
│   └── globals.css
└── lib/
    └── finance/         pure, dependency-free finance logic
        ├── lateInterest.ts
        ├── amortize.ts
        ├── convert.ts
        └── index.ts     barrel export
```

`lib/finance` is framework-free and deterministic, so it can be unit-tested in
complete isolation. `app/` imports it through the `@/*` path alias:

```ts
import { amortize, convert, lateInterest } from "@/lib/finance";
```

## Why pnpm

A package manager resolves dependencies, installs them, and runs scripts. They
differ mainly in *how* they store `node_modules`:

| Manager | How it stores deps | Notes |
|--------|--------------------|-------|
| **npm** | Flat, copied per project | Default, simple, disk-heavy |
| **yarn** | Classic (v1) ≈ npm; Berry (PnP) | v1 is legacy; Berry is niche |
| **pnpm** | One global store, symlinked in | Fast, disk-efficient, **strict** (no phantom deps) |
| **bun** | All-in-one (PM + runtime + bundler + test) | Very fast, still maturing |

This project uses **pnpm**, provisioned through Node's built-in **corepack** so
the version is pinned in `package.json` (`packageManager`) and reproducible.

## Getting started

```bash
corepack enable      # makes the pinned pnpm available
pnpm install         # install dependencies
pnpm dev             # http://localhost:3000
pnpm typecheck       # tsc --noEmit
pnpm build           # production build
```

Requires Node ≥ 20.

## What this repo demonstrates

- **pnpm** via corepack with a pinned `packageManager` version
- Clean separation of **pure logic** (`lib/finance`) from the **framework layer**
- Strict TypeScript (`noUncheckedIndexedAccess`, `verbatimModuleSyntax`)
- *(incoming)* unit + integration + E2E tests, GitHub Actions CI, Docker, and an
  agile board — each added as its own step

## License

MIT
