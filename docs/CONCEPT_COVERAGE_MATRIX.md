# TRACE 2.0 — Concept Coverage Matrix

> **Honesty Rule:** Keyword presence in a badge, glossary entry, or quiz prompt **does NOT count as a taught concept**. A concept moves from `Gap` / `Basic` → `Comprehensive` only when it has a standalone `ConceptLesson` meeting `docs/EDUCATIONAL_QUALITY_RUBRIC.md` (with annotated code, diagram/visual where helpful, edge cases, misconceptions, and linked practice items).

## Status Legend
- `MISSING` — Absent from chapter/depth/storyboard prose at `a63ff4a`.
- `MENTIONED` — Named briefly (`≤12w`) without mechanism/syntax lesson.
- `BASIC` — 1-sentence flashcard summary (`13–24w`) at `a63ff4a`.
- `INTERMEDIATE` — Brief prose reinforced by a diagram/table/trace/sim at `a63ff4a`.
- `COMPREHENSIVE` — Full TRACE 2.0 `ConceptLesson` (`~400–800w+` prose + line-by-line annotated code + verified links).

## Track A — Foundations & Missing Beginner Syntax (`CH01`–`CH02`)

| Concept ID | Concept | Ch | Prerequisites | Baseline (`a63ff4a`) | Target Phase | Linked Assets |
| --- | --- | --- | --- | --- | --- | --- |
| `LES-01-01` | How the Internet Works: URL, DNS, TCP/TLS, HTTP/HTTPS | CH01 | None | `MISSING` (`DNS` word only) | Phase 3 | New diagram, `ST-01` |
| `LES-01-02` | Browser Architecture & Process Model | CH01 | `LES-01-01` | `BASIC` | Phase 3 | New diagram |
| `LES-01-03` | HTML, CSS & JS Separation + Progressive Enhancement | CH01 | `LES-01-02` | `INTERMEDIATE` | Phase 3 | `EX-01-ALT`, Layer table |
| `LES-01-04` | Critical Rendering Path (DOM, CSSOM, Render Tree, Layout, Paint, Composite) | CH01 | `LES-01-02` | `INTERMEDIATE` | Phase 3 | `render-pipeline` |
| `LES-01-05` | JavaScript History, ECMAScript vs Host APIs & Standards Bodies | CH01 | `LES-01-03` | `BASIC` | Phase 3 | `sources.ts` |
| `LES-01-06` | Script Loading: classic vs `async` vs `defer` vs `type="module"` & Preload Scanner | CH01 | `LES-01-04` | `INTERMEDIATE` | Phase 3 | `script-loading`, new sim |
| `LES-01-07` | Strict Mode, DevTools Orientation & Realms Overview | CH01 | `LES-01-05` | `BASIC` | Phase 3 | `LES-17-03` |
| `LES-02-01` | Syntax Fundamentals, Statements, Expressions, Semicolons & ASI | CH02 | `LES-01-05` | `MISSING` | Phase 3 | New annotated examples |
| `LES-02-02` | Comments (`//`, `/* */`), Documentation & Readable Naming | CH02 | `LES-02-01` | `MISSING` | Phase 3 | New annotated examples |
| `LES-02-03` | Variables & Constants: `var`, `let`, `const`, Assignment & Binding vs Value | CH02 | `LES-02-01` | `INTERMEDIATE` | Phase 3 | Lab sims, `LES-04-02` |
| `LES-02-04` | The 7 Primitives vs Objects (`typeof`, `null` bug, `Symbol`, `BigInt`) | CH02 | `LES-02-03` | `BASIC` | Phase 3 | `equality-tree` |
| `LES-02-05` | Operators, Associativity & Precedence (Arithmetic, Comparison, Logical, `??`, `?.`, Ternary, Bitwise) | CH02 | `LES-02-04` | `MISSING` | Phase 3 | New Precedence Explorer lab |
| `LES-02-06` | Type Conversion & Implicit Coercion (`ToPrimitive`, `ToNumber`, `ToString`, Truthy/Falsy) | CH02 | `LES-02-04` | `INTERMEDIATE` | Phase 3 | Lab sims |
| `LES-02-07` | Equality: `==` vs `===` vs `Object.is` & `Error.isError` [ES2026] | CH02 | `LES-02-06` | `INTERMEDIATE` | Phase 3 | `equality-tree` |
| `LES-02-08` | Control Flow: `if` / `else if` / `else` & `switch` Fall-Through | CH02 | `LES-02-05` | `MISSING` | Phase 3 | New annotated examples |
| `LES-02-09` | Loops: `for`, `while`, `do...while`, `for...in`, `for...of`, `break`, `continue` | CH02 | `LES-02-08` | `MISSING` | Phase 3 | New Loop Visualizer lab |
| `LES-02-10` | Error Handling Foundations: `try` / `catch` / `finally`, `throw`, Error Subclasses & `cause` | CH02 | `LES-02-08` | `MENTIONED` | Phase 3 | New annotated examples |

