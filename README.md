# Trace — JavaScript Learning Platform

> **Trace the code. Own the mental model.**
> A static, accessible, zero-learner-code-execution JavaScript learning platform taking learners from web foundations to advanced ECMAScript 2026 semantics through visual explanations, analogies with explicit boundaries, manual execution traces, real-world website case studies, and spaced retrieval practice.

## Non-Negotiable Architectural Invariant

**Strictly no learner code execution.** This platform never compiles, interprets, evaluates, or executes learner-submitted snippets (`eval`, `new Function`, sandboxed iframes, remote runners, or execution-based grading are prohibited and enforced by `scripts/validate-content.mjs`).

All code blocks are inert, deterministically tokenized DOM elements with syntax highlighting, runtime/verification badges, and copy controls. Interactive visualizations are strictly predefined state steppers powered by static JSON fixtures. MCQs are graded locally against static answer keys; coding, debugging, and design tasks use progressive hints and manual self-assessment rubrics.

## Technology Stack

- **Build & Dev:** Vite 8 + TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
- **UI Architecture:** Framework-free Vanilla TypeScript + Semantic HTML + Custom Editorial CSS (zero `innerHTML` anywhere in `src/`, strict CSP `script-src 'self'; style-src 'self'`)
- **Typography:** Self-hosted `@fontsource-variable/newsreader`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono` (zero external CDNs, offline-ready)
- **Diagrams:** 19 hand-crafted responsive semantic SVGs themed to CSS custom properties + accessible `<title>`/`<desc>` + text fallbacks + Mermaid source disclosure + zoom modal
- **Persistence:** Client-side `localStorage` only (zero accounts, zero tracking, JSON export/import/reset with `__proto__` prototype-pollution sanitization)
- **Testing & Quality Gates:** Vitest + `jsdom` (5 suites / 18 tests), strict TypeScript checking, DAG/schema/link/security static guard (`scripts/validate-content.mjs`), route pre-rendering (`scripts/prerender-routes.mjs`)

## Preserved Research Material

- `docs/Javascript_Complete_Master_Research.md` — Primary educational specification (CH01–CH18, standards audit, bibliography, case studies, project specs, QA ledger)
- `docs/JavaScript_Master_Research_Prompt.md` — Historical reference prompt (research-only restriction superseded by implementation phase)

## Scripts

```bash
npm run dev               # Start Vite dev server on 0.0.0.0:5173
npm run typecheck         # Strict TypeScript check
npm run validate:content  # Validate DAG acyclicity, unique IDs, citations, CSP & no-execution guard
npm run test              # Run Vitest unit & render smoke test suite
npm run build             # Typecheck + validate + Vite production build + prerender 26 static routes
npm run preview           # Preview production build on 0.0.0.0:4173
npm run check             # Full quality gate suite
```

## Working Routes

| Route | Description |
|---|---|
| `/` | Editorial landing page with live inert Event Loop stepper preview, manifesto strip, mental-model analogies, case study teaser, and local progress snapshot |
| `/roadmap` | Interactive clickable 18-chapter SVG prerequisite DAG, tier/layer filters, study-hour totals, and completion tracking |
| `/chapters/ch01` – `/chapters/ch18` | Reusable 10-step learning arc reader with outline, prediction reveal, analogy + limits, spec theory, SVG diagram, interactive visualizer (where linked), inert code blocks, manual traces, misconceptions, debugging clinic, inline practice, mini-project, personal notes, and prev/next navigation |
| `/atlas` | Visual Concept Atlas: all 5 predefined inert JSON steppers (`VIZ-STACK-01`, `VIZ-LOOP-02`, `VIZ-PROTO-03`, `VIZ-DOM-04`, `VIZ-RENDER-05`) + all 19 semantic SVG diagrams |
| `/case-studies` | 8 real-world hypothetical website reconstructions + Search AbortController sequence diagram + Layer & Idiom comparison tables |
| `/practice` | Filterable Question & Solution Bank (61 unique multi-type items across CH01–CH18) |
| `/projects` | Project Library (P01–P09) with requirements, data models, architecture modules, reference snippets, and persisted manual checklists |
| `/revision` | Spaced-repetition queue (1d/3d/7d/21d), bookmarks, private notes, and JSON export/import/reset |
| `/glossary` | Searchable & filterable A–Z Glossary (46 core terms linked back to chapters) |
| `/sources` | Deduplicated bibliography (25 sources), ES2025/2026 & Stage 4/3 audit, classic book audit, documented disagreements, verification ledger, and unverified leads |

## Development Roadmap & Status Tracker

- [x] **1. Working application foundation** — Vite + strict TypeScript + Vitest + zero-`innerHTML` DOM builder + deterministic tokenizer + strict CSP + `scripts/validate-content.mjs` + preserved `docs/`
- [x] **2. Premium responsive landing page** — Editorial Newsreader/Inter/JetBrains Mono theme, live inert Event Loop preview, manifesto strip, analogies, case study teaser, real local progress tiles
- [x] **3. Navigation and light/dark theme** — Sticky backdrop header, mobile `<dialog>` drawer, light/dark theme switcher honoring `prefers-color-scheme`, skip link, `Cmd/Ctrl+K` search modal
- [x] **4. Learning roadmap (18 chapters)** — Interactive SVG prerequisite DAG with hover highlighting + keyboard links, tier/layer filters, progress bar
- [x] **5. Reusable chapter reader** — 10-step learning arc, sticky section outline, bookmark/complete/confidence/notes controls, prev/next links
- [x] **6. Complete integration of existing content** — All 18 chapters (CH01–CH18) structured from `docs/Javascript_Complete_Master_Research.md`
- [x] **7. Diagrams, analogies & visual learning components** — 19 semantic vector SVG diagrams with text fallbacks, Mermaid source disclosure & zoom modal + 5 predefined inert JSON steppers
- [x] **8. Real-world website case studies** — All 8 hypothetical reconstructions + sequence diagram + 6-layer & 6-idiom comparisons
- [x] **9. MCQs, coding questions & revealable solutions** — 61 unique items across MCQ single/multi (key-checked with option-by-option rationales), output predictions, coding with manual test tables, debugging, conceptual & design tasks
- [x] **10. Project library (P01–P09)** — Data models, incremental tasks, edge cases, a11y/security/perf guidance, reference snippets, and persisted checklists
- [x] **11. Revision center & learning progress** — Spaced-repetition queue (1d/3d/7d/21d), bookmarks, confidence tracking, private notes, sanitized JSON export/import/reset
- [x] **12. Search, glossary & source library** — Instant global full-text search, 46-term Glossary, 25-source Bibliography, ES2025/2026 & Stage 4/3 audit, classic book audit, disagreements & unverified leads
- [x] **13. Expansion of missing educational content** — Expanded CH11–CH18 to full 10-step chapter parity (opening problem, analogy + limits, theory, diagram, manual trace, misconceptions, debugging) and balanced CH13–CH18 question bank items (55 → 61 total)
- [x] **14. Performance, accessibility, security & final testing** — `npm run check` green (tsc, security guard, 5 Vitest suites / 18 tests, Vite build 163ms, 26 pre-rendered static routes + `404.html`); 6 coding reference solutions empirically verified in Node.js v22.22.3

## Persistent Phase 2–10 Development Tracker

- **Current Phase:** Phase 3 — Complete Question & Assessment System (540+ unique questions)
- **Current Task:** Authoring modular 540+ unique, non-repetitive question bank across all 18 chapters (`conceptual`, `predict`, `coding`, `debugging`, `scenario`, `interview`) + full Assessment Runner UI
- **Baseline Commit:** `7b7ab0b` on `arena/671cd6f7-js`
- **Last Successful Commit:** `7282f5d` (Phase 6)
- **Blocked Tasks:** Headless real-browser Chromium/Playwright screenshot verification (no browser binary in sandbox; outbound allowlist blocks Chromium CDN downloads — documented honestly for Phase 10)
- **Important Decisions:**
  - Preserve strict zero-learner-code-execution invariant and CSP `script-src 'self'; style-src 'self'`.
  - Keep schema backward-compatible (`sanitizeImportedProgress` migrates v1 backups cleanly to v2 mastery fields).
  - Lazy-load heavy routes & expanded 540+ question bank chunk in Phase 9/10 so initial landing bundle stays fast.

- [x] **Phase 1 (Baseline `7b7ab0b`):** Foundation, 18 chapters, 61 questions, 19 SVG diagrams, 5 interactive steppers, 8 case studies, 9 projects, revision queue, glossary, sources, CSP guard, 5 Vitest suites
- [x] **Phase 2:** Comprehensive curriculum depth expansion (`src/data/curriculum-depth.ts` — 3-tier Beginner/Intermediate/Advanced switcher, history, internals, perf/security, interview lens, spec vs community note, focus mode, native `<progress>` reading bar)
- [ ] **Phase 3:** Complete Question & Assessment System (540+ unique non-repetitive questions across 6 categories + Assessment Runner with timed/untimed/mistake-review/bookmarked/weak-topic/history modes)
- [x] **Phase 4:** Visual Storytelling & Character Universe (10 recurring hand-drawn SVG doodle characters, 18 chapter comic strips, analogy limits, `/story` page, indexed in Cmd+K search)
- [x] **Phase 5:** Interactive Concept Laboratory (`src/components/labEngine.ts`, `src/data/lab-sims*.ts` — 28 JSON sims + 5 bespoke steppers = **33 interactive visualizers**, Play/Pause/Prev/Next/Reset/Speed/Timeline scrubber/Memory & Queue inspector/Compare/Fullscreen `<dialog>`)
- [x] **Phase 6:** Real-World Website Engineering Laboratory (`src/data/eng-lab.ts`, `src/components/engLabDemos.ts` — **20 interactive first-party UI demos** with Before HTML/CSS vs After JS toggle + 8 deep architectural reconstructions)
- [x] **Phase 7:** Project-Based Learning Ecosystem (`src/data/projects.ts`, `src/data/projects-extra.ts` — **21 progressive projects**: 7 Beginner, 7 Intermediate, 7 Advanced with tier filter, progression links, problem statements, objectives, manual tests, common mistakes, extensions, and checklists)
- [ ] **Phase 8:** Personalised Learning & Mastery System (study duration, daily/weekly goals, honest streak math, mastery calculation, weak-topic detection, activity feed, rule-based recommendations)
- [ ] **Phase 9:** Premium UI/UX Audit, Cinematic 7-section Landing, Focus Mode & View-Transition Theme Switching
- [ ] **Phase 10:** Production Readiness, Security/CSP/Audit, Bundle Optimization & Full Verification Report
