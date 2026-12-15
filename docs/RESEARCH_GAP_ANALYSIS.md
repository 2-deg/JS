# Research Gap Analysis & Remediation Ledger

> **Audit Date:** December 15, 2026  
> **Branch:** `arena/671cd6f7-js` (through commit `8062616`)  
> **Scope:** Independent comparison of `docs/JavaScript_Master_Research_Prompt.md` and `docs/Javascript_Complete_Master_Research.md` against actual implemented code, UI routes, tests, and build outputs.

---

## 1. Defects & Gaps Discovered and FIXED During This Audit

| ID | Severity | Issue Discovered | Root Cause | Fix Applied | Commit | Verification |
|---|---|---|---|---|---|---|
| **GAP-FIX-01** | **High** | **522 dangling source references (`SRC-MDN-JS`)** across all 6 `src/data/qbank/ch*.ts` packs (`sources.ts` defines `SRC-MDN`) | `scripts/validate-content.mjs` only scanned `chapters-part*.ts` for `SRC-*` IDs, skipping `src/data/qbank/` | Fixed all 5 factories in `src/data/qbank/helpers.ts` to `'SRC-MDN'` and hardened `validate-content.mjs` to scan **all** `src/data/**` files, `qbank` `chapterId`s, static `href="/..."`, and all 19 diagram fallbacks | `6f40e09` | `validate-content.mjs` green; `tests/interactions.test.ts` asserts card contains `SRC-MDN` and not `SRC-MDN-JS` |
| **GAP-FIX-02** | **High** | **Timed/Untimed Quiz Runner dropped `item.code` and `item.runtimeContext`** | `renderQuizRunner()` in `src/pages/practice.ts` only rendered `item.prompt` | Added inert highlighted `createCodeBlock()` and `runtimeContext` inside quiz runner; added `?mode=`/`?chapter=` query param support; updated `/revision` weak-topic CTA to `/practice?mode=weak` | `0933164` | `tests/interactions.test.ts` launches CH02 quiz, completes flow, logs assessment history |
| **GAP-FIX-03** | **Medium** | **`questionCard.ts` silently dropped 3 schema fields** (`alternativeSolution`, `commonMistakes`, `references`) | Renderer only implemented initial Phase 1 fields | Updated `src/components/questionCard.ts` to render `alternativeSolution` (inert code block), `commonMistakes` callout, and clickable `references` linking to `/sources` on both MCQ & non-MCQ cards | `0933164` | `tests/interactions.test.ts` verifies all fields render cleanly and reveal never boosts mastery |
| **GAP-FIX-04** | **Medium** | **2 subtopics from Prompt §5 absent from `src/data/`** (`DataView` and client-side `routing`) | Overlooked during Phase 2 expansion | Added `DataView` (endianness & binary views) to `CH05` + `glossary.ts`, and `Client-Side Routing` (`pushState`, `popstate`, focus reset, deep-link fallback) to `CH15` + `glossary.ts` (48 glossary terms total) | `7a7dd87` | Automated 178-subtopic sweep across `src/data/` now returns **178/178 matched, 0 missing** |
| **GAP-FIX-05** | **Medium** | **Keyboard-focus loss in Engineering Lab Before/After toggle** | `createEngLabCard()` recreated button DOM nodes via `modeBar.replaceChildren()` on every click | Kept `beforeBtn` and `afterBtn` mounted and updated `aria-pressed` in place | `8062616` | Caught immediately by new `tests/interactions.test.ts`; now passes |
| **GAP-FIX-06** | **Low** | **Stale footer links & labels** (`Project Library (P01–P09)`, missing `/story` link) | Footer was not updated during Phases 4–7 | Updated `src/components/footer.ts` to link `/story`, `Concept Lab (33)`, `Engineering Lab (20 + 8)`, `Project Ecosystem (P01–P21)`, `Practice Bank (583 Items)`, and `Mastery Dashboard` | `7a7dd87` | Static href validator + `tests/render.test.ts` |
| **GAP-FIX-07** | **Low** | **Missing CSS `::view-transition` rules** despite JS calling `document.startViewTransition()` | Phase 9 added JS call without CSS duration/reduced-motion rule | Added `::view-transition-old(root)` / `::view-transition-new(root)` with `prefers-reduced-motion: reduce` disablement in `src/styles/base.css` | `7a7dd87` | Source inspection + Vite build |
| **GAP-FIX-08** | **Low** | **Service Worker pre-cache covered only 3 URLs** | `public/sw.js` (`v1`) only pre-cached `/`, `/favicon.svg`, `/manifest.webmanifest` | Bumped to `tracejs-static-v2` pre-caching all 10 top-level static routes + runtime caching visited lazy chunks | `7a7dd87` | Source inspection (real offline browser reload still unverified; see §2) |

---

## 2. Honest Remaining Gaps (NOT Fabricated as Complete)