## Track B — Core JavaScript (`CH03`–`CH06`)

| Concept ID | Concept | Ch | Prerequisites | Baseline (`a63ff4a`) | Target Phase |
| --- | --- | --- | --- | --- | --- |
| `LES-03-01` | Function Declarations, Expressions & Arrow Functions | CH03 | `LES-02-08` | `BASIC` (badge only in `theoryPoints`) | Phase 4 |
| `LES-03-02` | Parameters, Arguments, Defaults, Rest & Spread | CH03 | `LES-03-01` | `BASIC` | Phase 4 |
| `LES-03-03` | First-Class Functions, Callbacks & Higher-Order Functions | CH03 | `LES-03-01` | `BASIC` | Phase 4 |
| `LES-03-04` | Pure Functions, Side Effects, Composition, Currying & Partial Application | CH03 | `LES-03-03` | `INTERMEDIATE` | Phase 4 |
| `LES-03-05` | Recursion, Base Cases & Call Stack Overflow | CH03 | `LES-03-01` | `MENTIONED` | Phase 4 |
| `LES-04-01` | Lexical Environments, Scope Chain & Shadowing | CH04 | `LES-03-01` | `BASIC` (missing `theoryPoint`) | Phase 4 |
| `LES-04-02` | Execution Contexts, Creation Phase, Hoisting & Temporal Dead Zone | CH04 | `LES-04-01` | `INTERMEDIATE` | Phase 4 |
| `LES-04-03` | Closures as Live Bindings, Loop Traps & Memory Retention | CH04 | `LES-04-01` | `INTERMEDIATE` (sims) | Phase 4 |
| `LES-04-04` | Dynamic vs Lexical `this`, 5 Binding Rules, `call`/`apply`/`bind` | CH04 | `LES-03-01`, `LES-04-02` | `INTERMEDIATE` | Phase 4 |
| `LES-05-01` | Strings: Immutability, Methods (`slice`, `padStart`, `replaceAll`, `normalize`), Tagged Templates | CH05 | `LES-02-04` | `MISSING` | Phase 4 |
| `LES-05-02` | Unicode: UTF-16 Code Units, Code Points & `Intl.Segmenter` Graphemes | CH05 | `LES-05-01` | `INTERMEDIATE` | Phase 4 |
| `LES-05-03` | Arrays: Mutation vs ES2023 Copy Methods, `map`/`filter`/`reduce`/`flatMap`, Sparse Arrays | CH05 | `LES-02-09`, `LES-03-03` | `MENTIONED` | Phase 4 |
| `LES-05-04` | Objects, Destructuring, Optional Chaining & `Object.groupBy` / `Map.groupBy` | CH05 | `LES-02-04` | `BASIC` | Phase 4 |
| `LES-05-05` | `Map`, `Set`, `WeakMap`, `WeakSet`, ES2025 Set Algebra & ES2026 `getOrInsert` Upsert | CH05 | `LES-05-04` | `BASIC` (Upsert `MISSING`) | Phase 4 |
| `LES-05-06` | Shallow vs Deep Copy, `structuredClone`, JSON Traps & ES2026 `JSON.parse` `context.source` | CH05 | `LES-05-04` | `BASIC` (`context.source` `MISSING`) | Phase 4 |
| `LES-05-07` | Regular Expressions: Syntax, Flags, Groups, Lookaround, ReDoS & ES2025 `RegExp.escape()` | CH05 | `LES-05-01` | `MISSING` (only `escape` named) | Phase 4 |
| `LES-05-08` | `Date` API Pitfalls, `Intl.*` (`NumberFormat`, `DateTimeFormat`, `Collator`, `PluralRules`) | CH05 | `LES-05-04` | `MENTIONED` | Phase 4 |
| `LES-05-09` | IEEE-754 Precision, `BigInt`, ES2026 `Math.sumPrecise` & Binary Data (`ArrayBuffer`, TypedArrays, `Float16Array`, `DataView`, Base64/Hex) | CH05 | `LES-02-04` | `INTERMEDIATE` | Phase 4 |
| `LES-06-01` | Object Identity, Mutation, Property Descriptors & Getters/Setters | CH06 | `LES-05-04` | `BASIC` | Phase 4 |
| `LES-06-02` | Object Immutability: `Object.freeze` vs `Object.seal` vs `Object.preventExtensions` | CH06 | `LES-06-01` | `MISSING` | Phase 4 |
| `LES-06-03` | Prototypes, `[[Prototype]]` Delegation Chain & `Object.hasOwn` | CH06 | `LES-06-01` | `BASIC` (no `theoryPoint`) | Phase 4 |
| `LES-06-04` | Constructors, ES2015+ Classes, `super`, `static` & Private `#fields` | CH06 | `LES-06-03` | `BASIC` | Phase 4 |
| `LES-06-05` | Composition vs Inheritance & Mixin Trade-offs | CH06 | `LES-06-04` | `BASIC` (no `theoryPoint`) | Phase 4 |
| `LES-06-06` | `Symbol` Well-Known Symbols, `Proxy` Traps Catalog & `Reflect` Invariants | CH06 | `LES-06-03` | `BASIC` (traps `MISSING`) | Phase 4 |

