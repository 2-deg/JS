import type { ConceptLesson } from '../../types/schema';

export const CH17_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-17-01',
    chapterId: 'CH17',
    order: 1,
    title: 'TC39 Stages (0 → 1 → 2 → 2.7 → 3 → 4), ES2025, ES2026 & Beyond',
    tier: 'advanced',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['ECMA-262', 'ES2025', 'ES2026', 'Stage 4 (ES2027)', 'Stage 3 Proposal', 'Stage 2.7 Proposal'],
    prerequisites: ['LES-01-05'],
    openingProblem: {
      scenario: 'A blog post calls Decorators "standard JavaScript" and calls Temporal "ES2026". Meanwhile, your app ships Temporal without a polyfill and crashes immediately on users’ older browsers!',
      question: 'How do you verify accurately whether a JavaScript feature is ratified, Stage 4, Stage 3, or Stage 2.7 before adopting it in production?',
      reveal: 'Check the **current TC39 proposal registry**, the official ECMA-262 edition, and target-runtime compatibility. The registry lists `Temporal`, Explicit Resource Management, `Atomics.pause`, and Joint Iteration (`Iterator.zip`/`zipKeyed`) as finished with expected publication in 2027; Decorators is Stage 2.7. A proposal-stage label does not prove browser support!',
    },
    whatItIs: 'TC39 advances proposals through stages 0, 1, 2, 2.7, 3, and 4:\n- **Stage 0 (Strawperson):** Initial idea.\n- **Stage 1 (Proposal):** Problem statement, champions, and an initial API sketch.\n- **Stage 2 (Draft):** A more precise proposal and specification shape.\n- **Stage 2.7 (Approved Design):** The design is considered stable while implementation and Test262 feedback continue.\n- **Stage 3 (Candidate):** The design is frozen pending further feedback; engines implement and test it.\n- **Stage 4 (Finished):** The proposal is ready for inclusion in an ECMAScript edition; the registry records an expected publication year.\n\n**Registry snapshot (December 2026):**\n- **Expected 2026 finished proposals include:** Upsert, JSON parse source access, Iterator Sequencing, Uint8Array Base64 conversion, `Math.sumPrecise`, `Error.isError`, and `Array.fromAsync`.\n- **Expected 2027 finished proposals include:** Temporal, Explicit Resource Management, `Atomics.pause`, and Joint Iteration.\n- **Stage 3 includes:** Deferring Module Evaluation (`import defer`).\n- **Stage 2.7 includes:** Decorators, Decorator Metadata, ESM Phase Imports, Immutable ArrayBuffers, ShadowRealm, and Import Bytes.\n\nConsult the official ECMA-262 edition for the definitive list of features actually ratified in each annual standard.',
    whyItExists: 'Distinguishing ratified standards from proposals protects production apps from betting on unstable syntax (like the three-year evolution of Decorators) and stops teams from confusing "runs in Chrome Canary" with "safe for all users today".',
    internals: 'The TC39 registry tracks proposal maturity and expected publication years; the published ECMA-262 edition determines what is actually ratified. Test262 supplies conformance tests, while engine implementations determine real runtime support. Check the current registry, official edition, compatibility data, and your own Node/browser targets independently—none of them alone proves that a feature is safe to ship without a fallback.',
    examples: [
      {
        id: 'EX-L17-01-A',
        label: 'Checking Two ES2026 Features: Error.isError & Math.sumPrecise',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'ES2026 (June 30, 2026 Spec)',
        verification: 'spec_reasoned_browser',
        code: `// ES2026 Error.isError(x) works even across iframes/realms!
console.log(Error.isError(new TypeError('boom'))); // true
console.log(Error.isError({ name: 'Error', message: 'fake' })); // false

// ES2026 Math.sumPrecise avoids classic floating-point cancellation loss
console.log(Math.sumPrecise([1e20, 0.1, -1e20])); // 0.1 (naive loop gives 0!)`,
        caption: 'Verify runtime Baseline coverage before using ES2026 APIs without polyfills — older LTS Node or legacy browsers need fallbacks.',
        annotations: [
          { line: 2, note: 'Inspects the [[ErrorData]] internal slot instead of prototype chain — safe cross-realm.' },
          { line: 3, note: 'Plain spoofed objects with name/message return false.' },
          { line: 6, note: 'Uses compensated summation (Shewchuk-style) so huge terms do not wipe out 0.1.' },
        ],
      },
      {
        id: 'EX-L17-01-B',
        label: 'Explicit Resource Management: using / await using (Stage 4 / Exp. ES2027)',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Stage 4 Proposal (Expected ES2027)',
        verification: 'spec_reasoned_browser',
        code: `// Concept preview — check Baseline / transpiler support before shipping!
function acquireLock(name) {
  return {
    name,
    [Symbol.dispose]() {
      // Runs deterministically when exiting the block — even on throw!
    },
  };
}

function work() {
  using lock = acquireLock('db-tx');
  // ... work with lock ...
} // lock[Symbol.dispose]() runs automatically here!`,
        caption: 'Note the distinction: `using` eliminates repetitive try/finally resource cleanup once supported by your target runtime/compiler.',
        annotations: [
          { line: 5, note: 'Well-known symbol implementing synchronous disposal (async uses Symbol.asyncDispose).' },
          { line: 12, note: '`using` binds the disposable resource strictly to the enclosing block scope.' },
          { line: 14, note: 'Guaranteed deterministic teardown at block exit (LIFO order for multiple `using` bindings).' },
        ],
      },
    ],
    whenToUse: [
      'Adopt ES2025/ES2026 features in production once MDN Baseline / Can I Use matches your browser/Node support policy.',
      'Use compatibility data and appropriate transforms or polyfills for features such as `Temporal` and `using` until target runtimes support them.',
    ],
    whenNotToUse: [
      'Do not treat active proposals as production-ready. Use a transpiler, polyfill, or runtime flag only when your toolchain explicitly supports that proposal and its semantics.',
    ],
    alternatives: [
      { name: 'Polyfills & TypeScript/Babel transforms', tradeoffs: 'Unlock newer ergonomics early at the cost of extra bundle bytes and subtle spec-edge differences.' },
    ],
    commonMistakes: [
      'Repeating outdated claims that `Decorators` or `Immutable ArrayBuffers` are Stage 3 without re-checking `tc39/proposals`.',
      'Equating "ES2026 ratified" with "zero users on older mobile Safari/Chrome versions".',
    ],
    edgeCases: [
      'Proposal repositories can contain outdated status text; use the central TC39 registry to resolve conflicting labels.',
      'Check the exact `using` grammar and runtime/transpiler support rather than assuming a snippet will parse in every JavaScript host.',
    ],
    realWorldUse: 'Planning JS/TS migrations, evaluating Babel/SWC plugins, and answering senior standards questions accurately.',
    crossCutting: {
      compatibility: 'Verify every new feature against MDN Baseline, Can I Use, and Node.js release notes (`SRC-CANIUSE`, `SRC-TC39`, `SRC-NODE-REL`).',
    },
    linkedQuestionIds: ['MCQ-17-01', 'CONCEPT-17-01', 'QB-17-M01', 'QB-17-I01'],
    revisionSummary: [
      'TC39 stages: 0 → 1 → 2 → **2.7** (added 2024) → 3 → 4.',
      'ES2026 (June 30, 2026): `getOrInsert`/`getOrInsertComputed`, `JSON.parse` `context.source`/`rawJSON`, `Iterator.concat`, `Uint8Array` Base64/Hex, `Math.sumPrecise`, `Error.isError`, `Array.fromAsync`.',
      'Stage 4 exp. ES2027: `Temporal`, `using`/`await using`, `Atomics.pause`, `Iterator.zip`. Stage 3: `import defer`. Stage 2.7: `Decorators`, `Immutable ArrayBuffers`, `ShadowRealm`.',
    ],
    sources: ['SRC-TC39', 'SRC-ECMA262', 'SRC-TEST262', 'SRC-CANIUSE'],
  },
  {
    id: 'LES-17-02',
    chapterId: 'CH17',
    order: 2,
    title: 'Garbage Collection, Memory Leaks, WeakRef & FinalizationRegistry',
    tier: 'advanced',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262', 'V8 Engine-Specific'],
    prerequisites: ['LES-04-02', 'LES-05-03'],
    openingProblem: {
      scenario: 'A single-page dashboard starts at 45 MB RAM and climbs to 1.4 GB after users navigate between tabs 30 times. Yet JavaScript has automatic Garbage Collection — why was memory NEVER freed?',
      question: 'What exact condition prevents the garbage collector from reclaiming an object you stopped using?',
      reveal: '**Reachability**, not whether the code still appears to use the object. While a reference chain from a GC root (`globalThis`, active stack frames, open timers, registered listeners, or an unbounded `Map` cache) keeps an object reachable, the collector cannot reclaim it.',
    },
    whatItIs: 'JavaScript manages heap memory automatically through tracing **Garbage Collection (GC)** built around **reachability**: starting from roots (globals, active stack frames, active event listeners/timers/Promises), engines trace all reachable object pointers and sweep away everything unreachable. Modern engines (like V8’s Orinoco) combine **Generational Collection** (short-lived young objects collected fast via Scavenger copying; long-lived survivors promoted to Old Space) with incremental/concurrent **Mark-Sweep-Compact** so pauses stay brief. Advanced **weak references** include `WeakMap`/`WeakSet`, which avoid strongly retaining keys, and ES2021 `WeakRef`/`FinalizationRegistry`, which provide weak observation with nondeterministic timing and must not drive critical cleanup.',
    whyItExists: 'GC frees developers from manual `malloc`/`free` crashes, while understanding reachability prevents the 5 classic SPA memory leaks: forgotten timers/intervals, detached DOM nodes retained in variables/listeners, unbounded global caches (`new Map()` with no eviction), accidental closures capturing large buffers, and forgotten `AbortController`/WebSocket subscriptions.',
    internals: 'Note an engine-level distinction: ECMA-262 **does NOT specify** when or how GC runs (only observable reachability boundaries), whereas Generational Young/Old spaces and Hidden Classes/Shapes are engine implementations (V8/SpiderMonkey/JSC). Never rely on `FinalizationRegistry` callbacks for critical resource cleanup (like closing DB locks or flushing files) — GC timing is deliberately non-deterministic!',
    doodle: {
      speaker: 'sweeper',
      mood: 'busy',
      speech: 'If even ONE forgotten listener still points at that giant DOM tree, my hands are tied — I cannot sweep it!',
      caption: 'Sweeper reclaims only objects unreachable from GC roots.',
    },
    examples: [
      {
        id: 'EX-L17-02-A',
        label: 'Detached Listener Leak vs AbortController Cleanup',
        role: 'alternative',
        language: 'js',
        runtimeLabel: 'Browser DOM (WHATWG)',
        verification: 'spec_reasoned_browser',
        code: `// ✅ Clean teardown: one AbortController removes ALL listeners together
function mountWidget(el, largeDataset) {
  const ac = new AbortController();
  const count = largeDataset.length; // extract tiny primitive — don't close over whole dataset!

  window.addEventListener('resize', () => {
    el.dataset.count = String(count);
  }, { signal: ac.signal });

  return () => ac.abort(); // call when widget unmounts!
}`,
        caption: 'Extracting small primitives avoids retaining large datasets in closures, and AbortController.abort() detaches listeners cleanly.',
        annotations: [
          { line: 3, note: 'Creates one cancellation handle shared by any number of event listeners or fetch calls.' },
          { line: 4, note: 'Stores just the integer count instead of keeping largeDataset alive inside the resize closure.' },
          { line: 8, note: 'Passing { signal } auto-removes the window listener when ac.abort() fires.' },
          { line: 10, note: 'Unmount cleanup releases both window → handler AND handler → el references.' },
        ],
      },
    ],
    whenToUse: [
      'Always pair every `addEventListener`, `setInterval`, `Observer`, and WebSocket opened during component mount with teardown on unmount (`AbortController` makes this effortless).',
      'Bound every cache by max size (LRU) or key lifetime (`WeakMap`).',
    ],
    whenNotToUse: [
      'Never use `WeakRef` or `FinalizationRegistry` as ordinary control flow — use deterministic `try/finally` or `using` where the target runtime/transpiler supports it.',
    ],
    alternatives: [
      { name: 'Chrome DevTools Memory → Heap Snapshots (Retainers view)', tradeoffs: 'Take 3 snapshots (Before → Action → After GC), filter "Detached HTML", and read the Retainers chain straight to the leak.' },
    ],
    commonMistakes: [
      'Assuming "setting `obj = null` deletes it everywhere" (only removes one reference; if another array or listener still points to it, it stays!).',
      'Using an unbounded module-level `const cache = new Map()` storing user responses forever.',
    ],
    edgeCases: [
      'Circular references (`a.b = b; b.a = a`) are NOT leaks in modern mark-and-sweep GC — once neither is reachable from a root, both are reclaimed cleanly!',
    ],
    realWorldUse: 'Long-running web apps (Gmail, Figma, Slack, dashboards) stay crisp for days by tearing down observers/listeners and bounding caches.',
    crossCutting: {
      performance: 'High allocation churn in animation loops can increase GC pressure. Reuse scratch objects or buffers only when target-engine profiling shows a benefit; collection may also be incremental or concurrent.',
    },
    linkedQuestionIds: ['MCQ-17-02', 'CONCEPT-17-02', 'QB-17-M02', 'QB-17-S01'],
    revisionSummary: [
      'GC frees **unreachable** objects (circular refs are NOT leaks under mark-and-sweep).',
      'Top SPA leaks: unremoved listeners, active intervals, unbounded `Map` caches, detached DOM nodes, closures retaining large buffers.',
      'GC mechanics (Generational, Scavenger) are engine details — never rely on `FinalizationRegistry` for critical teardown.',
    ],
    sources: ['SRC-ECMA262', 'SRC-V8-MAGLEV', 'SRC-MDN'],
  },
  {
    id: 'LES-17-03',
    chapterId: 'CH17',
    order: 3,
    title: 'Abstract Operations, Engine Optimization (Shapes/IC/JIT) & Cross-Realm Semantics',
    tier: 'advanced',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262', 'V8 Engine-Specific'],
    prerequisites: ['LES-02-07', 'LES-06-02'],
    openingProblem: {
      scenario: 'A helper function checks `if (val instanceof Array)` and passes every unit test. Inside an iframe-based rich-text editor, an array created in the parent frame fails the check and crashes!',
      question: 'Why does ECMA-262 define internal checks like Array.isArray() and Error.isError() instead of telling developers to use instanceof?',
      reveal: 'Each browser tab, iframe, and Web Worker creates a separate **Realm** with its own built-in `Array.prototype` and `Error.prototype`. `instanceof` compares prototype identities across mismatched realms (`false`), whereas `Array.isArray` and `Error.isError` inspect internal spec slots (`true` across every realm)!',
    },
    whatItIs: 'Reading ECMA-262 stops feeling cryptic once you understand three ideas: (1) **Abstract Operations** are spec-only helper algorithms — such as `ToPrimitive`, `ToNumber`, `ToString`, `ToPropertyKey`, `SameValue` (`Object.is`), and `SameValueZero` (`Map`/`Set`/`includes`) — explaining *exact* language edge cases. (2) **Engine Optimizations** (V8 Hidden Classes / SpiderMonkey Shapes, Inline Caches, Ignition bytecode → Maglev/Sparkplug → TurboFan optimizing JIT) accelerate predictable code where objects keep consistent property shapes and functions stay monomorphic. (3) **Realms** isolate intrinsic prototypes (`Object`, `Array`, `Error`, `Promise`) per global environment.',
    whyItExists: 'Knowing *spec invariants* separately from *V8 optimizations* stops cargo-cult myths ("always avoid `.forEach`" or "use bitwise hacks") while giving you real intuition for why deleting properties (`delete obj.x`) or randomly mixing argument types slows hot loops.',
    internals: 'Some engines use hidden classes or shapes and inline caches to optimize property access when objects have consistent layouts. Deleting or adding properties can change those layouts, but behavior differs by engine and optimization tier; these are implementation details, not ECMA-262 guarantees. Optimize only after measuring a real bottleneck in the target runtime.',
    examples: [
      {
        id: 'EX-L17-03-A',
        label: 'Consistent Shapes vs Dynamic Key Deletion',
        role: 'alternative',
        language: 'js',
        runtimeLabel: 'V8 / SpiderMonkey / JSC Intuition',
        verification: 'verified_node_v22',
        code: `// ✅ Consistent shape: every point adds x then y in identical order
function makePoint(x, y, label = null) {
  return { x, y, label }; // always has all 3 properties from birth
}

// SameValue vs SameValueZero vs Strict === comparison:
console.log(NaN === NaN);            // false
console.log(Object.is(NaN, NaN));    // true  (SameValue)
console.log(new Set([NaN, NaN]).size); // 1   (SameValueZero!)
console.log(-0 === +0, Object.is(-0, +0)); // true false`,
        caption: 'Initializing optional properties can keep object layouts consistent in some engines; learn the equality operations and profile before relying on shape optimizations.',
        annotations: [
          { line: 3, note: 'All instances share one Shape/Hidden Class — Inline Caches stay monomorphic and fast.' },
          { line: 7, note: 'IsStrictlyEqual (===): NaN !== NaN, -0 === +0.' },
          { line: 8, note: 'SameValue (Object.is): NaN equals NaN, -0 differs from +0.' },
          { line: 9, note: 'SameValueZero (Set, Map, Array.includes): NaN equals NaN, -0 equals +0.' },
        ],
      },
    ],
    whenToUse: [
      'Use `Array.isArray()` and ES2026 `Error.isError()` for cross-realm checks.',
      'Initialize optional properties upfront (`label: null`) when consistent object layouts matter and target-engine profiling shows a benefit.',
    ],
    whenNotToUse: [
      'Do not prematurely micro-optimize cold UI handlers — write clear idiomatic code first and profile real bottlenecks.',
    ],
    alternatives: [
      { name: 'TypedArrays (`Float64Array`, `Int32Array`)', tradeoffs: 'Predictable contiguous unboxed numeric memory for audio, physics, graphics, and Canvas math.' },
    ],
    commonMistakes: [
      'Assuming V8 Maglev/TurboFan specifics are guaranteed rules of ECMAScript across all engines.',
      'Confusing `SameValue` (`Object.is`) with `SameValueZero` (`Map`/`Set` keys treat `-0` and `+0` as equal!).',
    ],
    edgeCases: [
      'Note `ShadowRealm` (Stage 2.7 proposal) aims to create lightweight isolated JS evaluation realms without full iframe DOM overhead — NOT yet standard.',
    ],
    realWorldUse: 'Explains library checks such as `Array.isArray`, cross-realm semantics, and why engine-specific optimizations require measurement rather than blanket rules.',
    crossCutting: {
      performance: 'Measure before micro-optimizing; prioritize algorithm complexity (`O(n)` vs `O(n²)`) and network/DOM cost over tiny JIT tweaks.',
    },
    linkedQuestionIds: ['PREDICT-17-01', 'CONCEPT-17-03', 'QB-17-P01', 'QB-17-I02'],
    revisionSummary: [
      'Abstract Ops explain exact JS rules: `===` vs `SameValue` (`Object.is`) vs `SameValueZero` (`Map`/`Set`).',
      'Consistent object layouts can help some engine optimizations; shapes and inline caches are not ECMAScript guarantees.',
      'Use `Array.isArray()` / `Error.isError()` because `instanceof` breaks across Realms.',
    ],
    sources: ['SRC-ECMA262', 'SRC-V8-MAGLEV', 'SRC-MDN'],
  },
];