| ID | Status | Severity | Research Requirement | Exact Remaining Gap | Recommended Corrective Action |
|---|---|---|---|---|---|
| **GAP-REM-01** | **PARTIALLY IMPLEMENTED** | **Medium** | Prompt §9 (L88): *"MCQs must have ... explanations of why **each** option is right or wrong"* | Base 33 MCQs have distinct per-option rationales; the 180 `qbank` MCQs created via `mcq()` reuse one shared `whyWrong` string across all 3 distractors | Refactor `mcq()` signature in `src/data/qbank/helpers.ts` to accept a 4-tuple of option rationales and author bespoke explanations per distractor across `ch01-03.ts`–`ch16-18.ts` |
| **GAP-REM-02** | **PARTIALLY IMPLEMENTED** | **Medium** | Prompt §9 (L86): target **5 standalone conceptual questions** per chapter (90 total) separately from 10 MCQs | Platform has **583 total items** (every chapter has 11–12 MCQs, 5–6 predict, 5–6 coding, 3–4 debug, 3–4 scenario/design, 3 interview), but only **5 standalone open-ended `conceptual`** items (`CH03`, `CH06`, `CH12`, `CH14`, `CH16`); the remaining conceptual checks are MCQs tagged `category: 'conceptual'` | Author 85 open-ended conceptual explanation prompts with self-check rubrics if strict separation from conceptual MCQs is desired |
| **GAP-REM-03** | **PARTIALLY IMPLEMENTED** | **Low** | Prompt §9 (L88): *"alternatives"* on coding solutions + source references on all items | Renderer (`questionCard.ts`) supports `alternativeSolution` & `references`, but base 61 legacy items omit `references`, and `qbank` coding calls omit the optional 10th `alt` argument | Backfill `references` on `questions-part{1,2,3}.ts` and add concise `alternativeSolution` snippets on `qbank` coding problems |
| **GAP-REM-04** | **PARTIALLY IMPLEMENTED** | **Low** | Master §10.2 (L1533): `frame-ancestors 'none'` and `require-trusted-types-for 'script'` in CSP | HTML `<meta http-equiv="Content-Security-Policy">` cannot enforce `frame-ancestors` (browsers ignore it in meta tags). Current meta CSP enforces `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'` | Emit `frame-ancestors 'none'` and `require-trusted-types-for 'script'` as real HTTP response headers on the eventual static hosting platform |
| **GAP-REM-05** | **IMPLEMENTED BUT UNVERIFIED** | **Low** | Offline Service Worker reload (`public/sw.js` v2) | Code and pre-cache list updated, but real offline Service Worker install/fetch/cache lifecycle cannot be executed inside `jsdom` | Verify DevTools → Application → Service Workers → Offline reload in Chromium/Firefox |
| **GAP-REM-06** | **BLOCKED** | **High** | Real-browser E2E testing, responsive visual screenshots (375/768/1024/1440px), light/dark visual check, Lighthouse & screen-reader testing | Zero Chromium/Playwright binaries exist on disk; outbound sandbox network restricts browser binary downloads | Run Playwright + Lighthouse + VoiceOver/NVDA check in a local browser environment outside the sandbox |

---

## 3. Conflicts Resolved Between Research Sources

| Conflict | Lower-Priority / Superseded Statement | Higher-Priority Resolution | Justification |
|---|---|---|---|
| **Single Markdown file vs full website** | `Prompt.md` §1 (L8), §14 (L112): *"Do not build or deploy the website. Deliver one self-contained Markdown file"* | Full interactive zero-execution static website built on `arena/671cd6f7-js` while keeping `docs/Javascript_Complete_Master_Research.md` completely intact | Latest explicit user instructions authorized Phases 1–10 autonomous website implementation |
| **Runtime Mermaid vs CSP-safe custom SVGs** | `Prompt.md` §8 (L82) & `Master.md` §7.1 mention Mermaid diagrams | 19 first-party semantic SVGs themed to CSS vars + `<title>`/`<desc>` + text fallback + collapsible Mermaid source disclosure | Avoids adding runtime `mermaid.js` parsing risk or relaxing strict CSP (`script-src 'self'; style-src 'self'`) |
| **`"macrotask"` vs `"task"`** | Community tutorials use "macrotask" | Normative WHATWG HTML term **"task"** with parenthetical mention of "macrotask" | Primary standards hierarchy (`Master.md` §2.4) |
| **`==` vs `===`** | *YDKJSY* notes `==` can be safe when types are known | Default to `===`, explain exact `IsLooselyEqual` algorithm, note `x == null` idiom | `Master.md` §2.4 |
| **Class vs Prototype** | Some guides discourage `class` | Teach prototypes first, then `class` as spec-enforced structured syntax with `#private`, `super`, and `new`-only rules | `Master.md` §2.4 |
