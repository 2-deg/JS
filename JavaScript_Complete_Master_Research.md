# JavaScript Complete Master Research, Curriculum & Platform Specification

> **Document ID:** `JS-MASTER-SPEC-2026-12`  
> **Research Snapshot:** December 15, 2026; see §2.6 for the dates and access depth of consulted sources.  
> **Primary Language Baseline:** Published ECMAScript 2026 (ECMA-262, 17th Edition, June 2026). The living 2027 draft and TC39 proposal status are not substitutes for the published edition or runtime compatibility data.  
> **Local Spot-Check:** Node.js v22.22.3 (V8), npm 10.9.8. Sixty hand-authored assertions across selected examples passed; this is not an exhaustive snippet audit or cross-browser test. See §11.3 for scope and feature-presence checks.
> **Architectural Invariant:** **STRICTLY NO CODE EXECUTION WEBSITE.** All learner-facing code is inert, escaped text. No compiler, interpreter, IDE, playground, runner, sandbox, execution API, or execution-based grading for learner code.

---

## Table of Contents

1. **Executive Overview & Non-Negotiable Architecture**
2. **Research Methodology, Standards Audit & Deduplicated Bibliography**
3. **Evidence-Based Nontraditional Teaching System**
4. **Complete 18-Chapter Curriculum, Prerequisite Graph & Coverage Audit**
5. **Authoritative Curriculum Chapters (CH01–CH18)**
   - CH01: Web Foundations & Browser Architecture
   - CH02: Language Foundations, Values, Types & Coercion
   - CH03: Functions, Composition & Higher-Order Abstraction
   - CH04: Scope, Execution Contexts, Closures & `this`
   - CH05: Data Structures, Collections, Unicode & Precision
   - CH06: Object Model, Prototypes, Classes & Metaprogramming
   - CH07: Iteration, Generators & ES Modules
   - CH08: Asynchrony, Promises, `async`/`await` & the Event Loop
   - CH09: DOM, Events, Accessibility & Web Components
   - CH10: Networking, Fetch, CORS, Real-Time & State Resilience
   - CH11: Browser Capabilities, Storage, Workers & Privacy Boundaries
   - CH12: Engineering, Debugging, Testing & Tooling
   - CH13: Performance, Rendering Pipeline & Memory Management
   - CH14: Defensive Web Security & Browser Boundaries
   - CH15: Frontend Architecture, State Management & UI Resilience
   - CH16: Ecosystem Boundaries (Node.js, TypeScript, Frameworks & WebAssembly)
   - CH17: Advanced Semantics, Realms, Shared Memory & ES2025/ES2026
   - CH18: Practical Integration, Debugging Mastery & Interview Readiness
6. **Documented Web-Product Case Studies, Interface Patterns & Layer Comparisons**
7. **Visual Knowledge System & Inert Interactive Visualization Specification**
8. **Progressively Connected Project Library (P01–P09)**
9. **Website Information Architecture, UX & Accessibility Plan**
10. **Reusable Content Schema, Sanitization Pipeline & Implementation Roadmap**
11. **Glossary, Master Coverage Matrix, Evidence Ledger & QA Audit Report**
12. **Complete Assessment Bank (540 items) and Chapter Mini-Projects**

---

## 1. Executive Overview & Non-Negotiable Architecture

### 1.1 Mission Statement
This master specification defines an evidence-based, self-contained JavaScript learning platform taking learners from absolute beginner to advanced professional engineering competence. Unlike syntax-dictionary tutorials or automated-grader sandboxes that reward trial-and-error guessing, this platform builds durable **mental models** through problem-first framing, prediction before explanation, explicit analogy boundaries, manual execution tracing, real-world web case studies, and spaced retrieval practice.

### 1.2 The Non-Negotiable Constraint: Zero Learner Code Execution
The proposed platform **must never execute learner-submitted code** in any form:

| Prohibited Mechanism | Rationale for Prohibition | Permitted Alternative |
|---|---|---|
| `eval()` / `new Function()` | Severe XSS, prototype pollution, and browser tab DoS vectors; encourages trial-and-error over mental-model formation. | Inert, HTML-escaped `<pre><code>` blocks with syntax highlighting and a copy button. |
| Sandboxed `<iframe>` / Web Worker runners | Complex security surface (cross-origin isolation, infinite-loop freezing, side-channel risks) and contradicts the pedagogical goal of deliberate trace-based reasoning. | Pre-authored, static frame-by-frame manual execution traces and predefined deterministic UI animations (state diagrams, call-stack steppers) driven solely by static JSON data. |
| Remote execution APIs / Node.js containers | Infrastructure cost, remote code execution (RCE) liability, rate-limiting friction, and dependency on external servers. | Self-assessment rubrics, manual test-case tables, progressive hints, and revealable reference solutions clearly separating verified results from spec-reasoned predictions. |
| Automated execution-based grading of learner code | Rewards passing edge-case hacks rather than understanding; impossible without code execution. | Key-based MCQ auto-checking (client-side comparison against static answer keys) + structured self-assessment checklists for coding and design tasks. |

**Security Invariant:** Ordinary website UI JavaScript (theme toggle, accordion reveal, MCQ option selection, diagram pan/zoom, localStorage bookmarks) is permitted strictly as first-party static application code. It must never evaluate strings from user inputs, URL parameters, localStorage, or Markdown content as executable code.

---

## 2. Research Methodology, Standards Audit & Deduplicated Bibliography

### 2.1 Research Protocol & Standards Baseline (research snapshot: December 15, 2026)
1. **Primary Authority Hierarchy:** Normative behavior is grounded first in **ECMA-262 (ECMAScript 2026, 17th Edition)** and **WHATWG Living Standards** (HTML, DOM, Fetch), followed by **W3C** accessibility/security specs (WCAG 2.2, WAI-ARIA 1.2, CSP3, Trusted Types) and **MDN Web Docs** for cross-browser compatibility.
2. **Engine Implementation Separation:** Any implementation observations from **V8**, **SpiderMonkey**, or **JavaScriptCore (WebKit)** are engine-specific and dated; this pass only inspected a short 2023 V8 Maglev excerpt, not a current cross-engine pipeline comparison.
3. **Runtime Assumptions:**
   - **Browser Environment:** ES modules run in strict mode, but browser support varies by feature and release. This specification does not establish a universal “ES2025/ES2026 baseline”; a shipped course must publish a dated browser compatibility matrix and use feature detection or fallbacks where needed.
   - **Server Environment:** The Node.js release table consulted on December 7, 2026 lists Node.js 26, 24, and 22 as LTS, Node.js 27 as Alpha, and 20/18 as EOL. The page excerpt did not establish each LTS line’s Active/Maintenance subphase. Keep Node-specific APIs separate from ECMAScript.
   - **Local Verification Environment:** Node.js v22.22.3 was available in this workspace. Sixty hand-authored assertions were run against selected examples (27 earlier checks, 22 focused regression checks, and 11 Web Vitals-validator regressions); no claim is made that every code block, browser API, engine, or compatibility combination was tested. Feature status observed in this Node build: `Iterator.prototype.map`, `Set.prototype.union`, and `Array.fromAsync` were present; `Promise.try`, `Error.isError`, and `Math.sumPrecise` were absent. Presence/absence is a local observation, not a browser-support survey or normative status claim.

### 2.2 Standards Evolution Audit: Published Editions, TC39 Maturity & Runtime Support
| Feature | Specification Status (Dec 2026) | Curriculum Placement | Notes & Compatibility Caveats |
|---|---|---|---|
| **Iterator Helpers** (`Iterator.from`, `.map`, `.filter`, `.take`, `.drop`, `.toArray`) | ES2025 edition claim; feature-level spec audit incomplete (16th Ed.) | CH07 (Core Modern) | Lazy evaluation on any iterator without intermediate arrays. |
| **New `Set.prototype` Methods** (`union`, `intersection`, `difference`, `symmetricDifference`, `isSubsetOf`, `isSupersetOf`, `isDisjointFrom`) | ES2025 edition claim; feature-level spec audit incomplete | CH05 (Core Modern) | Accepts Set-like objects with `size`, `has`, and `keys`. |
| **Map/WeakMap Upsert** (`getOrInsert`, `getOrInsertComputed`) | ECMAScript 2026 inclusion appears in official-spec search excerpts; direct clause retrieval remains pending | CH05 / CH17 | Existing values are returned; missing keys use a default or computed callback. Computed variants call only for missing keys and recheck after callback execution. Runtime support was not checked. |
| **Import Attributes & JSON Modules** (`import data from './x.json' with { type: 'json' }`) | ES2025 edition claim; feature-level spec audit incomplete; host support and JSON module policy vary | CH07 (modern, host-sensitive) | Use current syntax only in a host/build setup that supports it; module loading remains host-defined. |
| **`Promise.try()`** | ES2025 edition claim; feature-level spec audit incomplete | CH08 (Core Modern) | Normalizes synchronous throws and async rejections into a single rejected Promise. |
| **`RegExp.escape()` & Inline Modifiers** (`(?i:...)`) & Duplicate Named Capturing Groups | ES2025 edition claim; feature-level spec audit incomplete | CH05 (Core Modern) | Prevents regex injection when building dynamic patterns from user input. |
| **`Float16Array`** | ES2025 edition claim; feature-level spec audit incomplete | CH05 / CH17 (Advanced) | Half-precision floats for WebGPU / ML workloads. |
| **`Error.isError()`** | Included in ECMAScript 2026 (17th edition); algorithm directly inspected in the official clause | CH02 / CH17 (advanced, support-sensitive) | Returns false for non-objects and objects without `[[ErrorData]]`, true otherwise; this is a cross-realm brand check. It is absent in local Node v22.22.3, so runtime availability remains separate. |
| **`Array.fromAsync()`** | Present in ECMAScript 2026 §23.1.2.2; inclusion in the 2024/2025 editions was not established in this pass; MDN reports broad browser availability since Jan. 2024 | CH07 / CH08 (modern; support still host-specific) | Awaits iterator progress and mapper results sequentially; accepts async iterables, sync iterables, and array-like inputs. It does not fan out independent work like `Promise.all`. Its broad browser availability predates the verified 2026 edition placement; this does not establish which earlier edition included it. |
| **`Math.sumPrecise()`** | Included in ECMAScript 2026 §21.3.2.34; algorithm directly inspected; absent in local Node v22.22.3 | CH05 / CH17 (advanced, support-sensitive) | Sums a synchronous iterable of Number values, throws for non-Number values, tracks NaN/infinity cases, and converts the mathematical sum to Number; this is not an arbitrary-precision output type. Runtime support remains separate. |
| **`Uint8Array` Base64 & Hex conversion** | Included in ECMAScript 2026 §23.3.2; directly inspected `toBase64`, `toHex`, and `setFromHex`; other methods/support were not fully audited | CH05 / CH17 (advanced) | Byte-oriented conversions avoid treating arbitrary bytes as Unicode text. Check target-runtime support and each method’s options before relying on it. |
| **`JSON.parse` reviver source access (`context.source`)** | The ECMAScript 2026 official-spec search excerpt describes it; direct clause retrieval remains pending | CH05 / CH17 (advanced) | Source text is available for an unchanged primitive value, enabling deliberate lexeme recovery; JSON numbers still parse as Number by default and do not become BigInt automatically. |
| **`JSON.rawJSON()` / `JSON.isRawJSON()`** | ECMAScript 2026 inclusion and clause links surfaced in search results; direct clause retrieval remains pending | CH05 / CH17 | Raw-JSON APIs support controlled serialization of valid primitive JSON text; they are not arbitrary code or markup. Check target-runtime support and exact normative constraints. |
| **`Iterator.concat`** (Iterator Sequencing) | Included in ECMAScript 2026 §27.1.3.2.1; algorithm directly inspected | CH07 / CH17 | Lazily yields values from each iterable in argument order; feature inclusion does not establish host support. |
| **Temporal API** (`Temporal.PlainDate`, `Temporal.ZonedDateTime`) | TC39 finished-proposals table lists **Stage 4**, expected publication year **2027**; not included in the published 2026 edition on evidence audited here | CH05 / CH17 (isolated; emerging) | Rich date/time API; support must be checked for the target runtime. It complements rather than universally replaces `Date`. |
| **Explicit Resource Management** (`using`, `await using`, `Symbol.dispose`) | TC39 finished-proposals table lists **Stage 4**, expected publication year **2027**; engine/tool support not surveyed | CH17 (isolated; emerging) | Deterministic disposal model; do not imply it is in ES2026 or available in every runtime. |
| **Immutable ArrayBuffers / Decorators / deferred module evaluation** | Active proposal stages vary; the consulted TC39 Stage 3 listing includes multiple proposals, but this table is not a complete proposal audit | CH17 (Isolated proposals) | Record a dated proposal link and exact stage before each future release; never teach a proposal as baseline. |

**Open feature-level checks:** Map/WeakMap upsert methods and `JSON.rawJSON()` / `JSON.isRawJSON()` surfaced in official-spec or proposal search excerpts, but their published 2026 clauses were not directly retrieved in this pass. The `JSON.parse` `context.source` description also remains search-excerpt-level rather than direct-clause verification. Do not treat a proposal tracker, compatibility note, or this draft as final clause verification.

**Standards-status caution:** ECMA-262 2026 is the published 17th edition. Direct clause checks now cover selected `Array.fromAsync`, `Error.isError`, `Math.sumPrecise`, `Iterator.concat`, and Uint8Array conversion features; this is not a feature-by-feature or browser-compatibility audit, and `JSON.parse` `context.source` was only located in an official-spec search excerpt. TC39 expected publication years remain separate from edition inclusion and runtime support. Before release, directly audit the remaining features and check dated engine compatibility. Local Node observations are deliberately separate from specification status.

### 2.3 Classic Book Edition Audit (Bibliographic Leads, Not Full-Text Reviews)
The edition/year entries below originated in the supplied draft and were not independently checked against publisher catalogs in this pass. They are reading leads, not a comparative review or a verified list of each book’s advice. A publication date alone does not establish that a particular recommendation is obsolete.

| Book / edition cited | Publication year (draft lead) | Why the draft lists it | Currency caveat / editorial boundary |
|---|---|---|---|
| **Eloquent JavaScript, 4th Edition** — Marijn Haverbeke | 2024 | Further-reading lead for conceptual and project-based coverage. | Edition metadata and license details require publisher/site verification; not reviewed chapter by chapter here. |
| **Exploring JavaScript (ES2025 Edition)** — Axel Rauschmayer | 2025 | Further-reading lead for modern language semantics. | Edition scope and date need publisher verification; not read in full for this deliverable. |
| **JavaScript: The Definitive Guide, 7th Edition** — David Flanagan | 2020 (draft lead) | Historical reference lead; newer standards post-date the listed edition. | Verify exact bibliographic metadata and check individual guidance against current standards; not reviewed in full. |
| **You Don't Know JS Yet, 2nd Edition** — Kyle Simpson | 2020–ongoing (draft lead) | Further-reading lead for scope and coercion discussions. | Project status and edition metadata were not audited; distinguish the 2nd Edition from older material and verify claims before citation. |
| **Secrets of the JavaScript Ninja, 2nd Edition** — John Resig, Bear Bibeault, Josip Maras | 2016 (draft lead) | Further-reading lead for historical browser and language concepts. | Edition metadata and chapter guidance require catalog/full-text review; compare dated examples against modern standards. |
| **Effective JavaScript** — David Herman | 2012 (draft lead) | Historical further-reading lead for language design and edge cases. | No individual recommendation was audited here; do not label general advice obsolete without checking the exact passage and modern alternative. |

### 2.4 Documented Source Disagreements & Resolutions
1. **"Macrotask" vs. "Task":** The WHATWG HTML specification uses the term **task**; “macrotask” is a community teaching term, not the standard’s paired term. Community articles (popularized by Jake Archibald's *Tasks, microtasks, queues and schedules*) use "macrotask" for pedagogical symmetry. *Resolution:* This curriculum uses the normative term **task** while noting "(often called *macrotask* in community articles)" on first mention.
2. **`==` vs. `===`:** Kyle Simpson (*YDKJSY*) argues `==` is useful when types are known and coercion is understood (e.g., `x == null` to match both `null` and `undefined`). Most style guides (MDN, AirBnB, ESLint `eqeqeq`) recommend `===` universally to eliminate cognitive overhead. *Resolution:* Teach `===` as the default professional standard, explain the exact `Abstract Equality Comparison` algorithm so learners can read legacy code, and note `x == null` as the one idiomatically recognized exception.
3. **Classes vs. Prototypes:** Some educators argue `class` hides JavaScript's prototypal nature and should be avoided; others treat `class` as standard OOP. *Resolution:* Teach prototypes first (the delegation mechanism), then show `class` as structured, spec-enforced syntactic sugar with unique capabilities (`super`, private fields `#x`, non-callable without `new`, subclassing built-ins).

### 2.5 Deduplicated Bibliography
Source register and further-reading pointers. A listed URL is not a claim that the whole source was read; access depth and limits are specified in §2.6.

1. **[SRC-ECMA262]** Ecma International. *ECMAScript® 2026 Language Specification (17th Edition)*, *ECMAScript® 2025 Language Specification (16th Edition)*, and *ECMAScript® 2024 Language Specification (15th Edition)*. `https://tc39.es/ecma262/2026/`, `https://tc39.es/ecma262/2025/`, and `https://tc39.es/ecma262/2024/`
2. **[SRC-TC39]** TC39. *Tracking ECMAScript Proposals*. GitHub: `https://github.com/tc39/proposals`
3. **[SRC-WHATWG-HTML]** WHATWG. *HTML Living Standard — Event Loops & Web Application APIs* (updated Dec 2026). `https://html.spec.whatwg.org/multipage/webappapis.html`
4. **[SRC-WHATWG-DOM]** WHATWG. *DOM Living Standard*. `https://dom.spec.whatwg.org/` (referenced for event dispatch/propagation architecture)
5. **[SRC-WHATWG-FETCH]** WHATWG. *Fetch Living Standard*. `https://fetch.spec.whatwg.org/` (referenced for CORS/Request/Response semantics)
6. **[SRC-MDN]** Mozilla Developer Network. *MDN Web Docs — JavaScript & Web APIs*. `https://developer.mozilla.org/`
7. **[SRC-W3C]** W3C. *WCAG 2.2, WAI-ARIA 1.2, and Web Standards*. `https://www.w3.org/`
8. **[SRC-V8-MAGLEV]** V8 Team. *Maglev — V8's Fastest Optimizing JIT* (Dec 2023). `https://v8.dev/blog/maglev`
9. **[SRC-NODE-REL]** Node.js Project. *Node.js release lines and documentation (v26, v24, v22)*. `https://nodejs.org/en/about/previous-releases` and `https://nodejs.org/docs/latest/api/`
10. **[SRC-OWASP-DOMXSS]** OWASP Cheat Sheet Series. *DOM based XSS Prevention Cheat Sheet* & *Cross Site Scripting Prevention Cheat Sheet*. `https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html` and `https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html`
11. **[SRC-WEBDEV]** Google Chrome Developers. *web.dev — Core Web Vitals (LCP, INP, CLS) & Rendering Performance*. `https://web.dev/`
12. **[SRC-ELOQUENT]** Haverbeke, M. (2024). *Eloquent JavaScript, 4th Edition*. No Starch Press / `https://eloquentjavascript.net/` (CC BY-NC 3.0; code MIT)
13. **[SRC-EXPLORING]** Rauschmayer, A. (2025). *Exploring JavaScript (ES2025 Edition)*. `https://exploringjs.com/`
14. **[SRC-DEFINITIVE]** Flanagan, D. (2020). *JavaScript: The Definitive Guide, 7th Edition*. O'Reilly Media. ISBN 978-1-491-95202-3.
15. **[SRC-EFFECTIVE]** Herman, D. (2012). *Effective JavaScript: 68 Specific Ways to Harness the Power of JavaScript*. Addison-Wesley. ISBN 978-0-321-81218-6.
16. **[SRC-YDKJSY]** Simpson, K. (2020–ongoing). *You Don't Know JS Yet (2nd Edition)*. GitHub: `https://github.com/getify/You-Dont-Know-JS`
17. **[SRC-JSINFO]** Kantor, I. *The Modern JavaScript Tutorial (JavaScript.info)*. `https://javascript.info/`
18. **[SRC-ROEDIGER]** Roediger, H. L., III, & Karpicke, J. D. (2006). *The power of testing memory: Basic research and implications for educational practice*. Perspectives on Psychological Science, 1(3), 181–210.
19. **[SRC-PASHLER]** Pashler, H., McDaniel, M., Rohrer, D., & Bjork, R. (2008). *Learning Styles: Concepts and Evidence*. Psychological Science in the Public Interest, 9(3), 105–119.
20. **[SRC-SCHMIDT-BJORK]** Schmidt, R. A., & Bjork, R. A. (1992). *New conceptualizations of practice: Common principles in three paradigms suggest new concepts for training*. Psychological Science, 3(4), 207–217.
21. **[SRC-SWELLER]** Sweller, J. (1988/2011). *Cognitive Load Theory* (worked-example effect and expertise reversal effect).
22. **[SRC-LEARNING-SCI]** Weinstein, Y., & Sumeracki, M. *The Learning Scientists — Six Strategies for Effective Learning*. `https://www.learningscientists.org/`
23. **[SRC-CANIUSE]** Deveria, A. *Can I Use — Browser Support Tables*. `https://caniuse.com/`
24. **[SRC-TEST262]** TC39. *Test262 Official ECMAScript Conformance Test Suite*. `https://github.com/tc39/test262`
25. **[SRC-WPT]** Web Platform Tests Project. `https://web-platform-tests.org/` (further-reading pointer; not opened in this pass)
26. **[SRC-CEPeda]** Cepeda, N. J., et al. (2006). Distributed practice meta-analysis. PubMed abstract: `https://pubmed.ncbi.nlm.nih.gov/16719566/` (abstract/snippet consulted, not full text)
27. **[SRC-DUNLOSKY]** Dunlosky, J., et al. (2013). Learning techniques review. PubMed abstract: `https://pubmed.ncbi.nlm.nih.gov/26173288/` (abstract/snippet consulted, not full text)
28. **[SRC-MULDNER]** Muldner, K., et al. (2022). Programming worked-examples review. ACM DOI `https://dl.acm.org/doi/10.1145/3560266` (search-result abstract only)
29. **[SRC-WEBDEV-CASES]** web.dev. *Historical PWA case-study reports*: [Flipkart](https://web.dev/case-studies/flipkart), [Truebil](https://web.dev/case-studies/truebil-lite), [Ele.me](https://web.dev/case-studies/eleme), [Nikkei](https://web.dev/case-studies/nikkei), [ZDF](https://web.dev/case-studies/zdf), [Mainline Menswear](https://web.dev/case-studies/mainline-mensware), [OpenSooq](https://web.dev/case-studies/opensooq-case-study), and [Rakuten 24](https://web.dev/case-studies/rakuten-24). Accessed Dec. 15, 2026; article claims are used as attributed historical reports, not independent outcome evaluations.

*Additional leads not directly consulted:* SpiderMonkey engine documentation (`spidermonkey.dev`), WebKit JSC FTL JIT posts (`webkit.org`), WPT (`web-platform-tests.org`), Can I Use (`caniuse.com`), React and TypeScript official documentation, JS.info, the complete cited books, and broader ACM/ACM SIGCSE materials. They appear as future reading pointers only; claims in this document do not treat them as evidence.


### 2.6 Source access log, dates, and claim boundaries

“Consulted” below means a page or search-result excerpt was inspected; it does not mean the complete standard/article was read. This log is deliberately more specific than the broad bibliography.

| Source actually inspected | Access depth / date information observed | Claims this pass uses it for | Limitations |
|---|---|---|---|
| ECMA-262 official editions and publication pages: ECMA-262 2024/2025/2026, `https://tc39.es/ecma262/2024/`, `https://tc39.es/ecma262/2025/`, `https://tc39.es/ecma262/2026/`; publication listing `https://262.ecma-international.org/17.0/` | Official edition metadata plus selected clause retrieval on Dec. 15, 2026: `Array.fromAsync` (2026 §23.1.2.2); requests to 2024/2025 materials did not establish its inclusion or omission. Also checked `Math.sumPrecise` (2026 §21.3.2.34), `Iterator.concat` (2026 §27.1.3.2.1), `Error.isError`, and selected Uint8Array Base64/Hex methods. Official-spec search excerpts also inspected for JSON reviver `context.source` and Map/WeakMap upsert; search results surfaced JSON raw-value clause links, but those clauses were not directly fetched. | Edition number/date; selected normative algorithms and publication-edition comparisons | This is a targeted sample, not a complete feature audit. `Array.fromAsync` inclusion in the 2024/2025 editions is unverified; JSON `context.source`, Map/WeakMap upsert, and JSON raw-value clauses remain search-excerpt/link-level rather than direct-clause checks; compatibility remains unsurveyed. |
| `https://tc39.es/ecma262/` | Only opening chunk of living draft, dated Nov. 24, 2026 and titled ECMAScript 2027 | Distinguish a living 2027 draft from published 2026 edition | No detailed semantic claim relies on the unfetched remainder. |
| TC39 `finished-proposals.md` and `README.md` on GitHub | Multiple chunks of finished-proposal table and opening active-proposal list; inspected Dec. 15, 2026 | Stage labels and expected publication years, including Temporal/Explicit Resource Management expected 2027 and several expected-2026 entries | Expected year is not proof of inclusion in the published edition, shipping status, or support. |
| TC39 Temporal proposal page, `https://tc39.es/proposal-temporal/` | Opening excerpt labeled Stage 4 Draft, July 27, 2026 | Corroborates proposal maturity only | Feature support was not surveyed. |
| Node release table, `https://nodejs.org/en/about/previous-releases` | Official table refreshed Dec. 7, 2026 | Node 26/24/22 listed LTS; Node 27 Alpha; Node 20/18 EOL | Table excerpt did not establish Active vs Maintenance subphase. Local runtime was separately `v22.22.3`. |
| MDN `Array.fromAsync()`, `https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fromAsync` | Page inspected; states Baseline broadly available since Jan. 2024 and describes async-iterable consumption | One API’s browser-availability note and sequential consumption model | Not a general browser-support survey. |
| MDN `JSON.rawJSON()`, `https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/rawJSON` | Search-result excerpt inspected Dec. 15, 2026; page metadata says last modified Oct. 26, 2026 | Behavior lead: raw JSON serialization is limited to primitive JSON text and interoperates with `JSON.stringify` | The page was not fetched directly; this is not normative evidence or a complete support review. |
| web.dev Core Web Vitals, `https://web.dev/articles/vitals` | Page inspected; last updated Oct. 31, 2024 | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 “good” thresholds at the 75th percentile, segmented by device type | Thresholds are field-measurement guidance, not guaranteed project outcomes or a complete performance method. |
| web.dev case-study reports: Flipkart, Truebil, Ele.me, Nikkei, ZDF, Mainline Menswear, OpenSooq, and Rakuten 24 (URLs in [SRC-WEBDEV-CASES]) | Eight article pages/chunks inspected Dec. 15, 2026; the reports describe historical product implementations | Attribute reported architectures, caching patterns, and stated business/performance outcomes to the article/team | Third-party narrative and case claims; no source-code audit, independent metric validation, current-site claim, or controlled causal analysis. |
| WHATWG HTML, `https://html.spec.whatwg.org/multipage/webappapis.html#event-loops`; DOM, `https://dom.spec.whatwg.org/#concept-event-dispatch`; Fetch, `https://fetch.spec.whatwg.org/#http-cors-protocol` | Opening chunk only for each page | Host-defined context and source pointers for event-loop, event-dispatch, and CORS lessons | Detailed algorithms cited in chapters were not independently checked from the fetched excerpts in this pass. |
| OWASP DOM XSS Cheat Sheet, `https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html` | Opening chunk only | Context-sensitive DOM XSS framing and avoiding untrusted data in executable contexts | Specific sanitizer/sink rules still require a full current OWASP review before production release. |
| WCAG 2.2, `https://www.w3.org/TR/WCAG22/`; WAI-ARIA APG, `https://www.w3.org/WAI/ARIA/apg/` | WCAG opening chunk only; APG page inspected in full | WCAG version/date and APG’s role as practical pattern guidance | No full WCAG criterion-by-criterion audit; APG examples are guidance, not proof of conformance. |
| V8 Maglev article, `https://v8.dev/blog/maglev` | Opening chunk only; article dated Dec. 5, 2023 | Maglev as one engine-specific implementation example | Not evidence for a current V8 pipeline or other engines. |
| Test262, `https://github.com/tc39/test262` | Repository page inspected in full | Test262 is an evolving ECMAScript conformance suite and is not complete | Does not test this Markdown file or validate every runtime. |
| Learning-science search-result abstracts: Roediger & Karpicke (2006), `https://journals.sagepub.com/doi/10.1111/j.1467-9280.2006.01693.x`; Cepeda et al. (2006), `https://pubmed.ncbi.nlm.nih.gov/16719566/`; Dunlosky et al. (2013), `https://pubmed.ncbi.nlm.nih.gov/26173288/`; Pashler et al. (2008), `https://pubmed.ncbi.nlm.nih.gov/26162104/`; Muldner et al. (2022), `https://dl.acm.org/doi/10.1145/3560266` | Search snippets/abstracts only, not full articles | High-level evidence leads for testing, spacing, learning-style matching, and programming worked examples | Do not infer effect sizes beyond abstract claims; the full papers and generalizability were not assessed. |

The book editions, React/TypeScript docs, Can I Use, WPT, JS.info, Node API details, and several bibliography homepages are **further-reading pointers**, not sources fully consulted for this pass. Source IDs cited inline should be read in that limited context.
---

## 3. Evidence-Based Nontraditional Teaching System

### 3.1 Cognitive Science Foundation & Limitations
This platform does not assign “visual/auditory/kinesthetic” learning styles. **Pashler et al. (2008)** [SRC-PASHLER] found insufficient evidence for matching instruction to self-reported learning styles; this does not erase individual differences or establish one universally best format. Diagrams, prose, and traces are selected when they expose different structure, and should be evaluated for clarity.

| Pedagogical Technique | Empirical Evidence | Known Limitation / Boundary Condition | Platform Implementation |
|---|---|---|---|
| **Prediction Before Explanation** | Retrieval and prediction can reveal prior knowledge and support learning in some designs; evidence is task- and timing-dependent [SRC-ROEDIGER]. | An opaque or high-load prediction can frustrate novices; feedback and a worked explanation matter. | Use a low-stakes prompt, permit “not sure,” then explain and revisit the answer. |
| **Worked Examples + Fading** | Worked examples may support novice schema acquisition; the evidence is learner- and design-dependent (the cited theory was not reviewed in full here). | **Expertise Reversal Effect:** Over-scaffolding harms intermediate/advanced learners. | Novice chapters provide full line-by-line traces; advanced chapters fade into partial traces and debugging challenges. |
| **Retrieval Practice** | Roediger & Karpicke (2006) reported a delayed-recall benefit for testing in their experiments; their short-delay result differed, and the percentages are study-specific [SRC-ROEDIGER]. | Effects depend on task, feedback, test format, and retention interval; do not promise a universal percentage gain. | Pair supported initial learning with low-stakes retrieval and explanatory feedback. |
| **Spaced Practice & Interleaving** | A 2006 meta-analysis abstract reports that the useful spacing gap depends jointly on study and desired retention intervals [SRC-CEPeda]. | A fixed gap is not an evidence-based optimum for every learner, topic, or goal. | Offer adjustable 1/3/7/21-day defaults as a product policy, label them a heuristic, and let learners revise timing. |
| **Explicit Analogy Boundaries** | Analogies bootstrap mental models quickly, but unexamined analogies spawn persistent misconceptions. | Learners over-extend analogies (e.g., treating Promises as background threads). | Every analogy includes a mandatory **"Where This Analogy Breaks"** table mapping exact limits. |
| **Misconception Repair (Refutation Texts)** | A refutation-style format is a design hypothesis here; its effect should be evaluated with learners rather than assumed across topics. | Must avoid reinforcing the myth as the headline. | Dedicated "Common Misconceptions" section in every chapter using `Myth -> Counterexample -> Accurate Model`. |

### 3.2 The 10-Step Chapter Learning Arc
Every chapter follows this deliberate cognitive progression:
1. **Recognizable Website Problem** (concrete UI failure or interaction)
2. **Prediction Prompt** (commit to a hypothesis before reading)
3. **Intuitive Explanation & Why the Feature Exists**
4. **Real-Life Analogy + Where the Analogy Breaks**
5. **Precise Technical Theory & Terminology** (spec-grounded, runtime-scoped)
6. **Visual Model** (Mermaid diagram + text fallback)
7. **Annotated Examples** (Minimal, Realistic, Alternative, Failure Case)
8. **Manual Execution Trace** (frame-by-frame memory/stack/queue state — no runner needed)
9. **Engineering Trade-offs** (When to use, when NOT to use, what breaks if removed, a11y/security/perf)
10. **Retrieval, Debugging & Transfer** (MCQs, conceptual, output prediction, coding with manual test tables, debugging, design, mini-project)

### 3.3 Core Mental-Model Analogies & Guardrails
- **Object Identity (`const` & references):** *Numbered storage lockers and paper sticky-notes.* A variable holds a sticky-note with a locker number (`#A12`). `const` glues the sticky-note so you cannot write a new locker number on it, but it does **not** lock the locker door—anyone with `#A12` can still mutate the contents inside.
- **Closures:** *A backpack packed with live walkie-talkies (bindings), not photocopies.* A returned function carries a reference to its outer Lexical Environment, so reading/writing a closed-over variable observes live mutations, not a frozen snapshot.
- **Asynchronous Event Loop:** *A single chef (JS main thread) with an order ticket rail (Task Queue) and a VIP immediate-garnish tray (Microtask Queue).* Promises are **not** extra chefs (threads); they are order receipts notifying the single chef when an external station (browser network/timer) finishes work.
- **Event Delegation:** *A building receptionist.* Instead of posting a security guard at every office door (1,000 button listeners), one receptionist at the lobby (parent container) inspects the visitor's destination badge (`event.target.closest(...)`).
- **Persistence (`localStorage` / `IndexedDB`):** *A saved shopping basket at customer service*—persists across page reloads on the same origin, but is visible to anyone sharing that browser profile and strictly bound by origin and quota.

---

## 4. Complete 18-Chapter Curriculum, Prerequisite Graph & Coverage Audit

### 4.1 Layer Separation Taxonomy
To prevent learners from conflating JavaScript the language with browser or Node.js host APIs, every concept is tagged with its exact layer:
- **`[CORE]`**: Defined by ECMA-262 (works in browsers, Node.js, Deno, Bun, edge workers).
- **`[BROWSER]`**: Defined by WHATWG / W3C Web APIs (DOM, Fetch, Storage, Workers, History).
- **`[SERVER]`**: Defined by Node.js / server runtimes (`fs`, `http`, `process`, streams).
- **`[TOOLING]`**: Build/engineering ecosystem (npm, bundlers, linters, TypeScript, testing).
- **`[FRAMEWORK]`**: Conceptual comparisons (React, Vue, Svelte, Angular, WebAssembly).

### 4.2 Prerequisite Dependency Graph

```mermaid
flowchart TD
    CH01["CH01: Web Foundations"] --> CH02["CH02: Language Foundations"]
    CH02 --> CH03["CH03: Functions"]
    CH03 --> CH04["CH04: Scope, Closures & this"]
    CH02 --> CH05["CH05: Data & Collections"]
    CH04 --> CH06["CH06: Object Model & Prototypes"]
    CH05 --> CH06
    CH05 --> CH07["CH07: Iteration & Modules"]
    CH06 --> CH07
    CH04 --> CH08["CH08: Asynchrony & Event Loop"]
    CH07 --> CH08
    CH01 --> CH09["CH09: DOM, Events & A11y"]
    CH04 --> CH09
    CH08 --> CH10["CH10: Networking & Fetch"]
    CH09 --> CH10
    CH09 --> CH11["CH11: Browser Capabilities"]
    CH10 --> CH11
    CH07 --> CH12["CH12: Engineering & Tooling"]
    CH08 --> CH12
    CH09 --> CH13["CH13: Performance & Memory"]
    CH08 --> CH13
    CH10 --> CH14["CH14: Web Security"]
    CH09 --> CH14
    CH09 --> CH15["CH15: Frontend Architecture"]
    CH10 --> CH15
    CH13 --> CH15
    CH14 --> CH15
    CH12 --> CH16["CH16: Ecosystem & Boundaries"]
    CH15 --> CH16
    CH06 --> CH17["CH17: Advanced Semantics & ES2026"]
    CH08 --> CH17
    CH15 --> CH18["CH18: Projects & Interview Mastery"]
    CH16 --> CH18
    CH17 --> CH18
```

*Text Fallback (DAG Topological Order):* `CH01 -> CH02 -> {CH03, CH05}; CH03 -> CH04; {CH04, CH05} -> CH06; {CH05, CH06} -> CH07; {CH04, CH07} -> CH08; {CH01, CH04} -> CH09; {CH08, CH09} -> CH10; {CH09, CH10} -> CH11; {CH07, CH08} -> CH12; {CH08, CH09} -> CH13; {CH09, CH10} -> CH14; {CH09, CH10, CH13, CH14} -> CH15; {CH12, CH15} -> CH16; {CH06, CH08} -> CH17; {CH15, CH16, CH17} -> CH18`. Zero circular dependencies verified.

### 4.3 Master 18-Chapter Curriculum & Coverage Audit Table

| Chapter ID | Title | Layer(s) | Tier | Est. Hours | Classification | Prerequisites | Core Concepts Covered | Primary Sources |
|---|---|---|---|---|---|---|---|---|
| **CH01** | Web Foundations & Browser Architecture | `[BROWSER]` | Beginner | 4h | Core | None | HTTP/DNS mental model, HTML/CSS/JS roles, parsing/DOM/CSSOM/render tree, `<script>` vs `defer`/`async`/`type="module"`, DevTools, progressive enhancement | WHATWG HTML, MDN, web.dev |
| **CH02** | Language Foundations, Values, Types & Coercion | `[CORE]` | Beginner | 6h | Core | CH01 | ECMAScript history, `let`/`const`/`var`, strict mode, 7 primitives + Object, `typeof` quirks, `ToPrimitive`/`ToNumber`/`ToBoolean`, `===` vs `==`, `Object.is`, operators, control flow, `Error.isError` (status/support-sensitive) | ECMA-262, YDKJSY, Exploring JS |
| **CH03** | Functions, Composition & Higher-Order Abstraction | `[CORE]` | Beginner–Int | 6h | Core | CH02 | Declarations vs expressions vs arrows, default/rest/spread, first-class functions, callbacks, recursion, HOFs, pure functions, composition, currying, partial application | ECMA-262, Eloquent JS 4e |
| **CH04** | Scope, Execution Contexts, Closures & `this` | `[CORE]` | Intermediate | 8h | Core | CH03 | Lexical environments, shadowing, hoisting, TDZ, execution contexts, call stack, closures, `this` binding rules (4+1), `call`/`apply`/`bind`, strict vs sloppy mode | ECMA-262, YDKJSY, Ninja 2e |
| **CH05** | Data Structures, Collections, Unicode & Precision | `[CORE]` | Intermediate | 8h | Core | CH02 | UTF-16 & grapheme clusters, IEEE-754 floats, `BigInt`, `Symbol`, Arrays (mutating vs copying `toSorted`), destructuring, `Map`/`Set` (+ES2025 Set methods), `WeakMap`/`WeakSet`, JSON, `Date` vs emerging `Temporal`, `Intl`, RegExp (+`RegExp.escape`), TypedArrays/`ArrayBuffer`/`DataView` | ECMA-262 (2025/2026), MDN |
| **CH06** | Object Model, Prototypes, Classes & Metaprogramming | `[CORE]` | Intermediate | 8h | Core | CH04, CH05 | Object identity, shallow vs deep copy (`structuredClone`), property descriptors, getters/setters, `[[Prototype]]` chain, `Object.create`, `class`, `#private`, `static`, composition over inheritance, `Proxy` & `Reflect` | ECMA-262, Definitive Guide 7e |
| **CH07** | Iteration, Generators & ES Modules | `[CORE]` | Intermediate | 6h | Core | CH05, CH06 | `Symbol.iterator`, Iterator protocol, ES2025 Iterator Helpers, generators (`function*`), async iteration (`for await...of`), ES2026 `Array.fromAsync`, ESM `import`/`export`, live bindings, dynamic `import()`, import attributes, circular deps | ECMA-262 (2024–2026), Exploring JS |
| **CH08** | Asynchrony, Promises, `async`/`await` & Event Loop | `[CORE]` `[BROWSER]` | Int–Adv | 10h | Core | CH04, CH07 | Callbacks, Promise states/chaining/rejection, `Promise.all`/`allSettled`/`race`/`any`/`try`/`withResolvers`, `async`/`await`, timers, tasks vs microtasks, rendering checkpoint, `AbortController`, race conditions, concurrency vs parallelism | ECMA-262, WHATWG HTML, MDN |
| **CH09** | DOM, Events, Accessibility & Web Components | `[BROWSER]` | Intermediate | 9h | Core | CH01, CH04 | Selection, traversal, creation, attributes vs DOM properties, forms & constraint validation, event propagation (capture/target/bubble), delegation, `preventDefault`, focus & ARIA, `MutationObserver`/`IntersectionObserver`/`ResizeObserver`, Custom Events, Shadow DOM | WHATWG DOM, W3C WAI-ARIA, MDN |
| **CH10** | Networking, Fetch, CORS & Real-Time Data | `[BROWSER]` | Intermediate | 7h | Core | CH08, CH09 | HTTP semantics, `fetch()`, `Response.ok`, JSON, REST, status codes, headers, CORS preflight, credentials/cookies, `AbortController` timeouts, exponential backoff retries, pagination, HTTP caching, WebSocket, SSE, loading/error/empty UI states | WHATWG Fetch, MDN, web.dev |
| **CH11** | Browser Capabilities, Storage, Workers & Privacy | `[BROWSER]` | Int–Adv | 7h | Core/Opt | CH09, CH10 | `localStorage`/`sessionStorage`, `IndexedDB`, `URL`/`URLSearchParams`, History API, Clipboard/File APIs, Permissions API, Web Workers, Service Workers & offline caching, Canvas/SVG basics, media/device APIs, compatibility & privacy limits | MDN, WHATWG HTML, Can I Use |
| **CH12** | Engineering, Debugging, Testing & Tooling | `[TOOLING]` | Intermediate | 6h | Core | CH07, CH08 | Systematic debugging, error boundaries/custom errors, unit/integration/E2E testing concepts, ESLint/Biome/Prettier, npm & lockfiles, Vite/bundling/tree-shaking, transpilation, source maps, ESM vs CJS, JSDoc, Git workflows | MDN, Node.js Docs, web.dev |
| **CH13** | Performance, Rendering Pipeline & Memory | `[BROWSER]` `[CORE]` | Advanced | 7h | Core/Adv | CH08, CH09 | Critical rendering path, layout/paint/compositing, layout thrashing, `requestAnimationFrame`, debouncing/throttling, lazy loading, GC reachability, common memory leaks (detached DOM, forgotten timers/listeners), profiling, Core Web Vitals (LCP, INP, CLS) | web.dev, V8 Blog, MDN |
| **CH14** | Defensive Web Security & Browser Boundaries | `[BROWSER]` | Advanced | 6h | Core | CH09, CH10 | Same-Origin Policy, XSS (reflected/stored/DOM-based), `textContent` vs `innerHTML`, Trusted Types, CSP, CSRF & `SameSite` cookies, AuthN vs AuthZ, session storage risks, never exposing secrets in client JS, supply-chain dependency risks | OWASP Cheat Sheets, W3C CSP |
| **CH15** | Frontend Architecture, State & Resilient UI | `[CORE]` `[BROWSER]` | Advanced | 7h | Core/Adv | CH09, CH10, CH13, CH14 | Single source of truth, immutable state updates, unidirectional data flow, MVC vs pub/sub vs fine-grained reactivity, component decomposition, client-side routing, accessible keyboard patterns, optimistic UI & rollback | MDN, React Docs (concepts), W3C |
| **CH16** | Ecosystem Boundaries (Node, TS, Frameworks, WASM) | `[SERVER]` `[FRAMEWORK]` `[TOOLING]` | Advanced | 6h | Optional / Ext | CH12, CH15 | Node.js host APIs and its version-specific event loop (optional extension), Browser vs Server APIs, TypeScript structural typing & erasure, React/Vue/Svelte/Angular mental-model comparison, WebAssembly use cases & boundaries | Node.js Docs, TypeScript Docs, React Docs |
| **CH17** | Advanced Semantics, Realms & ES2025/ES2026 | `[CORE]` | Advanced | 8h | Advanced | CH06, CH08 | `[[Get]]`/`[[Set]]` internal slots, abstract operations, Realms (`Error.isError`, support-sensitive), GC non-determinism (`WeakRef`/`FinalizationRegistry`), `SharedArrayBuffer` & `Atomics`, V8 hidden classes/inline caches caveats, IEEE-754, `Math.sumPrecise` status audit, Temporal & `using` (Stage 4; expected publication 2027), isolated Stage 3 proposals | ECMA-262 (2026), TC39 Proposals, V8 Blog |
| **CH18** | Practical Integration, Debugging & Interview Mastery | `[ALL]` | All Tiers | 10h | Capstone | CH15, CH16, CH17 | Cumulative debugging challenges, system design for frontend features, behavioral/technical interview rubric, spaced-revision maps, capstone architecture walkthrough | All Primary Sources |

---

## 5. Authoritative Curriculum Chapters (CH01–CH18)

---

### CH01: Web Foundations & Browser Architecture
- **Chapter ID:** `CH01` | **Layer:** `[BROWSER]` | **Tier:** Beginner | **Est. Effort:** 4 hours | **Prerequisites:** None
- **Learning Outcomes:**
  1. Trace how a URL request resolves through DNS, HTTP, HTML parsing, DOM/CSSOM construction, and script execution.
  2. Distinguish the responsibilities of HTML (structure/semantics), CSS (presentation), and JavaScript (behavior/state).
  3. Choose correctly between classic `<script>`, `defer`, `async`, and `type="module"` to prevent render-blocking and race conditions.
  4. Apply progressive enhancement so core navigation and forms remain usable before or without JavaScript.

#### 1. Opening Real-World Problem & Prediction Prompt
You open a news article on a slow 3G connection. The headline appears, then freezes for 3 seconds while a heavy analytics script downloads in the `<head>`, and when your script finally runs `document.querySelector('#subscribe-btn')`, it throws `TypeError: Cannot read properties of null`.
> **Predict before reading:** Why did `querySelector('#subscribe-btn')` return `null` even though `<button id="subscribe-btn">` exists in the HTML file?

#### 2. Intuitive Explanation & Analogy
A browser does not wait for the entire HTML file to arrive before reading it—it streams and parses HTML top-to-bottom like a builder assembling a house from a blueprint. When the parser hits a classic `<script src="app.js">` tag in `<head>`, it **pauses construction**, fetches and runs the script immediately, and only resumes building the `<body>` afterward. Because `#subscribe-btn` hasn't been constructed yet, JavaScript cannot find it.

- **Real-Life Analogy — Construction Crew & Electrician:** HTML is the structural framing, CSS is the paint and interior finish, and JavaScript is the electrical wiring. Calling the electrician (`<script>`) before the walls (`<body>`) are framed forces the crew to halt while the electrician searches for outlets that don't exist yet.
- **Where This Analogy Breaks:**

| Analogy Aspect | Actual Browser Reality |
|---|---|
| One crew builds sequentially | Modern browsers run a **preload scanner** in parallel that speculatively downloads CSS/JS/images ahead of the main HTML parser. |
| Wiring happens once at the end | JavaScript can dynamically mutate the DOM (rebuild walls) and CSSOM (repaint rooms) continuously after initial load. |
| Electrical failure leaves the house standing | An uncaught JS exception aborts only the current task/call stack; other event listeners and native HTML links keep working unless JS hijacked them. |

#### 3. Precise Technical Theory & Terminology
- **Critical Rendering Path:** `Bytes -> Characters -> Tokens -> Nodes -> DOM` (parallel with `CSS -> CSSOM`) -> `Render Tree` (renderable nodes; not simply the viewport-visible subset) -> `Layout` (geometry) -> `Paint` (pixels) -> optional compositing by the user agent; specific layers/hardware are implementation details.
- **Script Loading Modes (WHATWG HTML [SRC-WHATWG-HTML]):**
  - `<script src="a.js">`: Parser-blocking classic script pauses parsing for fetch/execution; browsers may speculatively fetch it in parallel.
  - `<script src="a.js" async>`: Downloads in parallel; **pauses HTML parsing to execute immediately upon download**; execution order is **not guaranteed**.
  - `<script src="a.js" defer>`: Downloads in parallel; executes **in document order** after HTML parsing completes, just before `DOMContentLoaded`.
  - `<script type="module" src="a.js">`: Implicitly `defer`, implicitly **strict mode**, module-scoped (no accidental globals), and requires CORS when loaded cross-origin.

#### 4. Visual Model: Script Loading Timeline

```mermaid
gantt
    title Browser HTML Parsing vs Script Loading Modes
    dateFormat X
    axisFormat %s
    section Classic Script
    HTML Parse (Part 1) :a1, 0, 2
    JS Fetch & Execute (Blocked) :crit, a2, 2, 5
    HTML Parse (Part 2) :a3, 5, 8
    section Defer / Module
    HTML Parse (Uninterrupted) :b1, 0, 5
    JS Fetch (Parallel) :b2, 1, 3
    JS Execute (In Order) :b3, 5, 7
    section Async
    HTML Parse (Part 1) :c1, 0, 3
    JS Fetch (Parallel) :c2, 1, 3
    JS Execute (Pauses Parse) :crit, c3, 3, 4
    HTML Parse (Part 2) :c4, 4, 7
```
*Text Fallback:* Classic `<script>` stops HTML parsing during both fetch and execution. `async` fetches in parallel but interrupts HTML parsing as soon as the script arrives (unordered). `defer` and `type="module"` fetch in parallel and execute in source order only after HTML parsing finishes.

#### 5. Annotated Examples & Manual Execution Trace
```html
<!-- MINIMAL / RECOMMENDED: Module script in <head> -->
<script type="module" src="/assets/app.js"></script>

<!-- FAILURE CASE: Classic blocking script in <head> -->
<script src="/assets/app.js"></script>
<!-- If app.js runs document.querySelector('#btn').addEventListener(...),
     #btn is null because <body> has not been parsed yet! -->
```
**Manual Trace (Module Script vs Classic Script):**
1. Parser reads `<head>` -> encounters `<script type="module" src="/assets/app.js">`.
2. Browser initiates non-blocking HTTP GET for `/assets/app.js` while parser continues through `<body>`.
3. Parser creates `<button id="subscribe-btn">` in the DOM tree.
4. HTML parsing finishes -> `document.readyState` transitions to `"interactive"`.
5. Deferred module script executes -> `document.querySelector('#subscribe-btn')` returns the `HTMLButtonElement`.
6. Browser fires `DOMContentLoaded` event.

#### 6. Engineering Trade-offs, Misconceptions & Debugging
- **When to use `defer`/`type="module"`:** Default for all application scripts that interact with the DOM or depend on execution order.
- **When to use `async`:** Strictly for independent third-party scripts (analytics, ads) that never touch the DOM structure needed by other scripts.
- **What breaks if JS is removed (Progressive Enhancement):** If a navigation menu uses `<a href="/pricing">`, it works without JS. If it uses `<div onclick="navigate('/pricing')">`, removing JS or failing to load breaks navigation, keyboard focus, right-click "Open in new tab", and screen readers.
- **Common Misconceptions:**
  - *Myth:* "Putting `<script>` at the bottom of `<body>` is always faster than `<script defer>` in `<head>`." *Reality:* `<script defer>` in `<head>` lets the browser start downloading the script *earlier* while parsing HTML, often finishing sooner than a bottom-of-body script.
  - *Myth:* "JavaScript is the same as the DOM." *Reality:* JavaScript is the ECMAScript language; the DOM is a separate language-neutral Web API exposed to JS by the browser host.
- **Debugging Example:** *Broken:* `<script src="init.js" async></script><script src="app.js" async></script>` where `app.js` calls `window.initApp()`. *Symptom:* Intermittent `ReferenceError` on fast/cached loads. *Root Cause:* `async` executes in download-completion order, not tag order. *Fix:* Replace both with ES Modules (`<script type="module" src="app.js">`) importing `initApp` explicitly.
- **Accessibility / Security / Performance:** Use semantic HTML first (`<button>`, `<nav>`, `<main>`). Never use `document.write()` (blocks parser and is intervention-blocked on slow networks). Add Subresource Integrity (`integrity="sha384-..."`) on third-party CDN scripts.

#### 7. CH01 Assessment Bank (Sampled Core Set — Full Schema Mapped in Section 10)
- **MCQ-01-01 (Beginner | Core):** Which `<script>` attribute guarantees that multiple scripts execute in their HTML document order *after* HTML parsing finishes?
  - A) `async` — *Wrong:* Executes as soon as downloaded in arbitrary order.
  - B) `defer` — **Correct:** Fetches in parallel, executes in document order after parsing, before `DOMContentLoaded`.
  - C) `nomodule` — *Wrong:* Fallback for legacy browsers without ESM support.
  - D) `crossorigin` — *Wrong:* Controls CORS credential mode, not execution timing.
- **MCQ-01-02 (Intermediate | Multi-Answer):** Which TWO statements are true of `<script type="module">`?
  - A) Executes in strict mode automatically — **Correct.**
  - B) Variables declared with `const` at top level attach to `window` — *Wrong:* Module top-level declarations are module-scoped.
  - C) Deferred by default without needing the `defer` attribute — **Correct.**
  - D) Blocks HTML parsing until downloaded — *Wrong:* Fetched asynchronously.
- **CONCEPT-01-01:** Explain why CSS can delay rendering and may delay parser-blocking scripts that need stylesheets even though CSS does not execute JavaScript. *(Answer: Browsers avoid rendering unstyled content until CSSOM is built, and classic scripts pause execution until prior CSS finishes loading because JS might query computed styles like `getComputedStyle`.)*
- **PREDICT-01-01 (Browser Spec-Reasoned):** Given `<script defer src="a.js"></script>` (logs `"A"`), `<script>console.log("B")</script>`, and `DOMContentLoaded` listener logging `"C"`, what is the exact console order? *(Predicted Output: `B`, then `A`, then `C`. Classic inline script runs immediately during parsing; deferred script runs after parsing finishes; `DOMContentLoaded` fires after deferred scripts.)*
- **DEBUG-01-01:** A marketing site hides its cookie-free `<form action="/search" method="GET">` behind a JS-only click handler on a `<span>`. Diagnose the progressive enhancement, keyboard accessibility, and SEO failures, and provide the semantic HTML + enhanced JS fix. *(Fix: Use `<form>` with `<input type="search">` and `<button type="submit">`; enhance with `submit` listener and `event.preventDefault()` only after JS loads.)*
- **MINI-PROJECT-01:** Audit a static HTML page's `<head>` tags and rewrite its script/stylesheet loading strategy into a progressive-enhancement loading diagram with fallback behavior when JS fails to load.

**Revision Notes:** HTML = structure, CSS = presentation, JS = behavior. Prefer `<script type="module">` in `<head>`. Always build semantic HTML baselines before layering JS.  
**Citations:** [SRC-WHATWG-HTML], [SRC-MDN], [SRC-WEBDEV], [SRC-W3C].

---

### CH02: Language Foundations, Values, Types & Coercion
- **Chapter ID:** `CH02` | **Layer:** `[CORE]` | **Tier:** Beginner | **Est. Effort:** 6 hours | **Prerequisites:** CH01
- **Learning Outcomes:**
  1. Distinguish the seven ECMAScript primitive types and the Object type; explain the legacy `typeof null` result.
  2. Choose between `const` and `let` while distinguishing binding reassignment from object mutation.
  3. Predict coercion using `ToPrimitive`, `ToNumber`, `ToString`, and `ToBoolean`; compare `===`, `==`, and `Object.is`.
  4. Explain why cross-realm `instanceof Error` can fail and identify newer error-brand APIs as version-sensitive.

#### 1. Opening Real-World Problem & Prediction Prompt
An e-commerce checkout form reads `<input id="qty" value="2">` and computes `const totalItems = input.value + 1;`. The cart badge suddenly displays `"21"` instead of `3`. Meanwhile, a price validation check `if (discount == false)` mistakenly triggers when `discount` is `0` or `""`.
> **Predict before reading:** What do `"5" + 2`, `"5" - 2`, and `[] == ![]` evaluate to in JavaScript?

#### 2. Intuitive Explanation & Analogy
JavaScript is **dynamically typed**: variables do not have fixed types; *values* do. Because JavaScript was originally designed to be forgiving in web scripts, operators like `+` and `==` attempt to convert mismatched types automatically (**implicit coercion**). The `+` operator is overloaded for both numeric addition and string concatenation—if *either* operand is a string, `+` concatenates; `-`, `*`, `/` always coerce to numbers.

- **Real-Life Analogy — Sticky-Notes on Storage Lockers:** A primitive value (`42`, `"hi"`, `true`) is written directly on the sticky-note itself. An object (`{ qty: 2 }`) lives inside a numbered locker, and the sticky-note only holds the locker number. `const` laminates the sticky-note so you cannot erase and rewrite it—it does *not* padlock the locker.
- **Where This Analogy Breaks:**

| Analogy Aspect | Actual JS Reality |
|---|---|
| Primitives are always copied physically | Strings are immutable, so engines often share underlying string memory under the hood while preserving value semantics. |
| Two lockers with identical contents look different | Comparing two objects with `===` compares locker numbers (identity), never contents: `{ a: 1 } === { a: 1 }` is `false`. |

#### 3. Precise Technical Theory & Terminology
- **The 8 ECMAScript Types (ECMA-262 §6 [SRC-ECMA262]):**
  - **7 Primitives (immutable):** `Undefined`, `Null`, `Boolean`, `Number` (IEEE-754 double), `BigInt`, `String` (UTF-16 code units), `Symbol`.
  - **1 Reference Type:** `Object` (includes plain objects, Arrays, Functions, Dates, RegExps, Maps, Sets).
- **Equality Algorithms:**
  - `===` (`IsStrictlyEqual`): No type coercion. `NaN === NaN` is `false`; `+0 === -0` is `true`.
  - `Object.is(a, b)` (`SameValue`): Like `===`, except `Object.is(NaN, NaN)` is `true` and `Object.is(+0, -0)` is `false`.
  - `==` (`IsLooselyEqual`): Coerces operands—notably `null == undefined` is `true`, booleans coerce to numbers first, and objects call `ToPrimitive`.
- **The 8 Falsy Values:** `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Everything else—including `[]`, `{}`, `"0"`, and `"false"`—is **truthy**.
- **Strict Mode (`'use strict'`):** Eliminates silent failures (assigning to undeclared variables throws `ReferenceError`, duplicate parameter names are syntax errors, `this` in plain function calls is `undefined` rather than `globalThis`). Enabled automatically in ES Modules and `class` bodies.
- **ECMAScript 2026 API:** `Error.isError()` is present in the published specification; its algorithm checks the `[[ErrorData]]` internal slot and it is absent in local Node v22.22.3, so keep host support caveats [SRC-ECMA262].

#### 4. Visual Model: `===` vs `==` vs `Object.is` Decision Tree

```mermaid
flowchart TD
    A["Compare a and b"] --> B{"Same Type?"}
    B -- No --> C["=== / Object.is -> false"]
    B -- No --> D["== invokes Coercion:<br/>null==undefined -> true<br/>Boolean->Number<br/>Object->ToPrimitive"]
    B -- Yes --> E{"Number Type?"}
    E -- No --> F["Primitives: value equal<br/>Objects: same reference"]
    E -- Yes --> G{"NaN or +/-0?"}
    G -- "Both NaN" --> H["=== is false<br/>Object.is is true"]
    G -- "+0 and -0" --> I["=== is true<br/>Object.is is false"]
    G -- Other --> J["Numeric equality"]
```
*Text Fallback:* If types differ, `===` and `Object.is` immediately return `false`, while `==` coerces (`null == undefined` is `true`; booleans become numbers; objects convert via `ToPrimitive`). If types match, primitives compare by value and objects by reference, with `Object.is` treating `NaN` as equal to `NaN` and distinguishing `+0` from `-0`.

#### 5. Annotated Examples & Manual Execution Trace
```js
'use strict';
// Expected language behavior; this individual snippet was not separately run in the local spot-check.
console.log(typeof null);            // "object" (1995 legacy tag-bit bug)
console.log(typeof NaN);             // "number" ("Not-a-Number" is a numeric value)
console.log("5" + 2);                // "52" (+ concatenates when either side is String)
console.log("5" - 2);                // 3    (- coerces both sides via ToNumber)
console.log([] == ![]);              // true (see trace below)
console.log(null == 0, null >= 0);   // false, true (== does not coerce null to 0; >= does!)
```
**Manual Trace of `[] == ![]` (ECMAScript-predicted result: `true`):**
1. `![]` evaluates first: `[]` is an object -> truthy -> `![]` is `false`. Expression becomes `[] == false`.
2. In `==`, boolean `false` converts via `ToNumber(false)` -> `0`. Expression becomes `[] == 0`.
3. Object `[]` converts via `ToPrimitive([])` -> `[].toString()` -> `""`. Expression becomes `"" == 0`.
4. String `""` converts via `ToNumber("")` -> `0`. Expression becomes `0 == 0` -> `true`.

#### 6. Engineering Trade-offs, Misconceptions & Debugging
- **Best Practice:** Default to `const`; use `let` only when reassignment is required; never use `var` in new code. Always parse DOM input strings explicitly (`Number(input.value)` or `Number.parseInt(val, 10)`) and check `Number.isNaN(n)` (never global `isNaN("abc")` which coerces first).
- **Common Misconceptions:**
  - *Myth:* "`const` makes objects immutable." *Counterexample:* `const cart = []; cart.push('book');` succeeds. *Accurate Model:* `const` prevents rebinding the identifier; use `Object.freeze()` (shallow) for immutability.
  - *Myth:* "`typeof x === 'object'` proves `x` is a non-null object." *Counterexample:* `typeof null === 'object'`. *Accurate Model:* Always guard with `x !== null && typeof x === 'object'`.
  - *Myth:* "`undefined` and `null` mean the same thing." *Accurate Model:* `undefined` denotes an uninitialized binding or missing property/return; `null` denotes an intentional absence of an object value.
- **Debugging Example:** *Broken:* `const price = Number(el.value) || 10;` when a user enters `"0"` (free item). *Root Cause:* `0` is falsy, so `||` falls back to `10`. *Fix:* Use nullish coalescing `??` after explicit empty-string check: `const raw = el.value.trim(); const price = raw === '' ? 10 : Number(raw);`.

#### 7. CH02 Assessment Bank
- **MCQ-02-01 (Beginner):** What does `Boolean("0")` return?
  - A) `false` — *Wrong:* Only empty string `""` is falsy.
  - B) `true` — **Correct:** Any non-empty string is truthy.
  - C) `0` — *Wrong:* `Boolean()` always returns a boolean.
  - D) `TypeError` — *Wrong:* `Boolean()` accepts any value.
- **MCQ-02-02 (Intermediate):** Which check reliably returns `true` *only* for `NaN` without coercing strings?
  - A) `x === NaN` — *Wrong:* Always `false`.
  - B) `isNaN(x)` — *Wrong:* `isNaN("hello")` coerces `"hello"` to `NaN` and returns `true`.
  - C) `Number.isNaN(x)` — **Correct:** No coercion; returns `true` strictly for the `NaN` number value.
  - D) `typeof x === "NaN"` — *Wrong:* `typeof NaN` is `"number"`.
- **PREDICT-02-01 (coercion and nullish operators; strict mode):** Predict the output of:
  ```js
  console.log(0 ?? 42, '' ?? 'fallback', null ?? 'ok', undefined ?? 'ok');
  ```
  *Expected Output:* `0 '' 'ok' 'ok'` (`??` only falls back on `null` or `undefined`, preserving `0` and `''`).
- **CODING-02-01 (Safe Currency Input Parser):** Write `parseNonNegativeInt(input)` that accepts a string or number, rejects `""`, whitespace-only strings, decimals, negative numbers, `NaN`, and `Infinity` by returning `null`, and otherwise returns the integer.
  - *Reference Solution:*
    ```js
    function parseNonNegativeInt(input) {
      if (typeof input === 'number') {
        return Number.isSafeInteger(input) && input >= 0 ? input : null;
      }
      if (typeof input !== 'string') return null;
      const trimmed = input.trim();
      if (!/^\d+$/.test(trimmed)) return null;
      const num = Number(trimmed);
      return Number.isSafeInteger(num) ? num : null;
    }
    ```
  - *Manual Test Table:* `"0"` -> `0`; `" 42 "` -> `42`; `""` -> `null`; `"-5"` -> `null`; `"3.14"` -> `null`; `"12px"` -> `null` (avoids `parseInt("12px", 10) === 12` trap).
- **MINI-PROJECT-02:** Build a specification table and reference validator function for an e-commerce coupon/quantity form that safely handles empty inputs, `"0"`, negative numbers, and `NaN`.

**Revision Notes:** 7 primitives + Object. Prefer `const`, `===`, `??`, `Number.isNaN`, and explicit conversions. Remember `null == undefined` and `typeof null === "object"`.  
**Citations:** [SRC-ECMA262], [SRC-YDKJSY], [SRC-EXPLORING], [SRC-EFFECTIVE].

---

### CH03: Functions, Composition & Higher-Order Abstraction
- **Chapter ID:** `CH03` | **Layer:** `[CORE]` | **Tier:** Beginner–Intermediate | **Est. Effort:** 6 hours | **Prerequisites:** CH02
- **Learning Outcomes:**
  1. Compare function declarations, function expressions, and arrow functions across hoisting, `this` binding, `arguments`, and constructability.
  2. Apply default parameters, rest parameters (`...args`), and spread syntax safely.
  3. Design pure functions, higher-order functions (HOFs), composition pipelines, partial application, and currying to reduce state bugs.

#### 1. Opening Real-World Problem & Prediction Prompt
A dashboard filters, normalizes, and sorts 500 product records across three views. Developers copy-paste nested `for` loops everywhere, mutating the shared `products` array in place so switching tabs corrupts the other tabs' data.
> **Predict before reading:** In `function greet(name = 'Guest') { return name; }`, what does `greet(undefined)` return vs `greet(null)`?

#### 2. Intuitive Explanation & Analogy
In JavaScript, functions are **first-class values**—they are callable objects that can be stored in variables, passed as arguments, and returned from other functions. This enables **higher-order functions** (functions that operate on other functions) and **pure functions** (deterministic output from inputs alone, zero side effects).

- **Real-Life Analogy — Assembly Line Stations:** Each pure function is a specialized workstation (trim -> lowercase -> hyphenate). Composition bolts stations together into a single pipeline where raw material enters one end and a finished product exits the other without altering the original warehouse inventory.
- **Where This Analogy Breaks:** Unlike physical factories where raw material is consumed, pure JS functions leave the input untouched and allocate new values—which adds minor memory allocation overhead in hot loops.

#### 3. Precise Technical Theory & Comparison Table
| Feature | Function Declaration (`function f() {}`) | Function Expression (`const f = function() {}`) | Arrow Function (`const f = () => {}`) |
|---|---|---|---|
| **Hoisting** | Fully hoisted (name + body) | Variable hoisted per `const`/`let` (TDZ) | Variable hoisted per `const`/`let` (TDZ) |
| **`this` binding** | Dynamic (call-site) | Dynamic (call-site) | **Lexical** (inherited from enclosing scope) |
| **`arguments` object** | Yes | Yes | No (use rest `...args`) |
| **Callable with `new`?** | Yes (has `[[Construct]]`) | Yes | No (`TypeError: f is not a constructor`) |
| **Best Use** | Top-level named utilities, recursive helpers | Callbacks needing dynamic `this` or named recursion | Short callbacks, array HOFs, preserving outer `this` |

- **Default Parameters (ECMA-262 §15.2):** Triggered **only** when the argument is omitted or explicitly `undefined`—never for `null`, `0`, or `""`. Evaluated left-to-right at call time, so later defaults can reference earlier parameters.

#### 4. Visual Model: Function Composition Pipeline

```mermaid
flowchart LR
    In["'  Hello World  '"] --> F1["trim()"] --> Mid1["'Hello World'"] --> F2["toLowerCase()"] --> Mid2["'hello world'"] --> F3["slugify()"] --> Out["'hello-world'"]
```
*Text Fallback:* Data flows sequentially left-to-right through pure transformations (`trim -> toLowerCase -> slugify`), producing `'hello-world'` without mutating intermediate external state.

#### 5. Annotated Examples & Manual Execution Trace
```js
'use strict';
// Expected language behavior; this individual snippet was not separately run in the local spot-check.
function greet(name = 'Guest', role = name === 'Admin' ? 'Root' : 'User') {
  return `${name}:${role}`;
}
console.log(greet());                  // "Guest:User"
console.log(greet(undefined, 'Mod'));  // "Guest:Mod"
console.log(greet(null));              // "null:User" (null does NOT trigger default!)

// Pure composition helper
const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);
const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);
const toSlug = pipe(
  (s) => s.trim(),
  (s) => s.toLowerCase(),
  (s) => s.replace(/\s+/g, '-')
);
console.log(toSlug('  Hello World  ')); // "hello-world"
```
**Manual Trace of `greet(undefined, 'Mod')`:**
1. Parameter 1 (`name`) receives `undefined` -> triggers default `'Guest'`.
2. Parameter 2 (`role`) receives `'Mod'` -> skips default expression.
3. Template literal evaluates `'Guest:Mod'` and returns.

#### 6. Engineering Trade-offs, Misconceptions & Debugging
- **When NOT to use recursion:** JavaScript engines (except Safari/WebKit in strict mode) generally do **not** implement Proper Tail Calls (PTC), so deep recursion (> ~10,000 frames) throws `RangeError: Maximum call stack size exceeded`. Use iterative loops for arbitrary-depth traversals.
- **Common Misconceptions:**
  - *Myth:* "Arrow functions are just shorter syntax for `function`." *Accurate Model:* Arrow functions lack their own `this`, `arguments`, `super`, and `[[Construct]]`.
  - *Myth:* "Default parameters are evaluated once at function definition." *Accurate Model:* Defaults like `items = []` create a fresh array on *every* invocation (unlike Python's mutable default trap!).
- **Debugging Example:** *Broken:* `const makeUser = (name) => { name: name };` returns `undefined`. *Root Cause:* `{ ... }` is parsed as a function block with a label `name:`, not an object literal. *Fix:* Wrap in parentheses: `const makeUser = (name) => ({ name });`.

#### 7. CH03 Assessment Bank
- **MCQ-03-01 (Beginner):** What does `((x = 5) => x)(null)` return?
  - A) `5` — *Wrong:* `null` does not trigger default parameters.
  - B) `null` — **Correct:** Only `undefined` (or omission) triggers defaults.
  - C) `undefined` — *Wrong.*
  - D) `TypeError` — *Wrong.*
- **MCQ-03-02 (Intermediate):** Why does `new (() => {})()` throw a `TypeError`?
  - A) Arrow functions are anonymous — *Wrong:* Anonymous `function() {}` can be constructed.
  - B) Arrow functions have no `[[Construct]]` internal method or `prototype` property — **Correct.**
  - C) Strict mode forbids `new` — *Wrong.*
  - D) Arrow functions require arguments — *Wrong.*
- **CODING-03-01 (Partial Application Utility):** Implement `partial(fn, ...presetArgs)` that returns a new function prepending `presetArgs` before any later arguments, preserving `this`.
  - *Reference Solution:*
    ```js
    function partial(fn, ...presetArgs) {
      return function (...laterArgs) {
        return fn.apply(this, [...presetArgs, ...laterArgs]);
      };
    }
    ```
  - *Manual Test:* `const add = (a, b, c) => a + b + c; const add10 = partial(add, 10); add10(5, 2)` -> `17`.
- **MINI-PROJECT-03:** Design a pure data-transformation pipeline (`pipe`) for an e-commerce product list (filter in-stock -> apply regional tax -> sort by price without mutating the original array).

**Revision Notes:** Functions are first-class objects. Prefer arrow functions for callbacks, pure functions for business logic, rest `...args` over `arguments`, and iterative loops over deep recursion.  
**Citations:** [SRC-ECMA262], [SRC-ELOQUENT], [SRC-EXPLORING].

---

### CH04: Scope, Execution Contexts, Closures & `this`
- **Chapter ID:** `CH04` | **Layer:** `[CORE]` | **Tier:** Intermediate | **Est. Effort:** 8 hours | **Prerequisites:** CH03
- **Learning Outcomes:**
  1. Trace Lexical Environments, the Call Stack, hoisting, and the Temporal Dead Zone (TDZ) manually.
  2. Explain closures as live references to outer Lexical Environments and diagnose classic `var`-in-loop bugs.
  3. Determine the exact value of `this` using the 4 call-site binding rules plus lexical arrow-function resolution.

#### 1. Opening Real-World Problem & Prediction Prompt
You attach a button handler `button.addEventListener('click', cart.checkout)` expecting `this.items` to refer to `cart.items`. When the user clicks the button, `this.items` is `undefined` and checkout crashes.
> **Predict before reading:** Why does calling `cart.checkout()` directly work, while passing `cart.checkout` as a callback loses `cart` as `this`?

#### 2. Intuitive Explanation & Analogy
JavaScript uses **lexical (static) scope** for variables—where you *write* a function determines which outer variables it can see—but **dynamic (call-site) binding** for `this` in regular functions—how you *call* a function determines `this`.

- **Real-Life Analogy — Closures as a Backpack with Walkie-Talkies:** When an inner function is returned from an outer function, it carries a hidden backpack (`[[Environment]]`) containing live walkie-talkies tuned to the outer variables. Even after the outer function finishes executing, the inner function can still talk to and update those variables.
- **Where This Analogy Breaks:**

| Analogy Aspect | Actual JS Reality |
|---|---|
| Backpack holds every outer variable | Modern engines (V8/SpiderMonkey) often optimize out outer variables never referenced by any nested function so they can be garbage-collected—*except* when `eval` is present in scope. |
| Variables are copied into the backpack | **Critical correction:** Closures capture **bindings (references)**, NOT value copies. If two inner functions close over the same `let count`, both see each other's updates. |

#### 3. Precise Technical Theory & Terminology
- **Hoisting & Temporal Dead Zone (TDZ):** Every scope initializes bindings during its creation phase before executing statements. `var` is initialized to `undefined`; `function` declarations are initialized to their function object; `let` and `const` are hoisted as **uninitialized**—accessing them before their declaration line throws `ReferenceError` (the TDZ).
- **The 4+1 Rules of `this` (in descending precedence [SRC-YDKJSY]):**
  1. **Arrow Function (Lexical):** Ignores call-site; inherits `this` from enclosing lexical scope (cannot be overridden by `call`/`apply`/`bind`).
  2. **`new` Binding:** `new Fn()` creates a fresh object linked to `Fn.prototype` and binds `this` to it.
  3. **Explicit Binding:** `fn.call(ctx, a, b)`, `fn.apply(ctx, [a, b])`, or `const bound = fn.bind(ctx)`.
  4. **Implicit (Method) Binding:** `obj.fn()` binds `this` to `obj` (the object immediately left of the dot). Detaching `const f = obj.fn; f()` drops implicit binding!
  5. **Default Binding:** Plain call `fn()` binds `this` to `undefined` in **strict mode** (and `globalThis` in sloppy mode).

#### 4. Visual Model: Call Stack & Closure Lexical Environment

```mermaid
flowchart LR
    subgraph CallStack["Call Stack"]
        F2["c1.inc() Frame"]
        F1["Global Frame<br/>c1 -> { inc, get }"]
    end
    subgraph Heap["Heap Memory"]
        Env["makeCounter Lexical Env<br/>count: 10 -> 11"]
        Obj["Returned Object<br/>inc.[[Environment]] -> Env<br/>get.[[Environment]] -> Env"]
    end
    F1 --> Obj
    Obj --> Env
    F2 --> Env
```
*Text Fallback:* Even after `makeCounter(10)` pops off the Call Stack, its Lexical Environment (`count: 10`) stays alive on the Heap because `c1.inc` and `c1.get` retain hidden `[[Environment]]` references to it. Calling `c1.inc()` increments `count` in place to `11`.

#### 5. Annotated Examples & Manual Execution Trace
```js
'use strict';
// Expected language behavior; this individual snippet was not separately run in the local spot-check.
// Classic var vs let closure contrast
const fnsVar = [];
for (var i = 0; i < 3; i++) fnsVar.push(() => i);
const fnsLet = [];
for (let j = 0; j < 3; j++) fnsLet.push(() => j);

console.log(fnsVar.map((f) => f())); // [3, 3, 3] — all share ONE function-scoped `i`
console.log(fnsLet.map((f) => f())); // [0, 1, 2] — `let` creates a fresh binding per iteration

// Method detachment failure & fixes
const user = {
  name: 'Asha',
  regular() { return this?.name; }
};
const detached = user.regular;
console.log(user.regular());             // "Asha"
console.log(detached());                 // undefined (strict mode default `this` is undefined)
console.log(user.regular.bind(user)());  // "Asha" (explicitly bound)
```
**Manual Trace of `for (let j = 0; j < 3; j++)`:**
- Iteration 0 creates Environment `E0 { j: 0 }`; arrow 0 captures `E0`.
- Iteration 1 creates Environment `E1 { j: 1 }`; arrow 1 captures `E1`.
- Iteration 2 creates Environment `E2 { j: 2 }`; arrow 2 captures `E2`.
- Invoking each arrow reads its own distinct `j` -> `[0, 1, 2]`.

#### 6. Engineering Trade-offs, Misconceptions & Debugging
- **When closures cause memory leaks:** A long-lived closure (e.g., an event listener or timer) that references a large DOM tree or buffer keeps that memory alive until the listener is removed.
- **Common Misconceptions:**
  - *Myth:* "`let` and `const` are not hoisted." *Counterexample:* `let x = 1; { console.log(x); let x = 2; }` throws `ReferenceError` instead of logging `1` because inner `x` *is* hoisted into TDZ, shadowing outer `x`.
  - *Myth:* "`this` inside a method always points to the object where the method was defined." *Accurate Model:* `this` depends on the **call site** unless it is an arrow function or `.bind()`-bound.
- **Debugging Example:** Passing `cart.checkout` to `addEventListener('click', cart.checkout)` sets `this` to the clicked `<button>` DOM element! *Fix:* `addEventListener('click', () => cart.checkout())` or `cart.checkout.bind(cart)`.

#### 7. CH04 Assessment Bank
- **MCQ-04-01 (Intermediate):** In strict mode, what happens when `const f = obj.method; f();` is called?
  - A) `this` is `obj` — *Wrong:* Implicit binding is lost on detachment.
  - B) `this` is `globalThis` — *Wrong:* Only in non-strict (sloppy) mode.
  - C) `this` is `undefined` — **Correct:** Default binding in strict mode is `undefined`.
  - D) SyntaxError — *Wrong.*
- **MCQ-04-02 (Intermediate):** What happens if you call `const fn = () => this; fn.call({ id: 1 });`?
  - A) Returns `{ id: 1 }` — *Wrong:* `.call()` cannot rebind an arrow function's `this`.
  - B) Returns the enclosing lexical `this` — **Correct:** Arrow functions ignore `thisArg` in `call`/`apply`/`bind`.
  - C) Throws TypeError — *Wrong:* Silently ignores `thisArg`.
  - D) Returns `null` — *Wrong.*
- **CODING-04-01 (Rate-Limited `once` Wrapper):** Implement `once(fn)` using a closure so `fn` executes at most once and subsequent calls return the cached first result (even if that result is `undefined`).
  - *Reference Solution:*
    ```js
    function once(fn) {
      let called = false;
      let result;
      return function (...args) {
        if (!called) {
          called = true;
          result = fn.apply(this, args);
        }
        return result;
      };
    }
    ```
  - *Manual Test:* `let n = 0; const init = once(() => ++n); init(); init();` -> both return `1`, `n === 1`. (Note why a boolean `called` flag is required instead of `if (result === undefined)`!)
- **MINI-PROJECT-04:** Implement a private-state bank-ledger module using closures (deposit, withdraw, getHistory returning a defensive copy) and trace its memory graph.

**Revision Notes:** Scope is lexical; `this` is call-site dynamic (except arrows). Closures capture live bindings, not snapshots. `let`/`const` are hoisted into TDZ.  
**Citations:** [SRC-ECMA262], [SRC-YDKJSY], [SRC-DEFINITIVE].

---

### CH05: Data Structures, Collections, Unicode & Precision
- **Chapter ID:** `CH05` | **Layer:** `[CORE]` | **Tier:** Intermediate | **Est. Effort:** 8 hours | **Prerequisites:** CH02
- **Learning Outcomes:**
  1. Explain UTF-16 code units vs Unicode code points vs grapheme clusters (`Intl.Segmenter`) and prevent emoji truncation bugs.
  2. Diagnose IEEE-754 floating-point precision limits (`0.1 + 0.2`, `Number.MAX_SAFE_INTEGER`) and choose integer minor units or `BigInt`; teach `Math.sumPrecise()` from its verified ECMAScript 2026 clause while separately checking target support and its Number-only contract.
  3. Choose optimally between Plain Objects, `Map`, `Set` (with ES2025 set algebra methods), `WeakMap`/`WeakSet`, Arrays (mutating vs non-mutating `toSorted`/`toReversed`/`toSpliced`), and TypedArrays.
  4. Contrast legacy `Date` pitfalls with `Intl` formatting and emerging `Temporal` (Stage 4; expected publication 2027); sanitize dynamic regex patterns using ES2025 `RegExp.escape()` where supported.

#### 1. Opening Real-World Problem & Prediction Prompt
A checkout cart sums \$0.10 + \$0.20 and displays `$0.30000000000000004`. Meanwhile, a bio character counter slices `"Hi 🚀".slice(0, 4)` and outputs a broken surrogate half `"Hi \uD83D"`, and `[10, 2, 1].sort()` orders prices as `[1, 10, 2]`.
> **Predict before reading:** What is `'🚀'.length` in JavaScript, and why does `[10, 2, 1].sort()` put `10` before `2`?

#### 2. Intuitive Explanation & Analogy
- **UTF-16 Strings:** JavaScript strings are sequences of 16-bit code units. Common Latin letters take 1 unit, while emojis like `🚀` (`U+1F680`) require a **surrogate pair** (2 units), and compound emojis (`👨‍👩‍👧‍👦`) combine multiple code points into 1 visual grapheme cluster.
- **Analogy — Metric Ruler vs Postal Boxes:** `Number` is a 64-bit binary ruler (IEEE-754 double) that cannot mark `1/10` cleanly in base-2 (just as `1/3 = 0.333...` repeats in base-10). For money, count exact integer **minor units (cents/paise)** rather than floating-point decimals.
- **Where This Analogy Breaks:** IEEE-754 also encodes special non-numeric states (`NaN`, `+Infinity`, `-Infinity`, `-0`) and loses integer precision above $2^{53} - 1$ (`9007199254740991`), where `BigInt` (`9007199254740991n + 2n`) is required.

#### 3. Precise Technical Theory & Data Structure Decision Matrix
| Structure | Key Type | Ordering | Lookup Complexity | Garbage-Collectable Keys? | Best Use Case |
|---|---|---|---|---|---|
| **Plain Object `{}`** | String / Symbol | Integer-index-like keys have special ordering; other string keys preserve creation order; symbols follow separately | No complexity bound promised here | No | Fixed-shape records and JSON-compatible data |
| **`Map`** | **Any value** (objects, primitives) | Insertion order | No complexity bound promised here | No | Dynamic key-value dictionaries, frequent adds/deletes, non-string keys |
| **`Set`** | Unique values (`SameValueZero`) | Insertion order | No complexity bound promised here | No | Deduplication, membership tests, ES2025 set-composition methods where supported |
| **`WeakMap` / `WeakSet`** | Object keys (and only symbol keys permitted by the target edition/runtime) | Not enumerable | No complexity bound promised here | Weak keys do not by themselves guarantee no leaks | Metadata whose lifetime should follow key reachability; still manage other references |
| **Typed arrays** (`Uint8Array`, `Float16Array`) | Numeric indexed views over an `ArrayBuffer` / `SharedArrayBuffer` | Typed numeric elements | Implementation performance is not a normative complexity promise | N/A | Binary/data workloads; verify the element type and individual API edition |

- **ES2023 Copying Array Methods:** Prefer `.toSorted(cmp)`, `.toReversed()`, `.toSpliced()`, and `.with(i, val)` over mutating `.sort()`, `.reverse()`, `.splice()` when preserving immutable state.
- **Modern API status notes [SRC-ECMA262] [SRC-TC39]:**
  - `Set.prototype.union / intersection / difference / symmetricDifference / isSubsetOf / isSupersetOf / isDisjointFrom` (ES2025).
  - `RegExp.escape(userInput)` (ES2025) safely escapes metacharacters before `new RegExp(...)`.
  - `Math.sumPrecise(iterable)` is included in ECMAScript 2026 §21.3.2.34: it consumes a synchronous iterable of Numbers and produces a more accurately rounded Number result; a non-Number element throws. It is absent in local Node v22.22.3, so check target support.
  - `Temporal` (Stage 4; TC39 lists expected publication year 2027): emerging date/time API; support is not established by proposal stage and it does not universally replace `Date`.

#### 4. Annotated Examples & Manual Trace
```js
'use strict';
// Expected language behavior; this individual snippet was not separately run in the local spot-check.
console.log('🚀'.length);                           // 2 (UTF-16 code units)
console.log([...'🚀'].length);                      // 1 (Unicode code points)
console.log(0.1 + 0.2 === 0.3);                     // false (0.30000000000000004)
console.log(9007199254740991n + 2n);                // 9007199254740993n
console.log([10, 2, 1].sort());                     // [1, 10, 2] (lexicographic UTF-16!)
console.log([10, 2, 1].sort((a, b) => a - b));      // [1, 2, 10]

// Standards-aware examples; support depends on the edition and target runtime:
// new Set([1, 2]).union(new Set([2, 3]))           -> Set(3) { 1, 2, 3 } (ES2025; present in local Node v22.22.3)
// Math.sumPrecise([1e20, 0.1, -1e20])              -> 0.1 (ES2026; spec-reasoned, not run; absent locally)
// RegExp.escape('price ($5.00)')                   -> begins with \x70rice; escapes the space and syntax-sensitive punctuation (ES2025; not run)
```
- **Failure Case (`JSON.stringify` traps):** Drops `undefined` properties, functions, and Symbols; throws `TypeError` on `BigInt` and circular references; converts `NaN`/`Infinity` to `null` and `Date` to ISO string.

#### 5. Common Misconceptions, Debugging & Assessment
- **Misconceptions:**
  - *Myth:* "`[...str].length` always equals visible characters." *Counterexample:* `'👨‍👩‍👧‍👦'` has 7 code points (`[...str].length === 7`) but 1 visual grapheme cluster. *Fix:* Use `new Intl.Segmenter('en', { granularity: 'grapheme' })`.
  - *Myth:* "`{}` is always safe as a user-input dictionary." *Counterexample:* User key `"__proto__"` or `"toString"` collides with `Object.prototype`. *Fix:* Use `new Map()` or `Object.create(null)`.
- **MCQ-05-01 (Intermediate):** Why is `new Map()` preferred over `{}` for storing dynamic user-supplied keys?
  - A) `Map` automatically serializes to JSON — *Wrong:* `JSON.stringify(new Map())` yields `"{}"`.
  - B) `Map` avoids inherited string-key collisions, accepts any key type, and exposes a `.size` property — **Correct.** Complexity is not specified here.
  - C) `Map` uses less memory for small fixed records — *Wrong:* Plain objects with stable hidden classes are lighter for fixed schemas.
  - D) `Map` freezes its keys — *Wrong.*
- **CODING-05-01 (Safe Currency Formatter):** Write `formatMoneyFromCents(cents, currency = 'USD', locale = 'en-US')` validating integer cents and formatting via `Intl.NumberFormat`.
  - *Solution:*
    ```js
    function formatMoneyFromCents(cents, currency = 'USD', locale = 'en-US') {
      if (!Number.isSafeInteger(cents)) throw new TypeError('cents must be a safe integer');
      return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(cents / 100);
    }
    ```
  - *Manual Test:* `formatMoneyFromCents(1999, 'USD', 'en-US')` -> `"$19.99"`; `formatMoneyFromCents(10 + 20)` -> `"$0.30"` (exact!).
- **MINI-PROJECT-05:** Build a tag-filtering engine using `Set` algebra (union/intersection/difference) and `Intl.Collator` locale-aware sorting.

**Citations:** [SRC-ECMA262], [SRC-MDN], [SRC-EFFECTIVE], [SRC-EXPLORING].

---

### CH06: Object Model, Prototypes, Classes & Metaprogramming
- **Chapter ID:** `CH06` | **Layer:** `[CORE]` | **Tier:** Intermediate | **Est. Effort:** 8 hours | **Prerequisites:** CH04, CH05
- **Learning Outcomes:**
  1. Distinguish object identity, shallow cloning (`{ ...obj }`), and deep cloning (`structuredClone`).
  2. Trace `[[Prototype]]` delegation chains (`Object.create`, `Object.getPrototypeOf`, `Object.hasOwn` vs `in`).
  3. Author modern ES classes with private fields (`#balance`), getters/setters, static members, and composition over deep inheritance.
  4. Apply `Proxy` and `Reflect` for transparent validation/observation while understanding performance and invariant constraints.

#### 1. Opening Real-World Problem & Prediction Prompt
You copy a user profile with `const draft = { ...user }; draft.preferences.theme = 'dark';` and accidentally mutate the saved `user.preferences.theme` before the user clicks "Save".
> **Predict before reading:** Why did spreading `{ ...user }` protect `user.name` from mutation, yet fail to protect `user.preferences.theme`?

#### 2. Intuitive Explanation & Analogy
- **Shallow vs Deep Copy:** `{ ...user }` only creates a new top-level locker and copies the sticky-notes inside it. If one sticky-note points to locker `#P9` (`preferences`), both `user` and `draft` now point to the exact same `#P9` locker! `structuredClone(user)` recursively clones nested objects, arrays, Maps, Sets, and circular references (though it cannot clone functions or DOM nodes).
- **Prototypes as a Fallback Chain (Not Class Blueprints):** Every JS object has a hidden `[[Prototype]]` link to another object (or `null`). When you read `obj.prop`, JS checks `obj`'s own properties first; if absent, it delegates up the `[[Prototype]]` chain until found or reaching `null`.
- **Analogy — Escalation Desk:** If a junior clerk (`obj`) doesn't have the answer, they ask their supervisor (`obj.[[Prototype]]`), who asks the director (`Object.prototype`), who returns `undefined` if nobody knows. **Where it breaks:** Writing `obj.prop = value` does *not* climb the chain to update the supervisor (unless a setter exists on the prototype)—it creates an *own* property on `obj` that shadows the prototype!

#### 3. Visual Model: Prototype Delegation Chain

```mermaid
flowchart BT
    acct["acct (BankAccount instance)<br/>Own: #balance = 150"] -- "[[Prototype]]" --> BAProto["BankAccount.prototype<br/>Own: constructor, deposit(), get balance"]
    BAProto -- "[[Prototype]]" --> ObjProto["Object.prototype<br/>Own: toString(), valueOf(), hasOwnProperty()"]
    ObjProto -- "[[Prototype]]" --> Null["null (End of Chain)"]
```
*Text Fallback:* `acct` delegates via `[[Prototype]]` to `BankAccount.prototype`, which delegates to `Object.prototype`, which terminates at `null`.

#### 4. Annotated Examples & Manual Trace
```js
'use strict';
// Expected language behavior; this individual snippet was not separately run in the local spot-check.
const proto = { kind: 'widget' };
const obj = Object.create(proto);
obj.id = 42;
console.log(Object.hasOwn(obj, 'id'));   // true  (own property)
console.log(Object.hasOwn(obj, 'kind')); // false (inherited)
console.log('kind' in obj);              // true  (checks entire prototype chain)

class BankAccount {
  #balance = 0; // True hard-private field (not accessible via obj['#balance'] or reflection)
  constructor(initial = 0) { this.#balance = initial; }
  deposit(amount) {
    if (amount <= 0) throw new RangeError('Positive amount required');
    this.#balance += amount;
    return this.#balance;
  }
  get balance() { return this.#balance; }
}
const acct = new BankAccount(100);
console.log(acct.deposit(50), acct.balance); // 150, 150
```
- **Property Descriptors (`Object.defineProperty`):** Every property has `{ value, writable, enumerable, configurable }` (data descriptor) or `{ get, set, enumerable, configurable }` (accessor descriptor).
- **Proxy + Reflect Pattern:** Always forward default operations with `Reflect.get(target, prop, receiver)` inside Proxy traps to preserve prototype getters and `this` receiver binding.

#### 5. Engineering Trade-offs, Misconceptions & Assessment
- **Composition vs Inheritance:** Prefer composing small behavior modules/mixins over deep class hierarchies (`A -> B -> C -> D`), which create fragile base-class coupling.
- **Misconceptions:**
  - *Myth:* "`class` introduced Java-style classical inheritance to JS." *Accurate Model:* `class` builds on prototypes, adding strict mode, non-enumerable methods, `super`, `new`-only enforcement, and hard-private `#fields`.
  - *Myth:* "`Object.freeze(obj)` deeply freezes nested objects." *Accurate Model:* `Object.freeze` is **shallow**; nested objects remain mutable unless recursively frozen.
- **MCQ-06-01 (Intermediate):** Which check returns `true` ONLY for properties defined directly on `obj` (even if `obj` was created with `Object.create(null)`)?
  - A) `'k' in obj` — *Wrong:* Checks prototype chain.
  - B) `obj.hasOwnProperty('k')` — *Wrong:* Throws `TypeError` on `Object.create(null)` or shadowed `hasOwnProperty`.
  - C) `Object.hasOwn(obj, 'k')` — **Correct (ES2022):** Static method immune to null-prototype or shadowed methods.
  - D) `obj.k !== undefined` — *Wrong:* Fails for inherited props or own props whose value is `undefined`.
- **CODING-06-01 (Validating Proxy):** Write `createPositiveSchemaProxy(target)` using `Proxy` and `Reflect` that rejects setting any numeric property to a negative value or `NaN` with a `RangeError`.
  - *Solution:*
    ```js
    function createPositiveSchemaProxy(target) {
      return new Proxy(target, {
        set(obj, prop, value, receiver) {
          if (typeof value === 'number' && (Number.isNaN(value) || value < 0)) {
            throw new RangeError(`Property "${String(prop)}" must be >= 0`);
          }
          return Reflect.set(obj, prop, value, receiver);
        }
      });
    }
    ```
- **MINI-PROJECT-06:** Design an immutable state-update helper + `Proxy`-based dev-mode mutation detector for a shopping cart model.

**Citations:** [SRC-ECMA262], [SRC-DEFINITIVE], [SRC-EXPLORING], [SRC-EFFECTIVE].

---

### CH07: Iteration, Generators & ES Modules
- **Chapter ID:** `CH07` | **Layer:** `[CORE]` | **Tier:** Intermediate | **Est. Effort:** 6 hours | **Prerequisites:** CH05, CH06
- **Learning Outcomes:**
  1. Implement custom iterables via `[Symbol.iterator]()` and lazy pipelines via generators (`function*`) and ES2025 Iterator Helpers.
  2. Consume asynchronous data streams using `for await...of` and ECMAScript 2026 `Array.fromAsync()` (verify host support).
  3. Architect modular applications using ES Modules (`import`/`export`, live bindings, dynamic `import()`, import attributes) and avoid circular dependency hazards.

#### 1. Opening Real-World Problem & Prediction Prompt
You need to find the first 5 matching log entries out of 2,000,000 records. Calling `logs.filter(pred).map(fmt).slice(0, 5)` allocates two massive intermediate arrays and scans all 2 million items even though you only needed 5.
> **Predict before reading:** How can a generator or ES2025 Iterator Helper find those 5 items while inspecting only the minimum required records?

#### 2. Intuitive Explanation & Analogy
- **Iterators & Lazy Evaluation:** Instead of cooking all 2,000,000 meals up front (eager arrays), an iterator is a **pull-based ticket dispenser**: it produces the next value *only* when the consumer asks (`.next()`), stopping immediately once `.take(5)` is satisfied.
- **ES Modules Live Bindings:** Unlike CommonJS `require()` which copies primitive values at import time, ES Module `export let count = 0` exports a **read-only live window** into the exporting module's variable—when the exporter increments `count`, importers see the updated value immediately (and cannot reassign it directly).

#### 3. Precise Technical Theory & Annotated Examples
- **Iterable Protocol:** Object defines `[Symbol.iterator]()` returning an **Iterator** (`{ next() -> { value, done } }`). Built-in iterables: `Array`, `String`, `Map`, `Set`, `TypedArray`, `NodeList`, Generator objects. Plain `{}` is **not** iterable.
- **ES2025 Iterator Helpers [SRC-ECMA262]:** `Iterator.from(iterable).filter(p).map(f).take(5).toArray()` runs lazily in O(1) intermediate memory!
- **ES2025 Import Attributes:** `import config from './config.json' with { type: 'json' };` prevents MIME-type confusion attacks (ensuring a JSON endpoint cannot execute as JS).
```js
'use strict';
// Expected language behavior; this individual snippet was not separately run in the local spot-check.
function* range(start, end, step = 1) {
  for (let n = start; n < end; n += step) yield n;
}
console.log([...range(0, 10, 3)]); // [0, 3, 6, 9]

// SPEC-REASONED PREDICTION (ES2025 Iterator Helpers):
// const firstThreeEvens = range(0, 1_000_000).filter(n => n % 2 === 0).take(3).toArray();
// -> [0, 2, 4] (generator stops after yielding 4; never iterates to 1,000,000!)
```
- **Circular Dependencies in ESM:** ESM handles circular imports via two-phase instantiation (hoisted live bindings) before evaluation. Accessing an imported `function` declaration works, but accessing an imported `const`/`let` before the cyclic module evaluates throws a TDZ `ReferenceError`. *Prevention:* Extract shared types/constants into a leaf module.

#### 4. CH07 Assessment Bank
- **MCQ-07-01 (Intermediate):** What happens if module B imports `export let count = 0` from module A and tries to execute `count = 5` inside module B?
  - A) Updates `count` in both A and B — *Wrong.*
  - B) Updates a local copy in B — *Wrong.*
  - C) Throws `TypeError: Assignment to constant variable` — **Correct:** Imported bindings are read-only live views; only module A can mutate `count`.
  - D) Silently fails — *Wrong.*
- **CODING-07-01 (Paginated Async Generator):** Write `async function* fetchPages(fetchPage)` that calls `await fetchPage(cursor)` repeatedly while `page.nextCursor` is non-null, yielding each item in `page.items`.
  - *Solution:*
    ```js
    async function* fetchPages(fetchPage) {
      let cursor = null;
      do {
        const { items, nextCursor } = await fetchPage(cursor);
        for (const item of items) yield item;
        cursor = nextCursor ?? null;
      } while (cursor !== null);
    }
    ```
- **MINI-PROJECT-07:** Refactor a 3-file circular-dependency bug into a clean acyclic ES Module graph with dynamic `import()` for a heavy charting module.

**Citations:** [SRC-ECMA262], [SRC-EXPLORING], [SRC-MDN].

---

### CH08: Asynchrony, Promises, `async`/`await` & the Event Loop
- **Chapter ID:** `CH08` | **Layer:** `[CORE]` `[BROWSER]` | **Tier:** Intermediate–Advanced | **Est. Effort:** 10 hours | **Prerequisites:** CH04, CH07
- **Learning Outcomes:**
  1. Trace the exact execution order of synchronous call stack, **Microtask Queue**, **Task Queue** (macrotasks), and browser rendering checkpoints per WHATWG HTML.
  2. Compose asynchronous workflows with Promises, `async`/`await`, and combinators (`all`, `allSettled`, `race`, `any`, ES2025 `Promise.try`).
  3. Prevent race conditions, microtask starvation, and unhandled rejections; cancel in-flight async work with `AbortController`.

#### 1. Opening Real-World Problem & Prediction Prompt
A search box fires an API request on every keystroke. The user types `"ja"` (slow response, 800ms) then `"javascript"` (fast response, 150ms). The fast `"javascript"` results render first—then 650ms later, the stale `"ja"` response arrives and overwrites the screen with wrong results!
> **Predict before reading:** Why does `setTimeout(fn, 0)` typically runs after an already-queued Promise reaction in this simple same-agent example, even when `setTimeout` is registered first?

#### 2. Intuitive Explanation & Analogy
JavaScript executes on a **single main thread** with **run-to-completion** semantics: once a synchronous function starts, nothing interrupts it until the Call Stack is empty. Async operations (timers, `fetch`, disk I/O) are offloaded to the browser/OS host; when they finish, they enqueue a callback.

- **Real-Life Analogy — Single Chef, Order Rail & VIP Garnish Tray:**
  - **Call Stack:** The single chef actively cooking one dish to completion.
  - **Task sources:** Separate host queues/sources can supply timer, user-interaction, and other callbacks; “one task then microtasks” is a useful schematic, not a full priority model.
  - **Microtask Queue:** The VIP immediate-garnish tray (`Promise.then`, `await` continuations, `queueMicrotask`, `MutationObserver`). At a microtask checkpoint, the host drains queued microtasks, including those enqueued while draining. The browser controls when a rendering opportunity occurs.
- **Where This Analogy Breaks:**

| Analogy Aspect | Actual Runtime Reality |
|---|---|
| Promises are background chefs | **False!** Promises are NOT threads. The executor passed to `new Promise((res) => { ... })` runs synchronously; the promise’s reactions are scheduled asynchronously. |
| One single Task Queue | WHATWG HTML specifies **multiple task queues** (e.g., user input vs timers) so browsers can prioritize clicks over background timers [SRC-WHATWG-HTML]. |
| Node.js matches browser 1-to-1 | Node.js has host-specific scheduling queues and phases; exact ordering can depend on context and Node version. This curriculum does not assert a universal browser-to-Node queue equivalence. |

#### 3. Visual Model: Browser Event Loop Turn

```mermaid
flowchart TD
    Stack["1. Execute Current Task on Call Stack<br/>(Run to Completion)"] --> Empty{"Call Stack Empty?"}
    Empty -- No --> Stack
    Empty -- Yes --> Micro["2. Drain ENTIRE Microtask Queue<br/>(Promises, await, queueMicrotask)<br/>*Newly added microtasks also drain!*"]
    Micro --> Render{"3. Rendering Opportunity?<br/>(user-agent / display dependent)"}
    Render -- Yes --> RAF["Run requestAnimationFrame -> Style -> Layout -> Paint"]
    Render -- No --> NextTask["4. Pick ONE Next Task from Task Queues<br/>(Timers, UI Events, I/O)"]
    RAF --> NextTask
    NextTask --> Stack
```
*Text Fallback:* This diagram is a browser teaching schematic: host task sources and rendering opportunities are more nuanced. Promise reactions run at microtask checkpoints; the browser may render when appropriate, not necessarily after each task.

#### 4. Annotated Examples & Manual Execution Trace
```js
'use strict';
// Expected language behavior; this individual snippet was not separately run in the local spot-check.
const order = [];
order.push('1:sync');
setTimeout(() => {
  order.push('5:timeout');
  console.log(order.join(' -> '));
}, 0);
Promise.resolve().then(() => {
  order.push('3:microtask-1');
  queueMicrotask(() => order.push('4:microtask-2'));
});
order.push('2:sync-end');
// Expected Output: "1:sync -> 2:sync-end -> 3:microtask-1 -> 4:microtask-2 -> 5:timeout"
```
**Manual Frame-by-Frame Trace:**
1. Sync script runs: pushes `'1:sync'`, schedules `setTimeout` callback into **Task Queue**, schedules `.then` callback into **Microtask Queue**, pushes `'2:sync-end'`. Call Stack empties.
2. Event loop drains **Microtask Queue**: runs `.then` -> pushes `'3:microtask-1'` and enqueues `'4:microtask-2'` into Microtask Queue. Queue is not empty yet!
3. Continues draining Microtask Queue: runs `queueMicrotask` -> pushes `'4:microtask-2'`. Microtask Queue is now empty.
4. Event loop dequeues next **Task**: runs `setTimeout` callback -> pushes `'5:timeout'` and prints `"1:sync -> 2:sync-end -> 3:microtask-1 -> 4:microtask-2 -> 5:timeout"`.

#### 5. Promise Combinators Comparison Table
| Combinator | Resolves When | Rejects When | Ideal Use Case |
|---|---|---|---|
| `Promise.all(ps)` | **All** fulfill (array of values) | **First** rejects (fail-fast) | Loading interdependent page data in parallel |
| `Promise.allSettled(ps)` | **All** settle (array of `{status, value/reason}`) | Never rejects | Batch uploads or independent dashboard widgets |
| `Promise.race(ps)` | **First** settles (fulfills *or* rejects) | First settles with rejection | Timeout race (`Promise.race([req, timeout])`) |
| `Promise.any(ps)` | **First** fulfills | **All** reject (`AggregateError`) | Redundant CDN mirror fallback |
| `Promise.try(fn)` *(ES2025)* | `fn()` returns value or fulfilled Promise | `fn()` throws synchronously *or* rejects | Uniformly wrapping sync/async callbacks |

#### 6. Misconceptions, Debugging & Assessment
- **Misconceptions:**
  - *Myth:* "`await` inside a `for` loop runs requests in parallel." *Accurate Model:* `for (const u of urls) await fetch(u)` is **strictly sequential**. For parallel execution, start all promises first: `await Promise.all(urls.map(u => fetch(u)))`.
  - *Myth:* "`setTimeout(fn, 0)` runs immediately after 0 milliseconds." *Accurate Model:* `0` is a *minimum* delay; it waits for the current task, all microtasks, and any browser clamping (4ms for nested timers >5 levels per WHATWG HTML).
- **Debugging Example (Microtask Starvation):** `function spin() { queueMicrotask(spin); } spin();` freezes the entire tab permanently because the Microtask Queue never empties to allow rendering or clicks. *Fix:* Yield to a task (`setTimeout(step, 0)` or `scheduler.yield()`).
- **MCQ-08-01 (Intermediate):** What happens when an `async` function executes `const res = await fetchData();`?
  - A) The browser pauses the entire JS thread until `fetchData()` finishes — *Wrong.*
  - B) The function suspends and returns a pending Promise; code after `await` is scheduled as a microtask once `fetchData()` settles — **Correct.**
  - C) It spawns a Web Worker thread — *Wrong.*
  - D) It runs synchronously if `fetchData()` returns a primitive — *Wrong:* Even `await 42` yields to the microtask queue!
- **CODING-08-01 (Race-Safe Latest-Request Guard with `AbortController`):** Write `createLatestFetcher()` returning `load(url)` that aborts any previous in-flight request before starting a new one and ignores `AbortError` silently.
  - *Solution:*
    ```js
    function createLatestFetcher(fetchImpl = fetch) {
      let controller = null;
      let generation = 0;
      return async function load(url) {
        const mine = ++generation;
        controller?.abort(); // best-effort cancellation, not a server rollback
        const localController = new AbortController();
        controller = localController;
        try {
          const res = await fetchImpl(url, { signal: localController.signal });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          return mine === generation ? data : null; // stale results never commit
        } catch (err) {
          if (err?.name === 'AbortError' && mine !== generation) return null;
          throw err;
        }
      };
    }
    ```
- **MINI-PROJECT-08:** Trace and fix a race-conditioned autocomplete search module using `AbortController` and `Promise.allSettled`.

**Citations:** [SRC-ECMA262], [SRC-WHATWG-HTML], [SRC-NODE-REL], [SRC-MDN].

---

### CH09: DOM, Events, Accessibility & Web Components
- **Chapter ID:** `CH09` | **Layer:** `[BROWSER]` | **Tier:** Intermediate | **Est. Effort:** 9 hours | **Prerequisites:** CH01, CH04
- **Learning Outcomes:**
  1. Distinguish HTML **attributes** (initial string metadata) from live DOM **properties** (typed JS values like `input.value`, `checkbox.checked`).
  2. Trace the 3-phase DOM event propagation lifecycle (Capture -> Target -> Bubble) and implement **Event Delegation** with `event.target.closest()`.
  3. Build keyboard-accessible, ARIA-compliant controls, use `IntersectionObserver`/`MutationObserver`/`ResizeObserver`, and encapsulate UI via Shadow DOM and Custom Elements.

#### 1. Opening Real-World Problem & Prediction Prompt
A task list renders 1,000 rows, each with a "Delete" button. Adding 1,000 separate click listeners consumes memory and breaks whenever new rows are inserted dynamically—and clicking an `<svg>` icon inside the button fails `event.target.matches('.delete-btn')`.
> **Predict before reading:** Why does `event.target` sometimes point to an inner `<span>` or `<svg>` instead of the `<button>`, and how does `event.target.closest('button')` solve both dynamic rows and nested icons?

#### 2. Intuitive Explanation & Analogy
- **Event Propagation:** A click on a `<button>` travels **down** from `window -> document -> ... -> parent` (**Capture phase**), hits the `<button>` (**Target phase**), and bubbles back **up** to `window` (**Bubble phase**).
- **Analogy — Building Receptionist (Event Delegation):** Instead of hiring 1,000 guards (one per button), station one receptionist at the `<ul id="task-list">` lobby. Every click inside the list bubbles past the lobby; the receptionist checks `event.target.closest('button[data-action]')` to identify which action button was activated.
- **Where This Analogy Breaks:** Certain events (`focus`, `blur`, `scroll`, `mouseenter`, `mouseleave`) do **not** bubble! Use `focusin`/`focusout` (which do bubble) or capture phase `{ capture: true }` when delegating focus.

#### 3. Visual Model: 3-Phase DOM Event Propagation

```mermaid
flowchart TB
    W["window"] -- "1. Capture (down)" --> D["document -> ul#task-list (Delegated Listener)"]
    D -- "1. Capture (down)" --> B["button.delete-btn"]
    B -- "2. Target" --> S["svg (clicked icon = event.target)"]
    S -- "3. Bubble (up)" --> B2["button.delete-btn (closest() match!)"]
    B2 -- "3. Bubble (up)" --> D2["ul#task-list (event.currentTarget)"]
```
*Text Fallback:* Events descend from `window` through `ul#task-list` and `button` to the clicked `svg` (capture/target), then bubble back up through `button` to `ul#task-list` where `event.target.closest('button')` locates the button reliably.

#### 4. Annotated Examples & Engineering Trade-offs
```js
// SPEC-REASONED BROWSER PATTERN (WHATWG DOM)
const list = document.querySelector('#task-list');

// Event Delegation with safe DOM construction (no innerHTML!)
list.addEventListener('click', (event) => {
  const deleteBtn = event.target.closest('button[data-action="delete"]');
  if (!deleteBtn || !list.contains(deleteBtn)) return;
  const row = deleteBtn.closest('li[data-id]');
  if (row) row.remove();
});

// Safe text rendering vs XSS-prone innerHTML
function createTaskItem(id, userText) {
  const li = document.createElement('li');
  li.dataset.id = id;
  const span = document.createElement('span');
  span.textContent = userText; // Safe: treats HTML tags as inert text
  li.append(span);
  return li;
}
```
- **Attributes vs Properties:** `input.getAttribute('value')` always returns the *initial* HTML attribute; `input.value` returns the *current* user-typed value.
- **Accessibility & Focus:** Never replace `<button>` with `<div onclick>`. Native `<button>` provides `Tab` focusability, `Enter`/`Space` activation, disabled semantics, and screen-reader role announcements automatically. Use `aria-live="polite"` for dynamic status updates and manage focus when opening/closing `<dialog>` modals.
- **Observers:** Prefer `IntersectionObserver` (lazy loading, infinite scroll) over `scroll` listeners, and `ResizeObserver` over `window.resize`.
- **Shadow DOM / Web Components:** `attachShadow({ mode: 'open' })` scopes CSS and DOM internals; note that `event.composed = true` is required for Custom Events to cross shadow boundaries.

#### 5. CH09 Assessment Bank
- **MCQ-09-01 (Intermediate):** What is the difference between `event.target` and `event.currentTarget` inside a delegated listener on `<ul>`?
  - A) They are always identical — *Wrong.*
  - B) `event.target` is the deepest element that originated the event; `event.currentTarget` is the `<ul>` to which the listener is attached — **Correct.**
  - C) `event.currentTarget` is always `window` — *Wrong.*
  - D) `event.target` is read-only only during capture — *Wrong.*
- **MCQ-09-02 (Intermediate):** Why does `event.stopPropagation()` NOT prevent a `<form>` from submitting when clicking a submit button?
  - A) Forms ignore click events — *Wrong.*
  - B) `stopPropagation()` only stops bubbling to ancestor listeners; `event.preventDefault()` cancels the browser's default action — **Correct.**
  - C) Submit buttons don't bubble — *Wrong.*
- **DEBUG-09-01:** A delegated `focus` listener on `<form>` never fires when users tab into inputs. *Root Cause:* `focus` does not bubble. *Fix:* Listen to `focusin` (bubbles) or pass `{ capture: true }` to `addEventListener('focus', fn, { capture: true })`.
- **MINI-PROJECT-09:** Design an accessible `<dialog>` modal + delegated task list with `aria-live` announcements and keyboard focus restoration.

**Citations:** [SRC-WHATWG-DOM], [SRC-W3C], [SRC-MDN].

---

### CH10: Networking, Fetch, CORS & Real-Time Data
- **Chapter ID:** `CH10` | **Layer:** `[BROWSER]` | **Tier:** Intermediate | **Est. Effort:** 7 hours | **Prerequisites:** CH08, CH09
- **Learning Outcomes:**
  1. Handle `fetch()` correctly—specifically checking `response.ok` because HTTP 404/500 responses *resolve* rather than reject.
  2. Explain CORS (Same-Origin Policy, simple vs preflight `OPTIONS` requests, `credentials: 'include'`) without conflating browser enforcement with server security.
  3. Implement timeouts (`AbortSignal.timeout`), exponential backoff with jitter for idempotent retries, and resilient UI states (loading, error, empty, stale-while-revalidate).
  4. Compare REST `fetch`, Server-Sent Events (SSE), and WebSockets for real-time updates.

#### 1. Opening Real-World Problem & Prediction Prompt
A profile page runs `fetch('/api/user/999').then(r => r.json()).catch(showError)`. The server returns `404 Not Found` with an HTML error page. Instead of handling the 404 cleanly, `.catch()` receives `SyntaxError: Unexpected token '<'`.
> **Predict before reading:** Why did `fetch()` NOT jump directly to `.catch()` when the server returned HTTP `404` or `500`?

#### 2. Precise Technical Theory & Transport Comparison
- **`fetch()` Contract (WHATWG Fetch [SRC-WHATWG-FETCH]):** `fetch()` rejects **only** on network failure, DNS error, CORS block, or `AbortSignal` abort. Any valid HTTP response (including `400`, `401`, `404`, `500`) **resolves** with `response.ok === false`! Always check `if (!res.ok) throw new HttpError(res.status)`.
- **CORS Reality:** CORS is enforced **by the browser**, not `curl` or servers. Sending `Authorization` headers or `Content-Type: application/json` triggers a browser **preflight `OPTIONS`** request. If `credentials: 'include'` is used, the server **cannot** reply with `Access-Control-Allow-Origin: *`—it must echo the exact trusted origin plus `Access-Control-Allow-Credentials: true`.

| Real-Time Mechanism | Direction | Protocol | Auto-Reconnect | Best Use Case |
|---|---|---|---|---|
| **Short Polling (`fetch` + timer)** | Client -> Server | HTTP | Manual | Simple low-frequency status checks |
| **Server-Sent Events (`EventSource`)** | **Server -> Client** (1-way) | HTTP/1.1 or HTTP/2 | Built-in (`Last-Event-ID`) | Live feeds, stock tickers, AI token streaming, notifications |
| **WebSocket (`new WebSocket`)** | **Full-Duplex** (2-way) | `ws://` / `wss://` | Manual (with backoff) | Chat apps, multiplayer games, collaborative whiteboards |

#### 3. Annotated Example: Resilient GET with Timeout & Bounded Retry
```js
// SPEC-REASONED BROWSER PATTERN (WHATWG Fetch)
async function fetchJsonWithRetry(url, { retries = 2, timeoutMs = 5000 } = {}) {
  if (!Number.isSafeInteger(retries) || retries < 0) throw new RangeError('Invalid retry count');
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) throw new RangeError('Invalid timeout');
  for (let attempt = 0; attempt <= retries; attempt++) {
    let res;
    try {
      res = await fetch(url, {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(timeoutMs) // Use a fallback if the target host lacks this API.
      });
    } catch (err) {
      // This GET-only sketch propagates AbortError; it does not expose a caller signal.
      if (attempt === retries || err?.name === 'AbortError') throw err;
      await new Promise((r) => setTimeout(r, 300 * 2 ** attempt + Math.random() * 100));
      continue;
    }
    if (!res.ok) {
      const retryableStatus = res.status === 429 || res.status >= 500;
      if (!retryableStatus || attempt === retries) throw new Error(`HTTP ${res.status}`);
      await new Promise((r) => setTimeout(r, 300 * 2 ** attempt + Math.random() * 100));
      continue;
    }
    return res.json(); // Parsing errors propagate; they are not retried.
  }
}
```
- **When NOT to retry:** Never auto-retry non-idempotent `POST /payments` without an **Idempotency-Key** header, or you risk double-charging users!

#### 4. CH10 Assessment Bank
- **MCQ-10-01 (Beginner):** When does `fetch('https://api.example.com/missing')` return a **rejected** Promise?
  - A) Server responds with `404 Not Found` — *Wrong:* Resolves with `res.ok === false`.
  - B) Server responds with `500 Internal Server Error` — *Wrong:* Resolves with `res.ok === false`.
  - C) The user is offline or the request is aborted via `AbortController` — **Correct.**
  - D) Response body is invalid JSON — *Wrong:* `fetch()` resolves; `res.json()` rejects.
- **DEBUG-10-01:** A frontend sets `credentials: 'include'` and the API replies `Access-Control-Allow-Origin: *`. Browser blocks the response. *Root Cause:* Fetch spec forbids wildcard `*` when credentials are included. *Fix:* Configure server to return the exact allowed origin and `Access-Control-Allow-Credentials: true`.
- **MINI-PROJECT-10:** Design a 4-state UI state machine (`idle -> loading -> success | empty | error`) for a paginated product catalog with `AbortController` cancellation on filter changes.

**Citations:** [SRC-WHATWG-FETCH], [SRC-MDN], [SRC-WEBDEV].

---

### CH11: Browser Capabilities, Storage, Workers & Privacy
- **Chapter ID:** `CH11` | **Layer:** `[BROWSER]` | **Tier:** Intermediate–Advanced | **Est. Effort:** 7 hours | **Prerequisites:** CH09, CH10
- **Learning Outcomes:**
  1. Select the right client storage (`localStorage`, `sessionStorage`, `IndexedDB`, `Cache API`, `HttpOnly` cookies) based on capacity, async behavior, structured data, and security.
  2. Offload CPU-bound work to **Web Workers** and manage offline resilience with **Service Workers** without freezing the main UI thread.
  3. Respect user-gesture requirements, HTTPS secure contexts, Permissions API, and browser storage eviction/privacy limits.

#### 1. Client Storage Decision Matrix
| Mechanism | Scope | Persistence | API Style | Typical Limit | Accessible to JS? | Best Use Case |
|---|---|---|---|---|---|---|
| **`localStorage`** | Origin | Across restarts | **Synchronous** (strings only) | ~5–10 MB | Yes (XSS-exposed!) | Small UI prefs (theme, local bookmarks) |
| **`sessionStorage`** | Origin + **single tab** | Until tab closes | **Synchronous** (strings only) | ~5–10 MB | Yes | Multi-step wizard draft in current tab |
| **`IndexedDB`** | Origin | Persistent (evictable under quota pressure) | **Asynchronous** (structured objects, Blobs, indexes) | Hundreds of MB–GB (quota-based) | Yes | Offline notes, large datasets, client search index |
| **`Cache API`** | Origin | Persistent | Async (`Request -> Response`) | Quota-based | Yes (Window & SW) | Offline HTTP assets & API response caching |
| **Cookies (`HttpOnly; Secure; SameSite=Lax`)** | Origin/Domain + Path | Expiry/Session | HTTP headers | ~4 KB per cookie | **No** (if `HttpOnly`) | Session authentication tokens |

#### 2. Key Architecture & Privacy Boundaries
- **Web Workers:** Run JS on a separate OS thread with **no DOM access**. Communicate via `postMessage()` (structured clone) or zero-copy **Transferable objects** (`ArrayBuffer`).
- **Service Workers:** Programmable network proxy running over **HTTPS** (or `localhost`). Enables offline fallback, stale-while-revalidate caching, and background sync. *Gotcha:* A new Service Worker stays in `waiting` state until all old tabs close unless `skipWaiting()` is carefully coordinated with client reloads.
- **Privacy & Permissions:** Clipboard write, geolocation, camera/mic, and notifications require a **Secure Context (HTTPS)** and often a **transient user activation** (direct click/keypress). Never store auth secrets or JWTs in `localStorage` if XSS risk exists.
- **URL & History API:** Use `new URL(str, base)` and `URLSearchParams` instead of fragile regex URL parsing; use `history.pushState()` for SPA navigation while ensuring the server also handles direct deep-link reloads.

#### 3. CH11 Assessment Bank
- **MCQ-11-01 (Intermediate):** Why should you avoid storing 4 MB of JSON in `localStorage` and reading it on every page load?
  - A) `localStorage` is deleted when the tab closes — *Wrong:* That's `sessionStorage`.
  - B) `localStorage` is **synchronous** on the main thread, blocking rendering and input responsiveness during disk read + `JSON.parse` — **Correct.**
  - C) `localStorage` only works in Service Workers — *Wrong:* Service Workers cannot access `localStorage` at all!
- **DESIGN-11-01:** Compare storing offline notes in `localStorage` vs `IndexedDB` across quota, binary attachments (images), indexing, and Service Worker accessibility. *(Answer: `IndexedDB` wins on all four—async non-blocking, Blobs, indexed queries, and accessible from Service Workers.)*

**Citations:** [SRC-MDN], [SRC-WHATWG-HTML], [SRC-CANIUSE], [SRC-OWASP-DOMXSS].

---

### CH12: Engineering, Debugging, Testing & Tooling
- **Chapter ID:** `CH12` | **Layer:** `[TOOLING]` | **Tier:** Intermediate | **Est. Effort:** 6 hours | **Prerequisites:** CH07, CH08
- **Learning Outcomes:**
  1. Execute a disciplined debugging workflow (reproduce -> isolate -> DevTools breakpoints/watch/network/call-stack -> root-cause fix -> regression test).
  2. Structure error handling with custom `Error` subclasses and `{ cause }` chaining (ES2022).
  3. Distinguish linting (ESLint/Biome), formatting (Prettier/Biome), bundling/tree-shaking (Vite/Rollup/esbuild), transpilation, source maps, and ESM vs CommonJS.

#### 1. Systematic Debugging & Error Architecture
- **Error Cause Chaining (ES2022):** Preserve low-level diagnostics without leaking internals to users:
  ```js
  class ApiError extends Error {
    constructor(message, { status, cause } = {}) {
      super(message, { cause });
      this.name = 'ApiError';
      this.status = status;
    }
  }
  ```
- **Testing Pyramid:**
  - **Unit Tests:** Pure functions, edge cases, formatters (fast, deterministic, zero DOM/network).
  - **Integration Tests:** Component + DOM events + mocked `fetch` responses.
  - **End-to-End (E2E) Tests:** Real browser flows (Playwright/Cypress) verifying critical user journeys.
- **Tooling Responsibilities:**
  - **Linter (ESLint / Biome):** Catches bug patterns (`no-undef`, `eqeqeq`, unused vars, a11y rules).
  - **Formatter (Prettier / Biome):** Deterministic code style eliminating review bikeshedding.
  - **Bundler (Vite / Rollup / esbuild):** Resolves ES Module dependency graphs, performs **tree-shaking** (eliminating unused ESM exports—impossible reliably in dynamic CommonJS `require()`), code-splits routes, and emits **source maps** mapping minified production code back to original lines (keep private in production error trackers rather than exposing internal source publicly if proprietary).
  - **Package Management (`npm` / `pnpm`):** Always commit lockfiles (`package-lock.json` / `pnpm-lock.yaml`) for reproducible builds and audit transitive dependencies.

#### 2. CH12 Assessment Bank
- **MCQ-12-01 (Intermediate):** Why can modern bundlers tree-shake ES Modules (`import`/`export`) far more reliably than CommonJS (`require()`)?
  - A) ESM files are smaller — *Wrong.*
  - B) ESM imports/exports are **statically analyzable** at parse time before executing code, whereas `require()` is dynamic runtime code — **Correct.**
  - C) CommonJS doesn't support functions — *Wrong.*
- **MINI-PROJECT-12:** Write a test-case specification matrix (unit + integration + E2E) and custom `Error` hierarchy for a checkout service.

**Citations:** [SRC-MDN], [SRC-NODE-REL], [SRC-WEBDEV].

---

### CH13: Performance, Rendering Pipeline & Memory Management
- **Chapter ID:** `CH13` | **Layer:** `[BROWSER]` `[CORE]` | **Tier:** Advanced | **Est. Effort:** 7 hours | **Prerequisites:** CH08, CH09
- **Learning Outcomes:**
  1. Optimize Core Web Vitals (**LCP** <= 2.5s, **INP** <= 200ms, **CLS** <= 0.1) by eliminating layout thrashing and long main-thread tasks (> 50ms) [SRC-WEBDEV].
  2. Distinguish **debouncing** (wait until quiet) from **throttling** (at most once per interval) and **compositor-only animations** (`transform`, `opacity`).
  3. Diagnose JavaScript garbage-collection reachability and prevent the 4 classic memory leaks (detached DOM trees, forgotten listeners/timers, unbounded caches, accidental globals).

#### 1. Visual Model: Browser Rendering Pipeline & Layout Thrashing

```mermaid
flowchart LR
    JS["JavaScript"] --> Style["Style Calc"] --> Layout["Layout / Reflow<br/>(width, top, offsetHeight)"] --> Paint["Paint<br/>(color, box-shadow)"] --> Composite["Composite (user-agent-managed layers)<br/>(transform, opacity)"]
```
*Text Fallback:* Modifying layout properties (`width`, `top`) triggers `Style -> Layout -> Paint -> Composite`. Modifying `transform` or `opacity` can avoid layout and may be compositor-friendly; layer promotion, paint invalidation, and hardware use depend on the browser and workload.

- **Layout Thrashing (Forced Synchronous Layout):** Interleaving DOM *writes* (`el.style.width = ...`) and DOM *reads* (`el.offsetHeight`) inside a loop forces the browser to recompute layout on every iteration! *Fix:* Batch all DOM reads first, then batch all DOM writes (or schedule writes in `requestAnimationFrame`).
- **Debounce vs Throttle:**
  - **Debounce:** Resets timer on each event; fires once after `delay` ms of silence (e.g., search-box autocomplete, resize recalculation).
  - **Throttle:** Fires at most once every `interval` ms during continuous activity (e.g., scroll progress indicator, drag coordinates).
- **Garbage Collection (Mark-and-Sweep Reachability):** Engines reclaim objects no longer reachable from GC roots (`globalThis`, active Call Stack, active event listeners/timers). Detached DOM nodes kept in a JS array/Map leak the entire DOM subtree!

#### 2. CH13 Assessment Bank
- **MCQ-13-01 (Advanced):** Which Core Web Vital replaced First Input Delay (FID) to measure overall responsiveness across *all* user interactions on a page?
  - A) Largest Contentful Paint (LCP) — *Wrong:* Measures loading.
  - B) **Interaction to Next Paint (INP)** — **Correct** [SRC-WEBDEV].
  - C) Cumulative Layout Shift (CLS) — *Wrong:* Measures visual stability.
- **CODING-13-01 (Cancellable Debounce):** Implement `debounce(fn, delayMs)` returning a function with a `.cancel()` method.
  - *Solution:*
    ```js
    function debounce(fn, delayMs) {
      let timerId = null;
      function debounced(...args) {
        clearTimeout(timerId);
        timerId = setTimeout(() => { timerId = null; fn.apply(this, args); }, delayMs);
      }
      debounced.cancel = () => { clearTimeout(timerId); timerId = null; };
      return debounced;
    }
    ```

**Citations:** [SRC-WEBDEV], [SRC-MDN], [SRC-V8-MAGLEV].

---

### CH14: Defensive Web Security & Browser Boundaries
- **Chapter ID:** `CH14` | **Layer:** `[BROWSER]` | **Tier:** Advanced | **Est. Effort:** 6 hours | **Prerequisites:** CH09, CH10
- **Learning Outcomes:**
  1. Prevent DOM-based, Stored, and Reflected XSS using safe DOM sinks (`textContent`, `createElement`), URL scheme validation, HTML sanitizers (DOMPurify), **CSP**, and **Trusted Types** [SRC-OWASP-DOMXSS].
  2. Mitigate CSRF (`SameSite=Lax/Strict` cookies + anti-CSRF tokens) and distinguish Authentication (who you are) from Authorization (what you may access—always enforced server-side).
  3. Explain why client-side JS can never hold secrets and how to guard against supply-chain/prototype-pollution risks.

#### 1. Defensive Sink Audit (OWASP [SRC-OWASP-DOMXSS])
| Dangerous Sink (Avoid with Untrusted Input) | Safe Defensive Alternative |
|---|---|
| `el.innerHTML = userInput` / `outerHTML` / `insertAdjacentHTML` | `el.textContent = userInput` (or sanitize with DOMPurify + enforce Trusted Types) |
| `a.href = userUrl` (vulnerable to `javascript:alert(1)`) | Parse via `new URL(userUrl, location.origin)` and allowlist `protocol === 'https:' || protocol === 'http:'` |
| `eval()`, `new Function()`, `setTimeout("string")` | Never pass strings to code-execution sinks; use `JSON.parse()` for data and function references for timers |
| `obj[userKey] = val` (prototype pollution via `__proto__`) | Use `new Map()`, `Object.create(null)`, or reject `__proto__`/`constructor`/`prototype` keys |

- **Defense-in-Depth Headers:**
  - `Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-...'; require-trusted-types-for 'script'; object-src 'none'; base-uri 'none'`
  - **Rule of Client Secrets:** Anything shipped to the browser (API keys, feature-flag checks, price calculations) is visible in DevTools and modifiable by the user. Enforce authorization, pricing, and private API keys strictly on the backend.

#### 2. CH14 Assessment Bank
- **MCQ-14-01 (Intermediate):** Why is `link.href = userInput` still an XSS vulnerability even if you HTML-escape `<` and `>`?
  - A) Browsers ignore HTML escaping — *Wrong.*
  - B) A payload like `javascript:fetch(...)` contains no `<` or `>`, yet executes JavaScript when clicked — **Correct:** Always validate `new URL()` protocol against an explicit `http:`/`https:` allowlist [SRC-OWASP-DOMXSS].
  - C) `href` runs automatically on hover — *Wrong.*
- **DEBUG-14-01:** A static site renders user search queries via `banner.innerHTML = 'Results for ' + params.get('q')`. *Fix:* Construct a text node or `const strong = document.createElement('strong'); strong.textContent = query; banner.replaceChildren('Results for ', strong);`.

**Citations:** [SRC-OWASP-DOMXSS], [SRC-W3C], [SRC-MDN].

---

### CH15: Frontend Architecture, State Management & UI Resilience
- **Chapter ID:** `CH15` | **Layer:** `[CORE]` `[BROWSER]` | **Tier:** Advanced | **Est. Effort:** 7 hours | **Prerequisites:** CH09, CH10, CH13, CH14
- **Learning Outcomes:**
  1. Design a **Single Source of Truth** with unidirectional data flow (`Event -> Action -> Pure Reducer -> New State -> Targeted Render`).
  2. Compare MVC, Pub/Sub event buses, and fine-grained reactive signals without locking business logic to a UI framework.
  3. Implement resilient UI patterns: optimistic updates with rollback, accessible keyboard roving `tabindex`, and URL-synchronized filter state.

#### 1. Architecture Pattern: Framework-Free Unidirectional Store
```js
'use strict';
// Pure state container (portable across vanilla JS, React, or Node tests)
function createStore(reducer, initialState) {
  let state = initialState;
  const listeners = new Set();
  return {
    getState: () => state,
    dispatch(action) {
      const next = reducer(state, action);
      if (!Object.is(next, state)) {
        state = next;
        for (const fn of listeners) fn(state);
      }
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn); // Unsubscribe prevents memory leaks!
    }
  };
}
```
- **Resilient UI Checklist:** Every async view models 4 explicit states (`idle/loading`, `success`, `empty`, `error` with retry), syncs filter/page parameters into `URLSearchParams` so links are shareable, and restores focus cleanly after DOM updates.

#### 2. CH15 Assessment Bank
- **MCQ-15-01 (Advanced):** Why should `store.subscribe(listener)` return an unsubscribe function?
  - A) To pause CSS animations — *Wrong.*
  - B) So destroyed views can detach their callbacks, preventing memory leaks and updates to detached DOM nodes — **Correct.**
- **DESIGN-15-01:** Sketch an optimistic "Like" button state transition (`idle -> optimisticLiked -> confirmed | rollbackWithToast`) handling rapid double-clicks and network failures.

**Citations:** [SRC-MDN], [SRC-W3C].

---

### CH16: Ecosystem Boundaries (Node.js, TypeScript, Frameworks & WebAssembly)
- **Chapter ID:** `CH16` | **Layer:** `[SERVER]` `[FRAMEWORK]` `[TOOLING]` | **Tier:** Advanced | **Est. Effort:** 6 hours | **Prerequisites:** CH12, CH15 | **Classification:** Optional Extension (Vanilla JS remains central)
- **Learning Outcomes:**
  1. Distinguish Browser APIs (`window`, `document`, `localStorage`) from Node.js APIs (`node:fs`, `node:http`, `process`); treat event-loop scheduling as host-specific and version-sensitive.
  2. Explain what TypeScript adds at compile time (structural static types, erased at runtime) vs what it does *not* do (no runtime validation of untrusted API JSON!).
  3. Compare React, Vue, Svelte, Angular, and WebAssembly conceptually to make justified architectural choices.

#### 1. Ecosystem Mental-Model Comparison
| Technology | Layer | Core Mental Model | When Appropriate | When Overkill / Inappropriate |
|---|---|---|---|---|
| **Vanilla JS + Semantic HTML** | Browser | Direct DOM, native Web APIs, zero build step | Content sites, progressive widgets, learning fundamentals, ultra-low JS budgets | Massive multi-team apps with complex deeply shared reactive UI state |
| **TypeScript** | Compile-time Superset | Structural type checking erased to JS before execution | Medium-to-large codebases, shared API contracts, team refactoring | Tiny one-off scripts (Note: still requires runtime validation like Zod/manual checks for network data!) |
| **React / Vue / Svelte / Angular** | UI Frameworks | Declarative `UI = f(state)` (VDOM diffing in React/Vue, compiled fine-grained updates in Svelte, full DI platform in Angular) | Rich interactive dashboards, SPAs, component design systems | Static marketing pages or documentation sites where HTML/CSS suffices |
| **Node.js (LTS line selected by deployment policy)** | Server Runtime | Node APIs plus a JavaScript engine and host event loop | APIs, SSR, CLIs, build tooling | CPU-heavy synchronous work can block a process event loop; consider workers or other compute services after measurement |
| **WebAssembly (WASM)** | Browser/Server Binary | Portable binary module with a sandboxed memory model; compiled modules can be integrated through host APIs | Selected existing compute-heavy libraries | DOM access requires host integration; benchmark interop and startup costs before choosing it |

#### 2. CH16 Assessment Bank
- **MCQ-16-01 (Intermediate):** Does TypeScript prevent `res.json()` from returning an unexpected shape at runtime in the browser?
  - A) Yes, TypeScript validates JSON automatically — *Wrong.*
  - B) **No** — TypeScript types are completely erased during compilation; runtime validation is still required for external inputs — **Correct.**

**Citations:** [SRC-NODE-REL], [SRC-MDN].

---

### CH17: Advanced Semantics, Realms & ES2025/ES2026
- **Chapter ID:** `CH17` | **Layer:** `[CORE]` | **Tier:** Advanced | **Est. Effort:** 8 hours | **Prerequisites:** CH06, CH08 | **Classification:** Advanced
- **Learning Outcomes:**
  1. Explain ECMAScript Realms and why cross-realm `instanceof` checks can fail; treat `Error.isError()` as an edition/runtime-sensitive addition that requires compatibility confirmation.
  2. Understand **V8 engine optimization caveats** (Ignition -> Sparkplug -> Maglev -> TurboFan [SRC-V8-MAGLEV], hidden classes/shapes, polymorphic inline caches) without treating engine internals as language guarantees.
  3. Distinguish standardized ES2025/ES2026 features from Stage 4 emerging features (`Temporal`, `using` / `await using`) and isolated Stage 3 proposals.

#### 1. Engine Internals Caveat & Realms
- **V8 implementation note (engine-specific, not ECMAScript [SRC-V8-MAGLEV]):** The cited December 2023 article describes Maglev in V8. It is not a current, cross-engine pipeline specification. Shapes, inline caches, and optimization heuristics are implementation details; do not prescribe property-order micro-optimizations without profiling the target.
- **Cross-Realm Identity:** Each `<iframe>` or `vm.Context` may use a distinct Realm with its own constructors and prototypes, so `instanceof` can fail across boundaries. `Array.isArray()` is a cross-realm-safe array check. The published ECMAScript 2026 `Error.isError()` checks for the `[[ErrorData]]` internal slot and works as a brand check across realms; confirm target-runtime availability [SRC-ECMA262].
- **Shared Memory & Atomics:** `SharedArrayBuffer` allows multiple Web Workers to share raw bytes (requires Cross-Origin Isolation headers `COOP` + `COEP` due to Spectre mitigations); `Atomics.add` / `Atomics.wait` prevent data races.
- **Proposal maturity vs published edition:** The consulted TC39 table lists Temporal and Explicit Resource Management as Stage 4 with expected publication year 2027. This pass does not verify shipping support. Stage 4/Stage 3 labels are not interchangeable with inclusion in a published edition or a universal runtime baseline.
  - *Stage 4 (expected publication year 2027 per consulted TC39 table):* `Temporal` (calendar/time-zone date-time API) and Explicit Resource Management (`using handle = openFile();` deterministic cleanup via `[Symbol.dispose]()`); neither is described here as an ES2026 baseline.
  - *Stage 3 (isolated; check the current tracker):* examples on the consulted list include deferred module evaluation and other active proposals [SRC-TC39].

#### 2. CH17 Assessment Bank
- **MCQ-17-01 (Advanced):** Why can `err instanceof Error` return `false` for a genuine `TypeError` thrown inside a same-origin `<iframe>`?
  - A) `TypeError` does not inherit from `Error` — *Wrong.*
  - B) The iframe has a distinct `Error.prototype`, so the constructor-chain test can fail across realms — **Correct.** A proposed cross-realm brand-check API should only be used after confirming its edition and runtime availability.

**Citations:** [SRC-ECMA262], [SRC-TC39], [SRC-V8-MAGLEV].

---

### CH18: Practical Integration, Debugging Mastery & Interview Readiness
- **Chapter ID:** `CH18` | **Layer:** `[ALL]` | **Tier:** All Tiers (Capstone) | **Est. Effort:** 10 hours | **Prerequisites:** CH15, CH16, CH17
- **Learning Outcomes:**
  1. Synthesize language semantics, event loop, DOM accessibility, networking, performance, and security in end-to-end architectural design.
  2. Solve real-world frontend debugging and system-design interview scenarios by tracing state and explaining trade-offs clearly.

#### 1. Cumulative Interview & Debugging Scenarios
1. **Scenario A (Stale Closure + Race Condition):** A React/vanilla search input triggers debounced `fetch()`, displays stale results on fast backspace, and leaks memory on route unmount. *Expected Synthesis:* Combine `AbortController` (CH08/CH10), `debounce.cancel()` (CH13), and `unsubscribe()`/`removeEventListener` cleanup (CH09/CH15).
2. **Scenario B (Frontend System Design — Infinite Feed):** Design a 10,000-item catalog feed. *Expected Synthesis:* Cursor pagination (CH10), `IntersectionObserver` sentinel (CH09), DOM virtualization / windowing to cap live DOM nodes (CH13), `textContent` / Trusted Types XSS defense (CH14), keyboard focus stability (CH09).
3. **Spaced-Revision Map:**
   - **Day 1:** Core Mental Models (CH02 Coercion, CH04 Closures/`this`, CH08 Microtasks vs Tasks).
   - **Day 3:** Data & DOM (CH05 `Map`/UTF-16/IEEE-754, CH06 Prototypes, CH09 Delegation).
   - **Day 7:** Resilience & Security (CH10 `fetch` `res.ok`/CORS/`AbortController`, CH13 INP/Layout Thrashing, CH14 XSS/CSP).
   - **Day 21:** Full Interleaved Mixed Assessment + Capstone Architecture Review.

---

## 6. Documented Web-Product Case Studies, Hypothetical Interface Patterns & Layer Comparisons

> **Epistemic Integrity Label:** The eight entries below are **hypothetical educational reconstructions**, not documentary case studies of YouTube, Amazon, Google, WhatsApp, GitHub, Netflix, Maps, or any real operator. Brand-style labels name familiar interaction patterns only. This pass did not investigate company engineering articles or verify any proprietary implementation. APIs are illustrative and their current compatibility must be checked before implementation.

### 6.1 Eight familiar-interface reconstructions (hypothetical)

| Illustrative UI pattern | User Action -> Browser Event | State Transition & Key Web APIs | UI Update & Failure Handling | Alternatives |
|---|---|---|---|---|
| **1. YouTube-Style Video Playback** | Click Play / press `Space` or `k` -> `click` / `keydown` | `paused -> buffering -> playing`; `HTMLMediaElement` (`video.play()`), Media Source Extensions (`MediaSource`) for adaptive bitrate chunks, `AbortController` for seek cancellation | Updates scrubber (`timeupdate`), ARIA `aria-pressed`; handles `NotAllowedError` (autoplay blocked) by showing muted prompt or manual Play overlay | Native `<video controls>` without custom chrome |
| **2. Amazon-Style Shopping Cart** | Click "Add to Cart" / change qty -> `click` / `change` | Optimistic local cart update + `POST /api/cart` via `fetch()` with `Idempotency-Key`; persists guest cart in `localStorage`/`IndexedDB` | Increments badge (`aria-live="polite"`), disables button during flight; on 409 out-of-stock or network error, rolls back state and displays inline banner | Traditional full-page `<form method="POST">` submit (works without JS) |
| **3. Google-Style Search Suggestions** | Type query -> `input`, `keydown` (`ArrowDown`/`Enter`/`Escape`) | Debounced (150–250ms) `fetch('/suggest?q=...')` + `AbortController` canceling stale requests + in-memory `Map` cache | Renders `role="listbox"` with `aria-activedescendant`; on network failure presents an explicit status while native `<form>` submit still works | HTML `<datalist>` for small static option sets |
| **4. WhatsApp-Style Live Messaging** | Send message / receive peer message -> `submit` + `WebSocket.onmessage` | Appends message with `status: 'pending'` locally (`IndexedDB`), sends JSON frame over `wss://`, transitions to `'sent'`/`'delivered'` on server ACK | Inserts DOM node via `textContent` (XSS-safe!), auto-scrolls only if user is near bottom; on socket close, queues outgoing messages offline and reconnects with exponential backoff | Server-Sent Events (SSE) for receive + `fetch` POST for send |
| **5. GitHub-Style Issue Filters** | Toggle label/status filter -> `click` / `submit` | Updates `URLSearchParams` (`history.pushState`), fetches filtered list with `AbortController`, preserves shareable URL | Swaps list container, announces result count to screen readers, shows empty-state "Clear filters" CTA; browser Back/Forward restores state via `popstate` | Server-rendered GET links `<a href="?is=open&label=bug">` (zero-JS baseline) |
| **6. Maps-Style Pan & Zoom Navigation** | Drag / wheel / pinch -> `pointerdown`, `pointermove`, `wheel` | Updates viewport camera `(lat, lng, zoom)` throttled to `requestAnimationFrame`, fetches vector/raster tiles via `fetch` + `Cache API`, renders to `<canvas>` / WebGL | Pan is scheduled on animation frames; smoothness and compositing are targets to measure, not guarantees. The UI can show low-resolution cached fallback tiles while high-resolution tiles load, and should provide keyboard arrow-pan and `+`/`-` zoom controls | Static server-rendered map image with directional links |
| **7. Netflix-Style Lazy Media Grid** | Scroll carousel -> `IntersectionObserver` callback (zero `scroll` jank) | Transitions card `unloaded -> loading -> loaded`; swaps `data-src` or uses native `<img loading="lazy">`, prefetches next row metadata | Fades in poster with reserved `aspect-ratio` (prevents CLS); shows neutral placeholder card + retry button on image `error` event | Native `<img loading="lazy">` alone (no JS needed for basic images) |
| **8. Multi-Step Online Form (Checkout/Tax)** | Field blur / Next step -> `blur`, `input`, `submit` | Validates via Constraint Validation API (`checkValidity`) + custom rules; persists step drafts in `sessionStorage` | Moves focus to first invalid field (`aria-invalid="true"`, `aria-describedby="err-id"`); preserves user input on network timeout so nothing is lost | Multi-page server-validated HTML forms |

#### Eight illustrative code sketches (not company implementations)

These original fragments show one possible browser-side idea per row. They are **spec-reasoned, not locally run**, have omitted application-specific error handling, and must not be interpreted as evidence about any named company. Render all untrusted strings with text-safe DOM APIs; the learning site displays these fragments as inert text.

1. **Playback request:** `play()` may reject (for example, when user activation is required); a real UI should distinguish policy failure from other errors.
   ```js
   async function requestPlay(video) {
     try { await video.play(); return 'playing'; }
     catch (error) {
       if (error?.name === 'NotAllowedError') return 'needs-user-gesture';
       throw error;
     }
   }
   ```
2. **Cart quantity calculation:** keep money in integer minor units and let the server remain authoritative for inventory, price, discounts, and payment.
   ```js
   const lineTotalCents = ({ unitCents, quantity }) => unitCents * quantity;
   const cartTotalCents = (items) => items.reduce((sum, item) => sum + lineTotalCents(item), 0);
   ```
3. **Search suggestions:** a generation token prevents a late response from replacing newer results; aborting may save client work but does not prove the server never received the request.
   ```js
   let generation = 0;
   async function loadSuggestions(query) {
     const mine = ++generation;
     const url = new URL('/suggest', location.origin);
     url.searchParams.set('q', query);
     const response = await fetch(url);
     if (!response.ok) throw new Error(`HTTP ${response.status}`);
     const items = await response.json();
     if (mine === generation) renderSuggestionsAsText(items);
   }
   ```
4. **Message display:** the fragment renders message text, not arbitrary markup; delivery state still comes from a server protocol.
   ```js
   function appendMessage(list, body) {
     const item = document.createElement('li');
     item.textContent = body;
     list.append(item);
   }
   ```
5. **Shareable issue filters:** preserve state in the URL; a separate `popstate` handler must restore UI when the user navigates Back/Forward.
   ```js
   function setLabelFilter(label) {
     const url = new URL(location.href);
     url.searchParams.set('label', label);
     history.pushState(null, '', url);
     renderIssueFilters(url.searchParams);
   }
   ```
6. **Pan rendering:** coalesce pointer events to one latest-state render per animation frame; this is a scheduling pattern, not a frame-rate guarantee.
   ```js
   let frame = 0, latestPoint;
   function onPointerMove(event) {
     latestPoint = { x: event.clientX, y: event.clientY };
     if (!frame) frame = requestAnimationFrame(() => {
       frame = 0;
       renderViewportFrom(latestPoint);
     });
   }
   ```
7. **Lazy image:** for ordinary content, native image loading may replace custom scroll handlers; provide dimensions/aspect ratio and useful alternative text.
   ```js
   const image = document.createElement('img');
   image.loading = 'lazy';
   image.alt = 'A mountain trail at sunrise';
   image.src = imageUrl;
   ```
8. **Form validation:** native constraints remain useful; the server must still validate submitted values.
   ```js
   form.addEventListener('submit', (event) => {
     if (!form.reportValidity()) event.preventDefault();
   });
   ```

#### Illustrative Sequence Diagram: Case 3 (Search Suggestions with Race Guard)
```mermaid
sequenceDiagram
    actor User
    participant Input as Search Input (DOM)
    participant JS as Debounce + AbortController
    participant API as Suggest API
    User->>Input: Types "ja"
    Input->>JS: input event (debounce 200ms)
    JS->>API: fetch("/suggest?q=ja", signal1, generation 1)
    User->>Input: Types "javascript" (before "ja" returns)
    JS->>JS: increment generation; abort signal1 (best-effort client cancellation)
    JS->>API: fetch("/suggest?q=javascript", signal2, generation 2)
    API-->>JS: 200 OK ["javascript mdn", "javascript tutorial"]
    JS->>Input: If generation is current, render via textContent + update aria-expanded
    API-->>JS: late "ja" response may still arrive; ignore if generation is stale
```
*Text Fallback:* User types `"ja"` -> request generation 1 starts -> user types `"javascript"` -> the client aborts request 1 when possible and starts generation 2 -> only the current generation may update the listbox via `textContent`. A server may already be processing an aborted request.

### 6.2 Architectural Layer Comparison (When NOT to Use JavaScript)
| Layer | Browser Support | Deployment | Interactivity | Performance & A11y | Best Fit / Inappropriate Fit |
|---|---|---|---|---|---|
| **HTML Alone** | Broad platform support; individual elements still need compatibility checks | Static document | Links, forms, disclosure elements | Low runtime complexity; semantic markup provides a strong accessibility foundation but does not guarantee accessibility | **Best:** Documents and baseline forms. **Inappropriate:** Rich client-only state when no server or declarative fallback exists. |
| **CSS Alone** | Feature-dependent | Static file | Visual states and responsive layout | No JS parse cost for styling; rendering and compositing are user-agent decisions | **Best:** Presentation. **Inappropriate:** Data fetching and authoritative logic. |
| **Browser Vanilla JS** | Core language is broadly available; specific Web APIs vary | Static / ESM | DOM and host Web APIs | Performance depends on code, devices, and work performed | **Best:** Progressive enhancement and UI behavior. **Inappropriate:** Secret storage or authoritative server decisions. |
| **TypeScript** | Compiler/configuration dependent output | Build/type-check step, or type stripping in some toolchains | Static checks; emitted JavaScript runs in the host | Types are not runtime validation; emitted output may vary with target/options | **Best:** Larger codebases and refactors. **Inappropriate:** Assuming declarations validate external data. |
| **Server (Node/Python/Java)** | N/A (HTTP) | Server / Edge | Request/response, SSR, DB, auth | Central compute; network latency per trip | **Best:** AuthZ, payments, DB queries, private API keys. **Inappropriate:** 60fps drag-and-drop UI feedback. |
| **WebAssembly (WASM)** | Host support varies | Binary module + host bindings | Selected portable compute; DOM typically accessed through host APIs | Benchmark end-to-end, including transfer and JS/WASM boundary costs | **Best:** Existing compute-heavy components when proven beneficial. **Inappropriate:** Routine forms without a measured need. |

### 6.3 Core JavaScript Idiom Comparisons
| Comparison | Recommended Default | Trade-offs & When the Alternative Wins |
|---|---|---|
| **`addEventListener` vs Inline `onclick=""`** | `addEventListener` | Separates markup from behavior, supports multiple listeners, works with strict CSP (`script-src` without `'unsafe-inline'`), supports `{ once, passive, signal }`. Inline handlers fail strict CSP and leak globals. |
| **`map`/`filter` vs `forEach` vs `for...of`** | `map`/`filter` for pure transforms; `for...of` for `break`/`continue`/`await` | `forEach` cannot `break`, ignores `async`/`await` return promises, and encourages side effects. `for...of` is clearest for early exits and sequential `await`. |
| **`fetch()` vs `XMLHttpRequest`** | `fetch()` | Promise-based, streams, `AbortController`, works in Service Workers. `XHR` is only needed for legacy browsers or simple upload progress events (`xhr.upload.onprogress`) where `fetch` upload streaming lacks uniform support. |
| **Promises/`async` vs Nested Callbacks** | `async`/`await` + Promises | Eliminates pyramid-of-doom, unifies `try/catch` error propagation, enables `Promise.all`/`race`. Callbacks remain standard for repeating event streams (`addEventListener`). |
| **Event Delegation vs Per-Element Listeners** | Delegate when children are dynamic or a shared handler simplifies ownership; use direct listeners when clearer for a small stable set | One ancestor listener can cover descendants, but dispatch/selector work remains and there is no universal item-count threshold. Choose by lifecycle, clarity, and measurement. |
| **CSS Animations vs JS (`rAF`) Animation** | CSS transitions/keyframes for declarative motion; `requestAnimationFrame` or Web Animations API when state must be computed each frame | `transform`/`opacity` may be compositor-friendly but promotion and smoothness depend on browser, element, and workload; profile rather than promise a compositor thread. |

---


### 6.4 Historical public case-study reports (not current architecture audits)

The following are **documented real-product examples**, distinct from the hypothetical interface sketches in §6.1. The cited web.dev pages [SRC-WEBDEV-CASES] describe historical implementations and report outcomes attributed to each team or article; this pass did not inspect company source code, independently validate metrics, or verify that any architecture remains current. Treat percentages as context-specific reports—not causal estimates, guarantees, or current benchmarks.

| Product / report | Architecture and engineering pattern described by the report | Reported outcome (article claim, not independently measured here) | Transferable learning question / boundary |
|---|---|---|---|
| **Flipkart Lite** ([web.dev report](https://web.dev/case-studies/flipkart)) | PWA with service-worker support for repeat/offline access to categories, previous searches, and product pages; installability was used for re-engagement. | The report says 63% of users reached the site on 2G, data use was 3× lower than its native app, and home-screen visits converted 70% above average. | Which resources can be stale/offline safely, and how should the UI disclose freshness? The reported cohorts and comparison are article-specific. |
| **Truebil Lite** ([web.dev report](https://web.dev/case-studies/truebil-lite)) | Reported stack: React, Django, and Preact for production; SPA with server-rendered first load and client-rendered later navigation; route/component splitting and a mix of network-first, cache-first, and fastest-first strategies. | The article reports 44% faster loading after code splitting and 61% more conversions across its described improvements. | Where does code splitting help first load, and how do freshness and offline fallback differ for static, rarely changing, and fast-changing data? |
| **Ele.me PWA** ([web.dev report](https://web.dev/case-studies/eleme)) | Chose a multi-page app to align service/team boundaries; used preload and service-worker route precaching, with Vue server-rendered transition skeletons. | The report states loading time fell 11.6% on pre-cached pages and 6.35% on average across pages. | When is an MPA a better fit than an SPA, and which critical route assets merit precaching? These measurements are reported for that project. |
| **Nikkei PWA** ([web.dev report](https://web.dev/case-studies/nikkei)) | Multi-page app using vanilla JavaScript; service worker and Cache Storage for core resources/top articles; route prefetch; route-based chunking and tree-shaking. | The article reports an 80% JavaScript bundle reduction (over 300 KB to 60 KB), plus a 14-second faster time-to-interactive in its comparison. | Which work changes transfer size versus interaction readiness? The article’s 2017–2018 measurements are historical and should not be compared directly to current Core Web Vitals. |
| **ZDFmediathek PWA** ([web.dev report](https://web.dev/case-studies/zdf)) | Reported React + TypeScript app used Workbox to precache static assets; downloaded video blobs and metadata were stored in IndexedDB, with a service worker adapting requests for the existing player. It also estimated storage and adapted motion/theme. | The consulted article focuses on product capabilities and implementation; it does not provide a comparable conversion or performance estimate in the inspected sections. | How can a service worker adapt an existing request contract, and how should large offline downloads communicate quota and availability limits? |
| **Mainline Menswear PWA** ([web.dev report](https://web.dev/case-studies/mainline-mensware)) | Nuxt/Vue SPA with a customized Workbox module; stale-while-revalidate for CSS/JS, capped runtime image caches, precached offline page and navigation fallback. | The article reports a 55% higher conversion rate for its PWA comparison; cohort and implementation period are specific to that report. | How do cache policies differ for versioned code, product images, and navigation? What eviction/fallback policy protects device storage? |
| **OpenSooq PWA** ([web.dev report](https://web.dev/case-studies/opensooq-case-study)) | Reported React + webpack build used server-side rendering, service workers, cache-first-then-network behavior, and PRPL-oriented loading for patchy networks. | The report says average time-to-interactive moved from about 4 seconds to under 2 seconds. | How do SSR, caching, and payload budgets support low-end devices? Do not infer the same result without a representative field/lab test. |
| **Rakuten 24 PWA** ([web.dev report](https://web.dev/case-studies/rakuten-24)) | Incremental installability work; custom install guidance, Workbox service worker, cache-first CSS/JS and stale-while-revalidate images. The article describes `beforeinstallprompt`, which must not be assumed universally available. | The article reports a 450% retention increase over a one-month comparison with the prior mobile-web flow. | How can install prompts be contextual and non-coercive, and how should compatibility be detected? Metrics are time-window/cohort-specific. |

**Cross-case synthesis:** These reports demonstrate trade-offs, not universal prescriptions: server rendering and MPA/SPA boundaries reflect product/team constraints; caching must be selected per resource freshness and user-visible staleness; installability is separate from offline correctness; performance claims require dated methods, cohorts, devices, and field/lab context. The code sketches in §6.1 remain original teaching examples, not reconstructions of any row above.

## 7. Visual Knowledge System & Inert Interactive Visualization Specification

### 7.1 Diagram Taxonomy & Accessibility Rules
Every diagram in the platform must:
1. Have an explicit **Learning Objective** (zero decorative graphics).
2. Be authored in **Mermaid** (rendered to crisp SVG at build time or via sanitized client Mermaid) paired with a mandatory **Text Fallback** (`figcaption` / `aria-describedby`) for screen readers and plain-text readers.
3. Support **click-to-zoom modal**, keyboard pan/zoom (`+`/`-`/`Escape`), and honor `prefers-reduced-motion: reduce`.

### 7.2 Predefined Inert Interactive Visualizations (Zero Learner Code Execution)
To make abstract runtime concepts concrete *without ever executing learner-submitted code*, the platform specifies 5 **data-driven, predefined stepper widgets** powered exclusively by static JSON trace fixtures:

| Widget ID | Concept Visualized | Learner Controls (UI-Only JS) | Static JSON Data Model |
|---|---|---|---|
| `VIZ-STACK-01` | Call Stack & Closure Heap (`CH04`) | Step Forward / Back / Reset / Jump to Frame | `{ frames: [{ line, stack: [...], heap: {...}, highlightVar }] }` |
| `VIZ-LOOP-02` | Browser Event Loop: Stack vs Microtask vs Task vs Paint (`CH08`) | Step / Auto-play (respects reduced motion) / Inspect Queue | `{ steps: [{ activeLine, stack, microtasks, tasks, consoleOut, paintFlag }] }` |
| `VIZ-PROTO-03` | `[[Prototype]]` Property Lookup Walker (`CH06`) | Pick Preset Property (`"id"`, `"kind"`, `"toString"`, `"missing"`) | `{ chain: [{ node, ownProps }], paths: { propName: [steps...] } }` |
| `VIZ-DOM-04` | 3-Phase Event Propagation & Delegation (`CH09`) | Toggle `capture`, `stopPropagation()`, click target button/icon | `{ tree: {...}, phaseOrder: [...] }` (pure state machine, no `eval`) |
| `VIZ-RENDER-05` | Critical Rendering Path & Layout Thrashing Comparator (`CH13`) | Toggle "Interleaved Read/Write" vs "Batched Read/Write" | `{ timelineBars: [{ phase, startMs, durationMs }] }` |

*Security Invariant:* None of these widgets accept arbitrary code strings or call `eval`/`Function`. Every step is a pre-verified JSON record authored in the curriculum repository.

---

## 8. Progressively Connected Project Library (P01–P09)

> **External Implementation Model:** Learners build these projects in their own local editor and browser DevTools. The learning website displays specifications, architecture diagrams, selected reference fragments as inert text, and manual verification checklists—never an online execution sandbox. Full application source code for all nine projects is not included in this research plan.

| Project ID | Title | Unlocked After | Core Concepts Applied | Architecture & Data Model | Key Edge Cases & Manual Verification Checklist |
|---|---|---|---|---|---|
| **P01** | Accessible Responsive Navigation & Disclosure Bar | CH01, CH09 | Semantic `<nav>`, `aria-expanded`, `Escape` key close, focus return, progressive enhancement | Stateless DOM controller enhancing server-friendly `<a>` links | [ ] Works with JS disabled; [ ] `Tab`/`Shift+Tab` reaches all links; [ ] `Escape` closes menu and returns focus to toggle button; [ ] No layout shift (CLS = 0). |
| **P02** | Constraint-Validated Multi-Step Form | CH02, CH03, CH09 | Explicit type coercion, pure validators, `aria-invalid`/`aria-describedby`, `sessionStorage` draft | `{ step: 1\|2\|3, fields: {...}, errors: Map }` | [ ] `"0"` accepted where valid; [ ] Invalid submit focuses first error field; [ ] Refresh restores draft within same tab; [ ] XSS payload `<img onerror=...>` rendered as inert text. |
| **P03** | Integer-Cents Shopping Cart & Coupon Engine | CH04, CH05, CH06 | Closures/private `#fields`, integer cents, `Intl.NumberFormat`, `structuredClone`, `localStorage` | `{ items: Map<sku, {qty, unitCents}>, coupon: string\|null }` | [ ] `$0.10 + $0.20 === $0.30` exact; [ ] Negative or non-integer qty rejected; [ ] Delegated +/-/remove buttons work on dynamically added rows. |
| **P04** | Race-Safe Debounced Search Suggestions | CH08, CH10, CH13 | Debounce + `.cancel()`, `AbortController`, `Map` LRU cache, ARIA `role="listbox"` | `{ query, status, items, activeIndex, cache: Map }` | [ ] Fast typing cancels prior requests (verified in DevTools Network tab); [ ] Arrow keys navigate options; [ ] Network error degrades cleanly without breaking form submit. |
| **P05** | Delegated Task Manager with Undo/Redo | CH05, CH06, CH09, CH15 | Unidirectional store, immutable state history stack (`past/present/future`), Event Delegation | `{ past: State[], present: State, future: State[] }` | [ ] Undo/Redo restores exact state without shared-reference mutation; [ ] 500 tasks attach only 1 delegated listener; [ ] `aria-live="polite"` announces deletions. |
| **P06** | Reactive Personal Finance Dashboard | CH05, CH07, CH13, CH15 | ES2025 Iterator/Set filtering, `Intl.NumberFormat`, `ResizeObserver`, SVG/Canvas chart | `{ transactions: Tx[], filters: { categories: Set, range } }` | [ ] No layout thrashing during window resize; [ ] Empty-filter state shows clear recovery CTA; [ ] Color-blind safe chart palette + accessible data table fallback. |
| **P07** | API-Driven Paginated Catalog | CH08, CH10, CH11 | `fetch()` + `res.ok`, `URLSearchParams` + `history.pushState`, `IntersectionObserver`, retries | `{ items, nextCursor, status, filtersSyncedToUrl }` | [ ] Copying URL and opening in new tab reproduces exact filter state; [ ] HTTP 404/500 displays error + Retry button; [ ] Images reserve `aspect-ratio` (minimize avoidable CLS and verify with field/lab data). |
| **P08** | Offline-First Notes Vault | CH11, CH14 | `IndexedDB` async CRUD, Service Worker Cache API, DOMPurify/inert text, Export JSON | `IDBObjectStore('notes', { keyPath: 'id' })` + `updatedAt` index | [ ] Create/edit/search notes while DevTools Network is set to "Offline"; [ ] Reload preserves all notes; [ ] Sanitized preview blocks `<script>` and `javascript:` links. |
| **P09** | **Capstone:** Integrated Local-First Knowledge & Project Hub | CH15–CH18 | Combines P01–P08: modular ESM, unidirectional store, `IndexedDB` + SW offline sync queue, Web Worker full-text search, strict CSP + Trusted Types, Core Web Vitals budget | Multi-module acyclic ESM graph (`state/`, `storage/`, `worker/`, `ui/`, `a11y/`) | [ ] Lighthouse Accessibility target >= 95 (planned, not measured); [ ] INP target < 200 ms under a defined test profile with 2,000 indexed notes (not measured); [ ] Zero `innerHTML` with raw user data; [ ] Full keyboard operability; [ ] Offline queue replays idempotently on reconnect. |

---

## 9. Website Information Architecture, UX & Accessibility Plan

### 9.1 Site Hierarchy & Navigation
1. **Home / Learning Roadmap (`/`)**: Visual prerequisite graph (`CH01`–`CH18`) with tier filters (`Beginner`, `Intermediate`, `Advanced`) and non-linear jump links.
2. **Chapter Reader (`/chapters/[id]`)**: Progressive-disclosure tabs/sections: *Problem & Prediction* -> *Intuition & Analogy* -> *Spec Theory & Diagrams* -> *Manual Trace* -> *Trade-offs & Misconceptions* -> *Practice & Solutions*.
3. **Visual Concept Atlas (`/atlas`)**: Filterable gallery of all Mermaid diagrams + the 5 predefined inert JSON stepper visualizations (`VIZ-STACK-01` to `VIZ-RENDER-05`).
4. **Interface Reconstructions (`/case-studies`)**: Interactive layer explorer for eight explicitly hypothetical familiar-interface patterns and idiom comparisons; §6.4 separately summarizes eight archival public case-study reports.
5. **Question Bank (`/practice`)**: Filter by chapter, difficulty, type (MCQ / Output / Coding / Debugging / Design), and misconception tag.
6. **Revision Center (`/revision`)**: Client-side (`localStorage`) spaced-repetition queue (1d / 3d / 7d / 21d), bookmarks, self-rated confidence (`Low / Medium / High`), and private Markdown notes—**zero accounts, zero tracking, zero manipulative gamification streaks**.
7. **Project Library (`/projects`)**, **Glossary (`/glossary`)**, and **Source Library (`/sources`)**.

### 9.2 Desktop & Mobile Layout Blueprint
- **Desktop (>= 1024px):** Sticky left sidebar (260px, chapter/section outline) + centered optimal reading column (`65ch–72ch` max-width for comfortable scanning) + collapsible right rail (280px, quick glossary, prerequisites, bookmark/confidence toggle).
- **Mobile (< 1024px):** Single-column flow with sticky top bar (Menu drawer `<dialog>`, Search trigger, Theme toggle) and bottom "Prev / Next Concept" bar.

### 9.3 Typography, Accessibility & UX Standards
- **Typography:** Clean geometric/humanist sans-serif body (`16px–18px`, line-height `1.65`), monospace code (`JetBrains Mono` / `ui-monospace`, `14.5px`, horizontal scroll inside `<pre>` without breaking page width).
- **Color & Contrast (WCAG 2.2 AA/AAA):** Light and dark themes honoring `prefers-color-scheme` with manual override; >= 7:1 contrast for primary prose, >= 4.5:1 for UI labels and syntax-highlighted code tokens.
- **Keyboard & Motion:** Full keyboard operability (`Skip to content` link, visible `:focus-visible` outlines, `Escape` closes modals/drawers); `@media (prefers-reduced-motion: reduce)` disables all stepper auto-play and transitions.
- **Code Blocks:** Always inert, HTML-escaped text with language badge, runtime/strict-mode badge (`ESM strict | locally spot-checked Node 22.22.3` or `spec-reasoned browser; not run`), and accessible "Copy code" button with `aria-live="polite"` `"Copied"` confirmation.
- **Honest Assessment UX:** MCQs check against static answer keys and reveal all option rationales; coding/debugging/design prompts use progressive reveal (`Hint 1 -> Hint 2 -> Reference Solution -> Self-Assessment Rubric`) and explicitly state *"Revealing a solution does not record mastery—verify your trace and edge cases before marking confident."*

---

## 10. Reusable Content Schema, Security Pipeline & Implementation Roadmap

### 10.1 Framework-Independent Content Model (JSON Schema Example)
Keep all curriculum content in versioned Markdown/YAML/JSON files so any static site generator (Astro, Next.js static export, Eleventy, Hugo) can consume it without vendor lock-in:

```json
{
  "chapterId": "CH08",
  "conceptId": "CH08-C03",
  "title": "Microtasks vs Tasks in the Browser Event Loop",
  "layer": ["CORE", "BROWSER"],
  "tier": "intermediate",
  "prerequisites": ["CH04-C02", "CH08-C01"],
  "runtimeAssumptions": {
    "ecmascript": "ES2026",
    "mode": "ESM strict",
    "host": "Browser APIs are host-defined; optional Node.js target is pinned per release"
  },
  "verificationStatus": "manual_spot_check_node_22_22_3_selected_assertions; not_snippet_complete",
  "codeSnippet": {
    "inertText": "Promise.resolve().then(() => console.log('micro'));\nsetTimeout(() => console.log('task'), 0);",
    "executable": false
  },
  "question": {
    "id": "MCQ-08-01",
    "type": "mcq-single",
    "difficulty": "intermediate",
    "estimatedMinutes": 2,
    "options": [
      { "id": "A", "text": "Pauses the JS thread", "correct": false, "rationale": "JS never blocks the thread on await." },
      { "id": "B", "text": "Suspends function; schedules continuation as microtask", "correct": true, "rationale": "Per ECMA-262 Await abstract operation." }
    ]
  },
  "sources": ["SRC-ECMA262", "SRC-WHATWG-HTML"],
  "licenseRecommendation": "Proposed CC-BY-4.0 (prose) / MIT (original code), subject to author approval; no third-party text is reproduced",
  "lastReviewed": "2026-12-15"
}
```

### 10.2 Build-Time Security, Sanitization & Validation Pipeline
1. **Strict Markdown-to-HTML Sanitization:** Render Markdown at build time with raw HTML disabled (or filtered through a strict allowlist sanitizer) and HTML-escape every code block (`&`, `<`, `>`, `"`, `'`) so no snippet can ever break out of `<pre><code>`.
2. **CSP Enforcement:** Serve static pages with `Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'`—zero `'unsafe-eval'`, zero `'unsafe-inline'`.
3. **Automated Content CI Quality Gates:**
   - **DAG Validator:** Fails build if any chapter/concept `prerequisites` create a cycle.
   - **Schema & Link Validator:** Verifies unique IDs, valid source IDs in bibliography, non-empty text fallbacks for every Mermaid diagram, and zero broken internal links.
   - **No-Execution Guard:** Static lint rule forbidding `eval`, `new Function`, `iframe[srcdoc]`, or dynamic `Worker(blob)` across the entire frontend codebase.
   - **Offline-Friendly Delivery:** Pre-cache static HTML/CSS/JSON search index (Pagefind/MiniSearch) via an optional read-only Service Worker so learners can study completely offline.

### 10.3 Phased Implementation Roadmap
- **Phase 1 — Content Repository & Validators (Weeks 1–3):** Set up schema, DAG/link/sanitization CI checks, and author full expanded question banks for CH01–CH08. *Acceptance Gate:* 100% schema pass, zero prerequisite cycles.
- **Phase 2 — Core Static Reader & Accessibility Foundation (Weeks 4–6):** Build static site shell (Astro or Next.js static export), Chapter Reader, Glossary, Source Library, copyable inert code blocks, light/dark themes, keyboard nav. *Acceptance Gate:* Lighthouse Accessibility target >= 98 (planned acceptance metric, not a compliance proof), zero `'unsafe-eval'` CSP violations.
- **Phase 3 — Visual Atlas, Case Studies & Inert Steppers (Weeks 7–9):** Build the 5 static-JSON stepper widgets (`VIZ-STACK-01`..`VIZ-RENDER-05`), Mermaid zoom modal, and 8 Case Study pages. *Acceptance Gate:* Reduced-motion compliance and screen-reader text fallbacks verified.
- **Phase 4 — Question Bank, Local Revision Center & Offline Support (Weeks 10–12):** Implement client-side filtering, MCQ key checking, `localStorage` spaced-revision scheduler, JSON import/export of personal progress, and offline Service Worker. *Acceptance Gate:* Full offline functionality + zero personal data transmitted to any server.

---

## 11. Glossary, Master Coverage Matrix, Evidence Ledger & QA Audit Report

### 11.1 Essential Glossary
- **Abstract Operation:** Internal specification algorithm in ECMA-262 (e.g., `ToPrimitive`, `IsStrictlyEqual`) defining exact language behavior; not directly callable from JS.
- **Closure:** A function bundled together with a live reference to its enclosing Lexical Environment (`[[Environment]]`), enabling persistent private state.
- **CORS (Cross-Origin Resource Sharing):** Browser-enforced HTTP header mechanism controlling which cross-origin scripts may read responses from another origin.
- **Event Delegation:** Attaching a single event listener to a common ancestor and matching targets via `event.target.closest(selector)`.
- **Microtask queue:** host-managed queue for promise reactions, `queueMicrotask`, and `MutationObserver` delivery; microtask checkpoints drain queued microtasks, while event-loop and rendering timing depend on host rules.
- **Prototype (`[[Prototype]]`):** Internal link from an object to a fallback object used for property delegation.
- **Realm:** Isolated JavaScript execution environment (e.g., an `<iframe>` or Worker) with its own global object and built-in prototypes (`Array`, `Error`).
- **Temporal Dead Zone (TDZ):** Period between entering a block scope and evaluating a `let`/`const` declaration during which accessing the binding throws `ReferenceError`.
- **Trusted Types:** Browser security API enforced via CSP (`require-trusted-types-for 'script'`) that blocks raw strings from entering DOM XSS sinks like `innerHTML`.

### 11.2 Master Coverage Matrix (CH01–CH18)

Legend: **Present** means a meaningful authored section exists in this file; **Partial** means only an outline, a few examples, or a proposed design exists; **Gap** means the requested evidence is absent or not independently verified. This matrix tracks the current Markdown artifact, not a future website.

| Chapter | Core topic outline | Actual lesson/examples | Diagram + text fallback | Template completeness | Counted §12 bank | Documented real-site evidence |
|---|---|---|---|---|---|---|
| CH01 | Present | Present | Present | Partial (chapter template lacks a full alternative/failure example set) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH02 | Present | Present | Present | Partial (newer API status pending) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH03 | Present | Present | Present | Partial (some outcomes and examples brief) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH04 | Present | Present | Present | Partial (some advanced `this` details need host-specific check) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH05 | Present | Present | Present | Partial (ES2026 feature-level audit pending) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH06 | Present | Present | Present | Partial (copying/Proxy limits need fuller treatment) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH07 | Present | Present | Present | Partial (ES2026/module host support needs review) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH08 | Present | Present | Present | Partial (browser/Node scheduling intentionally simplified) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH09 | Present | Present | Present | Partial (full keyboard patterns and accessibility test evidence absent) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH10 | Present | Present | Present | Partial (retry, CORS, SSE/WebSocket details require full standard review) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH11 | Present | Partial | Partial | Gap (several named APIs only listed) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH12 | Present | Partial | Partial | Gap (tooling workflow is not a full lesson) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH13 | Present | Partial | Present | Gap (measurement and memory examples are brief) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH14 | Present | Partial | Partial | Gap (security guidance needs full current OWASP review) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH15 | Present | Partial | Partial | Gap (architecture options and trade-offs need expansion) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH16 | Present | Partial | Present | Gap (framework/runtime details are comparison-only) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH17 | Present | Partial | Partial | Gap (edition and advanced semantics need direct audit) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |
| CH18 | Present | Partial | Present | Gap (capstone reference implementation and cumulative bank need expansion) | 30 QB items (validated) | Partial; §6.4 provides historical PWA reports, not chapter-wide or current-system evidence |

**Cross-cutting coverage audit:** The curriculum table names the requested 18 domains, but names in an outline are not equivalent to taught content. The project catalog supplies nine progressively connected specifications; full reference applications are not included. The eight familiar-brand interface sketches in §6.1 are hypothetical; §6.4 adds eight historical web.dev case-study reports, which are not independent audits or evidence of current company implementations. The source/compatibility audit is partial. See §11.4 for explicit remaining gaps.

### 11.3 Evidence & Verification Ledger
- **Local Node.js v22.22.3 spot-check (limited, not exhaustive):** Twenty-four hand-authored assertions passed across selected representative behavior (coercion; functions and closures; strings and numbers; object/collection operations; classes and Proxy; generators; basic promise/timer ordering; reducer behavior; `NaN`/`Object.is`; a closure counter; composition). Three additional authoring assertions checked cached throws in `once`, the `take` generator limit/iterator close, and that HTTP 404 is not retried (27 prior logged assertions). A later pass added 22 focused assertions for the corrected tax floating-point expectation, wallet overflow atomicity, 429/5xx retry boundaries including status 600, and focus-index validation (49 total); 11 further assertions covered the CH13 Web Vitals validator’s threshold boundaries, invalid values, and inherited-key rejection (60 total logged assertions). The full case list was not preserved as a repeatable harness; this is not a full-document test.
- **Feature-specific local observation and standards refresh:** In Node.js v22.22.3, `Iterator.prototype.map`, `Set.prototype.union`, and `Array.fromAsync` were present; `Promise.try`, `Error.isError`, and `Math.sumPrecise` were absent. Targeted ECMA-262 checks directly confirmed `Array.fromAsync` in 2026; its inclusion in the 2024/2025 editions was not established. Direct checks also confirmed `Error.isError`, `Math.sumPrecise`, `Iterator.concat`, and selected Uint8Array Base64/Hex clauses. Official-spec search excerpts describe `JSON.parse` reviver `context.source` and Map/WeakMap upsert; search results also surfaced `JSON.rawJSON` clause links and an MDN behavior excerpt. Direct clause retrieval for these APIs remains pending. No browser API snippets were executed; this is not a support survey. For remaining features whose published-edition inclusion was not directly checked, use **proposal-table lead / spec audit pending**, not “verified ES2026.”

### 11.4 Quality Assurance Audit & Honest Limitations Report
This is a research-authoring audit, not an implementation acceptance report. The entries below distinguish textual checks, limited local experiments, planned targets, and incomplete work:
1. **No-Code-Execution Invariant:** **Textual design check only.** The specification prohibits learner-code execution and defines static-data visualizations. No website was built or security-tested; therefore this is not an implementation pass.
2. **DAG & Prerequisite Integrity:** **Ad hoc local structural check passed.** An ephemeral script parsed the 18-node prerequisite graph and confirmed it is acyclic; no persistent validator or independent graph audit is included, so CI still needs a repeatable check.
3. **Standards & Attribution Integrity:** **Partial.** Edition metadata, selected ES2025/ES2026 feature clauses, Node release-table status, MDN `Array.fromAsync` availability note, and Core Web Vitals thresholds were checked from sources in §2.6. The audit is not exhaustive: JSON reviver `context.source` remains search-excerpt-level, Map/WeakMap upsert and raw JSON APIs need direct review, full browser compatibility is not surveyed, and several detailed WHATWG/OWASP/WCAG semantics remain unverified. Historical case-study claims remain attributed and are not independent audits or evidence of current implementations.
4. **Question-bank volume and quality:** A machine count of the stable `QB-` IDs found 540 unique items: each CH01–CH18 has 10 MCQs, 5 conceptual, 5 predictions, 5 coding, 3 debugging, and 2 comparison/design items; 18 mini-project IDs are present. This verifies quantity and identifier uniqueness, not item independence, answer quality, or full chapter-template compliance. MCQ option counts and answer keys were also structurally checked; content still merits an editorial review.

## 12. Complete Assessment Bank (18 chapters × 30 items) and Chapter Mini-Projects

### 12.1 Bank contract and use

The following **newly authored `QB-` items** are counted toward the prompt’s per-chapter target; earlier chapter examples remain supplemental and are not counted. Each item carries a stable ID, tags, prerequisite, difficulty, estimated time, and learning objective. MCQs give a rationale for every option. Prediction answers are manual/spec-reasoned expectations, not claims that a course runner exists; a limited authoring-time spot-check does not test every prediction. Coding solutions are reference text with hand-checkable cases; they are not executed by the proposed website. Core-only outputs assume Node.js v22.22.3, ECMAScript modules/strict semantics unless noted; browser-host outputs are explicitly labeled **browser prediction**. Do not treat a solution reveal as evidence of mastery.

**Per-chapter target:** 10 MCQs, 5 conceptual questions, 5 output predictions, 5 coding questions, 3 debugging questions, 2 comparison/design questions, and 1 mini-project. The counted bank contains 30 assessment items per chapter (540 total), plus 18 mini-project briefs. Complexity is stated only where meaningful; no runtime compatibility is implied by a language-edition label.

### CH01 — Web Foundations & Browser Architecture

#### MCQs (10)

1. **QB-CH01-MCQ-01** — tags: scripts, defer; prereq: none; beginner; 2 min; LO: select ordered DOM-ready script loading. Which attribute downloads classic scripts in parallel, then executes them in document order after parsing? A) `async` — wrong: completion order controls execution. B) `defer` — **correct:** preserves document order and waits for parsing. C) `nomodule` — wrong: controls legacy fallback. D) `crossorigin` — wrong: controls fetch mode/credentials, not scheduling.
2. **QB-CH01-MCQ-02** — tags: scripts, async; prereq: none; beginner; 2 min; LO: distinguish independent scripts. When is `async` most appropriate? A) A script requiring a previous script’s globals — wrong: order is not guaranteed. B) An independent script that may execute when downloaded — **correct.** C) Any script that must wait for DOM parsing — wrong: prefer `defer`/module. D) A script that must preserve source order — wrong: `async` does not guarantee this.
3. **QB-CH01-MCQ-03** — tags: modules, strict-mode; prereq: none; intermediate; 2 min; LO: identify module defaults. Which statement about `<script type="module">` is correct? A) Top-level `let` becomes `window.let` — wrong: module bindings are module-scoped. B) It is strict by default — **correct.** C) It blocks parsing for its entire download — wrong: module fetch is non-blocking by default. D) Cross-origin modules never use CORS — wrong: module fetching follows CORS rules.
4. **QB-CH01-MCQ-04** — tags: parser, DOM; prereq: none; beginner; 2 min; LO: explain a null DOM query. A classic script in `<head>` immediately queries a body button. Why might it get `null`? A) IDs are unavailable to JavaScript — wrong: parsed nodes can be queried. B) The parser has not built that element yet — **correct.** C) `querySelector` waits for `DOMContentLoaded` — wrong: it queries current DOM synchronously. D) Buttons require a shadow root — wrong: ordinary buttons are in the document tree.
5. **QB-CH01-MCQ-05** — tags: HTTP, DNS; prereq: none; beginner; 2 min; LO: separate network concepts. What does DNS primarily provide when resolving a web address? A) HTML markup — wrong: the server returns content. B) A mapping from a domain name to network address records — **correct.** C) JavaScript execution order — wrong: browser loading rules do that. D) A guarantee that an HTTP response is trustworthy — wrong: DNS alone is not transport security or authorization.
6. **QB-CH01-MCQ-06** — tags: progressive-enhancement, semantics; prereq: none; intermediate; 3 min; LO: preserve core navigation. Which baseline is most robust if JavaScript fails? A) `<div onclick="go('/help')">Help</div>` — wrong: not a link and depends on JS. B) `<a href="/help">Help</a>` enhanced with optional JS — **correct:** native navigation remains. C) A clickable `<span>` with `tabindex="0"` only — wrong: recreates link semantics incompletely. D) A button with a URL stored only in local state — wrong: no native destination.
7. **QB-CH01-MCQ-07** — tags: defer, ordering; prereq: none; intermediate; 2 min; LO: reason about deferred scripts. Two classic `defer` scripts appear in order A then B. Which is the intended execution order? A) Whichever downloads first — wrong: that describes `async`. B) A, then B after parsing — **correct.** C) B, then A — wrong: not document order. D) Both execute before parsing starts — wrong: defer waits for parsing to finish.
8. **QB-CH01-MCQ-08** — tags: DOMContentLoaded, scripts; prereq: none; intermediate; 2 min; LO: identify readiness ordering. Which statement is generally correct for classic deferred scripts? A) `DOMContentLoaded` fires before deferred scripts — wrong: it waits for them. B) Deferred scripts run after parsing and before `DOMContentLoaded` — **correct.** C) The event waits for every image to finish — wrong: that is closer to `load`. D) `async` scripts are always ordered before deferred scripts — wrong: async timing is independent.
9. **QB-CH01-MCQ-09** — tags: security, progressive-enhancement; prereq: none; intermediate; 3 min; LO: avoid inline-handler coupling. Why is `addEventListener` usually preferable to inline `onclick`? A) Inline handlers are required for keyboard access — wrong: native controls handle keyboard interaction. B) It separates behavior and markup and can fit stricter CSP policies — **correct.** C) It makes all user input safe — wrong: event wiring does not sanitize data. D) It guarantees faster rendering — wrong: no such universal guarantee.
10. **QB-CH01-MCQ-10** (select TWO) — tags: modules, defer; prereq: none; intermediate; 3 min; LO: identify module defaults. Which TWO are true of a module script without an `async` attribute? A) It is strict by default — **correct.** B) It executes before the parser sees the body — wrong: normal module evaluation is deferred. C) It has module-scoped top-level bindings — **correct.** D) It guarantees the DOM never changes after execution — wrong: scripts can mutate the DOM.

#### Conceptual questions (5)

1. **QB-CH01-CON-01** — tags: browser-pipeline; prereq: none; beginner; 3 min; LO: explain parsing. Why can a parser-blocking script in `<head>` fail to find a later body node? **Model answer:** HTML is parsed incrementally; the later node does not yet exist in the constructed DOM when the script runs.
2. **QB-CH01-CON-02** — tags: HTML-CSS-JS; prereq: none; beginner; 3 min; LO: separate web layers. Explain the distinct jobs of HTML, CSS, and JavaScript. **Model answer:** HTML supplies document structure/semantics, CSS presentation/layout, and JavaScript behavior/state; they cooperate but are not interchangeable languages.
3. **QB-CH01-CON-03** — tags: progressive-enhancement; prereq: none; intermediate; 4 min; LO: justify native elements. Why should navigation begin with an anchor rather than a clickable generic element? **Model answer:** Anchors provide native destination, keyboard, context-menu, history, and assistive-technology semantics; enhancement can add behavior without replacing these.
4. **QB-CH01-CON-04** — tags: DNS-HTTP; prereq: none; beginner; 3 min; LO: distinguish network stages. State one thing DNS does and one thing it does not do. **Model answer:** It helps resolve host names to address records; it does not fetch the page, authenticate a user, or guarantee a secure response.
5. **QB-CH01-CON-05** — tags: script-loading; prereq: none; intermediate; 4 min; LO: choose loading modes. Give a reason to choose `defer` over `async` for an app entry script. **Model answer:** When DOM readiness and source-order dependencies matter, `defer` offers ordered post-parse execution; `async` may run at download completion.

#### Output predictions (5)

All five use **browser prediction**; no browser execution was performed.

1. **QB-CH01-PRED-01** — tags: parser, DOM; prereq: none; beginner; 2 min; LO: predict current DOM lookup. A classic inline script appears before `<button id="go">` and runs `console.log(document.querySelector('#go'))`. **Expected:** `null`. **Why:** the parser has not reached the button.
2. **QB-CH01-PRED-02** — tags: defer-order; prereq: none; intermediate; 3 min; LO: trace deferred order. Two classic deferred scripts log `A` and `B` in document order; a later inline classic script during parsing logs `C`. **Expected:** `C`, then `A`, then `B`. **Why:** inline classic code runs during parse; deferred scripts run in order after parse.
3. **QB-CH01-PRED-03** — tags: default-action, form; prereq: none; intermediate; 3 min; LO: predict native fallback. A form has `action="/search"`, `method="get"`, and a submit button. With JavaScript disabled, what happens on submit? **Expected:** the browser submits the form to `/search` with successful named controls in the query string. **Why:** this is native HTML behavior.
4. **QB-CH01-PRED-04** — tags: modules, scope; prereq: none; intermediate; 3 min; LO: predict module globals. In a module, `const greeting = 'hi'; console.log(window.greeting);` is evaluated. **Expected:** `undefined` unless another script separately created that property. **Why:** a module’s top-level lexical binding is not a `window` property.
5. **QB-CH01-PRED-05** — tags: script-order; prereq: none; intermediate; 3 min; LO: detect async race. Two `async` scripts log `A` and `B`, and B depends on A. Is a single fixed order guaranteed? **Expected:** no. **Why:** each may execute as it becomes available; use an explicit dependency/module graph or ordered deferred scripts.

#### Coding questions (5)

1. **QB-CH01-CODE-01** — tags: URLSearchParams, forms; prereq: none; beginner; 5 min; LO: build a safe search URL. Implement `searchHref(term)` returning `/search?q=...`; preserve spaces and punctuation correctly. **Hint:** use `URLSearchParams`. **Solution:** `function searchHref(term) { return '/search?' + new URLSearchParams({ q: String(term) }); }` **Tests:** `'tea & cake'` produces encoded query data; `''` still produces `q=`. **Explanation:** parameter serialization performs encoding. **Complexity:** O(n) in serialized input length. **Alternative:** a `URL` object. **Common mistake:** concatenating raw text.
2. **QB-CH01-CODE-02** — tags: progressive-enhancement, state; prereq: none; beginner; 6 min; LO: return a visible state label. Implement `pageMessage({ loading, error, count })`, prioritizing error, then loading, empty results, and results. **Solution:** `function pageMessage(s) { if (s.error) return 'Could not load results'; if (s.loading) return 'Loading'; if (s.count === 0) return 'No results'; return `${s.count} results`; }` **Tests:** `count:0` -> empty; `loading:true,count:0` -> loading. **Why:** explicit state precedence avoids accidental falsy fallbacks. **Complexity:** O(1). **Common mistake:** treating zero as missing.
3. **QB-CH01-CODE-03** — tags: URL, browser; prereq: none; intermediate; 6 min; LO: resolve an internal path. Implement `toLocalUrl(path, base)` that returns an absolute URL only if the resolved origin equals `base`’s origin; otherwise return `null`. **Solution:** `function toLocalUrl(path, base) { const root = new URL(base); const result = new URL(path, root); return result.origin === root.origin ? result.href : null; }` **Tests:** `/help` is accepted; `https://other.invalid/` is rejected. **Explanation:** URL parsing and origin comparison beat string-prefix checks. **Complexity:** O(n) parsing. **Common mistake:** allowing `https://site.invalid.attacker/` by prefix.
4. **QB-CH01-CODE-04** — tags: script-loading, design; prereq: none; intermediate; 4 min; LO: choose a load-mode policy. Write `scriptMode({ needsOrder, needsDom })`, returning a recommendation string. **Solution:** `function scriptMode({ needsOrder, needsDom }) { return needsOrder || needsDom ? 'defer-or-module' : 'async-candidate'; }` **Tests:** `{needsOrder:true,needsDom:false}` -> `defer-or-module`; both false -> `async-candidate`. **Explanation:** independent scripts may be async; dependencies or DOM assumptions favor ordered post-parse execution. **Complexity:** O(1). **Alternative:** import an ESM dependency directly. **Common mistake:** interpreting this heuristic as a browser API.
5. **QB-CH01-CODE-05** — tags: HTTP, URL; prereq: none; beginner; 5 min; LO: normalize a display host. Implement `hostLabel(input)` returning a parsed hostname, or `'Invalid address'` on parse failure. **Solution:** `function hostLabel(input) { try { return new URL(input).hostname; } catch { return 'Invalid address'; } }` **Tests:** `'https://example.test/a'` -> `'example.test'`; `'not a URL'` -> fallback. **Explanation:** `URL` exposes the hostname field. **Complexity:** O(n). **Common mistake:** splitting on `/` manually.

#### Debugging questions (3)

1. **QB-CH01-DEBUG-01** — tags: async, dependency; prereq: none; intermediate; 4 min; LO: diagnose nondeterministic script order. **Broken:** `<script async src="init.js"></script><script async src="app.js"></script>`. **Symptom:** `initApp` is sometimes undefined. **Root cause:** `async` does not preserve document order. **Fix:** use `defer` for ordered classics or import the dependency from a module. **Prevention:** encode dependencies, not network timing.
2. **QB-CH01-DEBUG-02** — tags: parser, DOM; prereq: none; beginner; 3 min; LO: repair an early query. **Broken:** a head script immediately calls `document.querySelector('#save').addEventListener(...)`. **Symptom:** null-property error. **Root cause:** node not parsed yet. **Fix:** use a module/deferred script or wait for DOM readiness. **Prevention:** test at cold load, not only with cached assets.
3. **QB-CH01-DEBUG-03** — tags: semantics, keyboard; prereq: none; intermediate; 5 min; LO: repair JS-only navigation. **Broken:** `<span onclick="location='/help'">Help</span>`. **Symptom:** poor keyboard semantics and no link context-menu behavior. **Root cause:** generic text is not a link. **Fix:** `<a href="/help">Help</a>` and enhance via a listener only if needed. **Prevention:** begin with semantic HTML.

#### Comparison/design questions (2)

1. **QB-CH01-DESIGN-01** — tags: defer-vs-async, reliability; prereq: none; intermediate; 5 min; LO: select a script strategy. Choose loading for a DOM-dependent app and an independent analytics beacon. **Answer:** app: module/defer with explicit imports; beacon: async may fit if it truly has no ordering/DOM dependency. **Trade-off:** independent execution can reduce blocking but makes timing nondeterministic.
2. **QB-CH01-DESIGN-02** — tags: progressive-enhancement, forms; prereq: none; advanced; 7 min; LO: design a resilient search. Propose a no-JS baseline and optional enhanced suggestions. **Answer rubric:** GET form, labeled search field, submit button, usable result URL; JS adds debounced suggestions with keyboard/focus behavior and safe text rendering; server remains authoritative. Award transfer credit for preserving native submit and a recovery path.

#### Chapter mini-project

**QB-CH01-PROJECT-01 — Progressive search shell.** Deliver a semantic search page with a native GET form, result heading, and one optional module script. Draw a parser/script timeline; specify behavior with JS disabled, delayed, or blocked. Manual checklist: submit by Enter; open result URL in a new tab; verify script errors do not erase search; check focus order and accessible name. Concepts: DNS/HTTP boundary, HTML semantics, parser timing, modules, progressive enhancement.

### CH02 — Language Foundations, Values, Types & Coercion

#### MCQs (10)

1. **QB-CH02-MCQ-01** — tags: typeof, null; prereq: CH01; beginner; 2 min; LO: interpret `typeof`. What is `typeof null`? A) `'null'` — wrong: no such typeof result. B) `'object'` — **correct:** legacy result retained for compatibility. C) `'undefined'` — wrong: null is a distinct primitive. D) It throws — wrong: typeof null is defined.
2. **QB-CH02-MCQ-02** — tags: truthiness; prereq: CH01; beginner; 2 min; LO: identify falsy values. Which is truthy? A) `''` — wrong: empty string is falsy. B) `0n` — wrong: zero BigInt is falsy. C) `[]` — **correct:** objects are truthy, including empty arrays. D) `NaN` — wrong: NaN is falsy.
3. **QB-CH02-MCQ-03** — tags: equality, NaN; prereq: CH01; intermediate; 3 min; LO: compare equality algorithms. Which expression is true? A) `NaN === NaN` — wrong: strict numeric equality treats NaN as unequal. B) `Object.is(NaN, NaN)` — **correct:** SameValue treats NaN as the same value. C) `+0 === -0` is false — wrong: strict equality considers the zeros equal. D) `{ } === { }` — wrong: distinct object identities.
4. **QB-CH02-MCQ-04** — tags: coercion, plus; prereq: CH01; beginner; 2 min; LO: predict `+`. What is `'5' + 2`? A) `7` — wrong: addition is not chosen after string conversion. B) `'52'` — **correct:** string concatenation. C) `'7'` — wrong: no numeric addition then string wrapping. D) TypeError — wrong: both operands are accepted.
5. **QB-CH02-MCQ-05** — tags: const, identity; prereq: CH01; beginner; 3 min; LO: distinguish binding and object mutation. What does `const` guarantee for an object binding? A) Deep immutability — wrong: nested and own properties can mutate. B) No reassignment of that binding — **correct.** C) No property additions — wrong: use a separate restriction if needed. D) Automatic cloning — wrong: no copy is made.
6. **QB-CH02-MCQ-06** — tags: NaN, Number; prereq: CH01; intermediate; 3 min; LO: detect NaN without coercion. Which check does not coerce its argument? A) `isNaN('x')` — wrong: global `isNaN` converts first. B) `Number.isNaN('x')` — **correct choice for no coercion, but returns false**; the call checks the value as-is. C) `'x' === NaN` — wrong: always false and does not test a numeric NaN value. D) `typeof 'x' === 'NaN'` — wrong: typeof never returns `'NaN'`.
7. **QB-CH02-MCQ-07** — tags: nullish, operators; prereq: CH01; intermediate; 3 min; LO: choose fallback semantics. What does `0 ?? 9` return? A) `9` — wrong: zero is not nullish. B) `0` — **correct.** C) `null` — wrong: left operand is zero. D) SyntaxError — wrong: this expression is valid.
8. **QB-CH02-MCQ-08** — tags: BigInt, operators; prereq: CH01; intermediate; 3 min; LO: know numeric-type boundaries. What happens evaluating `1n + 1`? A) `2n` — wrong: implicit mixing is disallowed. B) `2` — wrong: no automatic conversion. C) A `TypeError` — **correct.** D) `NaN` — wrong: this is a type error, not floating-point arithmetic.
9. **QB-CH02-MCQ-09** — tags: strict-mode; prereq: CH01; intermediate; 3 min; LO: explain strict assignments. In an ES module, what happens to `missingName = 1` if no binding/property is declared? A) Creates a global — wrong: strict mode forbids accidental global assignment. B) Throws `ReferenceError` — **correct.** C) Creates a module export — wrong: assignment does not export. D) Silently ignores it — wrong: not strict-mode behavior.
10. **QB-CH02-MCQ-10** (select TWO) — tags: equality, numeric-edge-cases; prereq: CH01; advanced; 4 min; LO: compare special-number tests. Which TWO are true? A) `Number.isNaN(NaN)` — **correct.** B) `NaN === NaN` — wrong: false. C) `Object.is(NaN, NaN)` — **correct.** D) `Object.is(+0, -0)` — wrong: false.

#### Conceptual questions (5)

1. **QB-CH02-CON-01** — tags: values-types; prereq: CH01; beginner; 3 min; LO: distinguish typed values and bindings. Explain “JavaScript is dynamically typed.” **Model answer:** Bindings can refer to values of different types over time; the values have ECMAScript types, not permanently typed variable slots.
2. **QB-CH02-CON-02** — tags: coercion; prereq: CH01; intermediate; 4 min; LO: distinguish implicit and explicit conversion. Why is explicit `Number(input.value)` useful at a form boundary? **Model answer:** DOM input values are strings; an explicit conversion makes the intended numeric operation visible and supports validation of invalid, empty, or out-of-range input.
3. **QB-CH02-CON-03** — tags: identity, const; prereq: CH01; beginner; 3 min; LO: explain const object semantics. Why can `cart.items.push(x)` work when `cart` is declared `const`? **Model answer:** `const` prevents rebinding the identifier, not mutation of the referenced object.
4. **QB-CH02-CON-04** — tags: equality; prereq: CH01; intermediate; 4 min; LO: contrast equality algorithms. When might `Object.is` differ from `===`? **Model answer:** It treats `NaN` as equal to itself and distinguishes positive from negative zero; strict equality does the opposite for those edge cases.
5. **QB-CH02-CON-05** — tags: missing-data; prereq: CH01; intermediate; 4 min; LO: explain null versus undefined. Give a practical distinction between `null` and `undefined`. **Model answer:** `undefined` commonly means absent/uninitialized; `null` commonly represents an intentional empty value. The convention must be documented at API boundaries.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics**, manual expectation.

1. **QB-CH02-PRED-01** — tags: coercion, operators; prereq: CH01; beginner; 2 min; LO: compare plus and minus. `console.log('8' + 2, '8' - 2)`. **Expected:** `82 6`. **Why:** `+` concatenates after string conversion; `-` performs numeric conversion.
2. **QB-CH02-PRED-02** — tags: truthiness, equality; prereq: CH01; intermediate; 3 min; LO: trace empty arrays. `console.log(Boolean([]), [] == false)`. **Expected:** `true true`. **Why:** array objects are truthy; loose equality converts `false` to 0 and the array to an empty string then number 0.
3. **QB-CH02-PRED-03** — tags: equality; prereq: CH01; intermediate; 2 min; LO: compare zero. `console.log(+0 === -0, Object.is(+0, -0))`. **Expected:** `true false`. **Why:** strict equality equates signed zeros; `Object.is` distinguishes them.
4. **QB-CH02-PRED-04** — tags: nullish, fallback; prereq: CH01; intermediate; 3 min; LO: distinguish `??` and `||`. `console.log(0 || 4, 0 ?? 4, '' || 'x', '' ?? 'x')`. **Expected:** `4 0 x ''`. **Why:** `||` uses truthiness; `??` only treats null/undefined as absent.
5. **QB-CH02-PRED-05** — tags: defaults, undefined; prereq: CH01; intermediate; 3 min; LO: predict default parameters. `function f(x = 7) { return x; } console.log(f(undefined), f(null));`. **Expected:** `7 null`. **Why:** only `undefined` triggers the default.

#### Coding questions (5)

1. **QB-CH02-CODE-01** — tags: parsing, validation; prereq: CH01; beginner; 7 min; LO: parse nonnegative safe whole quantities. Implement `parseQuantity(value)`; accept a nonnegative safe integer number or digit-only string; reject blanks, decimals, negatives, unsafe integers, and other types with `null`. **Hint:** validate the string before converting. **Solution:** `function parseQuantity(v) { if (typeof v === 'number') return Number.isSafeInteger(v) && v >= 0 ? v : null; if (typeof v !== 'string' || !/^\d+$/.test(v.trim())) return null; const n = Number(v.trim()); return Number.isSafeInteger(n) ? n : null; }` **Tests:** `'0'` -> 0; `' 12 '` -> 12; `'1.5'` -> null; `''` -> null. **Explanation:** rejects unwanted syntax before conversion and bounds the result. **Complexity:** O(n). **Alternative:** a schema validator at a larger boundary. **Common mistake:** `parseInt('12px', 10)` accepts a prefix.
2. **QB-CH02-CODE-02** — tags: nullish, defaults; prereq: CH01; beginner; 5 min; LO: apply a missing-value fallback. Implement `labelOr(value, fallback)` using nullish—not truthy—fallback. **Solution:** `const labelOr = (value, fallback) => value ?? fallback;` **Tests:** `labelOr('', 'n/a')` -> `''`; `labelOr(null, 'n/a')` -> `'n/a'`; `labelOr(0, 5)` -> `0`. **Explanation:** preserves defined falsy values. **Complexity:** O(1). **Alternative:** explicit `value === null || value === undefined`. **Common mistake:** using `||` when zero/empty string is valid.
3. **QB-CH02-CODE-03** — tags: money, integer-safety; prereq: CH01; intermediate; 7 min; LO: sum integer cents safely. Implement `sumCents(values)` returning a safe integer total or throwing `RangeError`. **Solution:** `function sumCents(values) { let sum = 0; for (const cents of values) { if (!Number.isSafeInteger(cents)) throw new TypeError('Expected safe integer cents'); sum += cents; if (!Number.isSafeInteger(sum)) throw new RangeError('Total exceeds safe range'); } return sum; }` **Tests:** `[10, 20]` -> 30; `[10, 1.2]` -> TypeError; huge overflow -> RangeError. **Explanation:** validates inputs and accumulated total. **Complexity:** O(n), O(1) extra. **Alternative:** BigInt minor units if range exceeds safe integers. **Common mistake:** summing decimal currency with binary floats.
4. **QB-CH02-CODE-04** — tags: object, own-properties; prereq: CH01; intermediate; 6 min; LO: read own data without inherited lookup. Implement `ownValue(record, key, fallback)` that returns only an own property’s value. **Solution:** `function ownValue(record, key, fallback) { return Object.hasOwn(record, key) ? record[key] : fallback; }` **Tests:** own `toString: 3` -> 3; inherited `toString` -> fallback. **Why:** checks property ownership before retrieval. **Complexity:** spec does not promise a bound. **Alternative:** `Map` for user-controlled arbitrary keys. **Common mistake:** `key in record` also checks the prototype chain.
5. **QB-CH02-CODE-05** — tags: type-guards, validation; prereq: CH01; intermediate; 5 min; LO: recognize finite numeric input. Implement `finiteNumber(value)` returning a finite number unchanged, otherwise `null`. **Solution:** `function finiteNumber(value) { return typeof value === 'number' && Number.isFinite(value) ? value : null; }` **Tests:** `0` -> 0; `Infinity` -> null; `'2'` -> null. **Explanation:** does not coerce strings. **Complexity:** O(1). **Alternative:** explicit parsing at input boundary. **Common mistake:** global `isFinite('2')` coerces.

#### Debugging questions (3)

1. **QB-CH02-DEBUG-01** — tags: truthiness, defaults; prereq: CH01; beginner; 4 min; LO: prevent zero from becoming a fallback. **Broken:** `const price = Number(raw) || 10;` **Symptom:** entered zero becomes 10. **Root cause:** `0` is falsy. **Fix:** validate blank separately, then use the parsed finite value. **Prevention:** choose truthy fallback only when all falsy values mean “missing.”
2. **QB-CH02-DEBUG-02** — tags: string-concatenation; prereq: CH01; beginner; 3 min; LO: fix string arithmetic. **Broken:** `total = input.value + 1`. **Symptom:** `'2'` yields `'21'`. **Root cause:** input is a string and `+` concatenates. **Fix:** parse, validate, then add. **Prevention:** normalize data at boundaries and test zero/blank/invalid cases.
3. **QB-CH02-DEBUG-03** — tags: loose-equality; prereq: CH01; intermediate; 4 min; LO: avoid accidental boolean coercion. **Broken:** `if (discount == false) applyDefault();` **Symptom:** empty strings and zero enter the same branch. **Root cause:** loose equality converts operands. **Fix:** use a documented explicit predicate, such as `discount === 0` or a validated boolean. **Prevention:** define the domain before comparing.

#### Comparison/design questions (2)

1. **QB-CH02-DESIGN-01** — tags: equality, API-design; prereq: CH01; intermediate; 5 min; LO: choose missing-value semantics. Design an API accepting optional `limit`. **Answer:** distinguish omission (`undefined`) from explicit disable/empty semantics (`null` only if documented); validate type/range, and avoid relying on truthiness. **Trade-off:** a stricter schema is more verbose but less ambiguous.
2. **QB-CH02-DESIGN-02** — tags: coercion, boundaries; prereq: CH01; advanced; 6 min; LO: design numeric input handling. Specify acceptance rules for quantity input `'0'`, `''`, `'2.0'`, `'2px'`, `'-1'`. **Answer rubric:** choose integer-vs-decimal policy; convert explicitly; reject blank/invalid syntax; bound range; explain whether zero is valid. Do not use a coercive truthy fallback.

#### Chapter mini-project

**QB-CH02-PROJECT-01 — Checkout input contract.** Define and implement quantity/price parsing for form strings. Include a rule table, pure validators, empty/zero/overflow cases, and safe error messages. Manual checklist: `0` remains distinct from missing; malformed strings are rejected; no floating-point currency is used. Concepts: primitives, coercion, equality, truthiness, safe integers, errors.

### CH03 — Functions, Composition & Higher-Order Abstraction

#### MCQs (10)

1. **QB-CH03-MCQ-01** — tags: declarations, hoisting; prereq: CH02; beginner; 2 min; LO: identify function-declaration behavior. Which can normally be called before its textual declaration in the same scope? A) `const f = function(){}` — wrong: binding is in TDZ until initialized. B) `function f(){}` — **correct:** function declarations are initialized during scope setup. C) `const f = () => {}` — wrong: const binding is not initialized before declaration. D) Every function expression — wrong: expression evaluation creates the function value.
2. **QB-CH03-MCQ-02** — tags: arrows, this; prereq: CH02; intermediate; 3 min; LO: choose arrow semantics. Which is a defining arrow-function distinction? A) It has its own dynamic `this` — wrong: it captures lexical `this`. B) It has no own `this` binding — **correct.** C) It is always asynchronous — wrong: async requires `async`. D) It is always constructible with `new` — wrong: arrows are not constructors.
3. **QB-CH03-MCQ-03** — tags: defaults; prereq: CH02; beginner; 2 min; LO: apply parameter defaults. When does `function f(x = 4)` use 4? A) For `null` — wrong: null is passed through. B) For `undefined` or omitted argument — **correct.** C) For every falsy value — wrong: 0, false, and empty string remain. D) Only when caller passes no arguments — wrong: explicit undefined also triggers.
4. **QB-CH03-MCQ-04** — tags: rest, parameters; prereq: CH02; beginner; 2 min; LO: identify rest parameter form. What does `function f(first, ...rest)` do? A) Copies the function body — wrong: rest is a parameter feature. B) Collects remaining arguments in an array — **correct.** C) Spreads an array into arguments — wrong: that is spread at a call site. D) Makes `first` optional — wrong: it is an ordinary parameter.
5. **QB-CH03-MCQ-05** — tags: callbacks; prereq: CH02; beginner; 3 min; LO: define a callback. A callback is best described as: A) Any function that returns a number — wrong: return type is irrelevant. B) A function passed to another function for later/invoked behavior — **correct.** C) A function that always runs asynchronously — wrong: callbacks can run synchronously. D) A browser-only function — wrong: callbacks are a general pattern.
6. **QB-CH03-MCQ-06** — tags: pure-functions; prereq: CH02; intermediate; 3 min; LO: identify purity. Which function is closest to pure? A) `function f(x){ console.log(x); return x+1; }` — wrong: it has an observable side effect. B) `function f(x){ return x+1; }` — **correct:** same input gives same result without external mutation. C) `function f(){ return Math.random(); }` — wrong: result varies. D) `function f(){ return state.count++; }` — wrong: reads and mutates external state.
7. **QB-CH03-MCQ-07** — tags: composition; prereq: CH02; intermediate; 3 min; LO: understand composition order. For `compose(f, g)(x)`, which is conventional? A) `f(g(x))` — **correct.** B) `g(f(x))` — wrong: that is reverse order / pipe-like convention. C) `f(x) + g(x)` — wrong: composition nests results. D) `f(g)` — wrong: x is the input.
8. **QB-CH03-MCQ-08** — tags: higher-order-functions; prereq: CH02; intermediate; 3 min; LO: recognize HOFs. Which is a higher-order function? A) `const total = 3;` — wrong: no function is consumed/returned. B) `function apply(fn, x){ return fn(x); }` — **correct:** accepts a function. C) `function square(x){ return x*x; }` — wrong: ordinary function, not necessarily higher-order. D) `x => x + 1` — wrong: it does not consume or return a function.
9. **QB-CH03-MCQ-09** — tags: async-callbacks, promises; prereq: CH02; intermediate; 3 min; LO: understand callbacks. If an array’s `forEach` receives an `async` callback, what does `forEach` do with each returned Promise? A) Awaits all of them — wrong: it ignores callback return values. B) Returns a Promise for all callbacks — wrong: `forEach` returns undefined. C) Calls callbacks and ignores their returned Promises — **correct.** D) Runs callbacks in parallel threads — wrong: async is not thread creation.
10. **QB-CH03-MCQ-10** (select TWO) — tags: recursion, base-case; prereq: CH02; intermediate; 3 min; LO: identify safe recursion. Which TWO properties help a recursive function terminate safely? A) A base case — **correct.** B) A recursive step that moves toward the base case — **correct.** C) A global variable changed by unrelated code — wrong: not a reliable termination condition. D) Calling itself twice at every level — wrong: increases work and does not ensure termination.

#### Conceptual questions (5)

1. **QB-CH03-CON-01** — tags: first-class-functions; prereq: CH02; beginner; 3 min; LO: explain function values. What does it mean that functions are first-class values? **Model answer:** They can be stored, passed as arguments, returned, and used like other values, subject to ordinary language rules.
2. **QB-CH03-CON-02** — tags: purity, testing; prereq: CH02; intermediate; 4 min; LO: explain pure function value. Why are pure transformations easier to test? **Model answer:** Their output depends only on explicit inputs, so tests need fewer hidden setup conditions and are deterministic for the same values.
3. **QB-CH03-CON-03** — tags: composition; prereq: CH02; intermediate; 4 min; LO: explain function composition. Describe `compose(f, g)(x)` and one requirement for safe composition. **Model answer:** It computes `f(g(x))`; the output type/shape of `g` must be suitable as input to `f`.
4. **QB-CH03-CON-04** — tags: rest-spread; prereq: CH02; beginner; 3 min; LO: distinguish syntax roles. Contrast rest parameters and spread syntax. **Model answer:** Rest collects remaining call arguments into an array in a parameter list; spread expands an iterable/object at an expression site.
5. **QB-CH03-CON-05** — tags: async, callbacks; prereq: CH02; intermediate; 4 min; LO: explain async iteration pitfall. Why is `forEach(async ...)` usually a poor way to await a sequence? **Model answer:** `forEach` does not await callback Promises; use `for...of` with `await` for sequential work or `Promise.all(map(...))` for independent parallel work.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics**, manual expectation.

1. **QB-CH03-PRED-01** — tags: default-parameters; prereq: CH02; beginner; 2 min; LO: predict undefined vs null. `const f = (x = 5) => x; console.log(f(), f(undefined), f(null));`. **Expected:** `5 5 null`. **Why:** default applies to missing/undefined only.
2. **QB-CH03-PRED-02** — tags: closures, function-factory; prereq: CH02; intermediate; 3 min; LO: trace returned function. `function addTo(n){ return x => x+n; } const add3=addTo(3); console.log(add3(4));`. **Expected:** `7`. **Why:** returned arrow uses its captured lexical environment.
3. **QB-CH03-PRED-03** — tags: callback-order; prereq: CH02; beginner; 2 min; LO: identify synchronous callback. `['a','b'].forEach(x => console.log(x)); console.log('done');`. **Expected:** `a`, `b`, `done`. **Why:** `forEach` invokes the callback synchronously in index order for present elements.
4. **QB-CH03-PRED-04** — tags: composition; prereq: CH02; intermediate; 3 min; LO: trace composition. `const compose=(f,g)=>x=>f(g(x)); console.log(compose(x=>x+1,x=>x*2)(3));`. **Expected:** `7`. **Why:** inner `g` produces 6, then `f` produces 7.
5. **QB-CH03-PRED-05** — tags: rest, spread; prereq: CH02; beginner; 3 min; LO: predict argument collection. `function count(...xs){ return xs.length; } console.log(count(2,4,6));`. **Expected:** `3`. **Why:** rest collects three arguments into an array.

#### Coding questions (5)

1. **QB-CH03-CODE-01** — tags: composition; prereq: CH02; intermediate; 7 min; LO: implement right-to-left composition. Implement `compose(...fns)`; composing zero functions returns identity. **Hint:** reduce from right to left. **Solution:** `const compose = (...fns) => x => fns.reduceRight((value, fn) => fn(value), x);` **Tests:** `compose(x=>x+1,x=>x*2)(3)` -> 7; `compose()(8)` -> 8. **Explanation:** each function receives the previous result. **Complexity:** O(k) calls, O(k) stored functions. **Alternative:** loop from last index. **Common mistake:** using left-to-right order unintentionally.
2. **QB-CH03-CODE-02** — tags: callbacks, transformation; prereq: CH02; beginner; 7 min; LO: create a validated mapper. Implement `mapValues(items, fn)` returning a new array and rejecting non-array/non-function inputs. **Solution:** `function mapValues(items, fn) { if (!Array.isArray(items) || typeof fn !== 'function') throw new TypeError('Expected array and function'); const out=new Array(items.length); for (let i=0;i<items.length;i++) if (i in items) out[i]=fn(items[i], i); return out; }` **Tests:** `[2,3]` with `x=>x*2` -> `[4,6]`; holes remain holes. **Why:** preserves sparse-array positions similarly to `map`. **Complexity:** O(n). **Alternative:** built-in `.map`. **Common mistake:** push-based loop changes holes.
3. **QB-CH03-CODE-03** — tags: once, closure; prereq: CH02; intermediate; 7 min; LO: implement at-most-once invocation. Implement `once(fn)` preserving caller `this`/arguments; if the first call throws, rethrow that same error on later calls rather than invoking again. **Solution:** `function once(fn){ let state=0,value,error; return function(...args){ if(state===0){ state=1; try{ value=fn.apply(this,args); state=2; }catch(e){ error=e; state=3; } } if(state===3) throw error; return value; }; }` **Tests:** successful counter is invoked once and returns cached value; first thrown value is rethrown and function is not called again. **Explanation:** closure stores invocation state, result, or thrown value. **Complexity:** O(1) wrapper state plus wrapped call. **Alternative:** reject later calls. **Common mistake:** marking `called` only after successful return, which permits a second invocation after a throw.
4. **QB-CH03-CODE-04** — tags: currying, partial-application; prereq: CH02; intermediate; 6 min; LO: build a small partial application. Implement `withTax(rate)` returning a function that computes a numeric amount after validating finite inputs. **Solution:** `const withTax = rate => amount => { if (!Number.isFinite(rate) || !Number.isFinite(amount)) throw new TypeError('Expected finite numbers'); return amount * (1 + rate); };` **Tests:** `Math.abs(withTax(0.1)(100)-110)<1e-12` is true (Node.js v22.22.3 returns `110.00000000000001`, not exactly `110`); `withTax(NaN)(5)` throws. **Explanation:** first call captures `rate`; second supplies `amount`. **Complexity:** O(1). **Alternative:** ordinary two-argument function. **Common mistake:** rounding currency without a defined policy.
5. **QB-CH03-CODE-05** — tags: recursion, validation; prereq: CH02; intermediate; 7 min; LO: implement bounded recursive sum. Implement `sumTo(n)` for integers from 0 through 1000; reject other values. **Solution:** `function sumTo(n) { if (!Number.isSafeInteger(n) || n < 0 || n > 1000) throw new RangeError('Expected integer from 0 to 1000'); if (n === 0) return 0; return n + sumTo(n - 1); }` **Tests:** `sumTo(4)` -> 10; `sumTo(0)` -> 0; `sumTo(1001)` throws. **Explanation:** `n===0` is the base; `n-1` approaches it. The bound keeps this recursive teaching example within a modest stack and exact integer range. **Complexity:** O(n) time/stack; iterative arithmetic avoids deep stack. **Alternative:** `n*(n+1)/2` with overflow-aware checks. **Common mistake:** missing base case.

#### Debugging questions (3)

1. **QB-CH03-DEBUG-01** — tags: callback, this; prereq: CH02; intermediate; 4 min; LO: preserve method receiver. **Broken:** `button.addEventListener('click', account.deposit);` **Symptom:** method receives an unexpected `this`. **Root cause:** passing a method reference does not bind its owner. **Fix:** `button.addEventListener('click', amount => account.deposit(amount))` or bind once. **Prevention:** choose the intended receiver explicitly.
2. **QB-CH03-DEBUG-02** — tags: async, forEach; prereq: CH02; intermediate; 4 min; LO: await collection work. **Broken:** `items.forEach(async x => await save(x)); console.log('done');` **Symptom:** “done” prints before saves finish. **Root cause:** `forEach` ignores returned Promises. **Fix:** `await Promise.all(items.map(save))` for independent saves, or `for...of` with `await` for sequential saves. **Prevention:** state concurrency intent.
3. **QB-CH03-DEBUG-03** — tags: recursion; prereq: CH02; beginner; 3 min; LO: find nontermination. **Broken:** `function descend(n){ return n + descend(n); }` **Symptom:** stack overflow. **Root cause:** no base case and no progress. **Fix:** `if (n===0) return 0; return n + descend(n-1);` after validating domain. **Prevention:** prove termination before implementation.

#### Comparison/design questions (2)

1. **QB-CH03-DESIGN-01** — tags: map-forEach-loop; prereq: CH02; intermediate; 5 min; LO: select iteration construct. Choose between `map`, `forEach`, and `for...of` for a transform, a side effect, and early exit. **Answer:** `map` for a new transformed array; `forEach` for simple synchronous side effects when no early exit is needed; `for...of` when `break`, `continue`, or sequential `await` matters. **Trade-off:** explicit loops are sometimes clearer and avoid intermediate arrays.
2. **QB-CH03-DESIGN-02** — tags: pure-functions, architecture; prereq: CH02; advanced; 7 min; LO: separate calculation and I/O. Design a price calculator used by a UI and server. **Answer rubric:** pure validated calculation receives explicit inputs; UI and server adapt data separately; server remains authoritative; specify rounding/currency policy; add boundary tests. **Alternative:** dependency injection for tax rules. **Failure to avoid:** reading DOM/global state inside the calculator.

#### Chapter mini-project

**QB-CH03-PROJECT-01 — Product transformation pipeline.** Build a pure pipeline for filtering available products, applying a tax rule, sorting without mutating source data, and producing a summary. Deliver a type contract, empty-list case, deterministic examples, and a manual test table. Manual checks: input remains unchanged, empty and invalid records are handled, and output order/totals match the stated rules. Concepts: callbacks, `map`/`filter`, composition, purity, validation, edge cases.

### CH04 — Scope, Execution Contexts, Closures & `this`

#### MCQs (10)

1. **QB-CH04-MCQ-01** — tags: lexical-scope; prereq: CH03; beginner; 2 min; LO: resolve lexical lookup. Where does an identifier’s scope come from in ordinary lexical JavaScript? A) The caller’s current object — wrong: that is not lexical name resolution. B) The source-code nesting structure — **correct.** C) The most recent timer callback — wrong: scheduling does not redefine scope. D) The global object only — wrong: nested lexical environments exist.
2. **QB-CH04-MCQ-02** — tags: TDZ, let; prereq: CH03; intermediate; 3 min; LO: explain early `let` access. What happens when a block accesses `let x` before its declaration executes? A) Reads `undefined` — wrong: that describes initialized `var` in many cases. B) Throws `ReferenceError` — **correct:** the binding exists but is uninitialized in the TDZ. C) Creates a global — wrong: block lexical declarations do not. D) Uses an outer `x` — wrong: the inner binding shadows it and is uninitialized.
3. **QB-CH04-MCQ-03** — tags: var, scope; prereq: CH03; beginner; 2 min; LO: distinguish `var` scope. `var` is scoped to: A) The nearest block — wrong: `let`/`const` are block-scoped. B) The containing function or global script environment — **correct.** C) The nearest loop iteration — wrong: not for `var`. D) The module import graph — wrong: module scope does not make it block-scoped.
4. **QB-CH04-MCQ-04** — tags: closures, live-binding; prereq: CH03; intermediate; 3 min; LO: model closure state. A closure generally retains access to: A) A frozen copy of every outer value — wrong: captured bindings can change. B) Lexically enclosing bindings needed by the function — **correct.** C) Only global variables — wrong: local outer bindings can be retained. D) The entire call stack forever — wrong: a closure is not a preserved stack snapshot.
5. **QB-CH04-MCQ-05** — tags: this, call-site; prereq: CH03; intermediate; 3 min; LO: determine method receiver. For `obj.method()`, what normally determines `this` in a non-arrow method? A) The name where the function was first written — wrong: ordinary function `this` is call-dependent. B) The call form; here the base object is `obj` — **correct.** C) The nearest lexical variable — wrong: ordinary functions do not capture `this`. D) The return value — wrong: unrelated.
6. **QB-CH04-MCQ-06** — tags: bind, this; prereq: CH03; intermediate; 3 min; LO: understand binding. What does `fn.bind(obj)` return? A) The result of immediately calling `fn` — wrong: bind does not invoke it. B) A new function with a bound `this` value — **correct.** C) A deep copy of `obj` — wrong: no copy. D) A function that always runs asynchronously — wrong: bound invocation remains synchronous unless its body schedules work.
7. **QB-CH04-MCQ-07** — tags: arrow, this; prereq: CH03; intermediate; 3 min; LO: compare arrow receivers. What does an arrow function do with `this`? A) Creates its own dynamic `this` — wrong: it has no own `this` binding. B) Uses lexical `this` from its surrounding context — **correct.** C) Always sets `this` to `globalThis` — wrong: module context may be undefined. D) Uses `this` from the most recent call to `.bind` — wrong: bind cannot replace an arrow’s lexical `this`.
8. **QB-CH04-MCQ-08** — tags: strict-mode, this; prereq: CH03; intermediate; 3 min; LO: predict plain-call receiver. In a strict-mode plain function call `f()`, what is `this` inside ordinary `f`? A) `globalThis` — wrong: that is sloppy-mode substitution. B) `undefined` — **correct.** C) The function object — wrong: not a method call. D) The caller’s lexical environment — wrong: lexical scope and `this` are distinct.
9. **QB-CH04-MCQ-09** — tags: call-apply-bind; prereq: CH03; beginner; 2 min; LO: distinguish invocation helpers. Which statement is correct? A) `call` invokes now with listed arguments — **correct.** B) `apply` returns a bound function for later — wrong: it invokes now. C) `bind` invokes now — wrong: it returns a function. D) All three clone the receiver — wrong: they set/capture call behavior, not cloning.
10. **QB-CH04-MCQ-10** (select TWO) — tags: loop-closures; prereq: CH03; intermediate; 4 min; LO: explain per-iteration bindings. Which TWO are true? A) `let` in a `for` loop can create per-iteration bindings — **correct.** B) `var` is block-scoped — wrong. C) Closures can observe a shared `var` loop binding after the loop — **correct.** D) Closures copy the binding’s current value automatically — wrong: not the general model.

#### Conceptual questions (5)

1. **QB-CH04-CON-01** — tags: scope, lookup; prereq: CH03; beginner; 3 min; LO: explain lexical environment. What is lexical scope? **Model answer:** Identifier lookup follows the nested source-code environments in which code is defined, not whichever function happened to call it.
2. **QB-CH04-CON-02** — tags: TDZ; prereq: CH03; intermediate; 4 min; LO: distinguish TDZ from absence. Why is “`let` is not hoisted” an incomplete explanation? **Model answer:** The binding is created for its scope but remains uninitialized until its declaration executes; accessing it in that interval throws.
3. **QB-CH04-CON-03** — tags: closures; prereq: CH03; intermediate; 4 min; LO: explain closure lifetime. Why can a returned function still read a local counter after its creator returns? **Model answer:** The function retains access to the lexical environment containing that binding; the environment remains reachable.
4. **QB-CH04-CON-04** — tags: this, call-site; prereq: CH03; intermediate; 4 min; LO: separate `this` from lexical scope. Why can moving `const m = obj.method; m()` change the result? **Model answer:** The property-call receiver was removed; ordinary `this` depends on the call form, not the function’s storage location.
5. **QB-CH04-CON-05** — tags: memory, closure; prereq: CH03; advanced; 5 min; LO: identify closure retention risk. Give a situation where a closure can keep more data alive than intended. **Model answer:** A long-lived listener/callback can retain an enclosing object graph; remove listeners or narrow retained references when the view is disposed.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics**, manual expectation.

1. **QB-CH04-PRED-01** — tags: block-scope, var; prereq: CH03; beginner; 2 min; LO: predict block `var`. `if (true) { var x=2; } console.log(x);`. **Expected:** `2`. **Why:** `var` is not block-scoped.
2. **QB-CH04-PRED-02** — tags: TDZ; prereq: CH03; intermediate; 3 min; LO: predict uninitialized access. `{ console.log(typeof item); let item=1; }`. **Expected:** `ReferenceError`. **Why:** `typeof` does not bypass TDZ for a lexical binding in scope.
3. **QB-CH04-PRED-03** — tags: closure, mutable-binding; prereq: CH03; intermediate; 3 min; LO: trace live closure access. `let n=1; const read=()=>n; n=4; console.log(read());`. **Expected:** `4`. **Why:** the closure reads the binding’s current value.
4. **QB-CH04-PRED-04** — tags: this, method; prereq: CH03; intermediate; 3 min; LO: predict receiver. `const box={n:6, read(){return this.n;}}; console.log(box.read());`. **Expected:** `6`. **Why:** the call is a property reference with `box` as receiver.
5. **QB-CH04-PRED-05** — tags: this, bind; prereq: CH03; intermediate; 4 min; LO: trace bound function. `function f(){return this.x;} const g=f.bind({x:9}); console.log(g.call({x:2}));`. **Expected:** `9`. **Why:** a bound `this` is not replaced by later `call`/`apply` on an ordinary bound function.

#### Coding questions (5)

1. **QB-CH04-CODE-01** — tags: closure, private-state; prereq: CH03; beginner; 6 min; LO: implement a counter closure. Return `increment`, `read`, and `reset` operations over private state. **Solution:** `function makeCounter(start=0) { let n=start; return { increment(){ return ++n; }, read(){ return n; }, reset(value=0){ n=value; } }; }` **Tests:** start 2 -> increment 3; reset 0 -> read 0. **Explanation:** returned methods share one lexical binding. **Complexity:** O(1) per operation. **Alternative:** private class field. **Common mistake:** returning `n` once rather than a reader function.
2. **QB-CH04-CODE-02** — tags: closures, factory; prereq: CH03; beginner; 5 min; LO: create independent counters. Implement `makeId(prefix)` returning successive strings like `task-1`, `task-2`. **Solution:** `function makeId(prefix) { let next=1; return () => `${prefix}-${next++}`; }` **Tests:** `makeId('task')()` twice -> task-1, task-2; separate factory begins at task-1. **Why:** each call creates a distinct environment. **Complexity:** O(1). **Alternative:** an injected counter service. **Common mistake:** placing the counter outside the factory.
3. **QB-CH04-CODE-03** — tags: var-let, closures; prereq: CH03; intermediate; 5 min; LO: capture loop values intentionally. Implement `makeReaders()` returning three functions that read 0, 1, and 2. **Solution:** `function makeReaders() { const readers=[]; for (let i=0;i<3;i++) readers.push(() => i); return readers; }` **Tests:** map each reader -> `[0,1,2]`. **Explanation:** loop `let` creates per-iteration bindings. **Complexity:** O(n) storage. **Alternative:** factory call capturing an argument. **Common mistake:** replacing `let` with `var` and expecting the same result.
4. **QB-CH04-CODE-04** — tags: method-binding; prereq: CH03; intermediate; 6 min; LO: preserve method receiver for callback. Implement `methodCallback(object, methodName)` returning a function that invokes the method with its object as `this`. **Solution:** `function methodCallback(object, name) { const method=object[name]; if (typeof method !== 'function') throw new TypeError('Expected method'); return function(...args) { return method.apply(object,args); }; }` **Tests:** `{x:3, get(){return this.x}}` -> callback returns 3. **Explanation:** wrapper restores the receiver. **Complexity:** O(1) wrapper plus call. **Alternative:** `object[name].bind(object)`. **Common mistake:** extracting the method and calling it bare.
5. **QB-CH04-CODE-05** — tags: closure, defensive-copy; prereq: CH03; intermediate; 8 min; LO: expose private history safely. Implement a ledger with `deposit(cents)` and `history()` returning a copy; reject nonpositive/non-safe amounts. **Solution:** `function createLedger(){ const entries=[]; return { deposit(cents){ if(!Number.isSafeInteger(cents)||cents<=0) throw new RangeError('Invalid cents'); entries.push(cents); }, history(){ return entries.slice(); } }; }` **Tests:** deposit 10 then mutate returned history; later history remains `[10]`. **Explanation:** closure hides the original array and returns a shallow copy. **Complexity:** deposit O(1) amortized expectation; copy O(n). **Alternative:** immutable persistent structure. **Common mistake:** return `entries` directly.

#### Debugging questions (3)

1. **QB-CH04-DEBUG-01** — tags: TDZ, scope; prereq: CH03; intermediate; 4 min; LO: diagnose shadowing. **Broken:** `{ console.log(status); let status='ready'; }` with outer `status` also defined. **Symptom:** `ReferenceError` instead of outer value. **Root cause:** inner lexical binding shadows throughout its scope and is still in TDZ. **Fix:** rename/restructure or move access after initialization. **Prevention:** inspect shadowed declarations and scope boundaries.
2. **QB-CH04-DEBUG-02** — tags: loop-closure; prereq: CH03; beginner; 4 min; LO: repair shared capture. **Broken:** `for (var i=0;i<3;i++) callbacks.push(()=>i);` **Symptom:** all callbacks later return 3. **Root cause:** closures share one function-scoped binding. **Fix:** use `let i` or a factory parameter. **Prevention:** draw binding identity, not just values.
3. **QB-CH04-DEBUG-03** — tags: this, callbacks; prereq: CH03; intermediate; 4 min; LO: repair detached method. **Broken:** `const save = formController.save; button.addEventListener('click', save);` **Symptom:** `this` is undefined or incorrect in strict code. **Root cause:** method receiver lost. **Fix:** bind once or use a wrapper calling `formController.save()`. **Prevention:** test callbacks through the actual invocation site.

#### Comparison/design questions (2)

1. **QB-CH04-DESIGN-01** — tags: closure-vs-private-field; prereq: CH03; advanced; 6 min; LO: select encapsulation. Compare closure-private state with a class `#field`. **Answer:** closure hides variables in function scope and works for small factories; private fields support class instances and class-oriented APIs. Both have trade-offs; neither makes returned mutable objects automatically immutable.
2. **QB-CH04-DESIGN-02** — tags: this, callbacks; prereq: CH03; advanced; 6 min; LO: choose callback binding. Design event wiring for an object method that needs object state. **Answer rubric:** use bound method or wrapper; explain receiver; include listener cleanup; consider an arrow class field only with memory/identity implications documented. Do not assume `addEventListener` binds the object.

#### Chapter mini-project

**QB-CH04-PROJECT-01 — Private cart ledger.** Implement a factory or class that keeps integer-cent entries private, exposes safe operations, and returns defensive history snapshots. Draw a scope/environment diagram for two independent instances. Manual checks: state isolation, invalid deposits, returned-array mutation, and listener cleanup if attached to UI. Concepts: lexical environment, closures, `this`, binding, mutation control.

### CH05 — Data Structures, Collections, Unicode & Precision

#### MCQs (10)

1. **QB-CH05-MCQ-01** — tags: Unicode, UTF-16; prereq: CH02; beginner; 2 min; LO: interpret string length. What is `'🚀'.length`? A) 1 grapheme — wrong: length counts code units. B) 2 — **correct:** the character is represented by a surrogate pair. C) 4 bytes — wrong: string length is not byte length. D) 0 — wrong.
2. **QB-CH05-MCQ-02** — tags: Unicode, code-points; prereq: CH02; intermediate; 3 min; LO: distinguish iteration units. What does `[...'🚀'].length` return? A) 2 code points — wrong: spread over a string iterates code points. B) 1 — **correct.** C) 4 UTF-8 bytes — wrong: encoding byte length is different. D) Number of grapheme clusters in all locales — wrong: code points are not always grapheme clusters.
3. **QB-CH05-MCQ-03** — tags: sort, arrays; prereq: CH02; beginner; 3 min; LO: predict default sort. What does `[10, 2, 1].sort()` do by default? A) Numeric ascending `[1,2,10]` — wrong: no numeric comparator is supplied. B) Lexicographic string-like order `[1,10,2]` — **correct.** C) Leaves the array unchanged — wrong. D) Throws because numbers cannot sort — wrong.
4. **QB-CH05-MCQ-04** — tags: floating-point; prereq: CH02; beginner; 2 min; LO: explain decimal representation. Why can `0.1 + 0.2 !== 0.3`? A) JavaScript rounds every operation to an integer — wrong. B) Binary floating-point cannot represent many decimal fractions exactly — **correct.** C) `+` concatenates numbers — wrong. D) `0.3` is a string — wrong.
5. **QB-CH05-MCQ-05** — tags: Map, identity; prereq: CH02; intermediate; 3 min; LO: understand object keys. In a `Map`, are two separately created `{id:1}` objects the same key? A) Yes, because their fields match — wrong: objects compare by identity. B) No — **correct:** each object is a different identity. C) Only if frozen — wrong: freezing does not merge identities. D) Map converts all keys to strings — wrong.
6. **QB-CH05-MCQ-06** — tags: Set, equality; prereq: CH02; intermediate; 3 min; LO: explain duplicate values. Which equality behavior does `Set` use for value uniqueness? A) `SameValueZero` — **correct:** treats NaN as equal to NaN and signed zeros as equal. B) JSON stringification — wrong. C) Deep structural equality for objects — wrong. D) `Object.is` exactly — wrong: signed-zero behavior differs.
7. **QB-CH05-MCQ-07** — tags: BigInt, number; prereq: CH02; intermediate; 3 min; LO: choose exact integer representation. Which operation is valid without explicit conversion? A) `1n + 1` — wrong: mixed BigInt/Number arithmetic throws. B) `1n + 1n` — **correct:** same numeric type. C) `1n / 2` — wrong: mixed arithmetic. D) `Math.max(1n, 2n)` — wrong: Math functions generally expect Number, not BigInt.
8. **QB-CH05-MCQ-08** — tags: copying, arrays; prereq: CH02; intermediate; 3 min; LO: distinguish mutating and copying sort. Which method returns a sorted copy when available? A) `.sort()` — wrong: mutates the array. B) `.toSorted()` — **correct:** copying counterpart. C) `.reverse()` — wrong: mutates order. D) `.splice()` — wrong: mutates and removes/replaces.
9. **QB-CH05-MCQ-09** — tags: typed-arrays, binary; prereq: CH02; intermediate; 3 min; LO: distinguish views and buffers. What does a typed array represent? A) A view over binary data with a specific numeric element type — **correct.** B) A normal sparse array of arbitrary objects — wrong. C) A Unicode grapheme list — wrong. D) A JSON parser — wrong.
10. **QB-CH05-MCQ-10** (select TWO) — tags: JSON, BigInt; prereq: CH02; advanced; 4 min; LO: recognize JSON boundaries. Which TWO are safe statements about `JSON` and BigInt? A) Ordinary `JSON.stringify(1n)` throws unless a custom strategy is provided — **correct.** B) Standard JSON number syntax automatically preserves every large integer as BigInt — wrong. C) A decimal string can be used as an interchange representation if the schema says so — **correct.** D) JSON object keys may be arbitrary object identities — wrong: JSON keys are strings.

#### Conceptual questions (5)

1. **QB-CH05-CON-01** — tags: Unicode, strings; prereq: CH02; intermediate; 4 min; LO: distinguish text units. Explain the difference among UTF-16 code units, Unicode code points, and grapheme clusters. **Model answer:** Code units are JavaScript string indexing units; code points are Unicode scalar/code-point values; grapheme clusters approximate user-perceived characters and can contain multiple code points.
2. **QB-CH05-CON-02** — tags: numeric-precision, money; prereq: CH02; intermediate; 4 min; LO: select currency representation. Why store money as integer minor units or a decimal-aware representation? **Model answer:** Binary floating-point approximates many decimal fractions; integer minor units avoid common representation error within a defined safe range, while business rounding rules still need specification.
3. **QB-CH05-CON-03** — tags: Map-vs-object; prereq: CH02; beginner; 3 min; LO: choose a collection. When might `Map` be clearer than `{}`? **Model answer:** For dynamic arbitrary keys, object-identity keys, frequent add/delete operations, or when explicit key iteration/order semantics are desired.
4. **QB-CH05-CON-04** — tags: typed-arrays, buffers; prereq: CH02; intermediate; 4 min; LO: distinguish buffer and view. What is the relationship between `ArrayBuffer` and `Uint8Array`? **Model answer:** The buffer owns raw bytes; the typed array is a view that interprets a region as unsigned 8-bit elements.
5. **QB-CH05-CON-05** — tags: Intl, locale; prereq: CH02; intermediate; 4 min; LO: separate data and presentation. Why should a number be stored independently from its localized display string? **Model answer:** Locale-specific separators/order are presentation; storing numeric data preserves computation and allows formatting for the chosen locale.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics**, manual expectation.

1. **QB-CH05-PRED-01** — tags: Unicode; prereq: CH02; beginner; 2 min; LO: count code units and code points. `console.log('🚀'.length, [...'🚀'].length);`. **Expected:** `2 1`. **Why:** UTF-16 units versus string iterator code points.
2. **QB-CH05-PRED-02** — tags: sort, comparator; prereq: CH02; beginner; 2 min; LO: compare sort modes. `console.log([10,2,1].sort().join(','), [10,2,1].sort((a,b)=>a-b).join(','));`. **Expected:** `1,10,2 1,2,10`. **Why:** default string-like comparison versus numeric comparator.
3. **QB-CH05-PRED-03** — tags: Set, NaN; prereq: CH02; intermediate; 2 min; LO: predict uniqueness. `console.log(new Set([NaN,NaN,+0,-0]).size);`. **Expected:** `2`. **Why:** duplicate NaNs coalesce and signed zeros coalesce.
4. **QB-CH05-PRED-04** — tags: identity, Map; prereq: CH02; intermediate; 3 min; LO: predict object-key identity. `const m=new Map(); m.set({x:1},'a'); console.log(m.get({x:1}));`. **Expected:** `undefined`. **Why:** lookup object is a different identity.
5. **QB-CH05-PRED-05** — tags: floating-point; prereq: CH02; beginner; 2 min; LO: predict decimal arithmetic. `console.log(0.1 + 0.2 === 0.3);`. **Expected:** `false`. **Why:** result is represented approximately, commonly as `0.30000000000000004`.

#### Coding questions (5)

1. **QB-CH05-CODE-01** — tags: arrays, immutability; prereq: CH02; beginner; 6 min; LO: sort numbers without mutating input. Implement `sortedNumbers(values)`. **Solution:** `function sortedNumbers(values) { return [...values].sort((a,b)=>a-b); }` **Tests:** `[10,2]` -> `[2,10]`; original stays `[10,2]`. **Explanation:** copy then numeric comparator. **Complexity:** sorting implementation-dependent; do not promise a specific Big-O as language guarantee. **Alternative:** `toSorted((a,b)=>a-b)` if target supports it. **Common mistake:** calling bare `.sort()`.
2. **QB-CH05-CODE-02** — tags: frequency-map, collection; prereq: CH02; intermediate; 7 min; LO: count values. Implement `frequencies(items)` returning a `Map` of item to count. **Solution:** `function frequencies(items) { const counts=new Map(); for (const item of items) counts.set(item,(counts.get(item) ?? 0)+1); return counts; }` **Tests:** `['a','b','a']` -> `a:2,b:1`; object keys use identity. **Explanation:** each Map key retains value identity. **Complexity:** expected practical linear traversal, but ECMA-262 does not promise a specific bound. **Alternative:** plain object for validated string keys. **Common mistake:** using `{}` with arbitrary user keys.
3. **QB-CH05-CODE-03** — tags: Unicode, code-points; prereq: CH02; intermediate; 6 min; LO: reverse by code point. Implement `reverseCodePoints(text)`. **Solution:** `const reverseCodePoints = text => [...text].reverse().join('');` **Tests:** `'A🚀'` -> `'🚀A'`. **Explanation:** spread iterates code points, not grapheme clusters. **Complexity:** O(n) space/time in code points. **Alternative:** `Intl.Segmenter` for grapheme-aware segmentation where supported. **Common mistake:** claiming this preserves all emoji sequences.
4. **QB-CH05-CODE-04** — tags: integer-currency; prereq: CH02; intermediate; 7 min; LO: compute line total. Implement `lineCents(unitCents, quantity)` requiring safe integer inputs and nonnegative quantity; throw on unsafe result. **Solution:** `function lineCents(unitCents,q) { if(!Number.isSafeInteger(unitCents)||unitCents<0||!Number.isSafeInteger(q)||q<0) throw new RangeError('Invalid input'); const total=unitCents*q; if(!Number.isSafeInteger(total)) throw new RangeError('Unsafe total'); return total; }` **Tests:** `(25,4)` -> 100; overflow rejected. **Explanation:** validates both operands and product. **Complexity:** O(1). **Alternative:** BigInt minor units. **Common mistake:** accepting `Infinity` or fractional quantities.
5. **QB-CH05-CODE-05** — tags: collection, unique-by; prereq: CH02; intermediate; 7 min; LO: preserve first item per key. Implement `uniqueBy(items, keyFn)`. **Solution:** `function uniqueBy(items,keyFn) { const seen=new Set(), out=[]; for(const item of items){ const key=keyFn(item); if(!seen.has(key)){ seen.add(key); out.push(item); } } return out; }` **Tests:** records with IDs `[1,1,2]` -> first ID1 and ID2 records; empty -> `[]`. **Explanation:** Set tracks projected keys, output preserves first encounter. **Complexity:** expected practical O(n), not a normative bound. **Alternative:** `Map` if replacement/last-wins behavior is desired. **Common mistake:** deduplicating objects by deep equality unintentionally.

#### Debugging questions (3)

1. **QB-CH05-DEBUG-01** — tags: sort, numeric; prereq: CH02; beginner; 3 min; LO: fix lexicographic ordering. **Broken:** `prices.sort()`. **Symptom:** 100 appears before 20. **Root cause:** default comparator converts elements to strings. **Fix:** `.sort((a,b)=>a-b)` on a copy if source must remain unchanged. **Prevention:** define comparison semantics explicitly.
2. **QB-CH05-DEBUG-02** — tags: floating-point, money; prereq: CH02; intermediate; 4 min; LO: diagnose decimal totals. **Broken:** `if (0.1 + 0.2 === 0.3) pay();`. **Symptom:** equality branch fails. **Root cause:** binary floating-point approximation. **Fix:** use integer minor units or domain-defined decimal/rounding rules. **Prevention:** specify representation and rounding at financial boundaries.
3. **QB-CH05-DEBUG-03** — tags: Map, identity; prereq: CH02; intermediate; 4 min; LO: correct object-key lookup. **Broken:** `cache.set({id}, result); return cache.get({id});`. **Symptom:** second call misses. **Root cause:** new object identity each time. **Fix:** use stable primitive key such as the ID, or retain the same object reference. **Prevention:** distinguish key identity from structural equality.

#### Comparison/design questions (2)

1. **QB-CH05-DESIGN-01** — tags: Map-object; prereq: CH02; intermediate; 5 min; LO: select key-value representation. Choose a structure for a JSON-shaped product record and for a runtime cache keyed by DOM nodes. **Answer:** plain object for fixed string-key records; `WeakMap` may suit metadata tied to object lifetime if no enumeration is needed. Explain that weak references are not a substitute for lifecycle design.
2. **QB-CH05-DESIGN-02** — tags: code-points-graphemes; prereq: CH02; advanced; 6 min; LO: specify user-visible string behavior. Design a “maximum 20 characters” rule for multilingual names. **Answer rubric:** define whether count means code units, code points, or grapheme clusters; use suitable segmentation such as `Intl.Segmenter` where supported; state fallback/compatibility and server validation. Do not equate `.length` with perceived characters.

#### Chapter mini-project

**QB-CH05-PROJECT-01 — Locale-aware tag filter.** Create a dataset with tags and amounts; deduplicate tags, filter via `Set`, sort names with a locale-aware comparator, and total integer minor units. Manual checks: duplicate objects versus IDs, empty filters, Unicode names, overflow, and source-array immutability. Concepts: Map/Set, Unicode, numbers, comparators, locale formatting.

### CH06 — Object Model, Prototypes, Classes & Metaprogramming

#### MCQs (10)

1. **QB-CH06-MCQ-01** — tags: identity, objects; prereq: CH04, CH05; beginner; 2 min; LO: distinguish value and identity. What is `{x:1} === {x:1}`? A) true because properties match — wrong: object equality is identity-based. B) false — **correct:** two fresh objects have distinct identities. C) `undefined` — wrong: equality returns boolean. D) TypeError — wrong: comparison is valid.
2. **QB-CH06-MCQ-02** — tags: prototype-chain; prereq: CH04, CH05; intermediate; 3 min; LO: explain inherited lookup. If an object lacks property `p`, ordinary property lookup may: A) Search its prototype chain — **correct.** B) Search every object in the program — wrong. C) Always create `p` — wrong. D) Serialize the object — wrong.
3. **QB-CH06-MCQ-03** — tags: hasOwn, in; prereq: CH04, CH05; beginner; 3 min; LO: distinguish property checks. Which checks whether an object itself owns a property, not merely inherits it? A) `key in object` — wrong: includes inherited properties. B) `Object.hasOwn(object, key)` — **correct.** C) `object.prototype(key)` — wrong: not the API. D) `typeof object[key]` — wrong: value type does not establish ownership.
4. **QB-CH06-MCQ-04** — tags: descriptors; prereq: CH04, CH05; intermediate; 3 min; LO: understand property attributes. Which descriptor flag controls reassignment of a data property? A) `enumerable` — wrong: controls enumeration visibility. B) `configurable` — wrong: controls redefinition/deletion constraints. C) `writable` — **correct.** D) `prototype` — wrong: not a descriptor attribute.
5. **QB-CH06-MCQ-05** — tags: classes, private-fields; prereq: CH04, CH05; intermediate; 3 min; LO: explain private fields. What is a `#field` in a class? A) A string-keyed property accessible by `obj['#field']` — wrong: private names are not string keys. B) A class-declared private element with lexical access restrictions — **correct.** C) A field automatically serialized by JSON — wrong. D) A property shared by all classes — wrong.
6. **QB-CH06-MCQ-06** — tags: composition, inheritance; prereq: CH04, CH05; intermediate; 4 min; LO: choose composition. Why might composition be preferred to deep inheritance? A) It always runs faster — wrong: no universal guarantee. B) It can combine behaviors without rigid superclass coupling — **correct.** C) It eliminates object identity — wrong. D) It removes the need for tests — wrong.
7. **QB-CH06-MCQ-07** — tags: Proxy, Reflect; prereq: CH04, CH05; advanced; 4 min; LO: use Proxy carefully. What does a Proxy do? A) Automatically deep-clones a target — wrong. B) Intercepts selected operations through traps, subject to invariants — **correct.** C) Converts JavaScript to TypeScript — wrong. D) Bypasses all language invariants — wrong: traps must honor invariants.
8. **QB-CH06-MCQ-08** — tags: structuredClone, copying; prereq: CH04, CH05; intermediate; 3 min; LO: know copy boundaries. What is an important caveat about `structuredClone`? A) It clones every possible value/function — wrong: some values are not cloneable. B) It performs a structured clone of supported data but is not a universal clone for all objects — **correct.** C) It always preserves prototypes and methods exactly — wrong. D) It freezes the result — wrong.
9. **QB-CH06-MCQ-09** — tags: class-methods, prototype; prereq: CH04, CH05; intermediate; 3 min; LO: know method placement. Ordinary class instance methods are generally placed on: A) Each instance as a fresh copy — wrong. B) The class prototype — **correct.** C) `globalThis` — wrong. D) The constructor’s private brand only — wrong.
10. **QB-CH06-MCQ-10** (select TWO) — tags: prototype, ownership; prereq: CH04, CH05; intermediate; 4 min; LO: reason about property search. Given `const parent={role:'admin'}; const child=Object.create(parent);`, which TWO are true? A) `child.role` reads `'admin'` — **correct:** lookup follows the prototype. B) `Object.hasOwn(child,'role')` is true — wrong: the property is inherited. C) `'role' in child` is true — **correct.** D) `child === parent` — wrong: distinct objects.

#### Conceptual questions (5)

1. **QB-CH06-CON-01** — tags: prototype; prereq: CH04, CH05; intermediate; 4 min; LO: explain delegation. What does a prototype chain provide? **Model answer:** A fallback property-lookup path through linked objects; it is delegation, not copying every parent property to each child.
2. **QB-CH06-CON-02** — tags: shallow-copy; prereq: CH04, CH05; intermediate; 4 min; LO: explain nested aliasing. Why can `{...source}` still share nested state? **Model answer:** Object spread copies own enumerable properties shallowly; nested object values remain the same references.
3. **QB-CH06-CON-03** — tags: class, private-field; prereq: CH04, CH05; intermediate; 4 min; LO: explain private member limits. Why is a class `#balance` not equivalent to a property named `'_balance'`? **Model answer:** `#balance` is a private name with syntax/brand checks; `'_balance'` is an ordinary string-keyed property convention.
4. **QB-CH06-CON-04** — tags: Proxy-invariants; prereq: CH04, CH05; advanced; 5 min; LO: explain Proxy constraint. Why can a Proxy trap not simply report any answer it wants? **Model answer:** ECMAScript imposes invariants, especially for non-configurable/non-writable properties; violating them can throw `TypeError`.
5. **QB-CH06-CON-05** — tags: copy-semantics; prereq: CH04, CH05; intermediate; 4 min; LO: choose copy strategy. What questions should be answered before deep-cloning state? **Model answer:** Which types must be supported, whether cycles/identity/prototypes matter, how large the graph is, and whether immutable updates or serialization are more appropriate.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics**, manual expectation.

1. **QB-CH06-PRED-01** — tags: prototype, ownership; prereq: CH04, CH05; beginner; 3 min; LO: trace inherited lookup. `const p={x:1}; const o=Object.create(p); console.log(o.x, Object.hasOwn(o,'x'), 'x' in o);`. **Expected:** `1 false true`. **Why:** inherited read, own check false, `in` traverses chain.
2. **QB-CH06-PRED-02** — tags: shallow-copy, identity; prereq: CH04, CH05; intermediate; 3 min; LO: predict aliasing. `const a={nested:{n:1}}; const b={...a}; b.nested.n=2; console.log(a.nested.n);`. **Expected:** `2`. **Why:** nested reference is shared.
3. **QB-CH06-PRED-03** — tags: prototype, create; prereq: CH04, CH05; intermediate; 3 min; LO: predict prototype identity. `const p={x:1}; const o=Object.create(p); o.x=2; console.log(o.x,p.x,Object.hasOwn(o,'x'));`. **Expected:** `2 1 true`. **Why:** assignment creates/shadows an own property here.
4. **QB-CH06-PRED-04** — tags: class, methods; prereq: CH04, CH05; intermediate; 3 min; LO: test method sharing. `class Box { read(){return 1;} } const a=new Box(), b=new Box(); console.log(a.read===b.read);`. **Expected:** `true`. **Why:** ordinary prototype method reference is shared.
5. **QB-CH06-PRED-05** — tags: descriptors; prereq: CH04, CH05; intermediate; 3 min; LO: predict non-writable assignment. In strict module code: `const o={}; Object.defineProperty(o,'x',{value:1,writable:false}); o.x=2;`. **Expected:** `TypeError`. **Why:** assignment cannot change a non-writable own data property in strict mode.

#### Coding questions (5)

1. **QB-CH06-CODE-01** — tags: immutable-update, objects; prereq: CH04, CH05; beginner; 6 min; LO: update without mutating input. Implement `withField(record,key,value)`. **Solution:** `function withField(record,key,value) { return { ...record, [key]: value }; }` **Tests:** new object has changed key; original retains old value. **Explanation:** shallow copy plus computed property. **Complexity:** O(k) in copied enumerable properties. **Alternative:** explicit model constructor. **Common mistake:** assuming nested values are deep-copied.
2. **QB-CH06-CODE-02** — tags: class, private-fields; prereq: CH04, CH05; intermediate; 7 min; LO: encapsulate balance. Implement a class with private balance, positive-safe-integer deposit, and `getBalance`. **Solution:** `class Wallet { #cents=0; deposit(cents){ if(!Number.isSafeInteger(cents)||cents<=0) throw new RangeError('Invalid deposit'); const total=this.#cents+cents; if(!Number.isSafeInteger(total)) throw new RangeError('Unsafe total'); this.#cents=total; } getBalance(){ return this.#cents; } }` **Tests:** deposit 50 -> balance 50; string deposit throws without changing balance; after setting balance to `Number.MAX_SAFE_INTEGER`, `deposit(1)` throws and leaves the balance unchanged. **Why:** private field enforces access boundary. **Complexity:** O(1). **Alternative:** closure factory. **Common mistake:** exposing mutable internal storage.
3. **QB-CH06-CODE-03** — tags: own-properties, safe-records; prereq: CH04, CH05; intermediate; 6 min; LO: create a dictionary without inherited keys. Implement `dictionary()` returning an object with no prototype. **Solution:** `const dictionary = () => Object.create(null);` **Tests:** `const d=dictionary(); d['toString']='data'; Object.hasOwn(d,'toString')` -> true; `Object.getPrototypeOf(d)` -> null. **Explanation:** avoids inherited names; still validate/handle input. **Complexity:** O(1) construction. **Alternative:** `Map`. **Common mistake:** assuming null prototype alone prevents every unsafe merge.
4. **QB-CH06-CODE-04** — tags: descriptors; prereq: CH04, CH05; intermediate; 7 min; LO: define a read-only property. Implement `defineReadonly(obj,key,value)` as non-writable, non-enumerable, non-configurable. **Solution:** `function defineReadonly(obj,key,value){ Object.defineProperty(obj,key,{value,writable:false,enumerable:false,configurable:false}); return obj; }` **Tests:** descriptor flags are false; in strict module, assignment throws. **Explanation:** descriptor controls data-property behavior. **Complexity:** spec does not promise a bound. **Alternative:** private field for class encapsulation. **Common mistake:** confusing non-enumerable with inaccessible.
5. **QB-CH06-CODE-05** — tags: Proxy, validation; prereq: CH04, CH05; advanced; 8 min; LO: add a narrow validation trap. Create a Proxy that rejects setting `age` to a non-finite or negative number and forwards valid writes. **Solution:** `function validatedPerson(target){ return new Proxy(target,{ set(obj,key,value,receiver){ if(key==='age' && (!Number.isFinite(value)||value<0)) throw new RangeError('Invalid age'); return Reflect.set(obj,key,value,receiver); } }); }` **Tests:** set 20 succeeds; -1 throws. **Explanation:** trap validates then delegates with `Reflect`. **Complexity:** per-operation trap overhead; benchmark only if relevant. **Alternative:** explicit setter/schema validation. **Common mistake:** violating proxy invariants or silently returning false.

#### Debugging questions (3)

1. **QB-CH06-DEBUG-01** — tags: shallow-copy; prereq: CH04, CH05; intermediate; 4 min; LO: diagnose shared nested mutation. **Broken:** `const next={...state}; next.user.name='A';` **Symptom:** previous state’s nested name changes. **Root cause:** shallow copy kept `user` reference. **Fix:** copy each changed path or use a deliberate immutable-state tool. **Prevention:** test reference identity at every nested level.
2. **QB-CH06-DEBUG-02** — tags: property-lookup, prototype; prereq: CH04, CH05; intermediate; 4 min; LO: fix inherited key test. **Broken:** `if ('toString' in record) showUserValue(record.toString);`. **Symptom:** inherited function is treated as user data. **Root cause:** `in` checks the chain. **Fix:** `Object.hasOwn(record,'toString')`. **Prevention:** validate record shape and use Map/null-prototype dictionaries for arbitrary keys.
3. **QB-CH06-DEBUG-03** — tags: Proxy, Reflect; prereq: CH04, CH05; advanced; 5 min; LO: avoid trap recursion. **Broken:** `get(target,key){ return proxy[key]; }`. **Symptom:** recursive trap overflow. **Root cause:** trap reads through the Proxy again. **Fix:** return `Reflect.get(target,key,receiver)` or use the target appropriately. **Prevention:** keep trap forwarding explicit and test invariants.

#### Comparison/design questions (2)

1. **QB-CH06-DESIGN-01** — tags: Map-vs-object, keys; prereq: CH04, CH05; intermediate; 5 min; LO: select dictionary design. Choose storage for a fixed JSON record, arbitrary external keys, and metadata tied to DOM node lifetime. **Answer:** object for fixed schema, `Map` for arbitrary keys, `WeakMap` for non-enumerated object metadata whose lifetime should follow keys. Explain that weak collections are not enumerable and do not solve leaks caused by other references.
2. **QB-CH06-DESIGN-02** — tags: composition, classes; prereq: CH04, CH05; advanced; 7 min; LO: design extensible behavior. Design a notification system with email and in-app delivery. **Answer rubric:** separate notification orchestration from delivery adapters; composition/interface-like contracts avoid a brittle deep subclass tree; failures are explicit; tests inject dependencies. Accept inheritance when a stable “is-a” relationship is justified.

#### Chapter mini-project

**QB-CH06-PROJECT-01 — Encapsulated wallet.** Implement a private balance model and an audit trail; expose methods, not mutable internal arrays. Draw an object/prototype graph and a nested-copy example. Manual checklist: invalid amounts, overflow, inherited-key confusion, shallow-copy mutation, and private field access from outside. Concepts: identity, descriptors, prototypes, classes, composition, Proxy trade-offs.

### CH07 — Iteration, Generators & ES Modules

#### MCQs (10)

1. **QB-CH07-MCQ-01** — tags: iterable-protocol; prereq: CH05, CH06; beginner; 3 min; LO: distinguish iterable and iterator. Which method makes an object iterable in a `for...of` loop? A) `Symbol.iterator` — **correct:** it returns an iterator. B) `Symbol.toStringTag` — wrong: descriptive tag only. C) `Symbol.asyncDispose` — wrong: unrelated disposal protocol. D) `toJSON` — wrong: serialization hook.
2. **QB-CH07-MCQ-02** — tags: iterator-protocol; prereq: CH05, CH06; intermediate; 3 min; LO: identify iterator result. A synchronous iterator’s `next()` normally returns: A) a Promise only — wrong: that is not the sync protocol. B) an object with `value` and `done` — **correct.** C) an array of all remaining values — wrong: iterator is incremental. D) a callback — wrong.
3. **QB-CH07-MCQ-03** — tags: generators, lazy; prereq: CH05, CH06; intermediate; 3 min; LO: explain generator execution. What happens when calling a generator function? A) Its body runs fully immediately — wrong. B) It returns an iterator and runs as `.next()` requests values — **correct.** C) It starts a background thread — wrong. D) It returns an array — wrong.
4. **QB-CH07-MCQ-04** — tags: yield, generators; prereq: CH05, CH06; intermediate; 3 min; LO: distinguish yield and return. In a generator, `yield value` primarily: A) pauses and exposes a value through the iterator protocol — **correct.** B) permanently returns from the whole application — wrong. C) queues a browser task — wrong. D) converts value to JSON — wrong.
5. **QB-CH07-MCQ-05** — tags: ESM, static-analysis; prereq: CH05, CH06; intermediate; 3 min; LO: explain static imports. Why are static `import` declarations useful to tooling? A) They run only after a click — wrong. B) Their dependency structure is available before module body execution — **correct.** C) They allow arbitrary computed import paths at parse time — wrong: use dynamic `import()` for computed cases. D) They disable strict mode — wrong.
6. **QB-CH07-MCQ-06** — tags: ESM, live-bindings; prereq: CH05, CH06; advanced; 4 min; LO: explain live imports. An imported binding is best understood as: A) A deep clone of the export — wrong. B) A read-only live binding to the exporting module’s binding — **correct.** C) A global property — wrong. D) A string path — wrong.
7. **QB-CH07-MCQ-07** — tags: dynamic-import; prereq: CH05, CH06; intermediate; 3 min; LO: recognize dynamic import. `import('./chart.js')` returns: A) the module namespace immediately — wrong. B) a Promise for the module namespace — **correct.** C) a synchronous `require` function — wrong. D) an iterator — wrong.
8. **QB-CH07-MCQ-08** — tags: async-iteration; prereq: CH05, CH06; intermediate; 4 min; LO: choose asynchronous protocol. `for await...of` is useful for: A) consuming async iterables, and can also adapt sync iterables — **correct.** B) executing arbitrary strings — wrong. C) automatically parallelizing each item — wrong. D) consuming only arrays — wrong.
9. **QB-CH07-MCQ-09** — tags: circular-modules; prereq: CH05, CH06; advanced; 4 min; LO: understand cycle risks. Why can a circular module dependency be difficult to reason about? A) Modules cannot import one another — wrong. B) Evaluation order and access to not-yet-initialized bindings can matter — **correct.** C) It always creates two copies of every module — wrong. D) It disables exports — wrong.
10. **QB-CH07-MCQ-10** (select TWO) — tags: lazy-iteration; prereq: CH05, CH06; intermediate; 4 min; LO: compare generators and arrays. Which TWO describe a generator iterator? A) It can produce values on demand — **correct.** B) It must store every future value in an array — wrong. C) It can represent an unbounded sequence if consumed carefully — **correct.** D) It can never be used in `for...of` — wrong.

#### Conceptual questions (5)

1. **QB-CH07-CON-01** — tags: iterables; prereq: CH05, CH06; beginner; 3 min; LO: explain iterable protocol. What is the difference between an iterable and an iterator? **Model answer:** An iterable supplies an iterator through `Symbol.iterator`; an iterator has `next()` and returns iteration results. One object may serve both roles.
2. **QB-CH07-CON-02** — tags: lazy-evaluation; prereq: CH05, CH06; intermediate; 4 min; LO: explain generator benefit. When can a generator reduce memory use? **Model answer:** When values can be produced and consumed incrementally without first materializing a full intermediate collection.
3. **QB-CH07-CON-03** — tags: modules, live-bindings; prereq: CH05, CH06; advanced; 5 min; LO: distinguish imports from copies. Explain “live binding” without claiming an imported variable is mutable by the importer. **Model answer:** The import reflects the exporting module’s current binding value; the importing module cannot assign to that imported binding.
4. **QB-CH07-CON-04** — tags: dynamic-import; prereq: CH05, CH06; intermediate; 4 min; LO: justify lazy module loading. Give one reason and one cost of `import()`. **Model answer:** It can defer optional code until needed; it introduces asynchronous loading, failure handling, and a deployment/chunking boundary.
5. **QB-CH07-CON-05** — tags: async-iteration; prereq: CH05, CH06; advanced; 4 min; LO: distinguish async consumption from concurrency. Does async iteration guarantee parallel retrieval? **Model answer:** No. `for await...of` consumes values in protocol order; concurrency must be deliberately introduced and bounded if desired.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics**, manual expectation.

1. **QB-CH07-PRED-01** — tags: generator, lazy; prereq: CH05, CH06; beginner; 3 min; LO: trace first `next`. `function* g(){ console.log('start'); yield 1; console.log('end'); } const it=g(); console.log('made'); console.log(it.next().value);`. **Expected:** `made`, `start`, `1`. **Why:** generator body starts on first `next`, not construction.
2. **QB-CH07-PRED-02** — tags: iterator-result; prereq: CH05, CH06; beginner; 3 min; LO: predict completion. `function* g(){ yield 'x'; } const it=g(); console.log(it.next(),it.next());`. **Expected:** `{ value: 'x', done: false }`, then `{ value: undefined, done: true }`. **Why:** the generator reaches implicit return after yield.
3. **QB-CH07-PRED-03** — tags: spread, iterable; prereq: CH05, CH06; beginner; 2 min; LO: consume generator. `function* g(){yield 2;yield 3;} console.log([...g()].join('-'));`. **Expected:** `2-3`. **Why:** array spread consumes the iterator to completion.
4. **QB-CH07-PRED-04** — tags: module, scope; prereq: CH05, CH06; intermediate; 3 min; LO: predict module binding scope. In an ESM module, `export const answer=42; console.log(typeof window);` on Node. **Expected:** `typeof window` is `'undefined'`. **Why:** ESM does not create a browser `window`; host globals differ.
5. **QB-CH07-PRED-05** — tags: for-await, async-iterable; prereq: CH05, CH06; advanced; 4 min; LO: trace async generator order. `async function* g(){ yield 1; yield 2; } for await (const x of g()) console.log(x);`. **Expected:** `1`, then `2`. **Why:** each result is awaited in sequence; this snippet’s host is Node.js 22.

#### Coding questions (5)

1. **QB-CH07-CODE-01** — tags: generator, range; prereq: CH05, CH06; beginner; 6 min; LO: implement a lazy integer range. Implement generator `range(start,end)` yielding integers from start up to but not including end; assume safe integers. **Solution:** `function* range(start,end){ for(let n=start;n<end;n++) yield n; }` **Tests:** `[...]range(2,5)` -> `[2,3,4]`; start=end -> `[]`. **Explanation:** values are produced per `next()`. **Complexity:** O(k) time; O(1) generator state. **Alternative:** eager array builder for small bounded ranges. **Common mistake:** yield end accidentally.
2. **QB-CH07-CODE-02** — tags: iterable-protocol; prereq: CH05, CH06; intermediate; 8 min; LO: make an object iterable. Implement `makeList(values)` whose iterator returns values in order and is repeatable. **Solution:** `function makeList(values){ return { [Symbol.iterator]: function*(){ for(const value of values) yield value; } }; }` **Tests:** `[...makeList([1,2])]` -> `[1,2]`; iterating twice repeats. **Explanation:** each `Symbol.iterator` call creates a fresh generator. **Complexity:** O(n) consumed time, O(1) iterator state excluding input. **Alternative:** return the array itself if abstraction is unnecessary. **Common mistake:** returning the same exhausted iterator every time.
1. **QB-CH07-CODE-03** — tags: generator, take; prereq: CH05, CH06; intermediate; 7 min; LO: bound lazy consumption. Implement `take(iterable, limit)` as a generator; reject negative/noninteger limits and do not pull beyond the limit. **Hint:** obtain the iterator explicitly. **Solution:** `function* take(iterable,limit){ if(!Number.isSafeInteger(limit)||limit<0) throw new RangeError('Invalid limit'); const it=iterable[Symbol.iterator](); let done=false; try { for(let n=0;n<limit;n++){ const step=it.next(); if(step.done){done=true; return;} yield step.value; } } finally { if(!done && typeof it.return==='function') it.return(); } }` **Tests:** `[...]take([4,5,6],2)` -> `[4,5]`; limit 0 -> `[]`; a side-effect iterator’s third item is never requested. **Explanation:** only `limit` calls to `next` occur; iterator cleanup runs on early completion. **Complexity:** O(min(n,limit)) time, O(1) local state. **Alternative:** standardized iterator helpers if target support is verified. **Common mistake:** using `for...of` and advancing one extra source item when the limit is reached.
4. **QB-CH07-CODE-04** — tags: async-iteration, aggregation; prereq: CH05, CH06; advanced; 8 min; LO: consume async values sequentially. Implement `collectAsync(iterable)` returning an array from `for await...of`. **Solution:** `async function collectAsync(iterable){ const out=[]; for await (const value of iterable) out.push(value); return out; }` **Tests:** async generator yielding 1,2 -> `[1,2]`; empty iterable -> `[]`. **Explanation:** awaits each item in order. **Complexity:** O(n) memory because output materializes all values. **Alternative:** process each item without collecting. **Common mistake:** assuming this parallelizes the source.
5. **QB-CH07-CODE-05** — tags: ESM, lazy-load; prereq: CH05, CH06; intermediate; 7 min; LO: handle optional dynamic module import. Write `loadOptionalChart(enabled)` returning `null` when disabled, otherwise the imported module namespace. **Solution:** `async function loadOptionalChart(enabled){ if(!enabled) return null; return import('./chart.js'); }` **Tests:** disabled -> `null`; enabled -> Promise resolves to module namespace if deployment path is valid. **Explanation:** dynamic import is asynchronous. **Complexity:** dominated by module fetch/evaluation. **Alternative:** static import when always needed. **Common mistake:** treating the Promise as the namespace immediately.

#### Debugging questions (3)

1. **QB-CH07-DEBUG-01** — tags: generator, exhaustion; prereq: CH05, CH06; intermediate; 4 min; LO: diagnose consumed iterator. **Broken:** `const it=range(0,3); [...it]; [...it];` **Symptom:** second array is empty. **Root cause:** iterator state is one-shot and already completed. **Fix:** call the generator function again for a fresh iterator. **Prevention:** document iterable versus iterator return types.
2. **QB-CH07-DEBUG-02** — tags: ESM, import; prereq: CH05, CH06; intermediate; 4 min; LO: repair import syntax. **Broken:** `if (condition) { import { render } from './view.js'; }`. **Symptom:** syntax error. **Root cause:** static imports are only valid in module top-level syntax, not conditional blocks. **Fix:** statically import at top or use `await import('./view.js')`. **Prevention:** choose static graph or dynamic loading intentionally.
3. **QB-CH07-DEBUG-03** — tags: async-iteration, Promise; prereq: CH05, CH06; intermediate; 4 min; LO: handle async values. **Broken:** `for (const x of asyncSource())`. **Symptom:** source is not synchronously iterable. **Root cause:** source exposes async-iterator protocol. **Fix:** `for await (const x of asyncSource())` inside an async context. **Prevention:** inspect the source contract before selecting loop syntax.

#### Comparison/design questions (2)

1. **QB-CH07-DESIGN-01** — tags: array-vs-generator; prereq: CH05, CH06; intermediate; 5 min; LO: select eager or lazy processing. Compare materializing 10 million records to yielding them in pages. **Answer:** lazy/page processing can reduce peak memory and permit early stop; arrays simplify repeated random access. Include cleanup/backpressure and the fact that downstream may still materialize everything.
2. **QB-CH07-DESIGN-02** — tags: modules, cycles; prereq: CH05, CH06; advanced; 7 min; LO: design an acyclic module graph. Plan a UI feature with `state`, `view`, and `api` modules. **Answer rubric:** dependencies point toward lower-level abstractions; keep shared types/constants in a neutral module; use injected callbacks or events rather than mutual imports; reserve dynamic import for optional boundaries; explain cycle tests.

#### Chapter mini-project

**QB-CH07-PROJECT-01 — Streaming catalog reader.** Create a generator that pages through a fixed fixture without copying it, expose a repeatable iterable, and load an optional chart module only when selected. Draw the ESM dependency graph. Manual checklist: empty source, early stop, repeated iteration, import failure, and strict module scope. Concepts: iterator protocol, generators, async iteration, static/dynamic imports, cycles.

### CH08 — Asynchrony, Promises, `async`/`await` & the Event Loop

#### MCQs (10)

1. **QB-CH08-MCQ-01** — tags: promise-executor; prereq: CH04, CH07; beginner; 3 min; LO: distinguish executor timing. When is a Promise executor function called? A) In a future task — wrong: the executor runs synchronously. B) Immediately during `new Promise(...)` — **correct.** C) Only when `.then()` is attached — wrong. D) In a Worker — wrong.
2. **QB-CH08-MCQ-02** — tags: promise-states; prereq: CH04, CH07; beginner; 2 min; LO: identify settlement. Which describes a settled Promise? A) Fulfilled or rejected — **correct.** B) Pending or running in parallel — wrong: pending is not settled. C) Always fulfilled — wrong. D) A task in the HTML queue — wrong.
3. **QB-CH08-MCQ-03** — tags: await; prereq: CH04, CH07; intermediate; 3 min; LO: explain `await`. What does `await` do inside an async function? A) Blocks the entire JavaScript agent — wrong. B) Suspends that async function’s continuation until the awaited value settles, returning control — **correct.** C) Creates a thread — wrong. D) Converts every rejection to `undefined` — wrong.
4. **QB-CH08-MCQ-04** — tags: Promise.all; prereq: CH04, CH07; intermediate; 3 min; LO: choose all combinator. `Promise.all` fulfills when: A) Any input fulfills — wrong: that resembles `any`. B) All inputs fulfill — **correct.** C) All inputs reject — wrong. D) The first settles, either way — wrong: that resembles `race`.
5. **QB-CH08-MCQ-05** — tags: Promise.allSettled; prereq: CH04, CH07; intermediate; 3 min; LO: choose independent batch behavior. Which combinator waits for every input to settle and returns status records? A) `Promise.race` — wrong. B) `Promise.allSettled` — **correct.** C) `Promise.any` — wrong. D) `Promise.resolve` — wrong.
6. **QB-CH08-MCQ-06** — tags: event-loop, microtask; prereq: CH04, CH07; intermediate; 4 min; LO: compare Promise reactions and timer task. In a simple browser example, a Promise reaction queued during a task is generally run: A) before the current synchronous stack finishes — wrong: run-to-completion. B) at a microtask checkpoint before the next task selection — **correct as a teaching model; host details still matter.** C) only after all timers finish — wrong. D) in parallel with current JavaScript — wrong.
7. **QB-CH08-MCQ-07** — tags: fetch, HTTP; prereq: CH04, CH07; intermediate; 3 min; LO: handle status codes. Does `fetch()` normally reject just because an HTTP response is 404? A) Yes, all 4xx reject — wrong. B) No; it fulfills with a `Response`, whose `ok` is false — **correct.** C) It retries automatically — wrong. D) It returns `null` — wrong.
8. **QB-CH08-MCQ-08** — tags: abort, cancellation; prereq: CH04, CH07; intermediate; 4 min; LO: explain AbortController. What does `AbortController` generally enable? A) Roll back server work that already completed — wrong. B) Signal supported asynchronous operations to abort client-side work — **correct.** C) Pause all JavaScript execution — wrong. D) Cancel any Promise by itself — wrong: Promise has no universal cancel method.
9. **QB-CH08-MCQ-09** — tags: concurrency, parallelism; prereq: CH04, CH07; advanced; 4 min; LO: distinguish concurrency and parallelism. Which is accurate? A) Concurrency necessarily means simultaneous CPU execution — wrong. B) Parallelism means work can execute at the same time; concurrency is coordination of overlapping tasks — **correct.** C) Promises create parallel threads — wrong. D) A single-threaded event loop cannot coordinate concurrent I/O — wrong.
10. **QB-CH08-MCQ-10** (select TWO) — tags: microtask-starvation, responsiveness; prereq: CH04, CH07; advanced; 4 min; LO: identify starvation risks. Which TWO can harm responsiveness? A) Recursively enqueueing microtasks without yielding — **correct:** checkpoints may never empty. B) Breaking work into chunks and yielding — wrong: this usually improves responsiveness. C) A long synchronous computation — **correct:** blocks the agent. D) A settled Promise with no reactions — wrong: no continuing loop.

#### Conceptual questions (5)

1. **QB-CH08-CON-01** — tags: promise-vs-thread; prereq: CH04, CH07; beginner; 3 min; LO: repair a concurrency myth. Why is a Promise not a thread? **Model answer:** It represents eventual fulfillment/rejection; the executor and callbacks run on an agent when scheduled, while host APIs may do work elsewhere.
2. **QB-CH08-CON-02** — tags: combinators; prereq: CH04, CH07; intermediate; 4 min; LO: choose combinator. When is `allSettled` preferable to `all`? **Model answer:** When each outcome is useful independently and one failure should not short-circuit collection of other results.
3. **QB-CH08-CON-03** — tags: cancellation, race; prereq: CH04, CH07; advanced; 5 min; LO: explain latest-request guard. Why is `abort()` alone not always enough to prevent stale UI? **Model answer:** The response may already have settled or the server may continue; guard state commits with a request generation/identity as well.
4. **QB-CH08-CON-04** — tags: async, sequential-parallel; prereq: CH04, CH07; intermediate; 4 min; LO: state concurrency intent. Contrast `for...of` with `await` and `Promise.all(items.map(...))`. **Model answer:** The loop awaits one operation at a time; `Promise.all` starts mapped operations before awaiting aggregate results, appropriate only if they are independent and resource use is bounded.
5. **QB-CH08-CON-05** — tags: browser-vs-node; prereq: CH04, CH07; advanced; 5 min; LO: qualify event-loop models. Why should a browser event-loop diagram not be copied verbatim as a Node.js guarantee? **Model answer:** Hosts define their own task sources/queues and phases; Node ordering also varies with context/version and is not the WHATWG browser model.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics**, manual expectation; browser rendering order is not inferred.

1. **QB-CH08-PRED-01** — tags: sync-promise; prereq: CH04, CH07; beginner; 3 min; LO: trace Promise executor. `console.log('a'); new Promise(resolve=>{console.log('b');resolve();}).then(()=>console.log('d')); console.log('c');`. **Expected:** `a b c d`. **Why:** executor is synchronous; reaction runs after current stack at a microtask checkpoint.
2. **QB-CH08-PRED-02** — tags: microtasks; prereq: CH04, CH07; intermediate; 4 min; LO: trace nested microtask. `Promise.resolve().then(()=>{console.log(1);queueMicrotask(()=>console.log(3));}).then(()=>console.log(2));`. **Expected:** `1`, `3`, `2` in this Node ESM example. **Why:** the queued microtask runs before the promise chain’s next reaction is processed in this ordering. **Note:** verify exact host behavior for production teaching; not a browser paint trace.
3. **QB-CH08-PRED-03** — tags: async-await; prereq: CH04, CH07; intermediate; 3 min; LO: trace continuation. `async function f(){console.log('x'); await 0; console.log('z');} f(); console.log('y');`. **Expected:** `x y z`. **Why:** code before await runs synchronously; continuation resumes asynchronously.
4. **QB-CH08-PRED-04** — tags: Promise.all; prereq: CH04, CH07; intermediate; 3 min; LO: predict result order. `Promise.all([Promise.resolve('a'),Promise.resolve('b')]).then(console.log);`. **Expected:** logs `['a','b']`. **Why:** fulfillment array preserves input order, not completion order.
5. **QB-CH08-PRED-05** — tags: Promise.race; prereq: CH04, CH07; intermediate; 3 min; LO: predict settling semantics. `Promise.race([Promise.resolve('fast'), new Promise(resolve=>setTimeout(()=>resolve('later'),0))]).then(console.log);`. **Expected:** `fast`. **Why:** the already-fulfilled Promise reaction is queued before the timer callback in this simple Node ESM example; host scheduling is not a browser rendering trace.

#### Coding questions (5)

1. **QB-CH08-CODE-01** — tags: promises, timeout; prereq: CH04, CH07; intermediate; 8 min; LO: wrap a value in a delay. Implement `delay(ms,value)` returning a Promise that fulfills with `value` after a timer. **Solution:** `const delay=(ms,value)=>new Promise(resolve=>setTimeout(()=>resolve(value),ms));` **Tests:** `await delay(0,'x')` -> `'x'`; no immediate synchronous value. **Explanation:** executor schedules a host timer. **Complexity:** O(1) user code plus timer. **Alternative:** a host scheduler abstraction. **Common mistake:** calling `resolve` before the timer.
2. **QB-CH08-CODE-02** — tags: Promise.all, concurrency; prereq: CH04, CH07; intermediate; 8 min; LO: run bounded batches. Implement `inBatches(items, limit, worker)` that processes groups of at most `limit` with `Promise.all` and returns results in input order. **Solution:** `async function inBatches(items,limit,worker){ if(!Number.isSafeInteger(limit)||limit<1) throw new RangeError('Invalid limit'); const out=[]; for(let i=0;i<items.length;i+=limit){ const batch=items.slice(i,i+limit); out.push(...await Promise.all(batch.map((item,j)=>worker(item,i+j)))); } return out; }` **Tests:** 5 items, limit 2 -> groups size ≤2 and ordered result; empty -> `[]`. **Explanation:** bounds each wave. **Complexity:** O(n) storage plus worker costs. **Alternative:** semaphore/queue for streaming. **Common mistake:** unbounded `Promise.all` for huge input.
3. **QB-CH08-CODE-03** — tags: latest-request, race-guard; prereq: CH04, CH07; advanced; 9 min; LO: prevent stale commits. Implement `createLatest(load)` returning a function that only returns the newest result. **Solution:** `function createLatest(load){ let generation=0; return async (...args)=>{ const mine=++generation; const value=await load(...args); return mine===generation ? value : null; }; }` **Tests:** resolve request 2 before request 1 -> request 1 returns null; request 2 returns its value. **Explanation:** token guards completion order. **Complexity:** O(1) bookkeeping. **Alternative:** combine generation guard with `AbortController`. **Common mistake:** assuming cancellation alone guarantees no stale commit.
4. **QB-CH08-CODE-04** — tags: retry, idempotency; prereq: CH04, CH07; advanced; 9 min; LO: design a retry decision. Implement pure `shouldRetry(status, attempt, max)` for HTTP 429/5xx only while attempts remain. **Solution:** `function shouldRetry(status,attempt,max){ return attempt<max && (status===429 || (status>=500 && status<=599)); }` **Tests:** `(500,0,2)` and `(599,0,2)` -> true; `(429,0,2)` -> true; `(404,0,2)` and `(600,0,2)` -> false; `(503,2,2)` -> false. **Explanation:** status policy is explicit and bounded. **Complexity:** O(1). **Alternative:** include `Retry-After` and jitter in an async policy. **Common mistake:** retrying non-idempotent operations without idempotency protection.
5. **QB-CH08-CODE-05** — tags: async-queue, sequential; prereq: CH04, CH07; intermediate; 8 min; LO: process items sequentially. Implement `mapSequential(items,fn)` that awaits each result in order. **Solution:** `async function mapSequential(items,fn){ const out=[]; for(const item of items) out.push(await fn(item)); return out; }` **Tests:** results preserve order; a log shows each call completes before the next begins. **Explanation:** loop awaits within each iteration. **Complexity:** O(n) result memory plus serial durations. **Alternative:** bounded batch concurrency. **Common mistake:** using `forEach(async ...)` and returning before completion.

#### Debugging questions (3)

1. **QB-CH08-DEBUG-01** — tags: stale-response, race; prereq: CH04, CH07; advanced; 5 min; LO: repair stale search results. **Broken:** every `fetch` response renders immediately. **Symptom:** an older slow query overwrites a newer one. **Root cause:** completion order differs from request order. **Fix:** generation guard; optionally abort previous request. **Prevention:** test out-of-order responses with static traces or controlled fixtures.
2. **QB-CH08-DEBUG-02** — tags: unhandled-rejection; prereq: CH04, CH07; intermediate; 4 min; LO: connect rejection handling. **Broken:** `async function save(){ await persist(); } save();`. **Symptom:** failures become unhandled rejections. **Root cause:** caller discards the returned Promise. **Fix:** `await save()` in an async boundary or attach an explicit rejection handler. **Prevention:** define ownership for every async error path.
3. **QB-CH08-DEBUG-03** — tags: microtask-starvation; prereq: CH04, CH07; advanced; 5 min; LO: explain starvation. **Broken:** `function step(){ queueMicrotask(step); } step();`. **Symptom:** UI appears frozen. **Root cause:** an endless microtask chain prevents the host from reaching other work. **Fix:** process bounded chunks and yield to a task/frame. **Prevention:** make long work cancellable and measure responsiveness.

#### Comparison/design questions (2)

1. **QB-CH08-DESIGN-01** — tags: Promise.all-vs-allSettled; prereq: CH04, CH07; intermediate; 5 min; LO: choose batch semantics. Design a dashboard with four independent panels. **Answer:** `allSettled` if each panel should report its own outcome; `all` if the view is valid only when every panel succeeds. Include loading/error/partial states and cancellation.
2. **QB-CH08-DESIGN-02** — tags: concurrency, cancellation; prereq: CH04, CH07; advanced; 7 min; LO: design search behavior. Define latest-search semantics for a user typing quickly. **Answer rubric:** debounce policy, AbortController for supported fetch cancellation, generation guard before commit, query-keyed loading/error states, keyboard access, server-safe query encoding, and note that abort does not undo server work.

#### Chapter mini-project

**QB-CH08-PROJECT-01 — Race-safe autocomplete model.** Build a request state machine using a static stub contract (no online runner): idle → loading(query) → success/empty/error; specify cancellation, generation tokens, and retry policy. Manual cases: requests resolve in reverse order, abort before/after headers, invalid JSON, HTTP 404, offline, and rapid clear. Concepts: promises, event loop, fetch, AbortController, bounded concurrency, errors.

### CH09 — DOM, Events, Accessibility & Web Components

#### MCQs (10)

1. **QB-CH09-MCQ-01** — tags: event-target, delegation; prereq: CH01, CH04; beginner; 3 min; LO: distinguish event target. In a delegated click listener on a list, `event.target` is usually: A) the listener owner — wrong: that is `currentTarget`. B) the originating event target, possibly a nested icon — **correct.** C) always `window` — wrong. D) the nearest form — wrong.
2. **QB-CH09-MCQ-02** — tags: currentTarget; prereq: CH01, CH04; beginner; 3 min; LO: identify listener owner. In the same listener, `event.currentTarget` is: A) the node whose listener is currently running — **correct.** B) always the deepest child — wrong. C) the event’s default action — wrong. D) the focused element — wrong.
3. **QB-CH09-MCQ-03** — tags: event-phases; prereq: CH01, CH04; intermediate; 3 min; LO: order propagation. The usual DOM propagation phases are: A) target → capture → bubble — wrong. B) capture → target → bubble — **correct.** C) bubble → capture only — wrong. D) CSS → DOM → JS — wrong.
4. **QB-CH09-MCQ-04** — tags: preventDefault, stopPropagation; prereq: CH01, CH04; intermediate; 4 min; LO: distinguish event controls. Which cancels a cancelable default action such as a form’s native submission? A) `stopPropagation()` — wrong: stops propagation, not default action. B) `preventDefault()` — **correct.** C) `stopImmediatePropagation()` only — wrong: stops listeners/propagation, not automatically the default. D) `event.target = null` — wrong: target is not controlled this way.
5. **QB-CH09-MCQ-05** — tags: attributes, properties; prereq: CH01, CH04; beginner; 3 min; LO: distinguish initial and live input state. Which normally reflects the current typed text? A) `input.value` — **correct.** B) `input.getAttribute('value')` in all cases — wrong: reflects the attribute, often initial markup. C) `input.id` — wrong: identity. D) `input.outerHTML` — wrong: serialized markup may not mirror live property state.
6. **QB-CH09-MCQ-06** — tags: semantic-html, keyboard; prereq: CH01, CH04; beginner; 3 min; LO: select an interactive element. For an action, which is usually the strongest baseline? A) `<div onclick>` — wrong: generic semantics. B) `<button type="button">` — **correct:** native keyboard and control semantics. C) `<span tabindex="-1">` — wrong: not normally keyboard-operable. D) `<b>` — wrong: text styling, not an action.
7. **QB-CH09-MCQ-07** — tags: event-delegation, dynamic; prereq: CH01, CH04; intermediate; 3 min; LO: explain delegation. Why can a parent listener handle clicks from later-added child buttons? A) Event bubbling can carry the event through the ancestor — **correct**, when the event bubbles and is not stopped. B) The browser copies the listener to each child — wrong. C) `innerHTML` creates listeners automatically — wrong. D) Every event bubbles — wrong: some do not.
8. **QB-CH09-MCQ-08** — tags: focus, events; prereq: CH01, CH04; intermediate; 3 min; LO: delegate focus events. Which event bubbles and is often useful for delegated focus behavior? A) `focusin` — **correct.** B) `focus` — wrong: it does not bubble in the usual DOM model. C) `mouseenter` — wrong: does not bubble. D) `load` on every element — wrong.
9. **QB-CH09-MCQ-09** — tags: observers; prereq: CH01, CH04; intermediate; 3 min; LO: select an observer. Which API is designed to observe element intersection with a root/viewport? A) `MutationObserver` — wrong: DOM mutations. B) `IntersectionObserver` — **correct.** C) `ResizeObserver` — wrong: size changes. D) `PerformanceObserver` — wrong: performance entries.
10. **QB-CH09-MCQ-10** (select TWO) — tags: accessibility, native-controls; prereq: CH01, CH04; intermediate; 4 min; LO: choose accessible baseline practices. Which TWO support robust interaction? A) Use a native button for an action — **correct.** B) Remove all focus indicators — wrong. C) Provide a programmatic label for a form field — **correct.** D) Use color alone for errors — wrong.

#### Conceptual questions (5)

1. **QB-CH09-CON-01** — tags: DOM, host-api; prereq: CH01, CH04; beginner; 3 min; LO: separate language and host. Is the DOM part of the ECMAScript language specification? **Model answer:** No; it is a Web API defined by web platform standards and exposed to JavaScript by browser hosts.
2. **QB-CH09-CON-02** — tags: event-target, currentTarget; prereq: CH01, CH04; beginner; 3 min; LO: explain delegated event context. Explain the difference between target and currentTarget. **Model answer:** Target is where the event originated/was dispatched; currentTarget is the object whose listener is executing now.
3. **QB-CH09-CON-03** — tags: focus-management; prereq: CH01, CH04; advanced; 5 min; LO: explain modal focus. What should a modal dialog do to support keyboard users? **Model answer:** Move focus into the dialog, keep navigation within it where appropriate, close predictably, and restore focus to the invoker; validate against native dialog semantics and assistive tech.
4. **QB-CH09-CON-04** — tags: shadow-dom, events; prereq: CH01, CH04; advanced; 5 min; LO: explain encapsulation boundary. What does Shadow DOM encapsulate, and what should it not be assumed to hide? **Model answer:** It scopes DOM/style relationships and event retargeting; it is not a security boundary and does not automatically make a component accessible.
5. **QB-CH09-CON-05** — tags: aria, semantics; prereq: CH01, CH04; intermediate; 4 min; LO: prefer native controls. Why is adding ARIA to a generic element not always better than native HTML? **Model answer:** Native controls already provide role/state/keyboard behavior; ARIA changes semantics but does not supply missing interaction behavior by itself.

#### Output predictions (5)

All five: **browser prediction, not locally executed**. Assume ordinary bubbling `click` and the stated tree/listeners.

1. **QB-CH09-PRED-01** — tags: bubbling, order; prereq: CH01, CH04; intermediate; 3 min; LO: trace bubble order. Ancestors `outer` and `inner` each register a bubbling listener; a child button is clicked. **Expected:** child/target listener first if present, then `inner`, then `outer`. **Why:** bubbling travels from target toward ancestors after target handling.
2. **QB-CH09-PRED-02** — tags: target, currentTarget; prereq: CH01, CH04; beginner; 3 min; LO: predict delegated listener values. A `<ul>` listener handles a click on a nested `<svg>` inside `<button>`. **Expected:** `event.target` may be the SVG; `event.currentTarget` is the UL. **Why:** event origin differs from listener owner.
3. **QB-CH09-PRED-03** — tags: default-action, preventDefault; prereq: CH01, CH04; intermediate; 3 min; LO: distinguish propagation and cancellation. A submit handler calls `event.stopPropagation()` but not `preventDefault()`. **Expected:** propagation stops along the relevant path, but native default submission is not canceled solely by that call. **Why:** propagation and default action are distinct.
4. **QB-CH09-PRED-04** — tags: input-value, attributes; prereq: CH01, CH04; intermediate; 3 min; LO: distinguish live property. Markup has `<input value="seed">`; user types `new`. Compare `input.value` and `getAttribute('value')`. **Expected:** live value is `new`; attribute remains `seed` in ordinary form editing. **Why:** property state and content attribute are distinct.
5. **QB-CH09-PRED-05** — tags: focus-events; prereq: CH01, CH04; intermediate; 3 min; LO: predict bubbling focus behavior. A parent has a bubbling listener for `focus`, then a child receives keyboard focus. **Expected:** parent’s bubbling listener does not receive that `focus` event under the ordinary model; `focusin` or capture can be used. **Why:** `focus` does not bubble.

#### Coding questions (5)

1. **QB-CH09-CODE-01** — tags: safe-dom, textContent; prereq: CH01, CH04; beginner; 6 min; LO: render untrusted text safely. Implement `appendMessage(list,text)` using a list item and text-only insertion. **Solution:** `function appendMessage(list,text){ const li=document.createElement('li'); li.textContent=String(text); list.append(li); return li; }` **Tests:** input `'<img onerror=x>'` appears as text; no image node is created. **Explanation:** `textContent` does not parse markup. **Complexity:** O(n) in text length. **Alternative:** `createTextNode`. **Common mistake:** concatenating input into `innerHTML`.
2. **QB-CH09-CODE-02** — tags: event-delegation, dynamic-list; prereq: CH01, CH04; intermediate; 7 min; LO: delegate list removal. Write `handleListClick(list,event)` that removes the closest `button[data-remove]` row only if the button belongs to `list`. **Solution:** `function handleListClick(list,event){ const button=event.target.closest?.('button[data-remove]'); if(!button||!list.contains(button)) return; button.closest('li')?.remove(); }` **Tests:** nested icon click removes row; unrelated ancestor button does not. **Explanation:** resolve closest actionable control and check containment. **Complexity:** depends on ancestor depth. **Alternative:** direct listeners for a tiny fixed set. **Common mistake:** assuming target is the button.
3. **QB-CH09-CODE-03** — tags: form-validation, DOM; prereq: CH01, CH04; intermediate; 7 min; LO: enhance native form. Add a submit handler that blocks invalid native constraints and announces an inline summary. **Solution:** `function wireForm(form,summary){ form.addEventListener('submit',event=>{ if(!form.reportValidity()){ event.preventDefault(); summary.textContent='Please correct the highlighted fields.'; } }); }` **Tests:** invalid required field blocks; valid form retains native submit. **Explanation:** browser validity API provides baseline validation and focus behavior. **Complexity:** O(fields). **Alternative:** custom validation after usability testing. **Common mistake:** replacing native constraints without matching feedback.
4. **QB-CH09-CODE-04** — tags: focus-management, dialog; prereq: CH01, CH04; advanced; 8 min; LO: return focus after a dialog closes. Implement a small helper remembering the invoker and restoring focus after `close`. **Solution:** `function rememberDialogInvoker(dialog,invoker){ dialog.addEventListener('close',()=>{ if(invoker?.isConnected) invoker.focus(); }); }` **Tests:** connected invoker regains focus; removed invoker is not focused. **Explanation:** lifecycle matters when UI is replaced. **Complexity:** O(1). **Alternative:** native `<dialog>` with explicit tested close workflow. **Common mistake:** assuming `aria-modal` alone manages focus.
5. **QB-CH09-CODE-05** — tags: events, cleanup; prereq: CH01, CH04; intermediate; 7 min; LO: install a disposable listener. Implement `listenOnce(target,type,handler,signal)` with native `addEventListener` options and document its cleanup. **Solution:** `function listenOnce(target,type,handler,signal){ target.addEventListener(type,handler,{once:true,signal}); }` **Tests:** fires once; aborting the signal removes listener before firing. **Explanation:** platform listener options manage lifecycle. **Complexity:** O(1) registration. **Alternative:** explicit `removeEventListener` with same function identity. **Common mistake:** recreating a different callback when removing.

#### Debugging questions (3)

1. **QB-CH09-DEBUG-01** — tags: delegation, target; prereq: CH01, CH04; beginner; 4 min; LO: repair nested-click handling. **Broken:** `if (event.target.matches('.delete')) ...`. **Symptom:** clicking an SVG inside the button does nothing. **Root cause:** target is the nested node. **Fix:** `event.target.closest('.delete')` and verify containment. **Prevention:** trace target/currentTarget from the actual DOM tree.
2. **QB-CH09-DEBUG-02** — tags: safe-dom, XSS; prereq: CH01, CH04; advanced; 5 min; LO: repair unsafe rendering. **Broken:** `panel.innerHTML = comment;`. **Symptom:** markup from user-controlled text becomes active DOM. **Root cause:** HTML parsing sink used with untrusted content. **Fix:** `textContent` or construct trusted nodes; sanitizer only for required rich HTML under reviewed policy. **Prevention:** classify the sink and threat model.
3. **QB-CH09-DEBUG-03** — tags: accessibility, focus; prereq: CH01, CH04; advanced; 5 min; LO: restore focus after modal. **Broken:** close dialog then remove the focused opener from DOM without a fallback. **Symptom:** focus is lost or returns to document body. **Root cause:** focus target no longer exists. **Fix:** restore to a logical surviving control/heading and announce context as needed. **Prevention:** include route changes and removed invokers in keyboard tests.

#### Comparison/design questions (2)

1. **QB-CH09-DESIGN-01** — tags: events, delegation; prereq: CH01, CH04; intermediate; 5 min; LO: choose listener placement. Choose delegation or direct listeners for (a) a dynamic 500-row task list and (b) a single static dialog close button. **Answer:** delegation may simplify dynamic list lifecycle; direct listener is clearer for one stable control. Avoid arbitrary row-count thresholds; consider event type, DOM ownership, and measurement.
2. **QB-CH09-DESIGN-02** — tags: native-vs-custom, accessibility; prereq: CH01, CH04; advanced; 7 min; LO: design an accessible disclosure. Specify native HTML and enhancement for a collapsible help section. **Answer rubric:** button with `aria-expanded` and controlled panel, keyboard behavior, visible focus, initial state without JS, text alternative, and no unnecessary custom role. Confirm actual behavior with keyboard and assistive-technology testing.

#### Chapter mini-project

**QB-CH09-PROJECT-01 — Accessible task list and dialog.** Create semantic add/delete controls, delegated action handling, inline status announcements, and a modal confirmation that restores focus. Include a before/after DOM sketch and event-propagation trace. Manual checklist: keyboard-only operation, focus entry/exit, disabled controls, nested SVG click, safe user text, reduced motion, screen-reader review. Concepts: DOM, events, native controls, ARIA, Shadow DOM boundary awareness.

### CH10 — Networking, Fetch, CORS & Real-Time Data

#### MCQs (10)

1. **QB-CH10-MCQ-01** — tags: fetch, status; prereq: CH08, CH09; beginner; 2 min; LO: handle HTTP errors. A fetch to a server that returns 404 normally: A) rejects automatically — wrong: valid HTTP responses fulfill. B) fulfills with a `Response` whose `ok` is false — **correct.** C) returns `null` — wrong. D) retries forever — wrong.
2. **QB-CH10-MCQ-02** — tags: Response.json, parsing; prereq: CH08, CH09; intermediate; 3 min; LO: handle body parsing. If a response body is malformed JSON, which operation normally rejects? A) `fetch()` before any response — wrong: fetch may fulfill. B) `response.json()` — **correct:** body parsing can reject. C) `response.ok` — wrong: it is a boolean property. D) `new URL()` — wrong.
3. **QB-CH10-MCQ-03** — tags: CORS, browser-security; prereq: CH08, CH09; intermediate; 4 min; LO: explain CORS. CORS primarily controls: A) whether any server accepts a TCP connection — wrong. B) whether browser script can access a cross-origin response under policy — **correct.** C) whether a user is authorized to pay — wrong. D) whether DNS resolves — wrong.
4. **QB-CH10-MCQ-04** — tags: preflight, CORS; prereq: CH08, CH09; advanced; 4 min; LO: recognize preflight triggers. Which can cause a CORS preflight? A) A non-safelisted request header such as `Authorization` — **correct.** B) Every simple GET request — wrong. C) A CSS class change — wrong. D) A same-origin fragment navigation — wrong.
5. **QB-CH10-MCQ-05** — tags: credentials, CORS; prereq: CH08, CH09; advanced; 4 min; LO: configure credentialed CORS correctly. For a credentialed cross-origin fetch, can the server use `Access-Control-Allow-Origin: *`? A) Yes, always — wrong. B) No; it must allow the specific origin and permit credentials — **correct.** C) CORS headers are never checked with credentials — wrong. D) The browser rewrites `*` to the current origin — wrong.
6. **QB-CH10-MCQ-06** — tags: AbortController, fetch; prereq: CH08, CH09; intermediate; 3 min; LO: cancel fetch. How is an AbortSignal passed to fetch? A) `fetch(url, { signal: controller.signal })` — **correct.** B) `fetch(url).cancel()` — wrong: not the standard pattern. C) `fetch.abort(url)` — wrong. D) `await controller.abort(fetch)` — wrong.
7. **QB-CH10-MCQ-07** — tags: HTTP-methods, idempotency; prereq: CH08, CH09; advanced; 4 min; LO: design safe retries. Why is blindly retrying a payment POST dangerous? A) POST cannot contain JSON — wrong. B) The first request may have succeeded, so retry can duplicate the charge — **correct.** C) HTTP never retries — wrong. D) CORS blocks every POST — wrong.
8. **QB-CH10-MCQ-08** — tags: real-time, SSE; prereq: CH08, CH09; intermediate; 3 min; LO: choose server push. SSE is most naturally suited to: A) one-way server-to-client event streams — **correct.** B) arbitrary bidirectional binary chat only — wrong. C) local DOM mutation — wrong. D) database transactions — wrong.
9. **QB-CH10-MCQ-09** — tags: real-time, WebSocket; prereq: CH08, CH09; intermediate; 3 min; LO: choose bidirectional transport. WebSocket provides: A) full-duplex communication after connection setup — **correct.** B) only one server-sent event stream — wrong. C) automatic durable message storage — wrong. D) built-in application authentication/authorization — wrong.
10. **QB-CH10-MCQ-10** (select TWO) — tags: resilient-ui, network; prereq: CH08, CH09; intermediate; 4 min; LO: model fetch states. Which TWO are useful explicit UI states? A) loading — **correct.** B) success — **correct.** C) “invisible error with no recovery” — wrong. D) “request is always successful” — wrong.

#### Conceptual questions (5)

1. **QB-CH10-CON-01** — tags: fetch, HTTP; prereq: CH08, CH09; beginner; 3 min; LO: explain fetch contract. Why check `response.ok` before parsing an expected success payload? **Model answer:** Fetch fulfills for HTTP error statuses; `ok` lets the application apply a status policy before treating the body as success data.
2. **QB-CH10-CON-02** — tags: CORS, security; prereq: CH08, CH09; intermediate; 4 min; LO: separate CORS from server authorization. Does a successful CORS response prove the user may access the data? **Model answer:** No. CORS is a browser response-sharing policy; server authentication and authorization remain mandatory.
3. **QB-CH10-CON-03** — tags: preflight, headers; prereq: CH08, CH09; advanced; 5 min; LO: explain preflight. What is a CORS preflight and why might a browser send one? **Model answer:** An `OPTIONS` request asks whether the cross-origin method/headers are permitted before a non-simple request; not every request needs it.
4. **QB-CH10-CON-04** — tags: pagination, cursor; prereq: CH08, CH09; intermediate; 4 min; LO: choose pagination. What benefit can cursor pagination provide over offset pagination in a changing dataset? **Model answer:** A stable continuation token can reduce inconsistencies from inserts/deletes shifting offsets, though API semantics and sort stability matter.
5. **QB-CH10-CON-05** — tags: retries, resilience; prereq: CH08, CH09; advanced; 5 min; LO: design retry conditions. What should a retry policy specify beyond a number of attempts? **Model answer:** Which errors/statuses retry, idempotency, backoff/jitter, timeout/cancellation, `Retry-After`, user feedback, and a maximum elapsed budget.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics**, using constructed local objects only; no network request is sent.

1. **QB-CH10-PRED-01** — tags: Response, status; prereq: CH08, CH09; intermediate; 3 min; LO: distinguish status from rejection. `const r=new Response('no',{status:404}); console.log(r.ok,r.status);`. **Expected:** `false 404`. **Why:** a constructed HTTP response object can represent an error status while still being a fulfilled value.
2. **QB-CH10-PRED-02** — tags: URLSearchParams; prereq: CH08, CH09; beginner; 3 min; LO: serialize query values. `const p=new URLSearchParams({q:'tea & cake'}); console.log(p.get('q'),p.toString());`. **Expected:** first value `tea & cake`; serialized form contains percent-encoded separators/spaces (exact encoding follows URLSearchParams serialization, commonly `q=tea+%26+cake`). **Why:** data is encoded as a query parameter, not concatenated raw.
3. **QB-CH10-PRED-03** — tags: Headers; prereq: CH08, CH09; intermediate; 3 min; LO: read normalized header. `const h=new Headers({'Content-Type':'application/json'}); console.log(h.get('content-type'));`. **Expected:** `application/json`. **Why:** header names are case-insensitive.
4. **QB-CH10-PRED-04** — tags: Promise, response; prereq: CH08, CH09; intermediate; 3 min; LO: trace result order. `Promise.all([Promise.resolve(404),Promise.resolve(200)]).then(console.log);`. **Expected:** `[404,200]`. **Why:** Promise.all preserves input order; values themselves are not interpreted as HTTP statuses.
5. **QB-CH10-PRED-05** — tags: CORS, host-policy; prereq: CH08, CH09; advanced; 4 min; LO: distinguish browser and server. A browser console reports a CORS block while the same endpoint responds in a server-side client. **Expected:** the server-side client may read it because browser CORS enforcement does not generally govern that environment. **Why:** same HTTP response can be accessible to non-browser clients; this says nothing about authorization.

#### Coding questions (5)

1. **QB-CH10-CODE-01** — tags: fetch, status; prereq: CH08, CH09; intermediate; 7 min; LO: reject non-OK responses. Implement `readJson(response)` that throws a useful error for non-OK status and otherwise parses JSON. **Solution:** `async function readJson(response){ if(!response.ok) throw new Error(`HTTP ${response.status}`); return response.json(); }` **Tests:** status 200 JSON -> parsed value; status 404 -> error includes 404; malformed body rejects during parsing. **Explanation:** HTTP status and body parsing are separate failures. **Complexity:** O(body size). **Alternative:** return a tagged result. **Common mistake:** catch every error and silently return `{}`.
2. **QB-CH10-CODE-02** — tags: URLSearchParams; prereq: CH08, CH09; beginner; 5 min; LO: add optional filter. Implement `catalogUrl(base,query,category)` using URL APIs. **Solution:** `function catalogUrl(base,query,category){ const url=new URL(base); if(query) url.searchParams.set('q',query); if(category) url.searchParams.set('category',category); return url.href; }` **Tests:** special characters round-trip through `searchParams.get`; omitted values are absent. **Explanation:** centralizes escaping and parameter merging. **Complexity:** O(n) serialization. **Alternative:** `URLSearchParams` with relative base resolution. **Common mistake:** string-concatenating untrusted input.
3. **QB-CH10-CODE-03** — tags: retry-policy; prereq: CH08, CH09; intermediate; 6 min; LO: classify retry statuses. Implement pure `retryableStatus(status)` for 429 and 5xx. **Solution:** `const retryableStatus = status => status === 429 || (status >= 500 && status <= 599);` **Tests:** 429/503 -> true; 404/401/600 -> false. **Explanation:** explicit HTTP range. **Complexity:** O(1). **Alternative:** API-specific retry list including `Retry-After`. **Common mistake:** retrying every 4xx or payment mutation.
4. **QB-CH10-CODE-04** — tags: UI-state, discriminated-union; prereq: CH08, CH09; intermediate; 7 min; LO: model request states. Implement `viewFor(result)` for `{status:'loading'|'error'|'success', data}`; success with empty array yields `empty`. **Solution:** `function viewFor(r){ if(r.status==='loading') return 'loading'; if(r.status==='error') return 'error'; if(r.status==='success') return r.data.length ? 'results' : 'empty'; throw new TypeError('Unknown status'); }` **Tests:** loading -> loading; success `[]` -> empty; success `[1]` -> results. **Explanation:** explicit state branches prevent ambiguous booleans. **Complexity:** O(1) besides checking length. **Alternative:** state-specific components. **Common mistake:** conflating empty and error.
5. **QB-CH10-CODE-05** — tags: cancellation, fetch; prereq: CH08, CH09; advanced; 8 min; LO: compose request signal. Implement `combinedSignal(controller,timeoutMs)` using `AbortSignal.any` and `AbortSignal.timeout` only when present; otherwise explain fallback. **Solution:** `function combinedSignal(controller,ms){ if(typeof AbortSignal.any!=='function'||typeof AbortSignal.timeout!=='function') throw new Error('Provide a compatible fallback'); return AbortSignal.any([controller.signal,AbortSignal.timeout(ms)]); }` **Tests:** unsupported API -> explicit error; compatible host -> combined signal. **Explanation:** support is feature-dependent. **Complexity:** O(number of signals). **Alternative:** manage one controller and timeout manually. **Common mistake:** claiming every browser supports the newer methods.

#### Debugging questions (3)

1. **QB-CH10-DEBUG-01** — tags: fetch, HTTP; prereq: CH08, CH09; beginner; 4 min; LO: repair status handling. **Broken:** `fetch(url).catch(showError)` with a 404 response. **Symptom:** no error UI until body parsing fails. **Root cause:** HTTP status does not by itself reject fetch. **Fix:** check `response.ok` and apply status policy. **Prevention:** test 4xx/5xx independently from network failures.
2. **QB-CH10-DEBUG-02** — tags: CORS, credentials; prereq: CH08, CH09; advanced; 5 min; LO: fix credentialed CORS. **Broken:** credentialed cross-origin fetch plus server `Access-Control-Allow-Origin: *`. **Symptom:** browser blocks script access. **Root cause:** wildcard is incompatible with credentialed response sharing. **Fix:** allow a specific trusted origin and explicitly allow credentials, with appropriate `Vary: Origin` caching. **Prevention:** CORS config is not authorization.
3. **QB-CH10-DEBUG-03** — tags: retries, idempotency; prereq: CH08, CH09; advanced; 5 min; LO: prevent duplicate mutation. **Broken:** retry payment POST after timeout with no idempotency key. **Symptom:** duplicate charge may occur if first request succeeded but response was lost. **Root cause:** client cannot infer server outcome from timeout. **Fix:** server-supported idempotency key and reconciliation/status query. **Prevention:** retry only operations with defined idempotent semantics.

#### Comparison/design questions (2)

1. **QB-CH10-DESIGN-01** — tags: SSE-vs-WebSocket; prereq: CH08, CH09; intermediate; 6 min; LO: choose real-time transport. Choose for a one-way stock/event feed and for interactive two-way chat. **Answer:** SSE is a natural HTTP-based server-to-client stream; WebSocket supports bidirectional messaging. Compare reconnect, proxy, authorization, framing, and operational needs rather than assuming one is universally faster.
2. **QB-CH10-DESIGN-02** — tags: cursor-pagination, UI-resilience; prereq: CH08, CH09; advanced; 7 min; LO: design catalog loading. Define a paginated catalog with loading, empty, error, retry, cancellation, and back/forward URL restoration. **Answer rubric:** stable sort/cursor contract, `Response.ok`, bounded retry policy, stale-request guard, accessible status, and preserving user state on error.

#### Chapter mini-project

**QB-CH10-PROJECT-01 — Resilient catalog state machine.** Design an API-driven catalog with query parameters, cursor pagination, and loading/error/empty/results states. Provide endpoint contract examples, retry decision table, and sequence trace for out-of-order responses. Manual checklist: 404, 429, 500, offline, malformed JSON, abort, browser Back/Forward, and duplicate mutation prevention. Concepts: Fetch, CORS boundary, HTTP status, URL state, cancellation, real-time alternatives.

### CH11 — Browser Capabilities, Storage, Workers & Privacy

#### MCQs (10)

1. **QB-CH11-MCQ-01** — tags: localStorage, persistence; prereq: CH09, CH10; beginner; 3 min; LO: choose storage. Which is true of `localStorage`? A) It is synchronous string-key/string-value storage scoped by origin — **correct.** B) It stores arbitrary object references — wrong: values are strings. C) It is a secure secret vault — wrong: same-origin scripts/profile can access it. D) It is shared with every origin — wrong.
2. **QB-CH11-MCQ-02** — tags: storage, privacy; prereq: CH09, CH10; intermediate; 3 min; LO: protect secrets. Why not store a private API secret in browser storage? A) Storage is unavailable in browsers — wrong. B) Client-side data can be inspected/modified by the user and exposed to same-origin script compromise — **correct.** C) JSON cannot represent strings — wrong. D) Cookies always encrypt it — wrong.
3. **QB-CH11-MCQ-03** — tags: IndexedDB; prereq: CH09, CH10; intermediate; 3 min; LO: choose larger structured storage. Which is a common fit for IndexedDB? A) Structured records and larger asynchronous client-side datasets — **correct.** B) Styling one element — wrong. C) A few scalar preferences needing synchronous access — wrong: small string preferences are a better fit for Web Storage; IndexedDB is asynchronous and suited to structured records. D) Server authorization — wrong.
4. **QB-CH11-MCQ-04** — tags: workers, DOM; prereq: CH09, CH10; intermediate; 3 min; LO: know worker boundaries. A dedicated Web Worker normally: A) directly manipulates the document DOM — wrong: workers lack direct DOM access. B) runs script in a separate worker context and communicates by messages — **correct.** C) automatically shares all objects by reference — wrong. D) bypasses origin/security policies — wrong.
5. **QB-CH11-MCQ-05** — tags: service-worker, offline; prereq: CH09, CH10; advanced; 4 min; LO: explain service worker. A Service Worker is primarily: A) a page-local DOM helper — wrong. B) a network-intercepting event-driven worker with lifecycle/cache patterns — **correct.** C) a permanent process guaranteed never to stop — wrong. D) an unrestricted file-system daemon — wrong.
6. **QB-CH11-MCQ-06** — tags: permissions, privacy; prereq: CH09, CH10; intermediate; 3 min; LO: treat permissions. Which is the soundest permission design? A) Request every device permission at initial page load — wrong: surprise and unnecessary access. B) Request a capability only after a clear user action and explain its purpose — **correct.** C) Treat permission grant as permanent — wrong: users can revoke/change. D) Assume permission APIs behave identically everywhere — wrong.
7. **QB-CH11-MCQ-07** — tags: URL, history; prereq: CH09, CH10; beginner; 3 min; LO: share application state. Why place shareable filters in the URL? A) It makes them secret — wrong. B) Users can copy, bookmark, and navigate history with the state — **correct.** C) It prevents server access — wrong. D) It stores them permanently without user consent — wrong.
8. **QB-CH11-MCQ-08** — tags: clipboard, permissions; prereq: CH09, CH10; intermediate; 3 min; LO: understand clipboard boundary. Clipboard access may be subject to: A) secure-context/user-activation/permission policies depending on API and browser — **correct.** B) no restrictions ever — wrong. C) ECMAScript only — wrong: host API. D) being available in Node.js page context — wrong.
9. **QB-CH11-MCQ-09** — tags: Canvas, SVG; prereq: CH09, CH10; intermediate; 3 min; LO: compare graphics. Which is a reasonable difference? A) SVG is a DOM-based vector description; Canvas is a drawing surface whose pixels/commands are managed imperatively — **correct.** B) Canvas is always more accessible — wrong. C) SVG cannot be scaled — wrong. D) Both are ECMAScript built-ins — wrong: browser APIs/elements.
10. **QB-CH11-MCQ-10** (select TWO) — tags: storage, resilience; prereq: CH09, CH10; intermediate; 4 min; LO: handle browser storage robustly. Which TWO are sound? A) Catch parse/storage failures and provide a fallback — **correct.** B) Treat browser storage as guaranteed unlimited — wrong. C) Version persisted data and migrate or discard invalid records — **correct.** D) Store authentication secrets in localStorage — wrong.

#### Conceptual questions (5)

1. **QB-CH11-CON-01** — tags: browser-vs-core; prereq: CH09, CH10; beginner; 3 min; LO: separate host APIs. Why is `localStorage` not part of ECMAScript? **Model answer:** It is a browser host API defined by the web platform, not a built-in language value/operation available in every JavaScript runtime.
2. **QB-CH11-CON-02** — tags: storage, XSS; prereq: CH09, CH10; advanced; 5 min; LO: reason about storage risk. How can an XSS bug affect data stored in localStorage? **Model answer:** Same-origin malicious script can often read/modify it; avoiding secrets and reducing script injection risk limits impact but does not replace server controls.
3. **QB-CH11-CON-03** — tags: workers, messaging; prereq: CH09, CH10; intermediate; 4 min; LO: communicate with workers. What is a main-thread/worker communication pattern? **Model answer:** Send structured messages; the worker handles computation and returns results, with explicit transfer/clone semantics and cancellation/lifecycle policy.
4. **QB-CH11-CON-04** — tags: offline, service-workers; prereq: CH09, CH10; advanced; 5 min; LO: explain offline limits. Why does caching static assets not automatically make an app fully offline? **Model answer:** Data writes, stale data, authentication expiry, migrations, conflict resolution, and uncached routes still need explicit policy.
5. **QB-CH11-CON-05** — tags: permissions, privacy; prereq: CH09, CH10; intermediate; 4 min; LO: explain least privilege. What does progressive permission request mean? **Model answer:** Ask only when the user requests a feature that needs a capability, explain why, and recover gracefully if denied or revoked.

#### Output predictions (5)

All five: **Node.js v22.22.3 core/URL semantics**; browser storage/permission behavior is **not executed** and is labeled browser prediction.

1. **QB-CH11-PRED-01** — tags: URLSearchParams; prereq: CH09, CH10; beginner; 3 min; LO: parse URL state. `const u=new URL('https://example.test/?tag=js&tag=web'); console.log(u.searchParams.getAll('tag').join(','));`. **Expected:** `js,web`. **Why:** repeated query keys are preserved by `getAll`.
2. **QB-CH11-PRED-02** — tags: JSON-storage; prereq: CH09, CH10; beginner; 3 min; LO: predict serialization. `console.log(JSON.stringify({theme:'dark',done:false}));`. **Expected:** `{"theme":"dark","done":false}`. **Why:** JSON serializes supported own data properties; storage APIs would store this as a string.
3. **QB-CH11-PRED-03** — tags: localStorage, browser; prereq: CH09, CH10; intermediate; 3 min; LO: interpret storage types. Browser prediction: `localStorage.setItem('n', 2); typeof localStorage.getItem('n')`. **Expected:** `'string'`. **Why:** storage values are strings; not run here.
4. **QB-CH11-PRED-04** — tags: worker, host; prereq: CH09, CH10; intermediate; 3 min; LO: identify DOM access. Browser prediction: a dedicated worker evaluates `typeof document`. **Expected:** `'undefined'` in a standard dedicated worker global. **Why:** workers do not expose the document DOM; not run here.
5. **QB-CH11-PRED-05** — tags: storage, migration; prereq: CH09, CH10; advanced; 4 min; LO: reason about malformed persistence. Browser prediction: `JSON.parse(localStorage.getItem('prefs'))` when value is `'{'`. **Expected:** `SyntaxError`; no automatic reset occurs. **Why:** parsing malformed JSON throws; not run here.

#### Coding questions (5)

1. **QB-CH11-CODE-01** — tags: storage, safe-parse; prereq: CH09, CH10; intermediate; 7 min; LO: read versioned preferences defensively. Implement `readPrefs(storage,key)` returning `{theme:'system'}` on missing/invalid data. **Solution:** `function readPrefs(storage,key){ try { const raw=storage.getItem(key); if(raw===null) return {theme:'system'}; const value=JSON.parse(raw); return value && typeof value==='object' && typeof value.theme==='string' ? value : {theme:'system'}; } catch { return {theme:'system'}; } }` **Tests:** missing, malformed JSON, valid theme. **Explanation:** storage can fail and data may be stale/untrusted. **Complexity:** O(serialized size). **Alternative:** schema validator. **Common mistake:** assuming storage access never throws.
2. **QB-CH11-CODE-02** — tags: browser-storage, write; prereq: CH09, CH10; intermediate; 6 min; LO: report persistence failure. Implement `writeJson(storage,key,value)` returning boolean and catching serialization/storage errors. **Solution:** `function writeJson(storage,key,value){ try { const text=JSON.stringify(value); if(text===undefined) return false; storage.setItem(key,text); return true; } catch { return false; } }` **Tests:** serializable object -> true; circular object -> false; quota/security exception -> false. **Explanation:** serialization and storage can both fail. **Complexity:** O(serialized size). **Alternative:** IndexedDB for async structured persistence. **Common mistake:** reporting success before `setItem` completes.
3. **QB-CH11-CODE-03** — tags: URL, filters; prereq: CH09, CH10; beginner; 6 min; LO: update shareable query state. Implement `setQuery(urlText,key,value)` returning a new URL string. **Solution:** `function setQuery(urlText,key,value){ const url=new URL(urlText); if(value===null) url.searchParams.delete(key); else url.searchParams.set(key,String(value)); return url.href; }` **Tests:** replace prior `q`; null deletes. **Explanation:** URL API preserves other parameters. **Complexity:** O(n) parse/serialize. **Alternative:** router abstraction. **Common mistake:** dropping the hash/path while rebuilding a string manually.
4. **QB-CH11-CODE-04** — tags: worker-messaging; prereq: CH09, CH10; advanced; 8 min; LO: define a worker message contract. Write a browser main-thread helper that sends `{id, text}` and resolves on matching `{id, result}` while cleaning its listener. **Solution sketch:** `function request(worker,id,text){ return new Promise((resolve,reject)=>{ const onMessage=e=>{ if(e.data?.id!==id) return; worker.removeEventListener('message',onMessage); resolve(e.data.result); }; worker.addEventListener('message',onMessage); worker.postMessage({id,text}); }); }` **Tests:** matching response resolves; unrelated message is ignored. **Explanation:** correlate request/response IDs; a production version also handles worker errors/timeouts/abort. **Complexity:** O(1) bookkeeping. **Alternative:** message router. **Common mistake:** removing a different callback identity.
5. **QB-CH11-CODE-05** — tags: capability-detection; prereq: CH09, CH10; intermediate; 6 min; LO: feature-detect optional clipboard. Implement `copyText(text)` using Clipboard API if present, otherwise return a clear unsupported error. **Solution:** `async function copyText(text){ if(!globalThis.navigator?.clipboard?.writeText) throw new Error('Clipboard unavailable'); await navigator.clipboard.writeText(String(text)); }` **Tests:** unavailable -> rejected Promise; supported secure context with permission/user activation -> writes text. **Explanation:** capability check plus host permission remains necessary. **Complexity:** O(n) in text size. **Alternative:** user-selectable text and manual copy. **Common mistake:** assuming API presence guarantees permission.

#### Debugging questions (3)

1. **QB-CH11-DEBUG-01** — tags: storage, JSON; prereq: CH09, CH10; intermediate; 4 min; LO: recover malformed data. **Broken:** app parses persisted JSON at startup with no catch. **Symptom:** corrupt preference prevents page initialization. **Root cause:** persisted data is not guaranteed valid. **Fix:** validate/version data and recover to defaults. **Prevention:** test malformed, old, and unavailable storage.
2. **QB-CH11-DEBUG-02** — tags: workers, DOM; prereq: CH09, CH10; beginner; 3 min; LO: move DOM work to host. **Broken:** worker calls `document.querySelector`. **Symptom:** `document` is undefined. **Root cause:** dedicated workers have no direct DOM. **Fix:** send data to main thread for rendering; keep CPU work in worker. **Prevention:** define a message boundary.
3. **QB-CH11-DEBUG-03** — tags: privacy, permissions; prereq: CH09, CH10; advanced; 5 min; LO: repair overbroad permission request. **Broken:** asks for location permission on initial page load without context. **Symptom:** users deny or abandon. **Root cause:** request is premature and unexplained. **Fix:** request after a clear location-dependent action, explain use, and offer manual alternative. **Prevention:** least privilege and denial-path testing.

#### Comparison/design questions (2)

1. **QB-CH11-DESIGN-01** — tags: localStorage-vs-IndexedDB; prereq: CH09, CH10; intermediate; 5 min; LO: choose persistence. Choose storage for a tiny theme preference, a large offline notes library, and a server-authoritative account balance. **Answer:** localStorage may suit tiny string preference; IndexedDB suits larger async structured client data; account balance remains server-authoritative. Explain quota/privacy and stale data.
2. **QB-CH11-DESIGN-02** — tags: canvas-svg, accessibility; prereq: CH09, CH10; advanced; 7 min; LO: choose graphics layer. Design a chart needing keyboard inspection and responsive labels. **Answer rubric:** SVG may expose individual shapes to DOM/AT with careful names; Canvas may suit dense drawing but needs an accessible equivalent (table/text/controls). Choose based on complexity, performance, interaction, and testability.

#### Chapter mini-project

**QB-CH11-PROJECT-01 — Private offline reading list.** Design a local reading list with versioned records, export/import, quota/error handling, and optional offline shell. Include a data schema and worker-message sketch for search. Manual checklist: unavailable storage, malformed import, private-browsing constraints, user deletion, permission denial, and no secrets in client storage. Concepts: localStorage/IndexedDB, service workers, workers, privacy, URL/history, capability detection.

### CH12 — Engineering, Debugging, Testing & Tooling

#### MCQs (10)

1. **QB-CH12-MCQ-01** — tags: debugging, workflow; prereq: CH07, CH08; beginner; 3 min; LO: order debugging work. Which is a disciplined first step when an intermittent bug is reported? A) Rewrite the module immediately — wrong. B) Reproduce and record conditions — **correct.** C) Delete the test suite — wrong. D) Add retries everywhere — wrong.
2. **QB-CH12-MCQ-02** — tags: unit-tests; prereq: CH07, CH08; beginner; 2 min; LO: define unit test. A unit test usually focuses on: A) a small unit with controlled dependencies — **correct.** B) only production user analytics — wrong. C) the whole live deployment — wrong. D) browser pixels exclusively — wrong.
3. **QB-CH12-MCQ-03** — tags: integration-tests; prereq: CH07, CH08; intermediate; 3 min; LO: distinguish integration testing. An integration test primarily checks: A) components working together across a boundary — **correct.** B) one expression’s arithmetic only — wrong. C) UI color preference only — wrong. D) package version syntax — wrong.
4. **QB-CH12-MCQ-04** — tags: lint-format; prereq: CH07, CH08; beginner; 3 min; LO: distinguish tooling jobs. A formatter primarily: A) enforces consistent source layout — **correct.** B) proves runtime correctness — wrong. C) secures user data automatically — wrong. D) bundles modules — wrong.
5. **QB-CH12-MCQ-05** — tags: npm-lockfile; prereq: CH07, CH08; intermediate; 3 min; LO: explain lockfiles. Why commit a lockfile for an application? A) It records a resolved dependency tree for reproducible installs — **correct.** B) It guarantees every dependency is secure — wrong. C) It replaces source code — wrong. D) It prevents all transitive updates forever — wrong; updates can be intentional.
6. **QB-CH12-MCQ-06** — tags: bundling, transpilation; prereq: CH07, CH08; intermediate; 3 min; LO: distinguish build stages. Which statement is accurate? A) Bundling combines/rewrites dependency assets; transpilation transforms source syntax/constructs — **correct.** B) They are always the same operation — wrong. C) Transpilation is browser rendering — wrong. D) Bundling validates business rules — wrong.
7. **QB-CH12-MCQ-07** — tags: source-maps; prereq: CH07, CH08; intermediate; 3 min; LO: explain source maps. Source maps help: A) relate generated output locations to original sources for debugging — **correct.** B) encrypt JavaScript — wrong. C) validate JSON at runtime — wrong. D) remove all bugs — wrong.
8. **QB-CH12-MCQ-08** — tags: ESM, CommonJS; prereq: CH07, CH08; intermediate; 3 min; LO: compare module systems. Static ESM imports are generally: A) syntactically analyzable before module execution — **correct.** B) always computed at runtime like arbitrary expressions — wrong. C) browser DOM methods — wrong. D) a type checker — wrong.
9. **QB-CH12-MCQ-09** — tags: testing, determinism; prereq: CH07, CH08; intermediate; 3 min; LO: isolate tests. Why inject a clock or network client into a unit? A) To control nondeterministic dependencies in tests — **correct.** B) To make code less testable — wrong. C) To avoid production error handling — wrong. D) To compile JavaScript to HTML — wrong.
10. **QB-CH12-MCQ-10** (select TWO) — tags: package-security, maintenance; prereq: CH07, CH08; advanced; 4 min; LO: maintain dependencies responsibly. Which TWO are sound? A) Review dependency provenance and updates — **correct.** B) Assume a popular package cannot be compromised — wrong. C) Keep dependencies minimal and update deliberately — **correct.** D) Ignore lockfile changes — wrong.

#### Conceptual questions (5)

1. **QB-CH12-CON-01** — tags: reproduce, debugging; prereq: CH07, CH08; beginner; 3 min; LO: describe minimal reproduction. Why create a minimal reproducible case? **Model answer:** It removes unrelated variables, clarifies the triggering conditions, and makes cause/effect easier to test.
2. **QB-CH12-CON-02** — tags: testing-pyramid; prereq: CH07, CH08; intermediate; 4 min; LO: balance test levels. Why not rely only on end-to-end tests? **Model answer:** They can be slower and more fragile; unit/integration tests provide narrower failure localization, while E2E checks critical user flows.
3. **QB-CH12-CON-03** — tags: linting, types; prereq: CH07, CH08; intermediate; 4 min; LO: distinguish static checks. What can a linter catch that formatting usually does not? **Model answer:** Some suspicious patterns, unused variables, and rule violations; formatting mainly enforces presentation and neither proves program correctness.
4. **QB-CH12-CON-04** — tags: dependencies, supply-chain; prereq: CH07, CH08; advanced; 5 min; LO: explain lockfile limits. What does a lockfile not guarantee? **Model answer:** It does not prove packages are safe, bug-free, licensed appropriately, or available forever; it pins a resolution that still needs review.
5. **QB-CH12-CON-05** — tags: source-maps, production; prereq: CH07, CH08; intermediate; 4 min; LO: explain source-map trade-off. What should teams consider before publishing source maps? **Model answer:** Debug value, disclosure of source/comments, access controls, deployment policy, and consistency between map and deployed artifact.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics**, manual expectation.

1. **QB-CH12-PRED-01** — tags: exceptions, try-catch; prereq: CH07, CH08; beginner; 3 min; LO: trace exception handling. `try { throw new Error('x'); } catch (e) { console.log(e.message); }`. **Expected:** `x`. **Why:** synchronous throw transfers control to matching catch.
2. **QB-CH12-PRED-02** — tags: Promise, catch; prereq: CH07, CH08; intermediate; 3 min; LO: trace rejection recovery. `Promise.reject('bad').catch(x=>x+'!').then(console.log);`. **Expected:** `bad!`. **Why:** catch returns a fulfilled Promise with its return value.
3. **QB-CH12-PRED-03** — tags: Map, tests; prereq: CH07, CH08; beginner; 2 min; LO: predict deterministic map order. `const m=new Map([['b',2],['a',1]]); console.log([...m.keys()].join(','));`. **Expected:** `b,a`. **Why:** Map iteration follows insertion order.
4. **QB-CH12-PRED-04** — tags: ESM, strict; prereq: CH07, CH08; intermediate; 3 min; LO: predict undeclared assignment. In ESM, `accidental = 1;`. **Expected:** `ReferenceError`. **Why:** module code is strict; undeclared assignment does not create an accidental global.
5. **QB-CH12-PRED-05** — tags: test-double, dependency-injection; prereq: CH07, CH08; intermediate; 4 min; LO: predict injected behavior. `function greet(clock){return 'hour '+clock();} console.log(greet(()=>9));`. **Expected:** `hour 9`. **Why:** the supplied dependency determines output, making the test deterministic.

#### Coding questions (5)

1. **QB-CH12-CODE-01** — tags: custom-errors, cause; prereq: CH07, CH08; intermediate; 7 min; LO: preserve error context. Implement `loadConfig(read)` wrapping a lower-level failure in a `ConfigError` with `{cause}`. **Solution:** `class ConfigError extends Error { constructor(message,options){ super(message,options); this.name='ConfigError'; } } async function loadConfig(read){ try{return await read();} catch(cause){ throw new ConfigError('Could not load configuration',{cause}); } }` **Tests:** success passes through; rejection becomes ConfigError with cause. **Explanation:** preserves causal chain while adding domain context. **Complexity:** dominated by `read`. **Alternative:** tagged result type. **Common mistake:** discarding original error.
2. **QB-CH12-CODE-02** — tags: unit-tests, assertions; prereq: CH07, CH08; beginner; 6 min; LO: write a tiny pure assertion helper. Implement `assertEqual(actual,expected)` using `Object.is`, throwing a useful error. **Solution:** `function assertEqual(actual,expected){ if(!Object.is(actual,expected)) throw new Error(`Expected ${String(expected)}, got ${String(actual)}`); }` **Tests:** `assertEqual(NaN,NaN)` passes; `assertEqual(0,-0)` throws. **Explanation:** exact comparison semantics are explicit. **Complexity:** O(stringified values) on failure. **Alternative:** established test framework. **Common mistake:** using JSON stringify for equality.
3. **QB-CH12-CODE-03** — tags: dependency-injection, testing; prereq: CH07, CH08; intermediate; 6 min; LO: inject a clock. Implement `makeTimestampLabel(now)` returning a function that formats the injected date’s ISO string. **Solution:** `function makeTimestampLabel(now=()=>new Date()){ return () => now().toISOString(); }` **Tests:** inject `()=>new Date('2020-01-01T00:00:00Z')` -> fixed ISO. **Explanation:** deterministic clock injection. **Complexity:** O(1). **Alternative:** fake timers in a test harness. **Common mistake:** reading `Date.now()` deep inside logic.
4. **QB-CH12-CODE-04** — tags: error-classification; prereq: CH07, CH08; intermediate; 6 min; LO: classify retryable errors. Implement `isAbort(error)` without assuming every error is an `Error` instance. **Solution:** `const isAbort = error => Boolean(error && typeof error==='object' && error.name==='AbortError');` **Tests:** `{name:'AbortError'}` -> true; `null` -> false. **Explanation:** structural check handles cross-realm/host errors better than one realm’s `instanceof`, but use trusted error contracts. **Complexity:** O(1). **Alternative:** standard brand check where available. **Common mistake:** assume every thrown value is an Error.
5. **QB-CH12-CODE-05** — tags: release-checklist; prereq: CH07, CH08; advanced; 8 min; LO: define repeatable release validation. Write a `releaseChecks` array of manual test names for a static JS app. **Solution:** `const releaseChecks=['clean install from lockfile','unit and integration suites','keyboard-only critical flows','reduced-motion mode','CSP/no-eval review','broken-link check','mobile viewport smoke test'];` **Tests:** all categories represented; each item has an owner/result in the external release record. **Explanation:** checklist makes risk visible but is not proof until executed. **Complexity:** O(k) list. **Alternative:** automate deterministic checks. **Common mistake:** claim completion from the existence of a checklist.

#### Debugging questions (3)

1. **QB-CH12-DEBUG-01** — tags: source-maps, debugging; prereq: CH07, CH08; intermediate; 4 min; LO: diagnose stack trace mismatch. **Broken:** production stack points to minified line 1 with no map. **Symptom:** difficult source location. **Root cause:** deployed maps missing/mismatched/not accessible to tooling. **Fix:** publish maps according to policy and ensure artifact version matches. **Prevention:** test maps in staging and restrict sensitive sources appropriately.
2. **QB-CH12-DEBUG-02** — tags: lockfile, reproducibility; prereq: CH07, CH08; intermediate; 4 min; LO: explain installation drift. **Broken:** local works, CI resolves different versions because lockfile is absent/ignored. **Symptom:** nondeterministic dependency behavior. **Root cause:** semver ranges allow newer compatible resolutions. **Fix:** commit and use lockfile-based install. **Prevention:** review lockfile updates and run clean installs.
3. **QB-CH12-DEBUG-03** — tags: testing, flakiness; prereq: CH07, CH08; advanced; 5 min; LO: reduce timing flakiness. **Broken:** test sleeps a fixed 2 seconds then expects a network result. **Symptom:** fails on slow CI and wastes time on fast CI. **Root cause:** arbitrary delay rather than observable condition. **Fix:** await a deterministic promise/event with timeout. **Prevention:** inject network/time dependencies and avoid shared mutable state.

#### Comparison/design questions (2)

1. **QB-CH12-DESIGN-01** — tags: unit-integration-e2e; prereq: CH07, CH08; intermediate; 6 min; LO: allocate tests. Plan tests for a discount calculator, checkout API adapter, and critical checkout journey. **Answer:** unit for pure arithmetic/boundaries, integration for adapter/status/error contract, E2E for user-visible flow and keyboard path. Explain maintenance and diagnostic trade-offs.
2. **QB-CH12-DESIGN-02** — tags: build-tools, framework-independent; prereq: CH07, CH08; advanced; 6 min; LO: choose build pipeline. A small static guide has no runtime transpilation need. Should it add a bundler? **Answer rubric:** not automatically; weigh module support, search/highlighting, asset optimization, build validation, team familiarity, and maintenance. Preserve plain JS portability and no learner-code execution.

#### Chapter mini-project

**QB-CH12-PROJECT-01 — Reproducible checkout test plan.** Write a minimal package/build plan with a lockfile policy, unit/integration/E2E boundary, custom error chain, and debugging report template. Include one deterministic test fixture and one CI-quality gate. Manual checklist: clean install, failing test diagnosis, accessible flow, source-map policy, and dependency review. Concepts: debugging, testing, npm, bundling, transpilation, ESM/CJS, version control.

### CH13 — Performance, Rendering Pipeline & Memory Management

#### MCQs (10)

1. **QB-CH13-MCQ-01** — tags: web-vitals, LCP; prereq: CH08, CH09; intermediate; 3 min; LO: identify LCP. Largest Contentful Paint primarily measures: A) loading performance for the largest visible content — **correct.** B) interaction latency — wrong: INP. C) layout stability — wrong: CLS. D) JavaScript syntax validity — wrong.
2. **QB-CH13-MCQ-02** — tags: web-vitals, INP; prereq: CH08, CH09; intermediate; 3 min; LO: identify responsiveness metric. INP is a field metric for: A) responsiveness across user interactions — **correct.** B) image compression ratio — wrong. C) DNS cache size — wrong. D) cumulative visual movement — wrong: CLS.
3. **QB-CH13-MCQ-03** — tags: web-vitals, CLS; prereq: CH08, CH09; intermediate; 3 min; LO: identify stability metric. CLS concerns: A) unexpected layout shifts — **correct.** B) network request count — wrong. C) time to first byte only — wrong. D) average CPU speed — wrong.
4. **QB-CH13-MCQ-04** — tags: layout-thrashing; prereq: CH08, CH09; intermediate; 4 min; LO: detect forced layout. Why can alternating layout writes and geometry reads in a loop be costly? A) A read may force style/layout calculation after pending writes — **correct.** B) DOM reads always spawn a worker — wrong. C) Browsers cannot measure dimensions — wrong. D) It disables garbage collection — wrong.
5. **QB-CH13-MCQ-05** — tags: requestAnimationFrame; prereq: CH08, CH09; intermediate; 3 min; LO: schedule visual updates. `requestAnimationFrame` is commonly used to: A) align visual updates with rendering opportunities — **correct.** B) guarantee exactly 60 fps — wrong: refresh/device/workload vary. C) run code in parallel — wrong. D) persist state offline — wrong.
6. **QB-CH13-MCQ-06** — tags: debounce, throttle; prereq: CH08, CH09; beginner; 3 min; LO: distinguish rate limits. Debounce usually fires: A) once after activity has been quiet for a delay — **correct.** B) at a fixed maximum interval during continuous input — wrong: throttle. C) before every event — wrong. D) only on page load — wrong.
7. **QB-CH13-MCQ-07** — tags: garbage-collection, reachability; prereq: CH08, CH09; intermediate; 4 min; LO: reason about memory. JavaScript garbage collection generally depends on: A) reachability from roots and engine policy — **correct.** B) source variable name length — wrong. C) object creation date alone — wrong. D) programmer calling `delete` on every object — wrong.
8. **QB-CH13-MCQ-08** — tags: memory-leaks, lifecycle; prereq: CH08, CH09; intermediate; 4 min; LO: identify retained DOM. A detached DOM node can remain alive if: A) a reachable JS object still references it — **correct.** B) its HTML was originally in the document — wrong: detachment alone does not guarantee retention. C) it has no event listeners — wrong: other references can retain it. D) the page uses CSS — wrong.
9. **QB-CH13-MCQ-09** — tags: compositing, animation; prereq: CH08, CH09; advanced; 4 min; LO: avoid GPU guarantees. Which claim is safest? A) `transform` always runs on GPU — wrong: promotion/hardware path varies. B) `transform`/`opacity` can be compositor-friendly, but verify in target browser — **correct.** C) `width` never causes layout — wrong. D) JavaScript animations are always faster — wrong.
10. **QB-CH13-MCQ-10** (select TWO) — tags: field-vitals, thresholds; prereq: CH08, CH09; advanced; 4 min; LO: use current thresholds correctly. According to the consulted web.dev guidance, which TWO are “good” thresholds? A) LCP ≤ 2.5 s — **correct.** B) INP ≤ 2 s — wrong. C) INP ≤ 200 ms — **correct.** D) CLS ≤ 1.0 — wrong. **Note:** these are field thresholds at the 75th percentile, not per-user guarantees.

#### Conceptual questions (5)

1. **QB-CH13-CON-01** — tags: rendering-pipeline; prereq: CH08, CH09; intermediate; 4 min; LO: explain layout versus paint. Distinguish layout from paint. **Model answer:** Layout computes geometry/positions; paint records visual appearance such as color and shadows. Some changes can require one or both, depending on browser and style.
2. **QB-CH13-CON-02** — tags: debounce, throttle; prereq: CH08, CH09; beginner; 3 min; LO: choose event policy. When is throttle a better fit than debounce? **Model answer:** For continuous input where periodic updates are useful, such as progress feedback during scrolling; debounce suits “wait until quiet” work such as search.
3. **QB-CH13-CON-03** — tags: garbage-collection; prereq: CH08, CH09; intermediate; 4 min; LO: explain non-determinism. Why should code not depend on a garbage collector running at a particular time? **Model answer:** Collection timing/strategy is implementation-controlled and nondeterministic; use explicit cleanup for resources and lifecycle-bound listeners.
4. **QB-CH13-CON-04** — tags: performance-measurement; prereq: CH08, CH09; advanced; 5 min; LO: plan measurement. Why profile a representative interaction before micro-optimizing? **Model answer:** Bottlenecks depend on workload, device, browser, and data; measurement identifies user-visible cost and guards against unhelpful trade-offs.
5. **QB-CH13-CON-05** — tags: core-web-vitals; prereq: CH08, CH09; intermediate; 4 min; LO: distinguish lab and field data. Why can a lab test and real-user INP differ? **Model answer:** Devices, network, interaction patterns, page state, and measurement conditions differ; field data aggregates real interaction distributions and needs segmentation.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics**, for language-only snippets; browser scheduling cases are labeled prediction.

1. **QB-CH13-PRED-01** — tags: debounce, closure; prereq: CH08, CH09; intermediate; 4 min; LO: trace timer reset. A debounced function clears its prior timer on each call; calls happen at t=0, 20, 40 ms with a 50 ms delay. **Expected:** one invocation about 50 ms after the last call, subject to timer scheduling/clamping. **Why:** each call resets the quiet-period timer.
2. **QB-CH13-PRED-02** — tags: memory, references; prereq: CH08, CH09; beginner; 3 min; LO: reason about reachability. `const cache=[]; let node={}; cache.push(node); node=null;`. Is the object necessarily collectible? **Expected:** no; the array still references it. **Why:** removing one reference does not remove all reachable paths.
3. **QB-CH13-PRED-03** — tags: immutable-array, copy; prereq: CH08, CH09; beginner; 2 min; LO: predict copied sort. `const a=[3,1]; const b=a.toSorted((x,y)=>x-y); console.log(a.join(','),b.join(','));`. **Expected:** `3,1 1,3` where the method is supported. **Why:** copying sort leaves the receiver unchanged. **Compatibility:** feature-check `toSorted` in a real target.
4. **QB-CH13-PRED-04** — tags: forced-layout, browser; prereq: CH08, CH09; advanced; 4 min; LO: classify a performance pattern. Browser prediction: in a loop, write `style.width`, then read `offsetWidth` each iteration. **Expected:** browser may synchronously flush style/layout repeatedly; exact cost is engine/page-dependent. **Why:** geometry read can require up-to-date layout; not executed here.
5. **QB-CH13-PRED-05** — tags: CoreWebVitals, measurement; prereq: CH08, CH09; intermediate; 3 min; LO: interpret threshold. A site’s 75th-percentile INP is 180 ms on mobile and 240 ms on desktop. **Expected:** mobile meets the cited “good” threshold; desktop does not. **Why:** compare each device segment against 200 ms; these metrics are not code output.

#### Coding questions (5)

1. **QB-CH13-CODE-01** — tags: debounce, cleanup; prereq: CH08, CH09; intermediate; 8 min; LO: implement cancelable debounce. Implement `debounce(fn,ms)` preserving caller `this`/arguments and exposing `.cancel()`. **Solution:** `function debounce(fn,ms){ let id; function wrapped(...args){ clearTimeout(id); const self=this; id=setTimeout(()=>fn.apply(self,args),ms); } wrapped.cancel=()=>{clearTimeout(id); id=undefined;}; return wrapped; }` **Tests:** repeated calls invoke once after quiet; cancel prevents pending call. **Explanation:** closure retains timer ID. **Complexity:** O(1) state. **Alternative:** leading/trailing options. **Common mistake:** lose `this` or forget cleanup.
2. **QB-CH13-CODE-02** — tags: throttle, time; prereq: CH08, CH09; intermediate; 8 min; LO: implement trailing throttle. Implement a simple trailing throttle that invokes at most once per interval and eventually invokes with latest args. **Solution:** `function throttleLatest(fn,ms){ let timer=null, latest; return function(...args){ latest=[this,args]; if(timer) return; timer=setTimeout(()=>{ timer=null; const [self,a]=latest; fn.apply(self,a); },ms); }; }` **Tests:** bursts during interval produce one call with latest arguments; after idle a later burst can call. **Complexity:** O(1) retained arguments. **Alternative:** leading+trailing policy; define semantics first. **Common mistake:** presenting this policy as equivalent to every throttle.
3. **QB-CH13-CODE-03** — tags: layout, batching; prereq: CH08, CH09; advanced; 7 min; LO: separate reads and writes. Refactor a loop to collect geometry before changing styles. **Solution sketch:** `const heights=items.map(el=>el.offsetHeight); items.forEach((el,i)=>{ el.style.height=(heights[i]+10)+'px'; });` **Tests:** all reads happen before writes in this code path; measure in browser DevTools. **Explanation:** reduces forced read/write alternation. **Complexity:** O(n). **Alternative:** use CSS/layout primitives. **Common mistake:** assume batching eliminates all layout work.
4. **QB-CH13-CODE-04** — tags: memory-lifecycle, listener; prereq: CH08, CH09; intermediate; 6 min; LO: release a listener. Implement a component setup returning a disposer that removes its event listener. **Solution:** `function attach(button,handler){ button.addEventListener('click',handler); return ()=>button.removeEventListener('click',handler); }` **Tests:** call disposer before click; handler no longer runs. **Explanation:** retains callback identity for cleanup. **Complexity:** O(1). **Alternative:** `AbortController` signal option. **Common mistake:** recreating a different function for removal.
5. **QB-CH13-CODE-05** — tags: web-vitals, budget; prereq: CH08, CH09; advanced; 7 min; LO: classify threshold results. Implement pure `vitalStatus(name,value)` for cited good thresholds LCP 2500 ms, INP 200 ms, CLS 0.1, returning `'good'` or `'needs-review'`. **Solution:** `function vitalStatus(name,value){ const limits={LCP:2500,INP:200,CLS:0.1}; if(!Object.hasOwn(limits,name)||!Number.isFinite(value)||value<0) throw new RangeError('Invalid metric'); return value<=limits[name]?'good':'needs-review'; }` **Tests:** LCP 2400 and 2500 -> good; LCP 2501 and INP 201 -> needs-review; CLS 0.1 -> good; unknown `TTFB`, inherited keys `toString`, `constructor`, and `__proto__`, non-finite values, and negative values throw. **Explanation:** encodes selected published thresholds, not a complete quality assessment. **Complexity:** O(1). **Alternative:** richer good/needs-improvement/poor bands. **Common mistake:** call this result proof that a website conforms.

#### Debugging questions (3)

1. **QB-CH13-DEBUG-01** — tags: layout-thrashing; prereq: CH08, CH09; intermediate; 4 min; LO: reduce forced layout. **Broken:** each loop iteration writes a width then reads `offsetHeight`. **Symptom:** repeated layout work. **Root cause:** interleaved invalidation and geometry read. **Fix:** batch reads then writes or restructure with CSS; profile. **Prevention:** inspect performance trace rather than assume.
2. **QB-CH13-DEBUG-02** — tags: memory, listener; prereq: CH08, CH09; intermediate; 4 min; LO: diagnose retained component. **Broken:** route creates listener capturing the component; navigation removes DOM but never unregisters. **Symptom:** memory and callbacks grow across visits. **Root cause:** reachable event target retains callback/closure. **Fix:** dispose listeners/timers on unmount. **Prevention:** test repeated mount/unmount and inspect heap snapshots.
3. **QB-CH13-DEBUG-03** — tags: animation, GPU; prereq: CH08, CH09; advanced; 5 min; LO: repair performance claim. **Broken:** team sets `will-change: transform` on every element assuming guaranteed GPU speed. **Symptom:** memory/compositing overhead with no improvement. **Root cause:** hint is not a universal optimization and layers cost resources. **Fix:** remove blanket hint; measure targeted properties/elements. **Prevention:** treat engine behavior as empirical, not language law.

#### Comparison/design questions (2)

1. **QB-CH13-DESIGN-01** — tags: debounce-throttle; prereq: CH08, CH09; intermediate; 5 min; LO: choose event policy. Choose policy for search suggestions, scroll-position progress, and drag preview. **Answer:** debounce search after quiet (with stale guard); throttle or rAF-coalesce progress; rAF-coalesce visual drag updates. Define latency/feedback trade-offs and do not promise fixed FPS.
2. **QB-CH13-DESIGN-02** — tags: field-lab, web-vitals; prereq: CH08, CH09; advanced; 7 min; LO: design performance evaluation. Plan a performance report for a catalog page. **Answer rubric:** define representative devices/routes, collect field metrics at 75th percentile segmented by form factor, use lab traces for diagnosis, test keyboard/mobile, compare before/after, and treat targets as goals not guarantees.

#### Chapter mini-project

**QB-CH13-PROJECT-01 — Responsive catalog performance audit.** Model a list with image dimensions, lazy media, and filter interaction. Provide a before/after rendering pipeline, profiler questions, debounce/throttle choice, and listener cleanup. Manual checklist: long task, forced layout, image shift, repeated mount memory, keyboard latency, and mobile/desktop field metric segmentation. Concepts: render pipeline, scheduling, Web Vitals, garbage-collection reachability.

### CH14 — Defensive Web Security & Browser Boundaries

#### MCQs (10)

1. **QB-CH14-MCQ-01** — tags: XSS, textContent; prereq: CH09, CH10; intermediate; 3 min; LO: choose a safe text sink. To display untrusted plain text, prefer: A) `textContent` — **correct:** treats input as text. B) `innerHTML` concatenation — wrong: parses markup. C) `eval` — wrong: executes code. D) `document.write` — wrong: parser-sensitive and unsafe with untrusted input.
2. **QB-CH14-MCQ-02** — tags: URL-validation, schemes; prereq: CH09, CH10; advanced; 4 min; LO: validate URL protocols. Why is escaping `<` and `>` insufficient for an untrusted `href`? A) URLs do not support characters — wrong. B) A dangerous scheme can be expressed without angle brackets — **correct.** C) Every href executes immediately — wrong. D) The browser ignores all URL attributes — wrong.
3. **QB-CH14-MCQ-03** — tags: CSP, defense-in-depth; prereq: CH09, CH10; intermediate; 3 min; LO: understand CSP. Content Security Policy can help: A) restrict resource/script behavior as defense in depth — **correct.** B) guarantee no vulnerabilities — wrong. C) replace output encoding — wrong. D) make client data secret — wrong.
4. **QB-CH14-MCQ-04** — tags: Trusted-Types; prereq: CH09, CH10; advanced; 4 min; LO: understand trusted types boundary. Trusted Types enforcement primarily: A) constrains certain DOM injection sinks to vetted typed values/policies in supporting browsers — **correct.** B) sanitizes every string automatically — wrong. C) validates server authorization — wrong. D) encrypts HTML — wrong.
5. **QB-CH14-MCQ-05** — tags: CSRF, cookies; prereq: CH09, CH10; advanced; 4 min; LO: mitigate CSRF. Which is sound? A) `SameSite` cookies can contribute defense but do not eliminate the need to assess CSRF protections — **correct.** B) CORS prevents all CSRF — wrong. C) Client-side validation prevents CSRF — wrong. D) GET should mutate account state — wrong.
6. **QB-CH14-MCQ-06** — tags: authn-authz; prereq: CH09, CH10; beginner; 3 min; LO: distinguish identity and access. Authentication asks: A) who/what principal is presenting credentials — **correct.** B) what action is permitted — wrong: authorization. C) whether HTML is valid — wrong. D) whether a URL is same-origin — wrong.
7. **QB-CH14-MCQ-07** — tags: secrets, client; prereq: CH09, CH10; beginner; 3 min; LO: protect secrets. A secret shipped to browser JavaScript is: A) private because source maps hide it — wrong. B) recoverable/observable by the user or client environment — **correct.** C) safe if minified — wrong. D) protected by TypeScript types — wrong.
8. **QB-CH14-MCQ-08** — tags: prototype-pollution, records; prereq: CH09, CH10; advanced; 4 min; LO: reduce unsafe key risks. For arbitrary user-provided keys, which storage approach avoids ordinary object prototype setters? A) a `Map` — **correct.** B) `{}` plus unchecked recursive merge — wrong. C) global object — wrong. D) HTML attributes — wrong.
9. **QB-CH14-MCQ-09** — tags: input-validation, server; prereq: CH09, CH10; intermediate; 3 min; LO: place trust boundary. Where must authorization and business-rule validation be enforced? A) only in hidden client controls — wrong. B) on the server that performs the protected action — **correct.** C) in CSS — wrong. D) in a button label — wrong.
10. **QB-CH14-MCQ-10** (select TWO) — tags: CSP, secure-rendering; prereq: CH09, CH10; advanced; 4 min; LO: select layered defenses. Which TWO reduce DOM XSS risk? A) Use context-appropriate text-safe DOM APIs for plain text — **correct.** B) Trust all strings from localStorage — wrong. C) Deploy a strict, tested CSP as defense in depth — **correct.** D) Rely on client-side filtering as the only control — wrong.

#### Conceptual questions (5)

1. **QB-CH14-CON-01** — tags: XSS, contexts; prereq: CH09, CH10; advanced; 5 min; LO: explain context-sensitive output. Why is there no universal “escape once” function for every HTML/JS/URL context? **Model answer:** Parsers interpret data differently by context; safe handling requires context-appropriate APIs/encoding and avoidance of executable contexts.
2. **QB-CH14-CON-02** — tags: CORS, CSRF; prereq: CH09, CH10; advanced; 5 min; LO: separate threats. Why does CORS not by itself prevent CSRF? **Model answer:** CORS governs script access to responses; a cross-site request may still be sent and cause server-side effects depending on credentials and endpoint design.
3. **QB-CH14-CON-03** — tags: Trusted-Types, CSP; prereq: CH09, CH10; advanced; 5 min; LO: explain defense in depth. What does Trusted Types not do? **Model answer:** It does not sanitize all input or replace safe DOM design; policies must be narrowly reviewed and browser support verified.
4. **QB-CH14-CON-04** — tags: prototype-pollution; prereq: CH09, CH10; advanced; 5 min; LO: explain unsafe merge. Why can recursive assignment from untrusted keys be dangerous? **Model answer:** Special property names and nested merge behavior may mutate prototypes or alter object behavior; validate keys and use safe dictionaries/Map.
5. **QB-CH14-CON-05** — tags: server-authority, secrets; prereq: CH09, CH10; intermediate; 4 min; LO: explain client trust boundary. Why must product price and role decisions be checked server-side? **Model answer:** Client code/data can be inspected and modified; the server controls authoritative records and protected actions.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics** for URL/string-only cases; DOM security is **browser prediction** and no payload is executed.

1. **QB-CH14-PRED-01** — tags: URL, protocol; prereq: CH09, CH10; intermediate; 3 min; LO: inspect a scheme. `console.log(new URL('javascript:alert(1)','https://example.test').protocol);`. **Expected:** `'javascript:'`. **Why:** URL parsing does not sanitize or authorize a scheme.
2. **QB-CH14-PRED-02** — tags: URL, origin; prereq: CH09, CH10; intermediate; 3 min; LO: distinguish origin. `console.log(new URL('https://example.test.evil/').origin);`. **Expected:** `https://example.test.evil`. **Why:** origin is a structured component; string-prefix checks are unsafe.
3. **QB-CH14-PRED-03** — tags: object-keys, prototype; prereq: CH09, CH10; advanced; 4 min; LO: compare Map and object. `const m=new Map(); m.set('__proto__',1); console.log(m.get('__proto__'));`. **Expected:** `1`. **Why:** Map treats the text as an ordinary key; it does not invoke an object prototype setter.
4. **QB-CH14-PRED-04** — tags: DOM, textContent; prereq: CH09, CH10; intermediate; 3 min; LO: predict safe text rendering. Browser prediction: assign `'<b>hello</b>'` to an element’s `textContent`. **Expected:** visible literal angle-bracket text, no bold child element. **Why:** textContent does not parse HTML; not executed here.
5. **QB-CH14-PRED-05** — tags: authorization, client; prereq: CH09, CH10; intermediate; 3 min; LO: reason about client checks. A UI hides an Admin button but the server endpoint accepts any request. **Expected:** the protected operation remains vulnerable to unauthorized requests. **Why:** hiding UI is not server authorization; conceptual outcome, not a code run.

#### Coding questions (5)

1. **QB-CH14-CODE-01** — tags: safe-dom, textContent; prereq: CH09, CH10; beginner; 6 min; LO: display untrusted plain text. Implement `setPlainText(element,value)`. **Solution:** `function setPlainText(element,value){ element.textContent=String(value); }` **Tests:** markup-like input appears literally. **Explanation:** chooses a text sink for text. **Complexity:** O(text length). **Alternative:** create a text node. **Common mistake:** using `innerHTML` with interpolation.
2. **QB-CH14-CODE-02** — tags: URL-validation, allowlist; prereq: CH09, CH10; advanced; 7 min; LO: allow safe navigation schemes. Implement `safeHttpUrl(input,base)` returning normalized href for `http:`/`https:` only, otherwise null. **Solution:** `function safeHttpUrl(input,base){ try{ const u=new URL(input,base); return u.protocol==='https:'||u.protocol==='http:' ? u.href : null; }catch{return null;} }` **Tests:** relative path with HTTPS base -> HTTPS URL; `javascript:` -> null; malformed -> null. **Explanation:** parse then allowlist protocol. **Complexity:** O(n). **Alternative:** disallow external origins too if policy requires. **Common mistake:** escaping HTML without validating scheme.
3. **QB-CH14-CODE-03** — tags: user-keys, Map; prereq: CH09, CH10; intermediate; 5 min; LO: store arbitrary keys safely. Implement `makeKeyStore()` returning `set/get` over a private Map. **Solution:** `function makeKeyStore(){ const data=new Map(); return {set(key,value){data.set(String(key),value);},get(key){return data.get(String(key));}}; }` **Tests:** `'__proto__'` round-trips as ordinary key. **Explanation:** Map avoids ordinary object-key setter semantics. **Complexity:** no normative bound asserted. **Alternative:** null-prototype object with careful validation. **Common mistake:** assume Map solves authorization or input validation.
4. **QB-CH14-CODE-04** — tags: validation, server-boundary; prereq: CH09, CH10; intermediate; 7 min; LO: validate an integer amount. Implement `validCents(value)` requiring a nonnegative safe integer. **Solution:** `const validCents=value=>Number.isSafeInteger(value)&&value>=0;` **Tests:** 0 and 250 -> true; `'250'`, -1, Infinity -> false. **Explanation:** cheap shape/domain check before a business action; server repeats it. **Complexity:** O(1). **Alternative:** schema validator. **Common mistake:** trusting client validation as authority.
5. **QB-CH14-CODE-05** — tags: CSP, nonce-policy; prereq: CH09, CH10; advanced; 8 min; LO: specify a safe policy model. Write a CSP policy design checklist, not a static nonce. **Solution:** per-response unpredictable nonce; `default-src 'self'`; narrowly scoped `script-src`; `object-src 'none'`; `base-uri 'none'`; `frame-ancestors` delivered as a response header; add Trusted Types only after policy review and support testing. **Tests:** inspect deployed headers and report-only violations before enforcement. **Explanation:** nonce must match a fresh response value; literal `'nonce-...'` is not a valid reusable secret. **Complexity:** policy review, not code complexity. **Alternative:** hash-based script allowlisting. **Common mistake:** copy/paste a constant nonce or allow `unsafe-eval` without need.

#### Debugging questions (3)

1. **QB-CH14-DEBUG-01** — tags: DOM-XSS, sink; prereq: CH09, CH10; advanced; 5 min; LO: repair unsafe HTML. **Broken:** `banner.innerHTML = 'Hello ' + query`. **Symptom:** user-controlled text is parsed as markup. **Root cause:** untrusted data reaches an HTML parser sink. **Fix:** `textContent` or safely constructed nodes for text. **Prevention:** inventory sinks and model parser context.
2. **QB-CH14-DEBUG-02** — tags: URL-scheme, phishing; prereq: CH09, CH10; advanced; 5 min; LO: fix dangerous link. **Broken:** `link.href = userUrl` after only HTML-escaping angle brackets. **Symptom:** a dangerous scheme may be retained. **Root cause:** URL scheme is not HTML markup. **Fix:** parse with URL and allowlist protocols/origins as policy requires. **Prevention:** validate at use context, not with generic escaping.
3. **QB-CH14-DEBUG-03** — tags: authorization, API; prereq: CH09, CH10; advanced; 5 min; LO: move enforcement to server. **Broken:** client hides a delete button for non-admin users; endpoint trusts requests. **Symptom:** crafted request can delete. **Root cause:** UI-only role check. **Fix:** authorize every server operation from trusted identity/permissions. **Prevention:** negative server-side tests.

#### Comparison/design questions (2)

1. **QB-CH14-DESIGN-01** — tags: CSP-vs-sanitization; prereq: CH09, CH10; advanced; 6 min; LO: layer XSS controls. Compare safe DOM sinks, HTML sanitization, CSP, and Trusted Types. **Answer:** safe sink is first choice for plain text; sanitizer is for necessary rich HTML and context-specific; CSP/Trusted Types add layers in supporting browsers; none replaces output-context reasoning or server security.
2. **QB-CH14-DESIGN-02** — tags: CSRF, auth; prereq: CH09, CH10; advanced; 7 min; LO: design protected form. Specify a cookie-authenticated state-changing endpoint. **Answer rubric:** server authorization, appropriate CSRF defense (token/Origin/SameSite as threat model), no state changes on GET, secure cookie attributes, idempotency where relevant, and denial tests. Do not treat CORS as the sole CSRF control.

#### Chapter mini-project

**QB-CH14-PROJECT-01 — Secure comment display.** Design a comment form and display path with plain-text default, URL handling, server validation, CSP policy outline, and threat model. Manual checklist: stored/reflected/DOM data flow, unsafe sinks, malformed URLs, role enforcement, CSRF scenario, dependency inventory, and error disclosure. Defensive only; no exploit payload execution. Concepts: XSS, CSP, Trusted Types, CSRF, authorization, secrets, prototype pollution.

### CH15 — Frontend Architecture, State Management & UI Resilience

#### MCQs (10)

1. **QB-CH15-MCQ-01** — tags: state, single-source; prereq: CH09, CH10, CH13, CH14; intermediate; 3 min; LO: explain state ownership. A single source of truth means: A) every UI component duplicates the server database — wrong. B) authoritative application state has a clear owner and derived views are synchronized from it — **correct.** C) state must be global — wrong. D) state never changes — wrong.
2. **QB-CH15-MCQ-02** — tags: reducers, purity; prereq: CH09, CH10, CH13, CH14; intermediate; 3 min; LO: define reducer role. A reducer is commonly expected to: A) mutate shared state and fetch network data — wrong for a pure reducer model. B) compute next state from current state and an action — **correct.** C) directly edit DOM nodes — wrong. D) persist passwords — wrong.
3. **QB-CH15-MCQ-03** — tags: immutable-update; prereq: CH09, CH10, CH13, CH14; intermediate; 3 min; LO: reason about immutable updates. Why return a new state object for a changed state? A) It makes changes easier to detect/compare when references are used consistently — **correct.** B) It guarantees deep immutability — wrong. C) It prevents all races — wrong. D) It removes memory costs — wrong.
4. **QB-CH15-MCQ-04** — tags: optimistic-ui; prereq: CH09, CH10, CH13, CH14; advanced; 4 min; LO: understand optimistic updates. An optimistic UI update should include: A) no failure path — wrong. B) a pending state and rollback/reconciliation strategy — **correct.** C) permanent trust in client state — wrong. D) hidden errors — wrong.
5. **QB-CH15-MCQ-05** — tags: URL-state, history; prereq: CH09, CH10, CH13, CH14; intermediate; 3 min; LO: synchronize shareable filters. Which state often belongs in the URL? A) Shareable filter/sort/page state — **correct.** B) private API secret — wrong. C) transient keystroke composition — wrong: it is ephemeral and usually local, not shareable URL state; app-specific exceptions do not change the default. D) server password — wrong.
6. **QB-CH15-MCQ-06** — tags: components, cohesion; prereq: CH09, CH10, CH13, CH14; intermediate; 3 min; LO: decompose UI. A component boundary is useful when it: A) isolates a coherent responsibility and contract — **correct.** B) exists for every single HTML node — wrong. C) prevents all accessibility bugs — wrong. D) eliminates state management — wrong.
7. **QB-CH15-MCQ-07** — tags: pub-sub; prereq: CH09, CH10, CH13, CH14; advanced; 4 min; LO: recognize event bus trade-offs. A global event bus can create: A) hidden coupling and difficult tracing — **correct.** B) automatic type safety — wrong. C) guaranteed ordering across network — wrong. D) no lifecycle concerns — wrong.
8. **QB-CH15-MCQ-08** — tags: state-machine, async-ui; prereq: CH09, CH10, CH13, CH14; intermediate; 3 min; LO: make UI states explicit. Why model loading/success/empty/error explicitly? A) So the UI can present correct feedback and recovery for each outcome — **correct.** B) To increase impossible combinations — wrong. C) To avoid tests — wrong. D) To guarantee network success — wrong.
9. **QB-CH15-MCQ-09** — tags: focus, rerender; prereq: CH09, CH10, CH13, CH14; advanced; 4 min; LO: preserve focus. Why should a UI update consider focus? A) DOM replacement can remove the focused node and disrupt keyboard navigation — **correct.** B) Focus is stored only on the server — wrong. C) `aria-live` automatically restores focus — wrong. D) Focus is irrelevant after rendering — wrong.
10. **QB-CH15-MCQ-10** (select TWO) — tags: undo-redo, immutable-state; prereq: CH09, CH10, CH13, CH14; intermediate; 4 min; LO: implement history. Which TWO help reliable undo/redo? A) Store snapshots/operations with clear mutation semantics — **correct.** B) Mutate old snapshots in place — wrong. C) Define how a new action clears redo history — **correct.** D) Keep unbounded history forever regardless of memory — wrong.

#### Conceptual questions (5)

1. **QB-CH15-CON-01** — tags: state-derived-view; prereq: CH09, CH10, CH13, CH14; intermediate; 4 min; LO: explain unidirectional flow. Describe event → action → reducer → state → render. **Model answer:** User event expresses intent; action carries data; reducer computes next state; view derives UI from state. Side effects are handled outside the pure update step.
2. **QB-CH15-CON-02** — tags: optimistic-ui; prereq: CH09, CH10, CH13, CH14; advanced; 5 min; LO: plan rollback. What state is needed for optimistic “like” update? **Model answer:** Prior/desired value, request identity or version, pending state, server confirmation, and rollback/reconciliation when failure or conflicting response occurs.
3. **QB-CH15-CON-03** — tags: MVC, pubsub; prereq: CH09, CH10, CH13, CH14; advanced; 5 min; LO: compare patterns. Why might an event bus become hard to maintain? **Model answer:** Producers/consumers are indirectly coupled; event names, ordering, ownership, and lifecycle are less visible without disciplined contracts.
4. **QB-CH15-CON-04** — tags: URL-state; prereq: CH09, CH10, CH13, CH14; intermediate; 4 min; LO: choose state persistence. Which is better in the URL versus local transient state? **Model answer:** Shareable navigation/filter state belongs in URL; ephemeral focus/hover/typing details usually remain local unless product requirements say otherwise.
5. **QB-CH15-CON-05** — tags: resilient-ui, state-machine; prereq: CH09, CH10, CH13, CH14; intermediate; 4 min; LO: design empty/error states. Why distinguish empty success from error? **Model answer:** Empty is a valid successful result; error implies data could not be obtained and should offer recovery/diagnostics.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics**, language-only snippets.

1. **QB-CH15-PRED-01** — tags: reducer, immutable; prereq: CH09, CH10, CH13, CH14; beginner; 3 min; LO: trace reducer. `const reducer=(s,a)=>a.type==='inc'?{count:s.count+1}:s; const old={count:1}; const next=reducer(old,{type:'inc'}); console.log(old.count,next.count,old===next);`. **Expected:** `1 2 false`. **Why:** returns a new object.
2. **QB-CH15-PRED-02** — tags: Set, state; prereq: CH09, CH10, CH13, CH14; intermediate; 3 min; LO: trace membership update. `const s=new Set(['a']); const n=new Set(s); n.add('b'); console.log(s.size,n.size);`. **Expected:** `1 2`. **Why:** explicit copy before mutation leaves original Set unchanged.
3. **QB-CH15-PRED-03** — tags: optimistic-ui, rollback; prereq: CH09, CH10, CH13, CH14; advanced; 4 min; LO: apply rollback. Starting `liked=false`, optimistic set true; on rejected request restore prior false. **Expected final UI model:** false with error/retry status. **Why:** rollback restores prior state; model trace, no network performed.
4. **QB-CH15-PRED-04** — tags: Map, subscribers; prereq: CH09, CH10, CH13, CH14; intermediate; 3 min; LO: unsubscribe. `const s=new Set(); const f=()=>{}; s.add(f); s.delete(f); console.log(s.size);`. **Expected:** `0`. **Why:** removing the exact function identity clears the subscription.
5. **QB-CH15-PRED-05** — tags: URL-state, browser-history; prereq: CH09, CH10, CH13, CH14; advanced; 4 min; LO: reason about `pushState`. After `history.pushState` changes the URL, does it automatically dispatch `popstate` immediately? **Expected:** no. **Why:** `popstate` is associated with history traversal, not the push operation itself; browser prediction, not executed here.

#### Coding questions (5)

1. **QB-CH15-CODE-01** — tags: reducer, store; prereq: CH09, CH10, CH13, CH14; intermediate; 8 min; LO: implement minimal store. Implement `createStore(reducer,initial)` with `getState`, `dispatch`, and `subscribe` returning unsubscribe. **Solution:** `function createStore(reducer,initial){ let state=initial; const listeners=new Set(); return { getState:()=>state, dispatch(action){ const next=reducer(state,action); if(!Object.is(next,state)){state=next; for(const fn of [...listeners]) fn(state);} }, subscribe(fn){ listeners.add(fn); return ()=>listeners.delete(fn); } }; }` **Tests:** dispatch updates; unsubscribed listener stops receiving updates. **Explanation:** reducer owns transitions; listeners observe committed state. **Complexity:** O(number of listeners) per update. **Alternative:** framework state. **Common mistake:** invoking listener while mutating the listener Set unexpectedly.
2. **QB-CH15-CODE-02** — tags: reducer, todo; prereq: CH09, CH10, CH13, CH14; intermediate; 8 min; LO: implement add/remove actions. Write immutable reducer for `{items:[]}` with `add` and `remove(id)`. **Solution:** `function todos(state,action){ if(action.type==='add') return {...state,items:[...state.items,action.item]}; if(action.type==='remove') return {...state,items:state.items.filter(x=>x.id!==action.id)}; return state; }` **Tests:** add does not mutate prior array; remove missing ID returns equivalent but new array per implementation. **Explanation:** each changed path is copied. **Complexity:** O(n) for add copying/removal filter. **Alternative:** normalized Map state. **Common mistake:** mutating `state.items` then returning same reference.
3. **QB-CH15-CODE-03** — tags: optimistic-update, rollback; prereq: CH09, CH10, CH13, CH14; advanced; 9 min; LO: implement rollback safely. Implement pure `likeReducer(state,action)` for `optimistic`, `confirmed`, `failed`, each with request ID; ignore stale completions. **Solution:** `function likeReducer(s,a){ if(a.type==='optimistic') return {...s,previousLiked:s.liked,liked:a.liked,pendingId:a.id,error:null}; if(a.id!==s.pendingId) return s; if(a.type==='confirmed') return {...s,liked:a.liked,pendingId:null}; if(a.type==='failed') return {...s,liked:s.previousLiked,pendingId:null,error:'Could not save'}; return s; }` **Tests:** old request ID ignored; current failure restores previous. **Explanation:** prior state is captured at the transition; identity guards stale completion. **Complexity:** O(1). **Alternative:** queue writes or reconcile server state. **Common mistake:** rollback a newer action with an older error.
4. **QB-CH15-CODE-04** — tags: derived-state, selectors; prereq: CH09, CH10, CH13, CH14; intermediate; 6 min; LO: derive visible items. Implement `visible(items,query)` case-insensitive substring filter without mutating items. **Solution:** `function visible(items,query){ const q=query.trim().toLocaleLowerCase(); return items.filter(item=>item.name.toLocaleLowerCase().includes(q)); }` **Tests:** empty query returns all; matching substring filters; source array unchanged. **Explanation:** derived state avoids duplicate canonical state. **Complexity:** O(n·m) in names/query lengths. **Alternative:** locale-aware search policy for multilingual data. **Common mistake:** persisting a redundant result list that becomes stale.
5. **QB-CH15-CODE-05** — tags: subscriptions, lifecycle; prereq: CH09, CH10, CH13, CH14; intermediate; 7 min; LO: make subscriptions disposable. Implement `subscribeOnce(set,fn)` returning cleanup that is safe to call repeatedly. **Solution:** `function subscribeOnce(set,fn){ set.add(fn); let active=true; return ()=>{ if(active){active=false; set.delete(fn);} }; }` **Tests:** call cleanup twice; listener absent; return value on first cleanup can be documented. **Explanation:** idempotent disposer helps component lifecycle. **Complexity:** O(1) conceptual operation, no normative bound. **Alternative:** AbortSignal-based lifecycle. **Common mistake:** unsubscribe with a different callback identity.

#### Debugging questions (3)

1. **QB-CH15-DEBUG-01** — tags: immutable-state, render; prereq: CH09, CH10, CH13, CH14; intermediate; 4 min; LO: diagnose stale UI. **Broken:** reducer mutates `state.count++` and returns same object while renderer checks identity. **Symptom:** update is not observed or history corrupts. **Root cause:** old snapshot is mutated and reference stays identical. **Fix:** return a new state object. **Prevention:** tests assert prior state/reference preservation.
2. **QB-CH15-DEBUG-02** — tags: unsubscribe, lifecycle; prereq: CH09, CH10, CH13, CH14; intermediate; 4 min; LO: prevent detached updates. **Broken:** view subscribes to store but never unsubscribes on teardown. **Symptom:** duplicate rendering and retained detached nodes after route changes. **Root cause:** stale listener remains reachable. **Fix:** call returned cleanup during teardown. **Prevention:** repeated mount/unmount test.
3. **QB-CH15-DEBUG-03** — tags: optimistic, concurrency; prereq: CH09, CH10, CH13, CH14; advanced; 5 min; LO: prevent stale rollback. **Broken:** any failed like request sets `liked` back to false. **Symptom:** old failure undoes a newer successful action. **Root cause:** no request identity/version. **Fix:** reconcile only if response ID matches current pending action. **Prevention:** test responses arriving out of order.

#### Comparison/design questions (2)

1. **QB-CH15-DESIGN-01** — tags: MVC, unidirectional-flow; prereq: CH09, CH10, CH13, CH14; advanced; 6 min; LO: compare architecture. Compare a small MVC controller with a unidirectional reducer store for a task manager. **Answer:** MVC may be lighter for a small cohesive view; reducer flow makes transitions/history testable as state grows. Avoid adopting global store by default; model lifecycle and ownership.
2. **QB-CH15-DESIGN-02** — tags: URL-state, a11y; prereq: CH09, CH10, CH13, CH14; advanced; 7 min; LO: design resilient filters. Design filters that survive refresh and announce results. **Answer rubric:** URL encodes shareable filters, Back/Forward restores state, loading/empty/error states are distinct, result count announced appropriately, focus is not lost, and server/API validates inputs.

#### Chapter mini-project

**QB-CH15-PROJECT-01 — Undoable task manager.** Build a state-transition diagram and reducer contract for add/toggle/delete/undo/redo. Include focused row behavior, one live announcement for important changes, and URL filters. Manual checklist: old snapshots unchanged, repeated actions, empty history, stale request, unsubscribe cleanup, focus after deletion, and clear empty/error UI. Concepts: state ownership, immutable updates, components, MVC/pub-sub, optimistic UI.

### CH16 — Ecosystem Boundaries: Node.js, TypeScript, Frameworks & WebAssembly

#### MCQs (10)

1. **QB-CH16-MCQ-01** — tags: host-runtime, Node; prereq: CH12, CH15; intermediate; 3 min; LO: separate runtime globals. Which is a Node.js host API rather than an ECMAScript built-in? A) `node:fs` — **correct.** B) `Map` — wrong: ECMAScript built-in. C) `Promise` — wrong: ECMAScript built-in. D) `JSON` — wrong: ECMAScript built-in.
2. **QB-CH16-MCQ-02** — tags: browser-vs-server; prereq: CH12, CH15; beginner; 3 min; LO: select host capability. Which is normally a browser document API? A) `document.querySelector` — **correct.** B) `node:fs.readFile` — wrong: Node module. C) `process.cwd` — wrong: Node global. D) `node:http` — wrong: Node module.
3. **QB-CH16-MCQ-03** — tags: TypeScript, runtime; prereq: CH12, CH15; beginner; 3 min; LO: explain type erasure. Do TypeScript annotations automatically validate JSON received at runtime? A) Yes, every annotation inserts a validator — wrong. B) No; static types alone do not validate external runtime data — **correct.** C) Only in browsers — wrong. D) Only if the file is named `.tsx` — wrong.
4. **QB-CH16-MCQ-04** — tags: TypeScript, output; prereq: CH12, CH15; intermediate; 3 min; LO: understand compilation. What does TypeScript generally produce for execution? A) JavaScript (with output depending on config/toolchain) — **correct.** B) A new browser engine — wrong. C) A database schema automatically — wrong. D) HTML only — wrong.
5. **QB-CH16-MCQ-05** — tags: framework, abstraction; prereq: CH12, CH15; intermediate; 3 min; LO: evaluate frameworks. A UI framework is most justified when: A) its component/state abstractions solve real project scale/coordination needs — **correct.** B) every static page requires one — wrong. C) it eliminates browser APIs — wrong. D) it guarantees accessible UI — wrong.
6. **QB-CH16-MCQ-06** — tags: Node, event-loop; prereq: CH12, CH15; advanced; 4 min; LO: identify blocking work. A long synchronous CPU loop in a Node request handler can: A) block the process’s JavaScript event loop and delay other work — **correct.** B) automatically move to another thread — wrong. C) be interrupted by Promise callbacks — wrong. D) become asynchronous because it is server code — wrong.
7. **QB-CH16-MCQ-07** — tags: WebAssembly, interop; prereq: CH12, CH15; intermediate; 3 min; LO: choose WASM use. WebAssembly is most compelling when: A) measured compute-heavy code can benefit and integration cost is acceptable — **correct.** B) every form needs DOM manipulation — wrong. C) it is always faster than JavaScript — wrong. D) it stores browser secrets — wrong.
8. **QB-CH16-MCQ-08** — tags: WebAssembly, DOM; prereq: CH12, CH15; intermediate; 3 min; LO: understand host integration. In the browser, WebAssembly DOM interaction commonly requires: A) host APIs / JavaScript integration — **correct.** B) a private DOM inside the module — wrong. C) bypassing browser security — wrong. D) no JavaScript or host bindings ever — wrong.
9. **QB-CH16-MCQ-09** — tags: server-security, secrets; prereq: CH12, CH15; intermediate; 3 min; LO: locate secrets. A private database credential belongs: A) in public browser bundle — wrong. B) in a protected server-side secret-management boundary — **correct.** C) in a CSS variable — wrong. D) in a TypeScript interface — wrong.
10. **QB-CH16-MCQ-10** (select TWO) — tags: optional-ecosystem, compatibility; prereq: CH12, CH15; advanced; 4 min; LO: compare deployment requirements. Which TWO statements are sound? A) Browser and Node APIs differ — **correct.** B) TypeScript types replace server validation — wrong. C) A framework can be optional for a static content site — **correct.** D) WebAssembly guarantees native-speed performance for every workload — wrong.

#### Conceptual questions (5)

1. **QB-CH16-CON-01** — tags: core-vs-host; prereq: CH12, CH15; beginner; 3 min; LO: separate language and runtime. Explain the difference between ECMAScript and Node.js. **Model answer:** ECMAScript defines the language; Node.js embeds a JavaScript engine and provides host APIs/event-loop integration for server/CLI work.
2. **QB-CH16-CON-02** — tags: TypeScript, validation; prereq: CH12, CH15; intermediate; 4 min; LO: validate external data. Why validate `response.json()` at runtime even with a TypeScript interface? **Model answer:** Network content is untrusted runtime data; static declarations do not prove the actual payload matches them.
3. **QB-CH16-CON-03** — tags: framework, vanilla; prereq: CH12, CH15; intermediate; 4 min; LO: select framework complexity. Name a cost a framework can add. **Model answer:** Build/tooling complexity, abstraction learning, bundle/runtime cost, framework-specific lifecycle, and migration coupling; benefits may still justify it.
4. **QB-CH16-CON-04** — tags: WebAssembly, benchmark; prereq: CH12, CH15; advanced; 5 min; LO: evaluate performance. Why benchmark WASM end-to-end rather than inner-loop speed only? **Model answer:** Transfer/startup, bindings, memory copies, deployment size, and workload shape affect user-visible performance.
5. **QB-CH16-CON-05** — tags: Node, CPU; prereq: CH12, CH15; advanced; 5 min; LO: handle CPU-bound server work. What are options for a CPU-heavy task in Node? **Model answer:** Optimize/partition work, use worker threads/processes or a separate compute service when justified, and keep request/event-loop blocking within budget.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics**. No TypeScript compilation is assumed.

1. **QB-CH16-PRED-01** — tags: host-global; prereq: CH12, CH15; beginner; 2 min; LO: predict browser global absence. `console.log(typeof window);` at Node top level. **Expected:** `'undefined'`. **Why:** Node is not a browser window environment.
2. **QB-CH16-PRED-02** — tags: TypeScript-erasure; prereq: CH12, CH15; intermediate; 3 min; LO: predict compiled type absence. After compilation, `const count: number = 3; console.log(typeof count);`. **Expected:** `'number'`. **Why:** annotation does not create a runtime type wrapper. **Context:** describes ordinary TypeScript emit, not a command to compile in the learning site.
3. **QB-CH16-PRED-03** — tags: JSON, runtime-validation; prereq: CH12, CH15; intermediate; 3 min; LO: reason about unchecked payload. `const payload=JSON.parse('{"count":"3"}'); console.log(typeof payload.count);`. **Expected:** `'string'`. **Why:** parsing JSON gives data; static assumptions do not transform it.
4. **QB-CH16-PRED-04** — tags: Node, promises; prereq: CH12, CH15; intermediate; 3 min; LO: predict host API difference. `console.log(typeof process, typeof document);`. **Expected:** Node `process` is an object; `document` is `'undefined'` in this context. **Why:** host globals differ.
5. **QB-CH16-PRED-05** — tags: WebAssembly, performance; prereq: CH12, CH15; advanced; 4 min; LO: evaluate guarantee. A benchmark reports WASM faster in a tight kernel but slower end-to-end after data conversion. **Expected decision:** do not call it an application-level win without end-to-end measurement. **Why:** boundary cost matters; conceptual case, not executed.

#### Coding questions (5)

1. **QB-CH16-CODE-01** — tags: runtime-validation, JSON; prereq: CH12, CH15; intermediate; 7 min; LO: validate an unknown object. Implement `isProduct(value)` requiring object, string `id`, finite nonnegative number `price`. **Solution:** `function isProduct(v){ return v!==null && typeof v==='object' && typeof v.id==='string' && typeof v.price==='number' && Number.isFinite(v.price) && v.price>=0; }` **Tests:** valid record true; null, string price, negative false. **Explanation:** validates data at runtime. **Complexity:** O(1) fields checked. **Alternative:** schema library. **Common mistake:** `value as Product` alone.
2. **QB-CH16-CODE-02** — tags: runtime-capability, browser; prereq: CH12, CH15; beginner; 5 min; LO: detect a host API. Implement `hasDocument(host=globalThis)` without assuming Node/browser. **Solution:** `const hasDocument=(host=globalThis)=>Boolean(host && host.document && typeof host.document.createElement==='function');` **Tests:** `{document:{createElement(){}}}` true; `{}` false. **Explanation:** feature detection targets capability, not user-agent label. **Complexity:** O(1). **Alternative:** inject an adapter. **Common mistake:** treating `navigator.userAgent` as a capability test.
3. **QB-CH16-CODE-03** — tags: adapter-pattern, host-separation; prereq: CH12, CH15; intermediate; 7 min; LO: separate storage. Define a `StorageAdapter`-like contract and a memory implementation with `get/set/remove`. **Solution:** `function memoryStore(){ const m=new Map(); return {get:k=>m.get(k)??null,set:(k,v)=>m.set(k,String(v)),remove:k=>m.delete(k)}; }` **Tests:** set/get string; remove returns no value. **Explanation:** core logic depends on a small contract, not `localStorage`. **Complexity:** no normative bound. **Alternative:** Node file/DB adapter. **Common mistake:** importing browser globals into portable code.
4. **QB-CH16-CODE-04** — tags: worker-boundary, payload; prereq: CH12, CH15; advanced; 7 min; LO: prepare data for worker transfer. Implement `searchPayload(query,limit)` returning a validated plain record for `postMessage`. **Solution:** `function searchPayload(query,limit){ if(typeof query!=='string'||!Number.isSafeInteger(limit)||limit<1) throw new TypeError('Invalid request'); return {type:'search',query,limit}; }` **Tests:** valid strings; invalid limit throws. **Explanation:** explicit messages make worker contracts auditable; actual transfer/clone behavior is host-defined. **Complexity:** O(query length). **Alternative:** typed schema validation. **Common mistake:** send a DOM node/function expecting it to clone.
5. **QB-CH16-CODE-05** — tags: framework-independent, API; prereq: CH12, CH15; advanced; 7 min; LO: define an environment adapter. Implement a `createCatalogService(fetchJson)` returning `list(query)` without depending on DOM or framework. **Solution:** `function createCatalogService(fetchJson){ return {list(query){ return fetchJson({path:'/catalog',query:String(query)}); }}; }` **Tests:** injected stub receives exact request; no `window`/framework reference. **Explanation:** isolates side effects behind dependency. **Complexity:** service logic O(1) plus adapter. **Alternative:** framework hook can call service. **Common mistake:** mix rendering, transport, and business rules in one function.

#### Debugging questions (3)

1. **QB-CH16-DEBUG-01** — tags: TypeScript, runtime; prereq: CH12, CH15; intermediate; 4 min; LO: repair type assertion. **Broken:** `const user = await response.json() as User; render(user.name);`. **Symptom:** runtime crash on missing `name`. **Root cause:** assertion changes static checking only. **Fix:** validate unknown payload before use. **Prevention:** treat network/JSON as `unknown` at boundary.
2. **QB-CH16-DEBUG-02** — tags: Node-browser; prereq: CH12, CH15; beginner; 3 min; LO: fix host-global assumption. **Broken:** shared module reads `window.localStorage` during Node tests. **Symptom:** `window is not defined`. **Root cause:** code assumes browser host. **Fix:** inject storage adapter or isolate browser entry module. **Prevention:** test host-independent core separately.
3. **QB-CH16-DEBUG-03** — tags: WebAssembly, performance; prereq: CH12, CH15; advanced; 5 min; LO: assess optimization claim. **Broken:** replace a small JS formatter with WASM because a microbenchmark kernel is faster. **Symptom:** slower load and total interaction. **Root cause:** benchmark omitted transfer/startup/interop costs. **Fix:** measure end-to-end representative flow. **Prevention:** define workload and user-facing metric before porting.

#### Comparison/design questions (2)

1. **QB-CH16-DESIGN-01** — tags: vanilla-framework; prereq: CH12, CH15; advanced; 7 min; LO: justify framework adoption. A static documentation site needs a small interactive search filter. Choose architecture. **Answer:** semantic HTML/CSS plus small modular browser JS may be sufficient; adopt a framework only for demonstrated shared state/component/tooling needs. Address accessibility, build/deploy, maintenance, and team skills.
2. **QB-CH16-DESIGN-02** — tags: Node-worker-WASM; prereq: CH12, CH15; advanced; 7 min; LO: place compute. Choose between main-thread JS, worker, Node worker thread, and WASM for image processing. **Answer rubric:** identify where compute occurs, existing language/library, data size/boundary costs, UI responsiveness, server privacy, deployment support, and measured performance. These technologies can be combined; none is universally best.

#### Chapter mini-project

**QB-CH16-PROJECT-01 — Portable catalog core.** Separate pure catalog transformation, runtime validation, transport adapter, browser view, and optional Node CLI. Draw the boundary diagram and state where TypeScript/framework/WASM are optional. Manual checklist: Node without DOM, malformed JSON, adapter failures, build target, and end-to-end benchmark before optimization. Concepts: Node, host APIs, TypeScript erasure, frameworks, WASM.

### CH17 — Advanced Semantics, Realms, Shared Memory & Standards Evolution

#### MCQs (10)

1. **QB-CH17-MCQ-01** — tags: internal-methods, property-lookup; prereq: CH06, CH08; advanced; 4 min; LO: understand `[[Get]]`. `[[Get]]` is best described as: A) an ECMAScript internal operation used in property access semantics — **correct.** B) a JavaScript function every program can call directly — wrong. C) a CSS cascade stage — wrong. D) a Node-only API — wrong.
2. **QB-CH17-MCQ-02** — tags: realms, instanceof; prereq: CH06, CH08; advanced; 4 min; LO: explain cross-realm behavior. Why can an array from another realm fail `value instanceof Array` in the current realm? A) arrays have no prototype — wrong. B) constructors/prototypes differ across realms — **correct.** C) arrays are primitive values — wrong. D) strict mode disables instanceof — wrong.
3. **QB-CH17-MCQ-03** — tags: GC, WeakRef; prereq: CH06, CH08; advanced; 4 min; LO: avoid deterministic finalization. What guarantee should code make about `FinalizationRegistry` callback timing? A) It runs immediately when a variable is set to null — wrong. B) No deterministic timing guarantee; do not rely on it for essential cleanup — **correct.** C) It runs before every render — wrong. D) It runs synchronously in a destructor — wrong.
4. **QB-CH17-MCQ-04** — tags: SharedArrayBuffer, Atomics; prereq: CH06, CH08; advanced; 4 min; LO: synchronize shared memory. What role does `Atomics` play with shared typed-array memory? A) Provides specified atomic operations/synchronization primitives — **correct.** B) Automatically removes every data race — wrong. C) Turns JavaScript into a database — wrong. D) Allows DOM access in workers — wrong.
5. **QB-CH17-MCQ-05** — tags: V8, optimization; prereq: CH06, CH08; advanced; 4 min; LO: distinguish engine details. Hidden classes/shapes are: A) ECMAScript-guaranteed user-visible objects — wrong. B) engine implementation concepts that may affect optimization — **correct.** C) a TypeScript feature — wrong. D) browser accessibility roles — wrong.
6. **QB-CH17-MCQ-06** — tags: floating-point; prereq: CH06, CH08; intermediate; 3 min; LO: explain number precision. Why is `Number.MAX_SAFE_INTEGER + 1` a precision boundary? A) all larger numbers become strings — wrong. B) adjacent integers are not all distinguishable as Number values beyond the safe range — **correct.** C) addition stops working — wrong. D) only browsers have the limit — wrong.
7. **QB-CH17-MCQ-07** — tags: TypedArray, SharedArrayBuffer; prereq: CH06, CH08; advanced; 4 min; LO: distinguish shared and copied memory. What is a key difference between structured-cloning an ArrayBuffer and transferring it? A) Transfer can detach the sender’s buffer and move ownership — **correct.** B) Transfer makes a deep copy and preserves sender access — wrong. C) Clone is always zero-copy — wrong. D) Neither operation uses host messaging rules — wrong.
8. **QB-CH17-MCQ-08** — tags: proposal-maturity; prereq: CH06, CH08; advanced; 4 min; LO: distinguish standards status. A TC39 Stage 3 proposal should be taught as: A) guaranteed in every current runtime — wrong. B) a proposal at a maturity stage that is not a universal published baseline — **correct.** C) an ECMAScript edition already released — wrong. D) a browser API — wrong.
9. **QB-CH17-MCQ-09** — tags: Temporal, proposal; prereq: CH06, CH08; advanced; 4 min; LO: place Temporal correctly. In the consulted TC39 table, Temporal was listed as: A) included in ES2026 and supported everywhere — wrong. B) Stage 4 with expected publication year 2027 — **correct according to the consulted tracker.** C) a WHATWG DOM API — wrong. D) merely a V8 optimization — wrong.
10. **QB-CH17-MCQ-10** (select TWO) — tags: feature-status, compatibility; prereq: CH06, CH08; advanced; 4 min; LO: interpret runtime evidence. Which TWO are sound? A) Feature presence in one Node version does not prove browser support — **correct.** B) TC39 expected publication year guarantees all engines shipped it — wrong. C) `Array.fromAsync` was present in local Node v22.22.3 — **correct local observation.** D) One engine benchmark proves universal performance — wrong.

#### Conceptual questions (5)

1. **QB-CH17-CON-01** — tags: abstract-operations; prereq: CH06, CH08; advanced; 4 min; LO: explain internal operations. Why are abstract operations useful to readers of ECMA-262? **Model answer:** They define reusable semantic algorithms precisely without exposing them as ordinary JavaScript-callable functions.
2. **QB-CH17-CON-02** — tags: realms, identity; prereq: CH06, CH08; advanced; 5 min; LO: explain realm boundary. What is a Realm and why can constructor identity differ? **Model answer:** A Realm contains its own intrinsics/global environment; objects created in another realm may have prototypes from that realm.
3. **QB-CH17-CON-03** — tags: garbage-collection, determinism; prereq: CH06, CH08; advanced; 5 min; LO: separate GC and resource cleanup. Why are weak references not a replacement for explicit resource disposal? **Model answer:** Collection/finalization timing is nondeterministic; file/socket/lock cleanup needs deterministic lifecycle handling where APIs provide it.
4. **QB-CH17-CON-04** — tags: shared-memory, races; prereq: CH06, CH08; advanced; 6 min; LO: reason about data races. What must a shared-memory program specify beyond using `SharedArrayBuffer`? **Model answer:** Ownership, atomic access, synchronization/wait-notify protocol, memory ordering assumptions, termination, and host isolation/availability policy.
5. **QB-CH17-CON-05** — tags: standards-evolution; prereq: CH06, CH08; advanced; 5 min; LO: separate standard and support. What evidence is needed before teaching a new API as “available”? **Model answer:** Published edition/status, normative semantics, runtime/browser compatibility for the course target, fallbacks, and a dated recheck process.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics**, manual expectation; no proposal-only API is assumed.

1. **QB-CH17-PRED-01** — tags: cross-realm, arrays; prereq: CH06, CH08; advanced; 4 min; LO: choose realm-safe array check. Given `const foreignArray` created in an iframe, compare `foreignArray instanceof Array` with `Array.isArray(foreignArray)`. **Expected:** `instanceof` may be false while `Array.isArray` is true. **Why:** realm-specific constructor identity versus array brand check. **Context:** browser thought experiment, not executed.
2. **QB-CH17-PRED-02** — tags: precision, Number; prereq: CH06, CH08; intermediate; 3 min; LO: identify unsafe integer. `console.log(Number.isSafeInteger(9007199254740991), Number.isSafeInteger(9007199254740992));`. **Expected:** `true false`. **Why:** first is maximum safe integer, next is outside safe integer range.
3. **QB-CH17-PRED-03** — tags: object-is, signed-zero; prereq: CH06, CH08; intermediate; 3 min; LO: compare signed zero. `console.log(1/+0,1/-0,Object.is(+0,-0));`. **Expected:** `Infinity -Infinity false`. **Why:** division preserves zero sign; Object.is distinguishes it.
4. **QB-CH17-PRED-04** — tags: WeakMap, reachability; prereq: CH06, CH08; advanced; 4 min; LO: reason about weak keys. If a `WeakMap` key becomes unreachable elsewhere, can code predict exactly when its entry disappears? **Expected:** no. **Why:** garbage collection timing is not deterministic; thought experiment, not a collection test.
5. **QB-CH17-PRED-05** — tags: Atomics, concurrency; prereq: CH06, CH08; advanced; 5 min; LO: explain shared update. Two workers perform ordinary non-atomic read-modify-write on a shared counter. Is the final increment count guaranteed to include both updates? **Expected:** no; concurrent writes can race. **Why:** use an appropriate atomic protocol; conceptual prediction, not run.

#### Coding questions (5)

1. **QB-CH17-CODE-01** — tags: realm-safe, arrays; prereq: CH06, CH08; advanced; 5 min; LO: implement cross-realm array predicate. Implement `isArrayValue(value)`. **Solution:** `const isArrayValue = value => Array.isArray(value);` **Tests:** local array true; plain object false; cross-realm array should be true in supporting browser. **Explanation:** use brand-aware built-in rather than current-realm `instanceof`. **Complexity:** implementation-defined. **Alternative:** no manual prototype test. **Common mistake:** `value.constructor===Array`.
2. **QB-CH17-CODE-02** — tags: safe-integer, validation; prereq: CH06, CH08; intermediate; 6 min; LO: validate exact integer domain. Implement `requireSafeInteger(value)` returning value or throwing `RangeError`. **Solution:** `function requireSafeInteger(value){ if(!Number.isSafeInteger(value)) throw new RangeError('Expected a safe integer'); return value; }` **Tests:** 4 returns 4; `2**53` throws. **Explanation:** prevents silent precision assumptions for integer identifiers/counts. **Complexity:** O(1). **Alternative:** BigInt for wider exact integer domain. **Common mistake:** convert huge string to Number before checking range.
3. **QB-CH17-CODE-03** — tags: shared-memory, atomic; prereq: CH06, CH08; advanced; 9 min; LO: demonstrate atomic increment shape. Write a function that applies `Atomics.add` to a shared `Int32Array` at index 0, after validating type and index. **Solution:** `function atomicIncrement(view,index=0){ if(!(view instanceof Int32Array) || !Number.isInteger(index) || index<0 || index>=view.length) throw new TypeError('Expected valid Int32Array index'); return Atomics.add(view,index,1)+1; }` **Tests:** with shared-backed view value 4 -> returned new value 5; operation requires supported shared/atomic typed-array usage. **Explanation:** Atomics.add returns old value. **Complexity:** O(1). **Alternative:** message passing where shared memory is unnecessary. **Common mistake:** assume it makes a multi-step transaction atomic.
4. **QB-CH17-CODE-04** — tags: proposal-audit, status; prereq: CH06, CH08; advanced; 7 min; LO: create a feature support record. Define `featureRecord(name,stage,edition,supportCheckedAt)` that refuses to label a proposal as standardized if no edition is supplied. **Solution:** `function featureRecord(name,stage,edition,supportCheckedAt){ if(stage==='proposal' && edition) throw new Error('Separate proposal from edition status'); return {name,stage,edition:edition??null,supportCheckedAt:supportCheckedAt??null}; }` **Tests:** Stage 3 proposal has edition null; standard record has edition; no browser claim is synthesized. **Explanation:** keeps maturity fields separate. **Complexity:** O(1). **Alternative:** validated JSON schema. **Common mistake:** infer engine support from Stage 4.
5. **QB-CH17-CODE-05** — tags: WeakMap, metadata; prereq: CH06, CH08; advanced; 7 min; LO: associate external metadata without modifying object. Implement `metadataFor()` returning `set/get` backed by a WeakMap. **Solution:** `function metadataFor(){ const map=new WeakMap(); return {set(object,value){ if((typeof object!=='object'||object===null)&&typeof object!=='function') throw new TypeError('Object key required'); map.set(object,value); },get(object){ return map.get(object); }}; }` **Tests:** same object retrieves value; primitive key throws. **Explanation:** weak map avoids enumerating/owning keys strongly, but other references still matter. **Complexity:** no normative bound asserted. **Alternative:** private field/Map depending lifecycle. **Common mistake:** treat WeakMap as a guaranteed leak-prevention mechanism.

#### Debugging questions (3)

1. **QB-CH17-DEBUG-01** — tags: realm, instanceof; prereq: CH06, CH08; advanced; 5 min; LO: repair cross-realm type check. **Broken:** `if (value instanceof Array) ...` for iframe inputs. **Symptom:** genuine foreign arrays are rejected. **Root cause:** prototype constructor differs by realm. **Fix:** `Array.isArray(value)`. **Prevention:** avoid constructor-identity checks at cross-realm boundaries.
2. **QB-CH17-DEBUG-02** — tags: FinalizationRegistry, resources; prereq: CH06, CH08; advanced; 5 min; LO: avoid nondeterministic cleanup. **Broken:** application closes a file only from finalizer callback. **Symptom:** resource remains open unpredictably. **Root cause:** finalization may be delayed or skipped before process exit. **Fix:** explicit `close`/disposal in `try/finally` or supported deterministic resource pattern. **Prevention:** finalizers are optional backup, not lifecycle control.
3. **QB-CH17-DEBUG-03** — tags: atomics, race; prereq: CH06, CH08; advanced; 5 min; LO: fix shared counter race. **Broken:** worker reads shared counter, increments local value, writes it back. **Symptom:** lost increments. **Root cause:** read-modify-write is not atomic. **Fix:** `Atomics.add` or design a message-passing owner. **Prevention:** define synchronization and test on supported cross-origin-isolated deployments.

#### Comparison/design questions (2)

1. **QB-CH17-DESIGN-01** — tags: shared-memory, messages; prereq: CH06, CH08; advanced; 7 min; LO: choose worker communication. Compare shared memory + Atomics with message passing for a search index. **Answer:** shared memory can reduce copying for suitable high-volume coordination but raises synchronization complexity and deployment constraints; messages are simpler ownership boundaries, possibly with transferables. Benchmark and justify.
2. **QB-CH17-DESIGN-02** — tags: proposals, standards; prereq: CH06, CH08; advanced; 7 min; LO: audit new feature. Given a proposal blog claims a new API is “shipping everywhere,” design a release decision. **Answer rubric:** check TC39 stage, published edition text, MDN/engine compatibility by target, tests/conformance, fallback, and dated source; distinguish proposal maturity from deployment.

#### Chapter mini-project

**QB-CH17-PROJECT-01 — Cross-realm and concurrency review.** Write a review note for an iframe/worker boundary using array/error checks, message contracts, and optional shared counter. Include a memory/reachability diagram and standards-status ledger for any new APIs. Manual checklist: cross-realm objects, safe integers, race/lost-update scenario, target support, and deterministic cleanup. Concepts: internal methods, realms, GC limits, SharedArrayBuffer/Atomics, engine caveats, proposal lifecycle.

### CH18 — Practical Integration, Debugging Mastery & Interview Readiness

#### MCQs (10)

1. **QB-CH18-MCQ-01** — tags: integration, coercion; prereq: CH15, CH16, CH17; intermediate; 3 min; LO: diagnose form boundary. A quantity arrives as DOM string `'0'`; which step is best before arithmetic? A) Add directly — wrong: may concatenate. B) Parse/validate against domain rules, preserving valid zero — **correct.** C) Use `|| 1` — wrong: zero is discarded. D) Store in CSS — wrong.
2. **QB-CH18-MCQ-02** — tags: integration, async-race; prereq: CH15, CH16, CH17; advanced; 4 min; LO: prevent stale search results. Which combination best protects latest-query UI? A) `setTimeout(0)` only — wrong. B) Abort supported request plus generation guard before state commit — **correct.** C) Hide the input — wrong. D) Use `Promise.race` with no request identity — wrong.
3. **QB-CH18-MCQ-03** — tags: integration, security; prereq: CH15, CH16, CH17; advanced; 4 min; LO: secure user content. User comments are plain text. Choose: A) `innerHTML` — wrong: parses markup. B) `textContent` — **correct.** C) `eval` — wrong: executes. D) inline event attribute — wrong.
4. **QB-CH18-MCQ-04** — tags: integration, accessibility; prereq: CH15, CH16, CH17; intermediate; 4 min; LO: select resilient interaction. A custom menu button should: A) work by pointer only — wrong. B) preserve keyboard/focus semantics and announce state — **correct.** C) rely on color only — wrong. D) remove focus outline — wrong.
5. **QB-CH18-MCQ-05** — tags: integration, fetch; prereq: CH15, CH16, CH17; intermediate; 3 min; LO: handle HTTP failure. A request returns 500 with valid JSON. Correct UI logic should: A) treat JSON validity as success — wrong. B) apply HTTP status policy, then parse/use body as appropriate — **correct.** C) assume CORS means authorization — wrong. D) silently discard it — wrong.
6. **QB-CH18-MCQ-06** — tags: integration, state; prereq: CH15, CH16, CH17; intermediate; 4 min; LO: design UI state. Which set is most complete for a data panel? A) success only — wrong. B) idle/loading/success-empty/success-data/error — **correct.** C) hidden/visible only — wrong. D) always spinner — wrong.
7. **QB-CH18-MCQ-07** — tags: integration, performance; prereq: CH15, CH16, CH17; advanced; 4 min; LO: measure performance. A team reports “transform is GPU-accelerated, so the animation is always smooth.” Best response? A) Accept universally — wrong. B) Profile representative devices; compositing and frame time vary — **correct.** C) Replace all CSS with WASM — wrong. D) Ignore user input latency — wrong.
8. **QB-CH18-MCQ-08** — tags: integration, server-boundary; prereq: CH15, CH16, CH17; intermediate; 3 min; LO: place authorization. Where is permission to delete a record enforced? A) only by hiding the delete button — wrong. B) server-side for the protected action, with client UI as convenience — **correct.** C) in a TypeScript type — wrong. D) in a route fragment — wrong.
9. **QB-CH18-MCQ-09** — tags: integration, testing; prereq: CH15, CH16, CH17; intermediate; 3 min; LO: validate release. What proves a manual checklist was passed? A) The checklist exists — wrong. B) Recorded execution with evidence/results for the target build/environment — **correct.** C) A high Lighthouse score alone — wrong. D) The code compiles — wrong.
10. **QB-CH18-MCQ-10** (select TWO) — tags: integration, no-execution; prereq: CH15, CH16, CH17; advanced; 4 min; LO: preserve site invariant. Which TWO are permitted by this platform spec? A) Static predicted-output question with explanation — **correct.** B) Evaluating pasted learner source in an iframe — wrong: prohibited. C) Copying inert code text — **correct.** D) Remote execution grading — wrong: prohibited.

#### Conceptual questions (5)

1. **QB-CH18-CON-01** — tags: systems-design, boundaries; prereq: CH15, CH16, CH17; advanced; 6 min; LO: explain layer separation. Why separate core logic, browser adapter, and server API? **Model answer:** It clarifies ownership/security, enables host-independent tests, and keeps UI capabilities distinct from authoritative data operations.
2. **QB-CH18-CON-02** — tags: interview, debugging; prereq: CH15, CH16, CH17; intermediate; 5 min; LO: narrate debugging. What should a strong debugging interview answer include? **Model answer:** Reproduction, assumptions, isolation, evidence, root cause, minimal fix, regression check, trade-offs, and remaining uncertainty.
3. **QB-CH18-CON-03** — tags: cumulative, async; prereq: CH15, CH16, CH17; advanced; 6 min; LO: synthesize cancellation. Why combine request cancellation with stale-result guards? **Model answer:** Cancellation may reduce wasted client work, while identity guards ensure only current results commit even if cancellation is late/unsupported.
4. **QB-CH18-CON-04** — tags: cumulative, accessibility; prereq: CH15, CH16, CH17; advanced; 6 min; LO: integrate accessibility into architecture. Why is accessibility not merely a final CSS pass? **Model answer:** Semantics, focus, state transitions, keyboard behavior, error recovery, and content structure are architectural choices; later patches can be costly/incomplete.
5. **QB-CH18-CON-05** — tags: evidence, limitations; prereq: CH15, CH16, CH17; advanced; 5 min; LO: communicate evidence. How should an engineer present an unverified assumption? **Model answer:** Label it explicitly, state evidence and uncertainty, propose a test/source check, and avoid claiming implementation or user impact not measured.

#### Output predictions (5)

All five: **Node.js v22.22.3, ECMAScript module/strict semantics**, manual expectation; integrated browser cases are explicitly thought experiments.

1. **QB-CH18-PRED-01** — tags: cumulative, closure; prereq: CH15, CH16, CH17; intermediate; 3 min; LO: trace private state. `function make(){let n=0; return ()=>++n;} const a=make(),b=make(); console.log(a(),a(),b());`. **Expected:** `1 2 1`. **Why:** each factory call owns independent lexical state.
2. **QB-CH18-PRED-02** — tags: cumulative, reducer; prereq: CH15, CH16, CH17; intermediate; 3 min; LO: trace immutable state. `const s={n:1}; const t={...s,n:s.n+1}; console.log(s.n,t.n,s===t);`. **Expected:** `1 2 false`. **Why:** copied top-level object is distinct; source remains unchanged.
3. **QB-CH18-PRED-03** — tags: cumulative, fetch-status; prereq: CH15, CH16, CH17; intermediate; 3 min; LO: classify response. `const r=new Response('',{status:503}); console.log(r.ok);`. **Expected:** `false`. **Why:** server error response is still a Response value; no request is sent.
4. **QB-CH18-PRED-04** — tags: cumulative, output-safety; prereq: CH15, CH16, CH17; advanced; 4 min; LO: predict text sink. Browser thought experiment: assigning `'<script>...</script>'` to `textContent` does not create a script element. **Expected:** text characters only. **Why:** text sink does not parse markup; no payload executed.
5. **QB-CH18-PRED-05** — tags: cumulative, URL-state; prereq: CH15, CH16, CH17; intermediate; 3 min; LO: trace repeated params. `const p=new URLSearchParams('tag=a&tag=b'); console.log(p.get('tag'),p.getAll('tag').length);`. **Expected:** `a 2`. **Why:** `get` returns first value, `getAll` returns both.

#### Coding questions (5)

1. **QB-CH18-CODE-01** — tags: capstone, status; prereq: CH15, CH16, CH17; intermediate; 8 min; LO: create a full view-state selector. Implement `catalogView({loading,error,items})` with explicit priorities and empty case. **Solution:** `function catalogView(s){ if(s.loading) return 'loading'; if(s.error) return 'error'; if(!Array.isArray(s.items)) return 'invalid-state'; return s.items.length?'results':'empty'; }` **Tests:** loading wins over empty; error shown when not loading; `[]` -> empty. **Explanation:** priority is documented. **Complexity:** O(1). **Alternative:** tagged union preventing impossible fields. **Common mistake:** treat empty list as error.
2. **QB-CH18-CODE-02** — tags: capstone, race-guard; prereq: CH15, CH16, CH17; advanced; 9 min; LO: implement latest-only commit. Implement async `latestOnly(run,commit)` that ignores stale completions. **Solution:** `function latestOnly(run,commit){ let id=0; return async (...args)=>{ const mine=++id; const value=await run(...args); if(mine===id) commit(value); return mine===id; }; }` **Tests:** resolve earlier call last; only latest commits; errors propagate to caller for explicit UI handling. **Explanation:** monotonic ID guards commit. **Complexity:** O(1) state. **Alternative:** per-key request IDs. **Common mistake:** use a single token for unrelated resources.
3. **QB-CH18-CODE-03** — tags: capstone, keyboard; prereq: CH15, CH16, CH17; advanced; 8 min; LO: specify focus-safe removal. Write a pure helper `nextFocusIndex(length,removedIndex)` selecting a valid neighbor after row deletion. **Solution:** `function nextFocusIndex(length,removedIndex){ if(!Number.isSafeInteger(length)||length<0) throw new RangeError('Invalid length'); if(!Number.isSafeInteger(removedIndex)||removedIndex<0||removedIndex>length) throw new RangeError('Invalid removed index'); if(length===0) return null; return Math.min(removedIndex,length-1); }` **Tests:** `length=3,removedIndex=1` -> 1 in the new list; `length=2,removedIndex=2` -> 1; `length=0,removedIndex=0` -> null; missing, negative, fractional, or out-of-range indices throw instead of yielding `NaN` or silently clamping. **Explanation:** choose current position or previous final row. **Complexity:** O(1). **Alternative:** focus list heading when empty. **Common mistake:** attempt to focus a removed node.
4. **QB-CH18-CODE-04** — tags: capstone, manual-tests; prereq: CH15, CH16, CH17; intermediate; 7 min; LO: build a manual test matrix. Implement `caseResult(name,expected,observed)` that marks pass using `Object.is`. **Solution:** `function caseResult(name,expected,observed){ return {name,expected,observed,pass:Object.is(expected,observed)}; }` **Tests:** matching primitives true; NaN/NaN true; +0/-0 false. **Explanation:** result is a record, not execution of learner code. **Complexity:** O(1) plus retained values. **Alternative:** human rubric for UI/keyboard cases. **Common mistake:** treat a test record as evidence unless observed was actually produced.
5. **QB-CH18-CODE-05** — tags: capstone, revision; prereq: CH15, CH16, CH17; advanced; 9 min; LO: create a review plan. Implement `nextReviewDays(confidence)` using a clearly labeled heuristic: low 1 day, medium 3 days, high 7 days. **Solution:** `function nextReviewDays(confidence){ const table={low:1,medium:3,high:7}; if(!Object.hasOwn(table,confidence)) throw new RangeError('Unknown confidence'); return table[confidence]; }` **Tests:** low->1, medium->3, high->7. **Explanation:** this is a product heuristic, not an empirically optimal interval. **Complexity:** O(1). **Alternative:** learner-adjustable scheduling based on target retention. **Common mistake:** claim this schedule guarantees retention.

#### Debugging questions (3)

1. **QB-CH18-DEBUG-01** — tags: capstone, stale-state; prereq: CH15, CH16, CH17; advanced; 6 min; LO: debug integrated autocomplete. **Broken:** stale query renders; no keyboard option navigation; listener remains after route exit. **Symptoms:** incorrect results, inaccessible suggestions, memory growth. **Root causes:** no generation guard, missing combobox/listbox interaction design, no cleanup. **Fix:** separate fixes for race, keyboard/focus semantics, listener lifecycle, and error/empty state. **Prevention:** create a test matrix across out-of-order replies, keyboard-only use, and repeated mount/unmount.
2. **QB-CH18-DEBUG-02** — tags: capstone, security; prereq: CH15, CH16, CH17; advanced; 6 min; LO: debug unsafe catalog view. **Broken:** API record string is placed in `innerHTML`; client-only role check controls price update. **Symptoms:** injection risk and tamperable business logic. **Root causes:** unsafe sink and trust in client state. **Fix:** text-safe rendering; server validates role/price/operation. **Prevention:** data-flow review and negative API authorization tests.
3. **QB-CH18-DEBUG-03** — tags: capstone, offline; prereq: CH15, CH16, CH17; advanced; 6 min; LO: debug offline conflict. **Broken:** offline queue replays all mutations on reconnect without IDs or conflict handling. **Symptoms:** duplicates and overwritten newer data. **Root cause:** no idempotency/version/reconciliation contract. **Fix:** unique operation IDs, server idempotency, conflict policy, visible pending/error state. **Prevention:** test retry/replay and multi-device edits explicitly.

#### Comparison/design questions (2)

1. **QB-CH18-DESIGN-01** — tags: system-design, catalog; prereq: CH15, CH16, CH17; advanced; 10 min; LO: design a resilient catalog. Propose architecture for a paginated, searchable catalog with accessible suggestions, offline bookmarks, and server-authoritative purchase. **Answer rubric:** semantic HTML baseline; modular client state; URL filters; fetch status/cancellation; safe rendering; IndexedDB only for nonauthoritative bookmark data; server auth/pricing; keyboard/focus behavior; performance measurement; no learner-code execution.
2. **QB-CH18-DESIGN-02** — tags: interview, trade-offs; prereq: CH15, CH16, CH17; advanced; 8 min; LO: justify a design. Interviewer asks “Why not use a framework, WASM, and a service worker for everything?” **Answer rubric:** choose complexity in response to requirements; explain maintenance, support, performance, accessibility, deployment, privacy, and failure modes; propose measured alternatives; state uncertainties and next validation step.

#### Chapter mini-project

**QB-CH18-PROJECT-01 — Integrated local-first learning hub plan.** Extend the earlier P01–P09 catalog into a system design: roadmap, chapter reader, static assessment bank, local bookmarks/notes, optional offline shell, and API-backed catalog. Deliver architecture diagram, content schema, state machine, threat model, manual release checklist, and retrospective. The learning site must show code as inert text and must never run, compile, interpret, sandbox, or auto-grade submitted code. Manual checks: no-JS reading baseline; keyboard/screen-reader review; stale responses; malformed storage; offline conflict; CSP/output safety; mobile responsiveness; provenance of all research claims. Concepts: content modeling, dependency boundaries, local-first state, progressive enhancement, privacy, accessibility, and the no-code-execution invariant.
