#!/usr/bin/env tsx
/**
 * Scaffolds a new devlog entry under docs/devlog/.
 *
 * Usage: pnpm devlog:new "<slug>"
 *   e.g. pnpm devlog:new "monorepo-scaffold"
 *
 * Filename: docs/devlog/YYYY-MM-DD-NN-<slug>.md
 *   NN auto-increments per day starting at 01.
 */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const slugArg = process.argv[2];
if (!slugArg) {
  console.error('Usage: pnpm devlog:new "<slug>"');
  process.exit(1);
}
const slug = slugArg
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');
if (!slug) {
  console.error('Slug must contain at least one alphanumeric character.');
  process.exit(1);
}

const repoRoot = new URL('..', import.meta.url).pathname;
const dir = join(repoRoot, 'docs', 'devlog');
if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
const todays = readdirSync(dir).filter((f) => f.startsWith(today));
const seq = String(todays.length + 1).padStart(2, '0');
const filename = `${today}-${seq}-${slug}.md`;
const path = join(dir, filename);

const template = `# ${today} #${seq} — ${slug.replace(/-/g, ' ')}

> Devlog entry. See [docs/PLAN.md](../PLAN.md) §2.4 for the convention.

## Goal

_What this task set out to accomplish, and which phase / FR-ID it advances._

## Changes

- \`path/to/file.ts\` — what changed and why.

## Decisions & rationale

- _Decisions taken and the trade-offs considered._

## Gotchas / non-obvious bits

- _Things future-you (or future agents) will trip over._

## Tests added

- _Vitest / Playwright coverage added in this task._

## Follow-ups / TODOs

- [ ] _Anything deferred to a later task / phase._

## Refs

- PRD: \`PRD.md\` §_x.y_ (FR-_NN.M_)
- Phase issue: #_N_
- PR: #_N_
`;

writeFileSync(path, template, { flag: 'wx' });
console.log(`Created ${path}`);
console.log('Run `pnpm devlog:index` to refresh the index after editing.');
