import type { ConceptLesson } from '../../types/schema';

export const CH12B_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-12-02',
    chapterId: 'CH12',
    order: 2,
    title: 'Systematic DevTools Debugging: Breakpoints, Call Stacks & Watchers',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['Community Pattern', 'W3C'],
    prerequisites: ['LES-12-01'],
    openingProblem: {
      scenario: 'A developer drops 14 `console.log("here 1")`, `console.log("here 2")` statements across a module, forgets to clean them up, and still misses the exact frame where `total` suddenly becomes `NaN`.',
      question: 'How do experienced engineers find the exact corrupt assignment on the first try without guessing?',
      reveal: 'Set a **conditional breakpoint** or enable **Pause on Caught/Uncaught Exceptions** in DevTools Sources, then inspect the live Call Stack, Scope pane, and Watch expressions directly!',
    },
    whatItIs: 'Debugging is a disciplined **4-step scientific loop**: (1) **Reproduce** with the smallest reliable input, (2) **Isolate** using breakpoints, `git bisect`, or binary search, (3) **Hypothesize** one concrete falsifiable cause, and (4) **Verify + Regression Test** so the exact bug can never reappear.',
    whyItExists: 'Random edit-and-refresh cycles waste hours and introduce secondary regressions; structured evidence pinpoints root causes in minutes.',
    internals: 'Modern DevTools also expose **Network** (status, timing, initiator call stack, cached vs wire bytes), **Logpoints** (print values *without* editing source files!), **DOM Subtree Breakpoints** (break on attribute/removal!), and **Source Maps** mapping minified production bundles back to readable TypeScript/JS lines.',
    examples: [
      {
        id: 'EX-L12-02-A',
        label: 'Reproducing NaN Drift With Guarded Assertions',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function addLineTotal(running, price, qty) {
  if (!Number.isFinite(price) || !Number.isFinite(qty)) {
    throw new TypeError(\`Bad line input: price=\${price}, qty=\${qty}\`);
  }
  return running + price * qty;
}
try {
  console.log(addLineTotal(100, undefined, 2));
} catch (err) {
  console.log(err.name, err.message);
}`,
        expectedOutput: 'TypeError Bad line input: price=undefined, qty=2',
        caption: 'Failing loudly right at the corrupt boundary beats chasing a mysterious `NaN` 40 lines downstream!',
        annotations: [
          { line: 2, note: '`Number.isFinite()` rejects `NaN`, `Infinity`, `undefined`, and strings simultaneously.' },
          { line: 3, note: 'Includes exact offending values so logs explain the bug immediately.' },
        ],
      },
      {
        id: 'EX-L12-02-B',
        label: 'Structured console.table & Grouping vs Noise',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const rows = [{ sku: 'A', qty: 2 }, { sku: 'B', qty: 0 }];
console.log(rows.map((r) => \`\${r.sku}:\${r.qty}\`).join(' | '));`,
        expectedOutput: 'A:2 | B:0',
        caption: 'Remember to strip temporary debugging logs before committing — CI linters can warn on stray `console.log` calls.',
        annotations: [
          { line: 2, note: 'Prefer `console.table(rows)` interactively in DevTools when inspecting array-of-objects state.' },
        ],
      },
    ],
    whenToUse: ['Every non-trivial bug: start with reproduction + DevTools Sources/Network inspection before changing code.'],
    whenNotToUse: ['Do not ship `debugger;` statements or sensitive user tokens inside `console.log()` to production!'],
    alternatives: [{ name: '`git bisect`', tradeoffs: 'Binary-searches hundreds of commits automatically to find the exact commit that broke a test.' }],
    commonMistakes: ['Editing 3 unrelated lines simultaneously so you never know which change fixed or masked the symptom.', 'Ignoring `Network → Disable cache` only while diagnosing stale assets.'],
    edgeCases: ['Logpoints inside high-frequency `scroll`/`pointermove` loops slow rendering dramatically — sample or use conditional checks!'],
    realWorldUse: 'Real-time Node v22 checks in Trace literally caught New Delhi tile `y=426` vs `427` and Devanagari `\\p{Mark}` truncation immediately.',
    revisionSummary: ['Reproduce → Isolate → Hypothesize → Fix + Regression Test.', 'Fail fast with `Number.isFinite`/boundary guards instead of propagating `NaN`.', 'Use conditional breakpoints and Logpoints instead of scattering `console.log`.'],
    linkedQuestionIds: [],
    sources: ['SRC-MDN', 'SRC-EFFECTIVE'],
  },
  {
    id: 'LES-12-03',
    chapterId: 'CH12',
    order: 3,
    title: 'Git Workflows: Staging, Atomic Commits, Branches & Code Review',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['Community Pattern'],
    prerequisites: ['LES-12-01'],
    openingProblem: {
      scenario: 'A single giant commit named `"fixes"` mixes a CSS tweak, a dependency upgrade, an auth bug fix, and 20 deleted lines of docs — then breaks checkout in production.',
      question: 'Why does bundling unrelated edits into one commit turn rollback and code review into a nightmare?',
      reveal: 'You can no longer `git revert` just the broken auth change without wiping out the CSS tweak and docs too! **Atomic commits** keep one logical change per commit with a clear message and clean diff.',
    },
    whatItIs: 'Git tracks project history as a **Directed Acyclic Graph (DAG)** of immutable commit snapshots across four zones: **Working Tree** → **Staging Area (Index)** (`git add`) → **Local Repository** (`git commit`) → **Remote Branch / Pull Request**. Branches are just cheap movable pointers to commits.',
    whyItExists: 'Clean history acts as living documentation: `git log` explains *why* decisions happened, `git revert` undoes one bad change safely, and focused PRs catch security/edge-case bugs far faster.',
    internals: 'Every commit object hashes its file tree, parent commit ID(s), author/committer metadata, and message — changing a historical commit changes its descendants. Avoid rewriting branches teammates already pulled; if a rewrite is necessary, coordinate it explicitly (for example with `git push --force-with-lease`).',
    examples: [
      {
        id: 'EX-L12-03-A',
        label: 'Conventional Atomic Commit Subject Examples',
        role: 'reference',
        language: 'text',
        runtimeLabel: 'Git Workflow',
        verification: 'spec_reasoned_browser',
        code: `feat(studios): add Netflix & WhatsApp engineering studios
fix(maps): correct New Delhi tile y index from 427 to 426
test(sw): verify obsolete cache eviction on activate
docs(audit): record honest baseline word counts`,
        caption: 'Write *why* in the commit body when a non-obvious trade-off exists — the diff already shows *what* changed.',
        annotations: [
          { line: 2, note: 'Specific, scoped commits make `git revert <sha>` effortless and safe.' },
        ],
      },
      {
        id: 'EX-L12-03-B',
        label: 'Safe Inspection Commands Before Committing',
        role: 'minimal',
        language: 'text',
        runtimeLabel: 'Git CLI',
        verification: 'spec_reasoned_browser',
        code: `git status          # confirm no stray secrets or temp files
git diff --staged   # inspect exact lines entering this commit
git revert <sha>    # safe non-destructive undo on shared branches`,
        caption: 'Never commit `.env` files, API keys, credentials, or `node_modules/` — keep `.gitignore` strict!',
        annotations: [
          { line: 3, note: '`git revert` appends a new inverse commit preserving team history safely.' },
        ],
      },
    ],
    whenToUse: ['One atomic commit per cohesive task, verified with tests BEFORE committing (exact discipline used across Trace!).'],
    whenNotToUse: ['Never `git push --force` to `main` or shared team branches; never skip checking `git diff --staged` for accidental keys/debug logs.'],
    alternatives: [{ name: 'Squash-merge PRs', tradeoffs: 'Keeps `main` readable with one clean feature commit per PR while preserving messy WIP iterations inside the feature branch.' }],
    commonMistakes: ['Committing secrets into Git and assuming deleting them in a later commit removes them (they stay in history — **rotate compromised keys immediately**!).'],
    edgeCases: ['Large binary datasets and build outputs (`dist/`, `node_modules/`) bloat Git clones permanently unless ignored or stored externally.'],
    realWorldUse: 'Trace’s own commit history (`7b7ab0b` → `ea046bb`) tracks every task, audit, and fix cleanly as reversible atomic commits.',
    revisionSummary: ['Working Tree → Staging → Local Commit → Remote PR.', 'Atomic commits make code review, `git bisect`, and `git revert` painless.', 'Never commit secrets; if leaked, rotate immediately!'],
    linkedQuestionIds: [],
    sources: ['SRC-MDN', 'SRC-EFFECTIVE'],
  },
  {
    id: 'LES-12-04',
    chapterId: 'CH12',
    order: 4,
    title: 'Bundlers, Tree-Shaking, Code Splitting & Source Maps',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262', 'Community Pattern'],
    prerequisites: ['LES-07-02'],
    openingProblem: {
      scenario: 'Adding a single `formatDate()` helper from a massive utility library adds 320 kB gzip to the landing page, even though 99% of the library is never called!',
      question: 'Why did the bundler fail to drop the unused 99% of the library during production build?',
      reveal: '**Tree-shaking** relies on static ES Module `import`/`export` syntax and information that modules are side-effect-free. CommonJS and unannotated top-level side effects can limit what a bundler can prove is unused.',
    },
    whatItIs: 'Modern build tools (**Vite / Rollup / esbuild / Webpack**) trace your static ESM import graph, drop unused exports (**tree-shaking**), split lazy `import("./ch05.ts")` routes into on-demand **chunks**, minify syntax, append content **hashes** (`index-BqUKCleD.js`), and emit optional **Source Maps** linking minified lines back to source.',
    whyItExists: 'Sending every chapter, question, and studio on first load would unnecessarily delay the initial page. Trace lazy-loads those packs so learners download only the content they need.',
    internals: 'Content-hash filenames make long-lived immutable caching appropriate when every changed asset gets a new URL and HTML/Service Worker references are revalidated. Environment variables prefixed `VITE_*` are **embedded in browser JS** and are public — never put server secrets inside them!',
    examples: [
      {
        id: 'EX-L12-04-A',
        label: 'Lazy Dynamic Import Splitting Heavy Modules',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Vite / Rollup ESM',
        verification: 'spec_reasoned_browser',
        code: `const chapterLoaders = {
  CH01: () => import('./ch01').then((mod) => mod.CH01_LESSONS),
  CH02: () => import('./ch02').then((mod) => mod.CH02_LESSONS),
};
async function openChapter(chapterId) {
  const load = chapterLoaders[chapterId];
  if (!load) throw new RangeError('Unknown chapter');
  return load();
}`,
        caption: 'Explicit static imports let the bundler create lazy chunks; only the selected chapter is requested when its loader runs.',
        annotations: [
          { line: 2, note: 'Each literal dynamic import is discoverable by the bundler and becomes a separate chunk.' },
          { line: 6, note: 'Selects a loader from the explicit map instead of interpolating an arbitrary runtime string into a module specifier.' },
          { line: 7, note: 'Reject unknown chapter IDs instead of requesting an unintended path.' },
        ],
      },
      {
        id: 'EX-L12-04-B',
        label: 'Public Frontend Env Vars vs Server Secrets',
        role: 'failure',
        language: 'text',
        runtimeLabel: 'Security Boundary',
        verification: 'spec_reasoned_browser',
        code: `SAFE in client bundle:  VITE_PUBLIC_API_BASE=https://api.example.com
UNSAFE in client bundle: VITE_PAYMENT_SECRET_KEY=sk_live_...  (EXPOSED!)`,
        caption: 'Every browser user can inspect built JS bundles — keep secret keys strictly on your backend server!',
        annotations: [
          { line: 2, note: 'Build-time env replacement pastes the raw secret string directly into public `.js` output.' },
        ],
      },
    ],
    whenToUse: ['Static named ESM exports, route/feature dynamic `import()`, content-hashed output, and a deliberate source-map distribution policy (often restricted to error monitoring).'],
    whenNotToUse: ['Avoid importing an entire utility barrel when only one function is needed; verify tree-shaking and module side effects rather than assuming.'],
    alternatives: [{ name: 'Native browser ESM + import maps', tradeoffs: 'Zero bundler needed for small tools/prototypes, though waterfalls and compression trade off on very large apps.' }],
    commonMistakes: ['Putting private API keys in `VITE_*` / `NEXT_PUBLIC_*` frontend env vars.', 'Shipping un-hashed `app.js` with long `max-age` caching (users stay broken on stale builds!).'],
    edgeCases: ['Re-exporting unused heavy code with side effects at top level can defeat tree-shaking unless `"sideEffects": false` is accurately declared.'],
    realWorldUse: 'Trace’s Vite production build lazy-loads chapter, question, and studio modules; inspect the generated chunks and gzip sizes for your own deployment.',
    revisionSummary: ['Tree-shaking works best with static ESM and accurate side-effect metadata.', 'Lazy `import()` can reduce initial page JS.', 'Client-exposed env vars are public — never embed server secrets!'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-WEBDEV', 'SRC-MDN'],
  },
];
