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
      reveal: 'Check the **exact TC39 proposal stage** and MDN Baseline / Can I Use! In 2024 TC39 inserted **Stage 2.7** (stable design, ready for tests & feedback before Stage 3 implementation lock). As verified for June 30, 2026, **ES2026** ratified exactly 7 features — while `Temporal`, `using`/`await using`, `Atomics.pause`, and `Iterator.zip` reached Stage 4 after cutoff (expected **ES2027**), and **`Decorators`** sits back at **Stage 2.7**!',
    },
    whatItIs: 'TC39 advances every ECMAScript proposal through six rigorous stages:\n- **Stage 0 (Strawperson):** Initial idea.\n- **Stage 1 (Proposal):** Problem statement, champions, and rough API sketch.\n- **Stage 2 (Draft):** Precise spec language shape.\n- **Stage 2.7 (Approved Design — added 2024):** Spec text complete; seeks real-world feedback & Test262 tests before freezing for engines.\n- **Stage 3 (Candidate):** Design frozen; browser engines implement and test in the wild.\n- **Stage 4 (Finished):** Two shipping compliant implementations + Test262 tests merged; enters the next annual ECMA-262 cutoff.\n\n**Verified Snapshot (Dec 2026 baseline):**\n- **ES2025:** Iterator Helpers, Set methods (`union`/`intersection`/`difference`), `RegExp.escape`, `Promise.try`, `Float16Array`, `RegExp` pattern modifiers, Import Attributes (`with`).\n- **ES2026 (17th Ed., ratified June 30, 2026):** `Map`/`WeakMap` `getOrInsert`/`getOrInsertComputed`, `JSON.parse` `context.source` + `JSON.rawJSON`/`isRawJSON`, `Iterator.concat`, `Uint8Array` Base64/Hex, `Math.sumPrecise`, `Error.isError`, `Array.fromAsync`.\n- **Stage 4 (Expected ES2027):** `Temporal`, Explicit Resource Management (`using` / `await using`), `Atomics.pause`, `Iterator.zip`.\n- **Stage 3:** `import defer` (deferred module evaluation).\n- **Stage 2.7:** `Decorators` (reclassified from Stage 3 in May 2026 — verify latest TC39 notes before citing), `Decorator Metadata`, `Immutable ArrayBuffers`, `ShadowRealm`, `Import Bytes`.',
    whyItExists: 'Distinguishing ratified standards from proposals protects production apps from betting on unstable syntax (like the three-year evolution of Decorators) and stops teams from confusing "runs in Chrome Canary" with "safe for all users today".',
    internals: 'Every annual edition cuts off finished Stage 4 proposals around early spring (usually March), publishes the formal ECMA-262 PDF in June, and keeps Test262 as the binding cross-engine conformance contract across V8, SpiderMonkey, and JavaScriptCore. Always treat **Stage 4** as "spec finished" and **MDN Baseline / Can I Use** as "safe to ship without polyfills".',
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
      'Feature-detect or polyfill Stage 4 features (`Temporal`, `using`) until native rollout completes.',
    ],
    whenNotToUse: [
      'Never ship Stage 2.7 proposals (`Decorators`, `ShadowRealm`, `Immutable ArrayBuffers`) without transpilers or explicit experimental flags — syntax can still shift!',
    ],
    alternatives: [
      { name: 'Polyfills & TypeScript/Babel transforms', tradeoffs: 'Unlock newer ergonomics early at the cost of extra bundle bytes and subtle spec-edge differences.' },
    ],
    commonMistakes: [
      'Repeating outdated claims that `Decorators` or `Immutable ArrayBuffers` are Stage 3 without re-checking `tc39/proposals`.',
      'Equating "ES2026 ratified" with "zero users on older mobile Safari/Chrome versions".',
    ],
    edgeCases: [
      'Trace’s own prior `CH17` summary listed `Decorators` and `Immutable ArrayBuffers` as Stage 3 — corrected here to Stage 2.7 with explicit verification caveats.',
      '`using` works strictly inside blocks/functions/modules, NOT as a bare top-level script statement inside REPL sloppiness.',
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
      reveal: '**Reachability**, not "use"! As long as *any* reference chain leads from a GC root (`globalThis`, active Call Stack frames, open timers, registered DOM `addEventListener` callbacks, unclosed `Map` caches) to an object, the GC MUST keep it alive forever.',
    },
    whatItIs: 'JavaScript manages heap memory automatically through tracing **Garbage Collection (GC)** built around **reachability**: starting from roots (globals, active stack frames, active event listeners/timers/Promises), engines trace all reachable object pointers and sweep away everything unreachable. Modern engines (like V8’s Orinoco) combine **Generational Collection** (short-lived young objects collected fast via Scavenger copying; long-lived survivors promoted to Old Space) with incremental/concurrent **Mark-Sweep-Compact** so pauses stay brief. Advanced **weak references** (`WeakMap`, `WeakSet`, ES2021 `WeakRef`, `FinalizationRegistry`) let caches drop entries automatically without keeping objects alive.',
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
      'Never use `WeakRef` or `FinalizationRegistry` as ordinary control flow — use deterministic `try/finally` or Stage 4 `using` instead.',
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
      performance: 'High allocation churn in 60fps animation loops triggers frequent young-gen GC pauses — reuse scratch objects/buffers when profiling proves churn matters.',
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
    internals: 'When objects share the exact same property names added in the exact same order, V8 attaches the same **Hidden Class (Map/Shape)** — allowing property reads `obj.x` to compile into a single fixed memory-offset read via an **Inline Cache (IC)**. Calling `delete obj.x` drops the object into slow dictionary mode! Note these JIT/IC internals are engine-specific (not mandated by ECMA-262), so optimize *only* after measuring real bottlenecks in DevTools Performance.',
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
        caption: 'Initializing optional properties to null/undefined preserves fast Shapes; learn the exact equality abstract ops.',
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
      'Initialize optional properties upfront (`label: null`) inside high-frequency hot data structures.',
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
    realWorldUse: 'Explains library checks (`Array.isArray`), Canvas/WebGL particle performance, and why modern engines execute JS orders of magnitude faster than interpreters.',
    crossCutting: {
      performance: 'Measure before micro-optimizing; prioritize algorithm complexity (`O(n)` vs `O(n²)`) and network/DOM cost over tiny JIT tweaks.',
    },
    linkedQuestionIds: ['PREDICT-17-01', 'CONCEPT-17-03', 'QB-17-P01', 'QB-17-I02'],
    revisionSummary: [
      'Abstract Ops explain exact JS rules: `===` vs `SameValue` (`Object.is`) vs `SameValueZero` (`Map`/`Set`).',
      'Consistent object shapes help V8/SpiderMonkey Inline Caches (engine detail, not spec guarantee).',
      'Use `Array.isArray()` / `Error.isError()` because `instanceof` breaks across Realms.',
    ],
    sources: ['SRC-ECMA262', 'SRC-V8-MAGLEV', 'SRC-MDN'],
  },
];
