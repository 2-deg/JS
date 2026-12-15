# TRACE 2.0 — Textbook Expansion Master Plan

> **Baseline:** Commit `a63ff4a` (`arena/671cd6f7-js`) — 18 chapters, 94 short `theoryPoints`, `27,643` words strict theory prose (`32,622` non-quiz), `668` verified questions (`58,070` words), `31` chapter examples (`0` line-by-line annotated), `8` brief case studies (`81–95w` each), `33` visualizers, `19` diagrams, `54` storyboard panels, `10` Trace Crew characters, `21` projects, `50/50` tests, `0` Vite warnings, `0` `npm audit` vulns.
> **Mission:** Transform Trace from an assessment-heavy revision platform into a self-contained, zero-learner-code-execution, beginner-to-advanced JavaScript textbook, visual lab, and real-world engineering studio.

## 1. Architectural Invariants (Non-Negotiable)

1. **Zero learner code execution:** All code snippets, line-by-line annotations, and execution traces remain 100% inert DOM text — zero `eval`, `new Function`, iframes, dynamic workers, `innerHTML`, or remote runners. Enforced by `scripts/validate-content.mjs`.
2. **Preserve all existing assets & IDs:** Keep all `CH01`–`CH18` slugs/IDs, all `668` questions and verified rationales, all `21` projects, all `33` visualizers, all `19` diagrams, all `10` Trace Crew characters, `54` storyboard panels, and existing `localStorage` progress schema untouched/backward-compatible.
3. **Preserve original research untouched:** `docs/JavaScript_Master_Research_Prompt.md` and `docs/Javascript_Complete_Master_Research.md` remain unmodified.
4. **Performance discipline:** Store textbook lessons, studio walkthroughs, and new labs in **route- and chapter-scoped lazy TypeScript modules** (`src/data/textbook/chXX.ts`, `src/data/studios/*.ts`) so initial entry JS stays lean (`~80–100 kB` raw) even as total educational prose expands past `100,000+` words.
5. **Epistemic honesty:** Every lesson explicitly tags standardized ECMA-262 / WHATWG / W3C behavior vs engine-specific details (V8/SpiderMonkey/WebKit) vs TC39 Stage 4/3/2.7 proposals vs community patterns vs hypothetical website reconstructions.

## 2. Freshly Verified Standards Baseline (December 2026)

| Classification | Confirmed Features & Status | Action in TRACE 2.0 |
| --- | --- | --- |
| **ES2025 (16th Ed.)** | Set methods (`union`, `intersection`, etc.), Iterator Helpers (`Iterator.from`), `Promise.try`, `RegExp.escape`, Import Attributes (`with { type: "json" }`), `Float16Array` | Give dedicated lessons + annotated examples in `CH05`, `CH07`, `CH08`, `CH17` |
| **ES2026 (17th Ed., ratified June 30, 2026)** | `Map`/`WeakMap` Upsert (`getOrInsert`, `getOrInsertComputed`), `JSON.parse` source-text access (`context.source`, `JSON.rawJSON`), `Iterator.concat`, `Uint8Array` Base64/Hex, `Math.sumPrecise`, `Error.isError`, `Array.fromAsync` | **Correct gap:** add missing Upsert, JSON source text, and `Iterator.concat` lessons (`CH05`, `CH07`, `CH17`) |
| **Stage 4 (slated ES2027)** | `Temporal` (Mar 2026), Explicit Resource Management (`using` / `await using`, May 2026), `Atomics.pause` (May 2026), Joint Iteration (`Iterator.zip` / `zipKeyed`, May 2026) | Clearly label Stage 4 / ES2027 (not ES2026!); add `Atomics.pause` & `Iterator.zip` |
| **Stage 3 (Dec 2026)** | `import defer` | Separate from Stage 4; note TypeScript/runtime support |
| **Stage 2.7 (added Dec 2023)** | `Decorators` (returned from Stage 3 in May 2026), `Decorator Metadata`, `Immutable ArrayBuffers`, `Import Bytes`, `ShadowRealm` | **Fix stale `CH17` label** that grouped `Decorators` and `Immutable ArrayBuffers` as Stage 3; teach TC39 Stage `2.7` explicitly |

*Note: Verify exact browser Baseline / Can I Use support separately from specification stage before recommending production use without fallbacks.*

## 3. New Route & Module Architecture (Non-Breaking)

| Route | Purpose | Lazy Module |
| --- | --- | --- |
| `/chapters/ch01`..`/chapters/ch18` | Enhanced Chapter Reader embedding deep **Textbook Concept Lessons** (progressive disclosure), **Line-by-Line Annotated Code Blocks**, inline **SVG doodles**, linked **Concept Lab sims**, and **connected Q-bank items** | `src/data/textbook/chXX.ts` (loaded strictly on demand per chapter!) |
| `/lessons/:lessonId` | Dedicated focused reading page for any individual concept lesson (`LES-02-04`, etc.) with breadcrumbs, next/prev lesson, prerequisite links, linked questions, and private notes | Shares `src/data/textbook/chXX.ts` chunk |
| `/studios` & `/studios/:slug` | **Real-World Website Engineering Studios** expanding `CS-01`–`CS-08` into end-to-end lessons + new studios (YouTube, Google Search, Amazon, Netflix, WhatsApp Web, GitHub, Maps, Forms, Gmail, Spotify, Doc Editor, AI Chat, etc.) | `src/data/studios/*.ts` |
| `/case-studies` | Preserved backward-compatible route forwarding/linking seamlessly into the upgraded Engineering Studios + layer/idiom comparison tables | Existing `src/pages/caseStudies.ts` |
| `/atlas` | Expanded **Interactive Concept Lab** adding prioritized labs for the 9 zero-sim chapters (`CH01`, `CH07`, `CH09`, `CH12`, `CH13`, `CH15`, `CH16`, `CH17`, `CH18`) | Lazy per-domain sim packs |

