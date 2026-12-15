# TRACE 2.0 — Visual Learning, Storytelling & Interactive Lab Plan

> **Rule:** Every character panel, doodle, SVG diagram, and interactive lab must reveal an **invisible computational mechanism** (memory, stack, timing, protocol, boundary, layout). Zero decorative noise.

## 1. Preserved Trace Crew (10 Characters — Consistent Identity & Responsibility)

All 10 existing characters in `src/components/storyCast.ts` and `src/data/characters.ts` remain preserved with consistent roles and appearances:

| Cast ID | Name | Responsibility in TRACE 2.0 | Primary Chapters |
| --- | --- | --- | --- |
| `pip` | Pip | Variables, bindings, TDZ, mutation & learner proxy asking curiosity-first questions | CH01–CH05 |
| `vee` | Vee | Values, primitives, coercion, equality & IEEE-754 precision | CH02, CH05 |
| `browsera` | Browsera | HTML/CSS/JS parsing, rendering pipeline, Web APIs, DOM, A11y & Storage | CH01, CH09, CH11, CH13 |
| `stack` | Stack | Execution contexts, Call Stack frames, recursion & LIFO unwinding | CH03, CH04, CH08 |
| `heap` | Heap | Objects, references, prototype chains, closures (`[[Environment]]`) & shared memory | CH04, CH06, CH17 |
| `looper` | Looper | Event loop turns, Task vs Microtask queues, `requestAnimationFrame` & starvation | CH08, CH13, CH16 |
| `courier` | Courier | HTTP, DNS, `fetch`, CORS preflight, retries, SSE/WebSockets & SW proxy | CH01, CH10, CH11 |
| `vault` | Vault | Strict mode, CSP, XSS safe sinks, CSRF, SameSite, closures-vs-security & realms | CH14, CH16, CH17 |
| `sweeper` | Sweeper | Garbage collection reachability, detached DOM leaks & `WeakMap`/`WeakRef` | CH04, CH13, CH17 |
| `arbor` | Arbor | Module dependency graphs, tree-shaking, state trees, routing & architecture | CH07, CH12, CH15, CH18 |

**Inline Integration Rule (Fix for `a63ff4a`):** Rather than placing all character panels only at the top of a chapter, TRACE 2.0 places **inline conceptual doodles and mini-comics directly beside the matching theory section** (e.g., `heap` locker doodle inside `LES-04-03` Closures; `looper` checkpoint sketch inside `LES-08-05` Microtasks).

## 2. Diagram Expansion Roadmap (`19` → `100+` Semantic SVGs)

Every diagram uses inline semantic `<svg role="img">` with `<title>`, `<desc>`, Mermaid source copy/view, and plain-text fallback — **all zero external images/CDNs and CSP-safe** (`style-src 'self'`, zero inline HTML `style="..."`).

- **Phase 3 (Foundations):** URL→DNS→TLS→HTTP flow, browser multi-process map, preload scanner vs parser-blocking, operator precedence tree, `if`/`switch` vs loop flowcharts, `try`/`catch`/`finally` unwind trace.
- **Phase 4 (Core JS):** Stack-frame push/pop for recursion, Lexical Environment chain, `this` 5-rule decision tree, UTF-16 vs code points vs grapheme clusters, Array mutation vs copy, RegExp backtracking & ReDoS, `Object.freeze` vs `seal` vs `preventExtensions`, `Proxy`/`Reflect` trap interception.
- **Phase 5 (Modules & Semantics):** ESM 3-phase (Parse → Instantiate → Evaluate) live-binding graph, circular dependency ESM vs CJS, V8 4-tier pipeline, cross-realm membrane, GC tri-color mark-and-sweep, `SharedArrayBuffer` race vs `Atomics`.
- **Phase 6 (Async & Browser):** Promise state machine (`pending → fulfilled/rejected`), combinator comparison timelines, `AbortController` cancel wave, `FormData` upload flow, Custom Element lifecycle, HTTP status map, CORS preflight handshake, WebSocket frames, SW lifecycle (`install → waiting → active`), IndexedDB transaction scopes.
- **Phase 7 (Engineering):** Git branching DAG, build/bundle/transpile/source-map pipeline, layout thrashing vs batched rAF, XSS sink → CSP → Trusted Types defense layers, AuthN vs AuthZ flow, SPA router lifecycle, `libuv` 6-phase loop.
- **Phase 8 (Studios):** End-to-end sequence and state-machine SVGs for **all 18 Engineering Studios** (`ST-01`–`ST-18`, fixing `7/8` missing diagrams at `a63ff4a`).

