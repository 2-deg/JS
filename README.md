# Trace — JavaScript Learning Platform

> **Stop guessing. Trace how JavaScript actually works.**
> A static, accessible, zero-learner-code-execution JavaScript learning platform guiding learners from web foundations (`CH01`) to advanced ECMAScript 2026 semantics (`CH18`) through visual storytelling, analogies with explicit boundaries, predefined interactive simulations, real-world website reconstructions, 583 practice questions, 21 progressive projects, and honest local-first mastery tracking.

## Non-Negotiable Architectural Invariant

**Strictly zero learner code execution.** This platform never compiles, interprets, evaluates, or executes learner-submitted code (`eval`, `new Function`, sandboxed iframes, remote runners, or execution-based grading are prohibited and enforced by `scripts/validate-content.mjs`).

All code blocks are inert, deterministically tokenized DOM elements with syntax highlighting, runtime/verification badges, and copy controls. Interactive visualizations are predefined state steppers powered by static JSON fixtures. MCQs grade locally against static answer keys; coding, debugging, scenario, and interview items use progressive hints, manual test tables, and honest self-assessment rubrics.

## Phase 1–10 Delivery Tracker (All Completed on `arena/671cd6f7-js`)

- [x] **Phase 1 — Foundation (`7b7ab0b`):** Preserved `docs/`, Vite 8 + strict TS + self-hosted `@fontsource-variable` fonts, editorial design system, 18-chapter core, 19 semantic SVG diagrams, 5 bespoke steppers, 8 case studies, 46 glossary entries, 25 bibliography sources, strict CSP, `scripts/validate-content.mjs`, route pre-rendering
- [x] **Phase 2 — Curriculum Expansion (`7e78c8e`):** Beginner/intermediate/advanced 3-tier depth guides across all 18 chapters (`CH01`–`CH18`) covering what/why/internals/history/security/performance/interview lens and authoritative spec vs community guidance
- [x] **Phase 3 — Complete Question & Assessment System (`fb934ba`):** **583 unique, non-repetitive questions** (zero duplicate IDs or prompts, verified by `tests/qbank.test.ts`):
  - **213** Conceptual MCQs · **98** Predict-the-output · **99** Coding problems (manual rubric) · **61** Debugging exercises · **58** Scenario-based · **54** Interview prep
  - Upgraded Assessment Engine: chapter/category/difficulty/search filters, **Timed & Untimed Mixed Quiz Runner**, Interview Prep, Mistake Review, Bookmarks, Weak-Topic Practice, and Assessment History
- [x] **Phase 4 — Visual Storytelling & Characters (`7e78c8e`):** 10 recurring original SVG characters (`Pip`, `Vee`, `Browsera`, `Stack`, `Heap`, `Looper`, `Courier`, `Vault`, `Sweeper`, `Arbor`), 18 chapter comic storyboards with explicit analogy limits, and dedicated `/story` page
- [x] **Phase 5 — Interactive Concept Laboratory (`796e64e`):** **33 interactive visualizers** (5 bespoke steppers + 28 predefined JSON trace simulators) with play/pause/prev/next/reset/speed, timeline scrubber, Stack/Heap inspector, comparison overlays, and fullscreen `<dialog>`
- [x] **Phase 6 — Real-World Website Engineering Lab (`7282f5d`):** **20 interactive educational reconstructions** (`ENG-01`–`ENG-20`) with Before (HTML/CSS only) vs After (JS) toggles, category filters, and transparency labels alongside 8 architecture case studies
- [x] **Phase 7 — Project-Based Ecosystem (`97ddb8b`):** **21 guided projects** (7 Beginner, 7 Intermediate, 7 Advanced) with tier filters, prerequisite links, data models, architecture modules, manual tests, common mistakes, extensions, and persisted checklists
- [x] **Phase 8 — Personalised Learning & Mastery System (`e279ee8`):** Local-first mastery matrix (transparent formula: 40% completion + 40% MCQ key accuracy + 20% confidence), real 15s-tick visible-tab study timer, editable daily/weekly goals, honest activity streaks, weak-topic detection, transparent next-step recommendations, spaced repetition (`1d/3d/7d/21d`), notes, question/chapter bookmarks, and prototype-pollution-safe JSON export/import (`v1 → v2` migration tested)
- [x] **Phase 9 — Premium UI/UX & Identity (`a1e123a`):** 7-section editorial landing page, View Transitions API theme switching respecting `prefers-reduced-motion`, and route-level lazy code splitting cutting the initial JS bundle from `746.53 kB` (`253.91 kB` gzip) down to **`78.14 kB` (`26.11 kB` gzip)** with zero Vite chunk warnings
- [x] **Phase 10 — Production Readiness & Audit:** `npm run check` green (62 `src/` files clean, 6 Vitest suites / 22 tests passed, 27 prerendered static routes + `404.html`), `npm audit` reported **0 vulnerabilities** (prod and dev), HTTP `200` confirmed across all 13 sampled live preview routes on `0.0.0.0:4173`

## Verified Bundle & Quality Metrics

- **Initial Entry JS:** `78.14 kB` raw / `26.11 kB` gzip (`index-C8ixUuC4.js`)
- **CSS Bundle:** `44.69 kB` raw / `10.83 kB` gzip (`index-CX8B9HrC.css`)
- **Largest Lazy Chunks (loaded on demand):** `questions` `249.69 kB` (`89.54 kB` gzip), `chapters` `144.29 kB` (`51.06 kB` gzip), `chapterReader` `51.29 kB` (`19.17 kB` gzip), `projects` `42.09 kB` (`15.91 kB` gzip)
- **Automated Tests:** 6 Vitest test files, **22/22 passed** (`dag`, `highlight`, `qbank`, `render`, `search`, `storage`)
- **Security & CSP:** Strict CSP in `index.html` (`default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'`); `scripts/validate-content.mjs` scans all non-data `src/` files for banned execution/HTML sinks; `npm audit` = **0 vulnerabilities**

## Honest Verification Limitations

- **Real-browser automation & screenshots:** No Chromium/Playwright binary exists in this sandbox environment, and outbound network access blocks browser binary downloads. Render tests ran under `jsdom` + Vitest, and HTTP `200` checks ran against `npm run preview` on `0.0.0.0:4173` — real-browser visual screenshots, pixel-level responsive layout audits, and screen-reader assistive-tech testing remain recommended in a local browser environment.
- **Branch policy:** All work stays committed on `arena/671cd6f7-js`. Nothing has been merged to `main`, pushed externally, or deployed publicly.

## Scripts

```bash
npm run dev               # Start Vite dev server on 0.0.0.0:5173
npm run typecheck         # Strict TypeScript check (strict + noUncheckedIndexedAccess)
npm run validate:content  # Validate DAG acyclicity, 583 unique IDs, citations, CSP & no-execution guard
npm run test              # Run all 6 Vitest suites (22 tests)
npm run build             # Typecheck + validate + Vite production build + prerender 27 routes
npm run preview           # Preview production build on 0.0.0.0:4173
npm run check             # Run full quality gate suite
```

## Preserved Research Material

- `docs/Javascript_Complete_Master_Research.md` — Primary educational specification (preserved untouched)
- `docs/JavaScript_Master_Research_Prompt.md` — Historical reference prompt (preserved untouched)
