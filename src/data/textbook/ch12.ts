import type { ConceptLesson } from '../../types/schema';

export const CH12_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-12-01',
    chapterId: 'CH12',
    order: 1,
    title: 'Node.js, Deno, Bun, npm Ecosystem, Git Workflow & ESLint / Prettier',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['Node.js', 'Community Pattern'],
    prerequisites: ['LES-07-02'],
    openingProblem: {
      scenario: 'A teammate pulls your repo and sees completely different errors than your laptop — their Node version is older, `package-lock.json` was not committed, formatting differs on every line of `git diff`, and there are zero lint checks catching accidental `==` or unused variables.',
      question: 'Which four baseline tools make a JavaScript repository reproducible across every machine and teammate?',
      reveal: '1. **Pinned runtime + lockfile** (`.nvmrc`/`engines` + committed `package-lock.json` with `npm ci`). 2. **Git discipline** (atomic commits on feature branches, never force-push shared history). 3. **ESLint** (bug & correctness static analysis). 4. **Prettier** (consistent formatting so code reviews focus on logic, never tabs vs spaces!).',
    },
    whatItIs: 'Professional JavaScript lives inside a rich ecosystem beyond the browser:\n- **Server Runtimes:** **Node.js** (ubiquitous ecosystem, libuv event loop, `node:fs`/`node:http`/`node:test`), **Deno** (secure-by-default permissions, native TS/URL imports), and **Bun** (Zig/JSC fast runtime + bundler).\n- **Package Management (`npm`/`pnpm`/`yarn`):** `package.json` declares `dependencies` (runtime) vs `devDependencies` (build/test); the **lockfile** (`package-lock.json`) pins exact transitive versions and SHA integrity hashes — run `npm ci` in CI!\n- **Git Workflow:** Track cohesive units of change on branches (`git status`, `git diff`, `git add`, `git commit`, rebase/merge carefully, inspect `git log --oneline`).\n- **ESLint + Prettier + Bundlers (Vite/esbuild/Rollup):** ESLint catches *logic bugs* (`no-unused-vars`, `eqeqeq`, `no-eval`); Prettier formats *layout*; Vite bundles ESM for production with hashing and tree-shaking.',
    whyItExists: 'Without lockfiles, a silent patch release inside a transitive package can break production overnight. Without ESLint + Prettier + Git atomic commits, debugging regressions turns into hunting through 2,000-line diffs.',
    internals: '`npm audit` compares your lockfile dependency graph against known advisories; fewer unnecessary runtime dependencies can reduce supply-chain exposure, but auditing is not a guarantee of safety. Vite dev mode serves native ESM for HMR, while production builds can tree-shake provable unused exports and content-hash filenames so changed assets receive new URLs. Long-lived immutable caching still requires correct HTML/Service Worker revalidation.',
    examples: [
      {
        id: 'EX-L12-01-A',
        label: 'Reproducible CI Verification & Atomic Git Workflow',
        role: 'reference',
        language: 'text',
        runtimeLabel: 'Terminal (Git + npm)',
        verification: 'illustrative_pattern',
        code: `npm ci                  # installs EXACT locked versions (fails if lockfile mismatches!)
npm run typecheck       # tsc --noEmit static type guard
npm run validate:content # domain/security checks (like Trace's zero-eval guard)
npm run build           # Vite production bundle + content hashes
npm test                # Vitest unit/regression suite
git diff --stat         # inspect scope before committing atomically`,
        caption: 'Treat typecheck + lint + security scan + build + tests as one single repeatable CI gate (`npm run check`).',
        annotations: [
          { line: 1, note: 'npm ci removes node_modules and installs the locked dependency tree; it fails when package.json and the lockfile are out of sync and does not rewrite the lockfile.' },
          { line: 2, note: 'Catches mismatched prop names, null risks, and invalid literal unions before runtime.' },
          { line: 3, note: 'Custom guard rails catch forbidden sinks (`innerHTML`, `eval`) automatically.' },
          { line: 4, note: 'Produces fingerprinted immutable assets safe for CDN caching.' },
          { line: 5, note: 'Verifies critical behavior and regressions without manual clicking.' },
          { line: 6, note: 'Confirms zero accidental stray files enter the commit.' },
        ],
      },
    ],
    whenToUse: [
      'Commit `package-lock.json` always; run `npm ci` in CI.',
      'Pair **ESLint** (correctness) + **Prettier** (formatting) + **TypeScript** (types) on every team repo.',
      'Make small atomic Git commits describing *why* a change happened.',
    ],
    whenNotToUse: [
      'Never commit `node_modules/`, `.env` secrets, or API tokens into Git (add to `.gitignore`).',
      'Never run `npm install` blindly from random tutorials without inspecting package downloads/maintenance (supply-chain risk!).',
    ],
    alternatives: [
      { name: 'Biome / Oxlint', tradeoffs: 'A Rust-based formatter/linter can reduce tooling to one package; benchmark CI and verify rule parity before migrating.' },
    ],
    commonMistakes: [
      'Using `git add .` blindly and accidentally committing `.env`, debug screenshots, or scratch logs.',
      'Confusing `^1.2.3` (allows `1.x` minor upgrades) with exact lockfile pins.',
    ],
    edgeCases: [
      'In Node.js, prefer `node:` protocol imports (`import fs from "node:fs/promises"`) so built-ins cannot be shadowed by a malicious npm package.',
    ],
    realWorldUse: 'Trace itself uses Vite, TypeScript strict mode, Vitest, custom `scripts/validate-content.mjs`, and atomic phase commits (`723f65e` → `d9a7302`).',
    crossCutting: {
      security: 'Zero unnecessary runtime dependencies + `node:` built-in prefix + `npm audit` minimize supply-chain exposure.',
    },
    linkedQuestionIds: ['MCQ-12-01', 'MCQ-12-02', 'CONCEPT-12-01', 'QB-12-M01'],
    revisionSummary: [
      'Node.js / Deno / Bun run JS server-side; commit lockfiles and use `npm ci` in CI.',
      'ESLint checks bugs; Prettier checks formatting; Vite/Rollup bundles & hashes.',
      'Never commit secrets/`node_modules`; keep Git commits small and scoped.',
    ],
    sources: ['SRC-NODE-REL', 'SRC-MDN'],
  },
];
