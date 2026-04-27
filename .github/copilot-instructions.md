# Copilot Instructions — Hematology LIS Prototype

## Project context

This repo is a **prototype Laboratory Information System (LIS) scoped to Hematology only**, built as a sales demo for an Indonesian healthcare client. The single source of truth for scope, data models, and behavior is [PRD.md](../PRD.md). **Read it before writing code** — especially §3.4 (functional requirements) and §3.6 (data models). At the time of writing, the repo contains only the PRD; all code is greenfield.

## Hard scope boundaries (do not cross without explicit ask)

The PRD §3.8 explicitly excludes these — do **not** scaffold, stub, or add dependencies for them:

- Other lab disciplines (Chemistry, Microbiology, etc.) — Hematology only
- Analyzer/instrument interfacing (HL7 v2, ASTM, FHIR)
- BPJS billing, HIS/EMR integration
- Barcode printing, QC module (Levey-Jennings, Westgard), delta checks
- SMS/WhatsApp notifications, mobile app, multi-branch
- Bahasa Indonesia localization (UI is English for the prototype)

When in doubt, prefer "configurable later" over "implement now." Architecture must allow future disciplines without refactor (PRD §3.5 Scalability) — model `Test.discipline` as an enum from day one even though only `HEMATOLOGY` is used.

## Tech stack (locked)

TypeScript end-to-end in a **pnpm monorepo**. Do not introduce Python, alternative ORMs, or alternative bundlers.

- **Repo layout:**
  - `apps/web` — React 18 + Vite + TypeScript + Tailwind CSS frontend
  - `apps/api` — Node.js + Express + TypeScript backend
  - `packages/db` — Prisma schema, migrations, generated client, seed script
  - `packages/shared` — shared types/enums (status, role, flag, priority) and Zod schemas reused by API + web
- **DB:** PostgreSQL (relational integrity required — PRD §3.5). All schema changes go through `prisma migrate`.
- **API contract:** Express routes validate input with **Zod** schemas imported from `packages/shared`. Re-export inferred types so the frontend consumes the same shapes — no hand-maintained DTOs.
- **Auth:** JWT (HTTP-only cookie) + bcrypt; 8-hour inactivity expiry (FR-08.4). Auth middleware attaches `req.user` with role; route guards check role server-side (see RBAC below).
- **PDF:** PDFKit, generated server-side and streamed to the browser.
- **Tooling:** ESLint + Prettier (shared config at repo root), Vitest for unit tests, Playwright for one happy-path e2e (register patient → order → result → verify → PDF).
- **Scripts (root `package.json`):** `pnpm dev` (concurrently runs web + api), `pnpm migrate`, `pnpm seed`, `pnpm build`, `pnpm test`, `pnpm lint`.

## Domain rules that must be enforced in code

These are easy to get wrong — they are **business rules**, not UI niceties:

1. **Status state machine** (FR-04.1): `ORDERED → RECEIVED → IN_PROGRESS → RESULTED → VERIFIED → RELEASED`. Transitions must record user + timestamp (FR-04.2). Reject illegal transitions at the service layer.
2. **Result flagging engine** (FR-05.3/4): on save, compare `Result.numeric_value` against the matching `ReferenceRange` (resolved by `analyte_id`, patient `sex`, and patient age vs `age_min`/`age_max`). Apply flags `LL | L | N | H | HH`. `LL`/`HH` must surface a blocking modal alert (FR-05.5).
3. **Verification gate** (FR-05.7, FR-06): newly entered results are `PENDING`; only a `SUPERVISOR` can move to `VERIFIED`. PDF reports (FR-07.1) may only be generated for orders whose results are all `VERIFIED`.
4. **Identifiers**: `Patient.mrn` and `Order.accession_number` are unique, system-generated. Never let the user type them.
5. **Audit log** (FR-09): every create/update/status-change writes an `AuditLog` row with before/after JSON. Implement this once as middleware/decorator, not ad-hoc per route.
6. **RBAC** (FR-08.2): `ADMIN` (all), `SUPERVISOR` (verify + configure), `TECHNICIAN` (order/receive/result), `DOCTOR` (order/view). Enforce server-side, not just by hiding UI.

## Data model conventions

Follow the schema in PRD §3.6 verbatim — field names, FKs, and enums are referenced throughout the PRD. Notably:

- `Result` carries both `numeric_value` and `text_value` (nullable) — blood typing and morphology are text; CBC analytes are numeric.
- `ReferenceRange.sex` includes `ANY`; `age_min`/`age_max` are nullable (open-ended ranges).
- The hematology test catalog to seed is fixed in **FR-02.4** (CBC, CBC+Diff, ESR, Peripheral Smear, PT, aPTT, D-Dimer, ABO+Rh).

## UI conventions (PRD §3.7)

- Sidebar nav: Dashboard, Patients, Orders/Worklist, Results, Reports, Admin.
- Worklist rows color-coded by priority: **STAT = red, URGENT = orange, ROUTINE = default**.
- Result entry: one row per analyte, auto-populated color-coded flag column.
- PDF report must include lab header, patient demographics, accession #, results table with reference ranges + flags, and technician + supervisor signature lines (FR-07.2).
- Times displayed in **WIB (UTC+7)**; store UTC in the DB.

## Code conventions

- **TypeScript strict mode** everywhere (`"strict": true`, no implicit `any`). Prefer `type` for data shapes, `enum`/string-literal unions for closed sets (status, role, flag, priority).
- **No business logic in routes.** Express handlers parse + validate input, call a service in `apps/api/src/services/*`, and serialize the response. Domain rules (state-machine guard, flagging, verification gate, audit) live in services so they are unit-testable without HTTP.
- **Errors:** throw typed domain errors (e.g., `IllegalStatusTransitionError`, `ForbiddenError`); a single Express error middleware maps them to HTTP codes.
- **Dates:** store UTC in Postgres (`timestamptz`); format to WIB (UTC+7) only at the presentation edge (PDF + React).
- **Naming:** snake_case for DB columns (matches PRD §3.6), camelCase in TS — let Prisma handle the mapping with `@map`.
- **Commits:** Conventional Commits (`feat:`, `fix:`, `chore:`…), trunk-based on `main`, short-lived feature branches.

## Workflows

- `pnpm dev` — runs API (default `:4000`) and web (Vite, default `:5173`) concurrently.
- `pnpm --filter @lis/db migrate` — create/apply migrations after editing `packages/db/prisma/schema.prisma`. Never edit the generated client by hand.
- `pnpm seed` — **required for the demo**; idempotent. Must populate: FR-02.4 test catalog (CBC, CBC+Diff, ESR, Peripheral Smear, PT, aPTT, D-Dimer, ABO+Rh) with analytes + reference ranges, plus one demo user per role (`admin`, `supervisor`, `tech`, `doctor`) with a known password printed to stdout.
- `pnpm test` — Vitest across all packages; `pnpm test:e2e` — Playwright happy-path.

## When updating this file

Once code lands, replace any greenfield phrasing with concrete file paths (e.g., "flagging engine lives in `apps/api/src/services/flagging.ts`"). Keep the **scope boundaries** and **domain rules** sections — they are the most violated.
