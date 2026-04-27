# 2026-04-27 #01 — Monorepo scaffold

> Devlog entry. See [docs/PLAN.md](../PLAN.md) §2.4 for the convention.

## Goal

Phase 1, sub-tasks 1–8: stand up the pnpm monorepo, shared tooling (TS strict, ESLint flat config, Prettier, Husky + commitlint, lint-staged), local Postgres `docker-compose.yml`, GitHub Actions CI + Railway deploy workflow, PR template, CODEOWNERS, devlog automation, and the Phase 1 placeholder web slice + api `/health` endpoint. Establishes the foundation every later phase will hang off.

## Changes

- **Root config**
  - [package.json](../../package.json) — workspace root, pnpm 10.33.2, `type: module`, all root scripts (`dev`, `build`, `lint`, `typecheck`, `test`, `test:e2e`, `migrate`, `seed`, `devlog:new`, `devlog:index`), `lint-staged`, `pnpm.onlyBuiltDependencies` for esbuild.
  - [pnpm-workspace.yaml](../../pnpm-workspace.yaml) — `apps/*`, `packages/*`.
  - [tsconfig.base.json](../../tsconfig.base.json) — strict TS with `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `verbatimModuleSyntax`.
  - [tsconfig.json](../../tsconfig.json) — root tsconfig wired for the `scripts/` folder.
  - [eslint.config.js](../../eslint.config.js) — flat config with TS plugin, Prettier, node + browser globals, scripts/api scoped overrides.
  - [.prettierrc.json](../../.prettierrc.json), [.prettierignore](../../.prettierignore), [.editorconfig](../../.editorconfig), [.gitignore](../../.gitignore), [.nvmrc](../../.nvmrc).
  - [commitlint.config.js](../../commitlint.config.js) — Conventional Commits.
  - [vitest.config.ts](../../vitest.config.ts) — Vitest workspace config; excludes `**/e2e/**` so Playwright specs don't bleed in.
- **Husky hooks** (v9, no `_/husky.sh` shim) in [.husky/](../../.husky/) — `pre-commit` runs lint-staged + regenerates devlog index; `commit-msg` runs commitlint.
- **Local infra** — [docker-compose.yml](../../docker-compose.yml) (Postgres 16) + [.env.example](../../.env.example).
- **Workspaces** (Phase 1 stubs)
  - [packages/shared](../../packages/shared/) — placeholder `PHASE` const; Zod schemas land in P2.
  - [packages/db](../../packages/db/) — placeholder + `migrate`/`seed` script stubs that echo "lands in P2" so CI doesn't break.
  - [apps/api/src/index.ts](../../apps/api/src/index.ts) — Express `GET /health` returning `{ status, phase, service }`.
  - [apps/web/src/App.tsx](../../apps/web/src/App.tsx) — Vite + React 18 placeholder "LIS — Phase 1 ✅" page.
  - [apps/web/playwright.config.ts](../../apps/web/playwright.config.ts) + [apps/web/e2e/smoke.spec.ts](../../apps/web/e2e/smoke.spec.ts).
- **GitHub**
  - [.github/workflows/ci.yml](../../.github/workflows/ci.yml) — lint → typecheck → unit → e2e on PR + main, Postgres 16 service container, `DATABASE_URL` and `JWT_SECRET` env wired.
  - [.github/workflows/deploy.yml](../../.github/workflows/deploy.yml) — main-branch Railway deploy via `railway up` + opportunistic Prisma `migrate:deploy`.
  - [.github/PULL_REQUEST_TEMPLATE.md](../../.github/PULL_REQUEST_TEMPLATE.md) — enforces phase issue link, devlog entry, domain-rule + scope-boundary checklist.
  - [.github/CODEOWNERS](../../.github/CODEOWNERS).
- **Devlog automation**
  - [scripts/devlog-new.ts](../../scripts/devlog-new.ts) — scaffolds `YYYY-MM-DD-NN-<slug>.md` with template; auto-increments daily counter.
  - [scripts/devlog-index.ts](../../scripts/devlog-index.ts) — regenerates [docs/devlog/README.md](README.md) table; wired into pre-commit.

## Decisions & rationale

- **pnpm 10.33.2 via Homebrew, not corepack.** Corepack wasn't installed alongside the Homebrew Node; `brew install pnpm` was the simplest route. Pinned in `packageManager` so CI uses the same version.
- **TS `strict` + `noUncheckedIndexedAccess` + `exactOptionalPropertyTypes`.** Up-front strictness is cheaper than retrofitting; matches [.github/copilot-instructions.md](../../.github/copilot-instructions.md) "no implicit any".
- **ESLint flat config with explicit `globals`.** ESLint v9 dropped `env`, so node/browser globals are declared per file group. Scripts and api are node-only; web gets browser globals in addition.
- **Vitest excludes** `**/e2e/**` to keep Playwright specs out of the unit run; `--passWithNoTests` so Phase 1 (no real tests yet) doesn't fail CI.
- **Husky v9 hooks** are 2-line shell scripts — no shim. Pre-commit also `git add`s the regenerated devlog index so the commit always contains a fresh index.
- **Phase 1 web slice deliberately tiny** — inline styles, no Tailwind setup yet. Tailwind lands in Phase 3 with the app shell so we don't bake a placeholder design system into the repo.
- **CI runs e2e in a separate job** with Playwright browsers installed via `playwright install --with-deps chromium`. Postgres is provisioned for both jobs to keep parity with later phases that need it during typecheck/test.
- **Deploy workflow tolerates missing `migrate:deploy`** (uses `--if-present`) so Phase 1 deploys before the Prisma schema exists.

## Gotchas / non-obvious bits

- `pnpm` 10 introduced **`onlyBuiltDependencies`**; without listing `esbuild` there, vite/tsx don't get their native binaries built and Vite throws at runtime. It's set in root `package.json`.
- Root `package.json` must have `"type": "module"` because `eslint.config.js` is ESM. Without it Node logs a `MODULE_TYPELESS_PACKAGE_JSON` warning and reparsing overhead every lint run.
- Husky `prepare` script runs on `pnpm install`; it creates the `.husky/_` folder. Don't commit that folder (it's regenerated). The hooks themselves (`pre-commit`, `commit-msg`) **are** committed.
- `tsx watch` runs the api directly from TS — no build step needed in dev. `pnpm --filter @lis/api build` produces `dist/` for production via Railway.
- `noUncheckedIndexedAccess` will bite when we start indexing arrays/maps in P2+. Plan for it (use optional chaining or explicit length checks).

## Tests added

- None yet (Phase 1 is scaffolding). Vitest is wired with `--passWithNoTests`; the Playwright smoke spec at [apps/web/e2e/smoke.spec.ts](../../apps/web/e2e/smoke.spec.ts) will be exercised by `pnpm test:e2e` once browsers are installed locally (`pnpm --filter @lis/web exec playwright install chromium`).
- Manually verified: `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm format:check`, `pnpm --filter @lis/web build`, `pnpm --filter @lis/api build`, and `curl http://localhost:4000/health` all pass.

## Follow-ups / TODOs

- [ ] Create the GitHub Project board "LIS Prototype" (4 columns) and the 8 phase issues (deferred until `gh` CLI is installed or done via web UI).
- [ ] Configure GitHub branch protection on `main` (require PR + green CI + 1 review).
- [ ] Add Railway secrets (`RAILWAY_TOKEN`, `DATABASE_URL`) and project on first deploy.
- [ ] Tailwind CSS install in Phase 3 alongside the auth/app-shell work.
- [ ] First real Vitest target lands in P2 (`packages/shared` Zod schema validation + `packages/db` seed idempotency).

## Refs

- PRD: [PRD.md](../../PRD.md) §2.5 (tech stack), §3.5 (non-functional)
- Plan: [docs/PLAN.md](../PLAN.md) Phase 1
- Phase issue: _to be created_
- PR: _initial commit_