## 4. Target Quality & Scope Indicators (Flexible, Quality-First)

| Dimension | Baseline (`a63ff4a`) | TRACE 2.0 Planning Target | Guardrail |
| --- | ---: | ---: | --- |
| Strict theory & explanation prose | `27,643` words | `150,000–250,000` words *(staged across phases)* | Zero repetition or filler |
| Comprehensive concept lessons | `0` (`94` ~18w bullets) | `250–350` lessons (`400–800w` meaningful prose each) | Measured per lesson against `EDUCATIONAL_QUALITY_RUBRIC.md` |
| Chapter code examples | `31` (`0` annotated) | `300–500` useful examples w/ line-by-line annotations | 100% inert DOM text |
| Real-World Engineering Studios | `8` (`81–95w` cards) | `15–20` complete end-to-end studios | Clear reconstruction vs public-fact labels |
| Interactive visualizers | `33` (`5` + `28`) | `60–80` meaningful labs | Prioritize 9 zero-sim chapters first |
| Educational diagrams | `19` | `100–150` semantic SVG diagrams w/ text fallbacks | Every diagram serves a mental model |
| Glossary terms | `48` | `250–400` terms | Linked directly to lessons |
| Storyboard panels | `54` | `150–250` panels | Integrated inline where concepts live |
| Existing questions / projects | `668` / `21` | **Preserve all `668` Qs & `21` projects** + integrate & expand guides | Zero deletion |

## 5. Phased Autonomous Execution Sequence

- **Phase 1 (Current):** Research verification + 5 master plans (`TEXTBOOK_EXPANSION_PLAN.md`, `CONCEPT_COVERAGE_MATRIX.md`, `REAL_WORLD_CASE_STUDY_PLAN.md`, `VISUAL_LEARNING_PLAN.md`, `EDUCATIONAL_QUALITY_RUBRIC.md`) + `README.md` roadmap.
- **Phase 2:** Textbook content schema (`ConceptLesson`, `AnnotatedCodeExample`, `LineAnnotation`, `EngineeringStudio`), upgraded inert `AnnotatedCodeBlock` component (line numbers, clickable annotations, active line highlight, state table, copy, progressive reveal), dedicated `/lessons/:id` & `/studios/:slug` routing + lazy loaders, validator updates.
- **Phase 3:** Absolute beginner foundations & missing syntax (`CH01`–`CH02`: Internet/DNS/HTTP/HTTPS, browser architecture, script loading, JS history, comments, variables, primitives, operators & precedence, coercion, `if`/`else`/`switch`, loops, error handling).
- **Phase 4:** Core JavaScript textbook lessons (`CH03`–`CH06`: functions, arrows, HOFs, recursion, scope, execution contexts, hoisting/TDZ, closures, `this`/call/apply/bind, arrays, strings, objects, Map/Set/Weak collections, destructuring/rest/spread, RegExp, Date/Intl, numeric precision, Unicode, binary data, prototypes, classes, descriptors, immutability, Proxy/Reflect).
- **Phase 5:** Advanced semantics & runtime internals (`CH07`, `CH17`: iterators, generators, async iteration, ES Modules, circular deps, memory/GC, realms, abstract ops, ES2025/ES2026 + Stage 4/3/2.7 proposals).
- **Phase 6:** Browser APIs, DOM, networking & async engineering (`CH08`–`CH11`: callbacks, promises, async/await, event loop, combinators, AbortController, DOM, events, delegation, forms/`FormData`/validation, Web Components/Shadow DOM/Custom Elements, HTTP verbs/status codes, headers, fetch, CORS preflight, cookies/auth, WebSockets, SSE, streaming, retries/backoff/idempotency, storage, IndexedDB, Workers, SW, BroadcastChannel, File/Blob, Media, Device APIs, A11y).
- **Phase 7:** Professional engineering (`CH12`–`CH16`, `CH18`: debugging, testing, Git, npm, bundling/transpilation, ESLint/Prettier, source maps, rendering pipeline, CWV/`PerformanceObserver`, leaks, XSS/CSP/CSRF/OAuth/JWT/prototype pollution, state management, client-side routing, EDA, PWAs, Node.js, TypeScript, frameworks, WASM, capstone workbook).
- **Phase 8:** Real-World Website Engineering Studios (expand `CS-01`–`CS-08` first starting with flagship YouTube, Google Search, Amazon, Netflix, WhatsApp Web, GitHub, Maps, Forms; then build additional studios).
- **Phase 9:** Visual storytelling, inline conceptual doodles, SVG diagrams & new interactive Concept Labs across all 9 zero-sim chapters and high-value topics.
- **Phase 10:** Project expansion (`P01`–`P21` full guided specs), lesson-to-question cross-linking (`668` Qs), glossary expansion (`48 → 250–400`), and Beginner/Intermediate/Advanced learning paths.
- **Phase 11:** UI polish, progressive disclosure refinement, accessibility, search index expansion, and lazy-chunk performance verification.
- **Phase 12:** Independent educational depth audit, word-count recount (reading vs practice vs project hours separated honestly), research reconciliation, and updated handover.

## 6. Time Separation Policy

Every chapter and lesson must report **three distinct estimates** instead of a single inflated `estHours` figure:
- **Reading time:** Textbook prose + annotated examples (calculated at ~200 words/min + trace study).
- **Practice time:** Linked questions (`estMinutes` summed from `QUESTIONS`).
- **Project build time:** External editor implementation of the mini-project / linked `P01–P21` projects.