## Track C — Iteration, Modules & Advanced Semantics (`CH07`, `CH17`)

| Concept ID | Concept | Ch | Prerequisites | Baseline (`a63ff4a`) | Target Phase |
| --- | --- | --- | --- | --- | --- |
| `LES-07-01` | Iterable & Iterator Protocols (`Symbol.iterator`, custom iterables, closing via `return()`) | CH07 | `LES-06-06` | `BASIC` | Phase 5 |
| `LES-07-02` | Generators (`function*`, `yield`, `yield*`, two-way communication) | CH07 | `LES-07-01` | `BASIC` | Phase 5 |
| `LES-07-03` | ES2025 Iterator Helpers & ES2026 `Iterator.concat` + Stage 4 `Iterator.zip` | CH07 | `LES-07-01` | `MENTIONED` (`concat`/`zip` `MISSING`) | Phase 5 |
| `LES-07-04` | Async Iterables (`for await...of`) & ES2026 `Array.fromAsync` | CH07 | `LES-07-02`, `LES-08-03` | `MENTIONED` | Phase 5 |
| `LES-07-05` | ES Modules 3-Phase Lifecycle, Live Bindings vs CommonJS Copies & Import Attributes (`with`) | CH07 | `LES-01-06` | `INTERMEDIATE` | Phase 5 |
| `LES-07-06` | Dynamic `import()`, Code Splitting & Circular Dependencies (ESM vs CJS) | CH07 | `LES-07-05` | `MISSING` (circular trace) | Phase 5 |
| `LES-17-01` | Abstract Operations (`ToPrimitive`, `OrdinaryGet`, `IsStrictlyEqual`) | CH17 | `LES-02-06`, `LES-06-03` | `MENTIONED` | Phase 5 |
| `LES-17-02` | V8 Engine Pipeline (Engine-Specific vs Spec) & Hidden Classes / Inline Caches | CH17 | `LES-06-03` | `INTERMEDIATE` | Phase 5 |
| `LES-17-03` | Cross-Realm Semantics (`Array.isArray`, `Error.isError`), `ShadowRealm` [Stage 2.7] | CH17 | `LES-01-07`, `LES-02-07` | `BASIC` (`ShadowRealm` `MISSING`) | Phase 5 |
| `LES-17-04` | Memory Management, GC Algorithms (Scavenger / Mark-and-Sweep / Tri-Color), `WeakRef` & `FinalizationRegistry` | CH17 | `LES-04-03` | `BASIC` | Phase 5 |
| `LES-17-05` | `SharedArrayBuffer`, `Atomics` & Stage 4 `Atomics.pause` (COOP/COEP) | CH17 | `LES-11-04` | `INTERMEDIATE` (`pause` `MISSING`) | Phase 5 |
| `LES-17-06` | TC39 Stages (`0, 1, 2, 2.7, 3, 4`), ES2025/ES2026 Catalog, Stage 4 `Temporal` & `using`, Stage 3 `import defer`, Stage 2.7 `Decorators` / `Immutable ArrayBuffers` | CH17 | `LES-01-05` | `BASIC` (**stale Stage 3 labels**) | Phase 5 |

