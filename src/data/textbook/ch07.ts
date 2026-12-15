import type { ConceptLesson } from '../../types/schema';

export const CH07_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-07-01',
    chapterId: 'CH07',
    order: 1,
    title: 'Iterators, Generators, ES2025 Iterator Helpers & ES2026 Iterator.concat',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['ECMA-262', 'ES2025', 'ES2026', 'Stage 4 (ES2027)'],
    prerequisites: ['LES-02-06', 'LES-03-04'],
    openingProblem: {
      scenario: 'You need the first 3 matching users from a stream of 500,000 records. Writing users.filter(...).map(...).slice(0, 3) allocates two huge temporary arrays and processes all 500,000 items just to keep 3!',
      question: 'How does JavaScript process items lazily — one element at a time — without building giant intermediate arrays?',
      reveal: 'With the **Iterator Protocol**, **Generators (`function*`)**, and **ES2025 Iterator Helpers** (`iter.filter().map().take(3).toArray()`)! Values are pulled on demand so iteration stops immediately after the 3rd match.',
    },
    whatItIs: 'An **iterable** implements `[Symbol.iterator]()` returning an **iterator** — an object with a `.next()` method yielding `{ value, done }`. **Generator functions** (`function* gen() { yield x; }`) synthesize lazy iterators automatically, pausing at every `yield` and resuming on `.next()`. **ES2025** added lazy chained methods directly on `Iterator.prototype` (`.map`, `.filter`, `.take`, `.drop`, `.flatMap`, `.reduce`, `.toArray`, `.find`, `.some`, `.every`). **ES2026** (ratified June 30, 2026) adds **`Iterator.concat(...iterables)`**; **`Iterator.zip`** reached Stage 4 (expected ES2027).',
    whyItExists: 'Lazy pull-based pipelines save memory, support infinite sequences (`function* ids() { let n = 1; while (true) yield n++; }`), and unify `Array`, `String`, `Map`, `Set`, `NodeList`, and custom data structures behind one `for...of` and spread (`...`) contract.',
    internals: 'Every generator maintains a suspended Execution Context frame on the heap holding local variables and its exact bytecode program counter. Calling `gen.next(arg)` resumes right after the previous `yield`, passing `arg` back as the value of the `yield` expression itself. Calling `gen.return()` triggers any enclosing `finally` block cleanly before closing the iterator — which is why `break` inside `for...of` safely runs cleanup inside generators!',
    examples: [
      {
        id: 'EX-L07-01-A',
        label: 'Infinite Generator + Lazy ES2025 Iterator Helpers',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22 / ES2025',
        verification: 'verified_node_v22',
        code: `function* naturals(start = 1) {
  let n = start;
  while (true) {
    yield n; // pauses here until next value is requested!
    n += 1;
  }
}

const firstThreeEvenSquares = naturals()
  .filter((n) => n % 2 === 0)
  .map((n) => n * n)
  .take(3)
  .toArray();

console.log(firstThreeEvenSquares); // [4, 16, 36] — stops after n = 6!`,
        expectedOutput: '[4, 16, 36]',
        caption: 'Without .take(3) laziness, an infinite loop would hang forever; Iterator Helpers pull only 6 numbers total.',
        annotations: [
          { line: 1, note: 'function* returns a lazy Generator object implementing both iterable and iterator protocols.' },
          { line: 4, note: 'Suspends execution & preserves local n on the heap — zero busy-looping!' },
          { line: 10, note: 'ES2025 lazy .filter() wraps the iterator without creating an array.' },
          { line: 12, note: '.take(3) stops pulling immediately after the 3rd match and calls .return() upstream.' },
          { line: 13, note: '.toArray() materializes just the final 3 items: [4, 16, 36].' },
        ],
      },
    ],
    whenToUse: [
      'Use `Iterator` helpers when transforming large/unbounded datasets and exiting early (`.take(k)`, `.find()`).',
      'Use `function*` to implement custom tree traversals or `[Symbol.iterator]()` cleanly on domain classes.',
    ],
    whenNotToUse: [
      'Do not reuse a single consumed iterator twice — iterators are single-pass (`[...iter]` drains it!).',
      'For tiny arrays (<100 items), ordinary `.map`/`.filter` is just as fast and universally supported.',
    ],
    alternatives: [
      { name: 'Async generators (`async function*`) + `for await...of`', tradeoffs: 'Handles asynchronous pagination/streams with natural backpressure across network requests.' },
    ],
    commonMistakes: [
      'Expecting `gen()` to run the generator body immediately (it returns a suspended Generator object; body begins on the first `.next()`!).',
      'Forgetting `yield*` when delegating to a nested iterable or sub-generator (`yield sub` yields the object itself!).',
    ],
    edgeCases: [
      'Notice the `return value` of a generator yields `{ value, done: true }` — `for...of` and spread IGNORE the final `done: true` return value!',
      'ES2026 `Iterator.concat(a, b)` combines iterables lazily; check compatibility before targeting older Node/browsers.',
    ],
    realWorldUse: 'Paginated API cursors, streaming parsers, Redux-Saga effects, and lazy search result pipelines.',
    crossCutting: {
      compatibility: 'ES2025 Iterator Helpers are Baseline 2025 / Node 22+; ES2026 `Iterator.concat` ratified June 2026; `Iterator.zip` expected ES2027.',
    },
    linkedQuestionIds: ['MCQ-07-01', 'PREDICT-07-01', 'CODING-07-01', 'CONCEPT-07-01'],
    revisionSummary: [
      'Iterable = `[Symbol.iterator]()`; Iterator = `.next() → { value, done }`.',
      'Generators (`function*`) pause at `yield` and honor `finally` when broken out of.',
      'ES2025 Iterator Helpers (`filter`/`map`/`take`/`toArray`) run lazily in one pass.',
    ],
    sources: ['SRC-ECMA262', 'SRC-TC39', 'SRC-MDN'],
  },
  {
    id: 'LES-07-02',
    chapterId: 'CH07',
    order: 2,
    title: 'ES Modules vs CommonJS/UMD/AMD, Live Bindings & Circular Dependencies',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['ECMA-262', 'WHATWG', 'Node.js', 'Stage 3 Proposal'],
    prerequisites: ['LES-01-06', 'LES-03-02'],
    openingProblem: {
      scenario: 'Module counter.js exports `export let count = 0; export function inc() { count++; }`. Module main.js imports `{ count, inc }` and calls `inc()`. In CommonJS, `count` stays frozen at 0 — yet in ES Modules, `count` updates to `1` immediately!',
      question: 'Why did the imported binding `count` magically update in ES Modules when CommonJS stayed stale at `0`?',
      reveal: 'Because ES Module exports are **live read-only bindings** pointing directly to the exporter’s variable slot — whereas CommonJS `require()` copies exported primitive values onto an object snapshot at load time!',
    },
    whatItIs: 'JavaScript supports two dominant module systems plus two legacy formats: **ES Modules (ESM: `import`/`export`)** are the static, standardized language module system with live bindings, top-level `await`, strict mode, tree-shaking, and native browser + Node support. **CommonJS (CJS: `require()`/`module.exports`)** is Node’s synchronous legacy runtime module loader. Historical browser formats **AMD** (`define`) and **UMD** predate ESM and are mainly seen in older CDN bundles. Modern ESM also adds **dynamic `import(url)`** (lazy chunk loading), **import attributes** (`import data from "./x.json" with { type: "json" }`, replacing deprecated `assert`), and **Stage 3 `import defer`** for deferred module evaluation.',
    whyItExists: 'Static `import`/`export` syntax lets engines and bundlers (Vite, Rollup, esbuild) analyze the exact dependency graph *before* executing a single line — enabling tree-shaking (deleting unused exports), strict dependency ordering, and splitting heavy code (like Trace’s question packs and textbook chapters!) into lazy chunks.',
    internals: 'ESM loads in three distinct phases: **1. Construction** (fetch & parse files into Module Records), **2. Instantiation** (allocate empty live-binding slots in memory and wire imports → exports BEFORE running any code!), and **3. Evaluation** (execute module bodies top-down in DFS post-order). Because instantiation wires live slots first, **circular ESM imports** (`A → B → A`) do NOT crash on `function` declarations (already hoisted!), yet reading an uninitialized `const`/`let` during top-level evaluation of the cycle hits a **TDZ `ReferenceError`**!',
    examples: [
      {
        id: 'EX-L07-02-A',
        label: 'ESM Live Read-Only Binding vs Dynamic Lazy import()',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'ES Modules (Node v22 / Browser)',
        verification: 'spec_reasoned_browser',
        code: `// counter.js
export let count = 0;
export function inc() { count += 1; }

// main.js
import { count, inc } from './counter.js';
console.log(count); // 0
inc();
console.log(count); // 1 — LIVE binding sees exporter's update!
// count = 99;      // TypeError: Assignment to constant variable (read-only view!)

// Lazy route chunk (like Trace textbook chapters & question packs):
// const { CH01_LESSONS } = await import('./ch01.js');`,
        caption: 'Importers see live updates from the exporter module, yet cannot reassign an imported binding directly.',
        annotations: [
          { line: 2, note: 'Declares mutable count inside counter.js module environment.' },
          { line: 6, note: 'Links main.js identifier "count" directly to counter.js’s live slot (no value copy!).' },
          { line: 9, note: 'Reads 1 — live binding reflects mutation performed inside inc().' },
          { line: 10, note: 'Importers have read-only access; mutating imported count directly throws TypeError.' },
          { line: 13, note: 'Dynamic import() returns a Promise resolving to the module namespace — enables code splitting.' },
        ],
      },
      {
        id: 'EX-L07-02-B',
        label: 'Import Attributes (with { type: "json" })',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22 / Chrome 126+ / TS 5.8',
        verification: 'spec_reasoned_browser',
        code: `// Replaced deprecated "assert" syntax (Node 22, Chrome 126, Deno 2.0, TS 5.8)
import pkg from './package.json' with { type: 'json' };
console.log(pkg.name);`,
        caption: 'Always use the `with` keyword (not `assert`) for import attributes — prevents MIME confusion attacks.',
        annotations: [
          { line: 2, note: 'Declares expected module type explicitly so a server cannot trick the browser into running JSON as JS.' },
        ],
      },
    ],
    whenToUse: [
      'Use static ESM (`import`/`export`) for all new browser, library, and Node.js code.',
      'Use dynamic `import()` for heavy route/feature chunks (Trace’s lazy textbook & question packs).',
    ],
    whenNotToUse: [
      'Avoid top-level circular `const` initialization dependencies (`A` reads `B.value` at module top level while `B` imports `A`).',
      'Never use deprecated `assert { type: "json" }` — use `with { type: "json" }`.',
    ],
    alternatives: [
      { name: 'Dependency extraction', tradeoffs: 'Extracting shared state/types into a leaf module `C` breaks `A ↔ B` cycles cleanly forever.' },
    ],
    commonMistakes: [
      'Forgetting that **Top-Level `await`** pauses the evaluation of ALL importing parent modules (never fetch slow optional analytics at top level!).',
      'Omitting `.js` file extensions in native browser/Node ESM imports (`import "./utils"` fails without a bundler!).',
    ],
    edgeCases: [
      'Modules execute **once** and cache by resolved URL specifier — even if imported by 40 different files.',
      'Stage 3 `import defer * as ns from "./heavy.js"` delays executing the imported module body until a property on `ns` is first accessed.',
    ],
    realWorldUse: 'Vite code-splitting, tree-shaking in Rollup/Webpack, Trace’s lazy `CHAPTER_PACKS` and `pack1/pack2/pack3` question chunks.',
    crossCutting: {
      performance: 'Side-effect-free modules (`"sideEffects": false` in `package.json`) let bundlers prune unused exports completely.',
      security: 'Import attributes (`with { type: "json" }`) prevent executable script injection if a remote JSON endpoint serves `text/javascript`.',
    },
    linkedQuestionIds: ['QB-07-M01', 'QB-07-M02', 'CONCEPT-07-02', 'QB-07-I01'],
    revisionSummary: [
      'ESM = static, strict, async-capable, **live read-only bindings**; CJS = dynamic, sync value-snapshot `require()`.',
      'ESM phases: Construction → Instantiation (live slots) → Evaluation (watch circular TDZ!).',
      'Use `with { type: "json" }` (never `assert`) and dynamic `import()` for lazy code splitting.',
    ],
    sources: ['SRC-ECMA262', 'SRC-NODE-REL', 'SRC-TC39', 'SRC-MDN'],
  },
];
