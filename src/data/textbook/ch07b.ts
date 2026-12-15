import type { ConceptLesson } from '../../types/schema';

export const CH07B_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-07-03',
    chapterId: 'CH07',
    order: 3,
    title: 'Iterators, Generators (`function*`) & `for await...of`',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262', 'ES2025'],
    prerequisites: ['LES-07-01'],
    openingProblem: {
      scenario: 'Generating the first 5 IDs from a naive `buildAllIds(10_000_000)` helper allocates a 10-million-element array and spikes RAM before throwing away 9,999,995 items.',
      question: 'How do you produce sequence items on demand without allocating the whole sequence upfront?',
      reveal: 'Use a **Generator (`function*`)** or custom **Iterator**! Calling `.next()` computes exactly one `{ value, done }` pair at a time in O(1) memory.',
    },
    whatItIs: 'An **iterable** implements `[Symbol.iterator]()` returning an **iterator** with a `.next()` method yielding `{ value, done }`. Generators (`function*`) let you write iterators cleanly using `yield`, suspending local variables automatically between pulls. **Async generators** (`async function*`) yield Promises consumed via `for await...of` — ideal for paginated APIs and streaming chunks.',
    whyItExists: 'Powers `for...of`, spread `[...x]`, destructuring `const [a, b] = gen`, lazy streams, and ES2025 Iterator Helpers (`.map()`, `.filter()`, `.take()` directly on iterators!).',
    internals: 'Calling a generator returns a suspended Generator object immediately without executing line 1 of its body. Each `.next()` resumes until the next `yield` (or `return`), preserving its local frame cleanly on the heap.',
    examples: [
      {
        id: 'EX-L07-03-A',
        label: 'Infinite Lazy Generator With Bounded Consumer',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function* idSequence(prefix = 'ITEM') {
  let n = 1;
  while (true) yield \`\${prefix}-\${n++}\`;
}
const ids = idSequence('ORD');
console.log([ids.next().value, ids.next().value, ids.next().value]);`,
        expectedOutput: "[ 'ORD-1', 'ORD-2', 'ORD-3' ]",
        caption: 'An infinite `while (true)` loop becomes completely safe and O(1) memory when paused by `yield`.',
        annotations: [
          { line: 1, note: 'The `*` marks a Generator function whose body pauses at each `yield`.' },
          { line: 6, note: 'Each `.next()` advances exactly one iteration — zero wasted pre-allocation.' },
        ],
      },
      {
        id: 'EX-L07-03-B',
        label: 'Making Any Custom Class Iterable With Symbol.iterator',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const range = {
  from: 2,
  to: 4,
  *[Symbol.iterator]() {
    for (let i = this.from; i <= this.to; i++) yield i;
  },
};
console.log([...range]);`,
        expectedOutput: '[ 2, 3, 4 ]',
        caption: 'Implementing `*[Symbol.iterator]()` unlocks `for...of`, spread `[...range]`, and destructuring automatically!',
        annotations: [
          { line: 4, note: 'Generator method shorthand replaces writing manual `{ next() { ... } }` boilerplate.' },
        ],
      },
    ],
    whenToUse: ['Paginated fetches (`async function*`), large lazy transforms, custom collections, and streaming parsers.'],
    whenNotToUse: ['Tiny in-memory lists (<100 items) where plain Arrays are simpler and support random indexing `arr[i]`.'],
    alternatives: [{ name: 'Plain array pipeline', tradeoffs: 'Allocates intermediate arrays per stage, which is negligible for small UI lists.' }],
    commonMistakes: ['Trying to iterate a Generator twice — once exhausted (`done: true`), calling `for...of` again yields zero items!'],
    edgeCases: ['Breaking early out of `for...of` triggers the generator’s `finally { ... }` cleanup block automatically!'],
    realWorldUse: 'Cursor-paginated feeds (ST-11), SSE/ReadableStream async consumers (ST-17), and lazy DOM traversal.',
    revisionSummary: ['Iterable = `[Symbol.iterator]()`; Iterator = `{ next() -> { value, done } }`.', 'Generators are single-pass and O(1) lazy.', 'Always prefer `for await...of` for chunked streams/pages.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-MDN'],
  },
  {
    id: 'LES-07-04',
    chapterId: 'CH07',
    order: 4,
    title: 'Error Design: Custom Subclasses & `{ cause }` Chaining (ES2022)',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262', 'ES2025'],
    prerequisites: ['LES-07-01'],
    openingProblem: {
      scenario: 'A user sees `"Cannot read properties of undefined (reading \'items\')"` in a toast while server logs lost the original HTTP 503 network error after a helper caught and re-threw `new Error("Load failed")`.',
      question: 'How do you display clean domain errors to users WITHOUT destroying the underlying technical root cause?',
      reveal: 'Use ES2022 **`new Error("Could not load cart", { cause: err })`**! Callers get a clear human-readable message while logs retain the full nested `.cause` chain and stack trace.',
    },
    whatItIs: 'Robust error handling separates **expected domain failures** (validation errors, HTTP 404/409, cancelled AbortError) from **unexpected programmer bugs** (`TypeError`, invariant violations). Standard tools: `Error` subclasses with `name` + domain fields, `{ cause }` error chaining, and **`Error.isError(x)`** (cross-realm check rolling out in ES2026!).',
    whyItExists: 'Swallowing errors (`catch {}`) hides outages for weeks, while leaking raw stack traces to users confuses learners and can leak internal paths.',
    internals: '`err.cause` is created as a non-enumerable own property so `console.log` / debuggers inspect it cleanly without breaking legacy `Object.keys(err)` code.',
    examples: [
      {
        id: 'EX-L07-04-A',
        label: 'Domain Error Chaining Preserving Root Cause',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function loadConfig(raw) {
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new Error('Invalid settings JSON', { cause: err });
  }
}
try {
  loadConfig('{bad');
} catch (e) {
  console.log(e.message, '<- caused by ->', e.cause.name);
}`,
        expectedOutput: 'Invalid settings JSON <- caused by -> SyntaxError',
        caption: 'UI receives `"Invalid settings JSON"` while observability logs walk `e.cause` to diagnose `SyntaxError`.',
        annotations: [
          { line: 5, note: 'ES2022 `{ cause }` links the original error without string-concatenating stack traces.' },
          { line: 11, note: 'Inspect `e.cause` safely (note it might be any thrown value, not always an Error!).' },
        ],
      },
      {
        id: 'EX-L07-04-B',
        label: 'Never Return From Inside finally {}',
        role: 'failure',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function tricky() {
  try {
    throw new Error('REAL BUG');
  } finally {
    return 'MASKED'; // swallows thrown error silently!
  }
}
console.log(tricky());`,
        expectedOutput: 'MASKED',
        caption: 'A `return` or `throw` inside `finally` silently erases the original exception from `try`!',
        annotations: [
          { line: 5, note: 'Reserve `finally` strictly for cleanup (closing timers, unlocking buttons) — never `return`!' },
        ],
      },
    ],
    whenToUse: ['Catching at architectural boundaries (API client, storage wrapper, event entry points) where you can recover or wrap context with `{ cause }`.'],
    whenNotToUse: ['Never wrap every 3-line helper in empty `try { ... } catch {}` blocks that hide bugs!'],
    alternatives: [{ name: 'Result objects (`{ ok: true, value } | { ok: false, error }`)', tradeoffs: 'Explicit types for expected user input failures (form validation, parser errors) without exception overhead.' }],
    commonMistakes: ['Assuming `catch (err)` is always an `Error` instance (`throw "boom"` is legal in JS!).', 'Putting `return` inside `finally`.'],
    edgeCases: ['`instanceof Error` fails across iframes/realms — prefer `Error.isError` where available or structural checks.'],
    realWorldUse: 'Safe `localStorage` wrappers in Trace (`src/utils/storage.ts`), API boundary error mapping in ST-03/ST-08/ST-13.',
    revisionSummary: ['Always wrap re-thrown boundary errors with `{ cause: err }`.', 'Never silently swallow errors or `return` inside `finally`.', 'Distinguish expected `AbortError`/validation failures from real crashes.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-MDN'],
  },
  {
    id: 'LES-07-05',
    chapterId: 'CH07',
    order: 5,
    title: 'Circular ES Module Dependencies & Well-Known Symbols',
    tier: 'advanced',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-07-02'],
    openingProblem: {
      scenario: 'Module `a.js` imports `VALUE_B` from `b.js`, and `b.js` imports `VALUE_A` from `a.js`. At module top level, reading `VALUE_A` throws `ReferenceError: Cannot access "VALUE_A" before initialization`.',
      question: 'Why do circular *function* imports usually work while circular top-level `const` reads crash?',
      reveal: 'During **Instantiation**, ESM hoists exported `function` declarations completely while `let`/`const` bindings stay in **TDZ** until Evaluation reaches their line! Reading a cyclic `const` before the exporter finishes initializing crashes immediately.',
    },
    whatItIs: 'ES Modules load in three strict phases: **Construction** (fetch + parse), **Instantiation** (allocate live read-only binding slots), and **Evaluation** (execute bodies DFS post-order). Meanwhile **Well-Known Symbols** (`Symbol.iterator`, `Symbol.toPrimitive`, `Symbol.toStringTag`) provide collision-free protocol keys used across JS internals.',
    whyItExists: 'Understanding live bindings explains circular import bugs instantly and shows why splitting shared types/helpers into a third leaf module (`shared.ts`) beats tangled dependency loops.',
    internals: 'Every module executes **at most once** per realm; repeated `import` statements reuse the exact same cached Module Record. Dynamic `import("./ch05.js")` runs asynchronously at runtime, enabling lazy route/chapter code splitting (just like Trace’s 18 chapters & 18 studios!).',
    examples: [
      {
        id: 'EX-L07-05-A',
        label: 'Unique Symbol Keys & Symbol.toPrimitive Protocol',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const money = {
  paise: 49900,
  [Symbol.toPrimitive](hint) {
    return hint === 'string' ? '₹499.00' : this.paise;
  },
};
console.log(\`Price: \${money}\`, money + 100);`,
        expectedOutput: 'Price: ₹499.00 50000',
        caption: 'Well-known `Symbol.toPrimitive` lets objects distinguish string display formatting from numeric math cleanly.',
        annotations: [
          { line: 3, note: 'Template literal passes `hint === "string"`; arithmetic `+` passes `hint === "default"`.' },
        ],
      },
      {
        id: 'EX-L07-05-B',
        label: 'Symbol Identity vs Global Symbol.for()',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `console.log(Symbol('k') === Symbol('k'));
console.log(Symbol.for('k') === Symbol.for('k'));`,
        expectedOutput: 'false\ntrue',
        caption: '`Symbol()` is globally unique every call; `Symbol.for()` shares keys across realms via the global registry.',
        annotations: [
          { line: 1, note: 'Use plain `Symbol()` for guaranteed non-colliding internal keys.' },
        ],
      },
    ],
    whenToUse: ['Dynamic `import()` for route/feature splitting; extracting leaf modules to break circular ESM graphs.'],
    whenNotToUse: ['Do not expect `Symbol` keys to be cryptographically secret (`Object.getOwnPropertySymbols()` reveals them!).'],
    alternatives: [{ name: 'Extract shared leaf module', tradeoffs: 'Makes dependency DAG acyclic (`a → shared`, `b → shared`) — enforced automatically in Trace via `tests/dag.test.ts`!' }],
    commonMistakes: ['Putting mutable initialization logic at module top level inside circular imports.', 'Trying to JSON-serialize `Symbol` properties (`JSON.stringify` drops them silently!).'],
    edgeCases: ['Top-level `await` turns a module into an async dependency delaying every importing parent until resolved.'],
    realWorldUse: 'Trace’s own zero-cycle chapter DAG and lazy chunk architecture (`ch01`–`ch18`, `ST-01`–`ST-18`).',
    revisionSummary: ['ESM = Construct → Instantiate (live slots) → Evaluate.', 'Break circular top-level `const` reads by moving shared pieces into a leaf module.', 'Symbols avoid key collisions — they are NOT private security secrets.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-MDN'],
  },
];