## Track D — Asynchronous, DOM, Networking & Browser APIs (`CH08`–`CH11`)

| Concept ID | Concept | Ch | Prerequisites | Baseline (`a63ff4a`) | Target Phase |
| --- | --- | --- | --- | --- | --- |
| `LES-08-01` | Callbacks, Inversion of Control & Error-First Conventions | CH08 | `LES-03-03` | `BASIC` | Phase 6 |
| `LES-08-02` | Promises Internals, Chaining, Rejection Propagation & `Promise.try` [ES2025] / `withResolvers` | CH08 | `LES-08-01` | `INTERMEDIATE` | Phase 6 |
| `LES-08-03` | `async` / `await`, Microtask Suspension & Sequential vs Parallel Waterfalls | CH08 | `LES-08-02` | `INTERMEDIATE` | Phase 6 |
| `LES-08-04` | Promise Combinators (`all`, `allSettled`, `race`, `any`) & Failure Semantics | CH08 | `LES-08-02` | `INTERMEDIATE` | Phase 6 |
| `LES-08-05` | Event Loop, Tasks vs Microtasks, Render Timing, Starvation & Timers | CH08 | `LES-08-03` | `INTERMEDIATE` | Phase 6 |
| `LES-08-06` | `AbortController`, Cancellation, Race Conditions & Concurrency vs Parallelism | CH08 | `LES-08-03` | `BASIC` | Phase 6 |
| `LES-09-01` | DOM Tree, Nodes vs Elements, Traversal, Safe Creation & Attributes vs Properties | CH09 | `LES-01-04` | `BASIC` | Phase 6 |
| `LES-09-02` | Events: `addEventListener`, Options (`once`, `passive`, `signal`), Capture/Target/Bubble, Delegation | CH09 | `LES-09-01` | `BASIC` | Phase 6 |
| `LES-09-03` | Forms, `FormData`, Constraint Validation API & Accessible Error Summaries | CH09 | `LES-09-02` | `MISSING` (`FormData`) | Phase 6 |
| `LES-09-04` | Keyboard/Pointer Interactions, Focus Management, Native `<dialog>` & WAI-ARIA | CH09 | `LES-09-02` | `MISSING` (no `theoryPoint`) | Phase 6 |
| `LES-09-05` | Observers (`IntersectionObserver`, `ResizeObserver`, `MutationObserver`) | CH09 | `LES-09-01` | `BASIC` | Phase 6 |
| `LES-09-06` | Web Components: Custom Elements Lifecycle, `<template>`/`<slot>`, Shadow DOM & `composed` Events | CH09 | `LES-09-02` | `MENTIONED` (`customElements` `MISSING`) | Phase 6 |
| `LES-10-01` | HTTP Methods, Status Code Taxonomy (`2xx`–`5xx`), Headers & Caching (`Cache-Control`, `ETag`) | CH10 | `LES-01-01` | `BASIC` (status table `MISSING`) | Phase 6 |
| `LES-10-02` | `fetch()`, `res.ok` Guard, JSON Parsing, Request/Response Streams & Runtime Validation | CH10 | `LES-10-01`, `LES-08-03` | `BASIC` | Phase 6 |
| `LES-10-03` | CORS, Simple vs Preflight Requests & `Access-Control-*` Headers | CH10 | `LES-10-01` | `INTERMEDIATE` (headers `MISSING`) | Phase 6 |
| `LES-10-04` | Auth, Cookies (`HttpOnly`, `Secure`, `SameSite`), Credentials, CSRF & Pagination | CH10 | `LES-10-03` | `BASIC` | Phase 6 |
| `LES-10-05` | Retries, Exponential Backoff + Jitter, Timeouts (`AbortSignal.timeout`/`any`) & Idempotency | CH10 | `LES-08-06`, `LES-10-02` | `INTERMEDIATE` | Phase 6 |
| `LES-10-06` | Real-Time Transports: Polling, SSE (`EventSource`) & WebSockets Lifecycle | CH10 | `LES-10-02` | `MENTIONED` | Phase 6 |
| `LES-11-01` | Client Storage Matrix (`localStorage`, `sessionStorage`, Cookies, IndexedDB, Cache API) | CH11 | `LES-10-04` | `BASIC` | Phase 6 |
| `LES-11-02` | URL, `URLSearchParams`, History API & Navigation API | CH11 | `LES-01-01` | `BASIC` | Phase 6 |
| `LES-11-03` | `File`, `Blob`, `FileReader`, Object URLs, Clipboard, Permissions & Device APIs | CH11 | `LES-05-09` | `MISSING` (`File`/`Blob`) | Phase 6 |
| `LES-11-04` | Web Workers, `postMessage`, Transferables & `BroadcastChannel` | CH11 | `LES-08-06` | `BASIC` (`BroadcastChannel` `MISSING`) | Phase 6 |
| `LES-11-05` | Service Workers, Lifecycle (`waiting`/`skipWaiting`), Offline Strategies & PWAs | CH11 | `LES-11-01`, `LES-10-02` | `INTERMEDIATE` | Phase 6 |
| `LES-11-06` | Media (`HTMLMediaElement`, MSE), Canvas/SVG & Storage Partitioning / Privacy Limits | CH11 | `LES-09-01` | `MISSING` (Media) | Phase 6 |