## 3. Interactive Conceptual Lab Expansion (`33` → `60+` Deterministic Labs)

**Top priority:** Fill all **9 chapters that currently have `0` Concept Lab simulations** (`CH01`, `CH07`, `CH09`, `CH12`, `CH13`, `CH15`, `CH16`, `CH17`, `CH18`). Every lab uses **predefined inert JSON state snapshots** with zero learner code execution, full keyboard navigation, `aria-live` state summaries, and accessible text tables.

| Lab ID | Interactive Conceptual Lab | Target Chapter | Key Observable State |
| --- | --- | --- | --- |
| `LAB-SCRIPT` | Script Loading & Preload Scanner Race | CH01 | Network lanes vs HTML parser bar vs DOMContentLoaded |
| `LAB-PREC` | Operator Precedence & Short-Circuit Explorer | CH02 | Parenthesized AST evaluation order & short-circuit skips |
| `LAB-LOOP` | Loop Execution Visualizer (`for`/`while`/`for...of`/`for...in`) | CH02 | Iteration counter, condition check, `break`/`continue`, output |
| `LAB-REGEX` | Regular Expression Match & Backtrack Stepper | CH05 | Cursor position, capture groups, quantifier backtrack steps |
| `LAB-UNICODE` | Unicode Inspector (UTF-16 / Code Points / Graphemes) | CH05 | Byte/unit cells for ASCII, accented, emoji & ZWJ sequences |
| `LAB-ARR` | Immutable vs Mutating Array Pipeline | CH05 | Before/after reference IDs showing shared mutation bugs |
| `LAB-MOD` | ESM Module Dependency Graph & Circular Live Binding | CH07 | Parse/Instantiate/Evaluate phases & live binding cells |
| `LAB-ITER` | Lazy Iterator Helper vs Eager Array Chain | CH07 | Per-element pull execution vs full intermediate arrays |
| `LAB-DOM` | DOM Mutation & Delegation vs Per-Listener Simulator | CH09 | Node count, listener memory slots, `target` vs `currentTarget` |
| `LAB-CORS` | CORS Simple vs Preflight Request Simulator | CH10 | Origin/method/header check → `OPTIONS` preflight → allow/block |
| `LAB-WS` | WebSocket & SSE Lifecycle Explorer | CH10 | Handshake, frames, disconnect, jitter backoff reconnect |
| `LAB-IDB` | IndexedDB Transaction & Schema Upgrade Explorer | CH11 | Object stores, readwrite lock, abort rollback |
| `LAB-SW` | Service Worker Lifecycle & `waiting` Trap Simulator | CH11 | Tabs open, `install → waiting → activate`, cache eviction |
| `LAB-THRASH` | Layout Thrashing vs Batched rAF Inspector | CH13 | Forced synchronous reflow bars vs clean single frame |
| `LAB-GC` | Reachability & Mark-and-Sweep GC Simulator | CH13/CH17 | Root arrows, unreachable islands, detached DOM leak |
| `LAB-STORE` | Unidirectional Reducer & Time-Travel State Explorer | CH15 | Dispatched action log, prev/next immutable snapshots |
| `LAB-REALM` | Cross-Realm `instanceof` vs `Error.isError` / `Array.isArray` | CH17 | Two realm prototype chains showing `instanceof` returning `false` |
| `LAB-SAB` | `SharedArrayBuffer` Data Race vs `Atomics.add` | CH17 | Interleaved Worker load/store timeline |

## 4. Target Growth Summary

- **Diagrams:** `19` baseline → `100+` staged across Phases 3–9
- **Interactive labs:** `33` baseline (`5` bespoke + `28` JSON sims) → `60+` staged across Phases 3–9
- **Storyboard panels:** `54` baseline → `150–250` inline educational panels
- **Glossary:** `48` baseline → `250–400` linked terms