## Track E — Professional Engineering & Capstone (`CH12`–`CH16`, `CH18`)

| Concept ID | Concept | Ch | Prerequisites | Baseline (`a63ff4a`) | Target Phase |
| --- | --- | --- | --- | --- | --- |
| `LES-12-01` | Systematic Debugging, DevTools Breakpoints, Call Stack & Error Cause Chaining | CH12 | `LES-02-10` | `BASIC` | Phase 7 |
| `LES-12-02` | Testing Pyramid, Unit/Integration/E2E, AAA, Mocking, Fake Timers & `jsdom` Limits | CH12 | `LES-12-01` | `BASIC` (no `theoryPoints`) | Phase 7 |
| `LES-12-03` | Git Workflow, Code Review, Branching, PR Hygiene & Conventional Commits | CH12 | None | `MISSING` | Phase 7 |
| `LES-12-04` | npm, Lockfiles, Supply-Chain Security, ESLint/Prettier, Bundlers, Transpilers, Module Formats & Source Maps | CH12 | `LES-07-05` | `BASIC` (`ESLint`/formats thin) | Phase 7 |
| `LES-13-01` | Rendering Pipeline, Reflow/Layout Thrashing, Compositor Layers & `requestAnimationFrame` | CH13 | `LES-01-04` | `BASIC` | Phase 7 |
| `LES-13-02` | Core Web Vitals (LCP/INP/CLS), `PerformanceObserver`, Profiling & `scheduler.yield` | CH13 | `LES-13-01` | `BASIC` (`PerformanceObserver` `MISSING`) | Phase 7 |
| `LES-13-03` | Debounce, Throttle, Lazy Loading, Code Splitting & Virtualization | CH13 | `LES-04-03`, `LES-09-05` | `INTERMEDIATE` | Phase 7 |
| `LES-13-04` | Heap Profiling & Diagnosing the 4 Classic Memory Leak Classes | CH13 | `LES-17-04` | `BASIC` | Phase 7 |
| `LES-14-01` | Same-Origin Policy, XSS Families, Safe DOM Sinks & Output Encoding | CH14 | `LES-09-01`, `LES-10-03` | `BASIC` | Phase 7 |
| `LES-14-02` | CSP3 (Nonces, Hashes, `frame-ancestors`), Trusted Types & Reporting | CH14 | `LES-14-01` | `BASIC` | Phase 7 |
| `LES-14-03` | CSRF, AuthN vs AuthZ, OAuth/PKCE/JWT Pitfalls, Secrets & Dependency Risks | CH14 | `LES-10-04` | `BASIC` | Phase 7 |
| `LES-14-04` | Prototype Pollution, URL Allowlisting, `postMessage` Origin Validation & Clickjacking | CH14 | `LES-06-03` | `BASIC` | Phase 7 |
| `LES-15-01` | Unidirectional State Flow, Pure Reducers, Pub/Sub & Event-Driven Architecture | CH15 | `LES-03-04` | `INTERMEDIATE` (`EDA` `MISSING`) | Phase 7 |
| `LES-15-02` | MVC, Component Patterns, Immutability, Signals vs VDOM vs Vanilla | CH15 | `LES-15-01` | `BASIC` | Phase 7 |
| `LES-15-03` | Client-Side Routing, URL as State, Optimistic UI & Resilient Loading/Error/Empty States | CH15 | `LES-11-02`, `LES-10-05` | `INTERMEDIATE` | Phase 7 |
| `LES-16-01` | Node.js Fundamentals, `libuv` Phases, `process.nextTick` & Browser vs Server APIs | CH16 | `LES-08-05` | `INTERMEDIATE` | Phase 7 |
| `LES-16-02` | TypeScript Structural Typing, Erasure & Runtime Boundary Validation | CH16 | `LES-02-04` | `BASIC` | Phase 7 |
| `LES-16-03` | Frameworks Mental Models (React, Vue, Svelte, Angular), WebAssembly & Alternatives | CH16 | `LES-15-02` | `INTERMEDIATE` | Phase 7 |
| `LES-18-01` | End-to-End Integration Workbook (Multi-Layer Debugging, Release Gates & Architecture Audit) | CH18 | All core | `BASIC` | Phase 7 |

*Matrix summary at `a63ff4a`: **78 top-level canonical lesson modules** listed above (expanding cleanly into **250–350 granular sub-lessons/worked walkthroughs** over subsequent phases), of which **15+ are currently `MISSING`**, **~40 are `MENTIONED`/`BASIC`**, and **0 reach `COMPREHENSIVE`**. Progress updates live in this file after every completed task.*
