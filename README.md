# Trace — JavaScript Learning Platform

> **Stop guessing. Trace how JavaScript actually works.**
> A static, accessible, zero-learner-code-execution JavaScript learning platform taking learners from web foundations (`CH01`) to ECMAScript 2026 semantics (`CH18`) through visual storytelling, explicit analogies, predefined JSON simulations, real-world website reconstructions, **668 unique practice items**, **21 progressive projects**, and honest local-first mastery tracking.

## Non-Negotiable Architectural Invariant

**Strictly zero learner code execution.** Code is displayed as inert, tokenized DOM text with copy controls and verification badges. Zero `eval`, `new Function`, sandboxed iframes, remote runners, or execution-based grading — enforced by `scripts/validate-content.mjs`. Developer-side reference-solution tests run strictly in an isolated Node `vm` inside `tests/solutions.test.ts` and are never bundled into `dist/`.

## Audit Reports & Preserved Research

- **`docs/TRACE21_FINAL_AUDIT.md`** — Independent TRACE 2.1 final audit (**`94` lessons**, **`18/18` studios**, **`101` SVGs**, **`62` visualizers**, **`162` comic panels**, **`266` glossary terms**, **`21` project clinics**, **`83,635w` strict theory prose**)
- **`docs/TRACE2_FINAL_AUDIT.md`** — Prior TRACE 2.0 audit snapshot
- **`docs/RESEARCH_TRACEABILITY_MATRIX.md`** — Requirement-by-requirement matrix linking both research documents to actual code, routes, tests, evidence, statuses, and commits
- **`docs/RESEARCH_GAP_ANALYSIS.md`** — All 13 defects/gaps remediated (`6f40e09`–Task 10), honest remaining blockers/notes, and resolved plan conflicts
- **`docs/FINAL_SYSTEM_AUDIT.md`** — Final reconciliation (**94.6% = 35/37** applicable mandatory requirements verified, up from baseline **86.5% = 32/37**; 1 partial awaiting live HTTPS host verification, 1 blocked by missing Chromium binary)
- **`e2e/README.md`** — Instructions for running the reproducible Playwright real-browser suite (`playwright.config.ts`, `e2e/trace.spec.ts`)
- **`docs/DEPLOYMENT.md`** — Static hosting guide (Cloudflare Pages, Netlify, Vercel, Nginx, Apache), cache/SW behavior, post-deploy verification, and rollback procedure
- **TRACE 2.0 Planning Suite:** `docs/TEXTBOOK_EXPANSION_PLAN.md`, `docs/CONCEPT_COVERAGE_MATRIX.md`, `docs/REAL_WORLD_CASE_STUDY_PLAN.md`, `docs/VISUAL_LEARNING_PLAN.md`, `docs/EDUCATIONAL_QUALITY_RUBRIC.md`
- `docs/Javascript_Complete_Master_Research.md` — Primary master specification (*preserved untouched*)
- `docs/JavaScript_Master_Research_Prompt.md` — Original user research prompt (*preserved untouched*)

## Current CT-07 verified snapshot (`arena/c5b23793-js`)

- **Curriculum experience:** 18 chapters and 94 lessons, with preserved CH01/CH02 handcrafted work and individual research-led journeys for every CH03–CH18 lesson plus 16 chapter arcs. CT-07 applies targeted accuracy and continuity corrections without replacing the authored journey layer.
- **Content and visuals:** 132 diagrams (19 core + 113 extra), 668 questions, 36 sources, 21 projects (`P01`–`P21`), 18 studios, 62 visualizers, 54 storyboards with 162 panels, and 266 glossary terms. Content validation scans 177 source files and reports zero broken static hrefs.
- **Verification:** `npm run check` passes typecheck, content/security validation, production build/prerender, and **14/14 Vitest files / 66/66 tests**. The build transforms **182 modules**, writes **46 route shells + `404.html`**, and injects Service Worker manifest **`tracejs-static-78fe785558d6` with 128 hashed assets**. Entry JS is **36.00 kB raw / 11.82 kB gzip**; CSS is **65.88 kB raw / 14.12 kB gzip**.
- **Local release checks:** `npm audit --omit=dev` reports **0 vulnerabilities**. The built preview on port **4176** returned **200** for 13 sampled routes, and `scripts/verify-headers.mjs` passed local HTTP header checks. These are HTTP/jsdom checks, not visual QA.
- **Honest blockers:** CT-07 is a targeted refresh, not a completed line-by-line rewrite of every legacy prose section. Real-browser mobile/desktop visual, keyboard/focus, overflow, and live HTTPS/HSTS verification remain pending because of `NO_CHROMIUM_BINARY` and no live HTTPS deployment. See `docs/CURRICULUM_TRANSFORMATION_LEDGER.md`.

## Historical verified snapshot (`arena/671cd6f7-js` — TRACE 2.1)

- **Curriculum:** 18 chapters (`CH01`–`CH18`, 0 DAG cycles), **`94` dedicated `ConceptLesson` modules** (`45,914w`), **18 3-tier depth guides**, **`266` unique glossary terms** (A–Z, layer-tagged), **25** deduplicated sources (**668/668** questions cited, 0 dangling `SRC-*` refs) — **`83,635w` strict theory prose** (`90,309w` incl. storyboards, clinics & case studies)
- **Visual & Interactive Labs:** 10 recurring Trace Crew SVG characters + **54 storyboards (`162` panels, `/story`)**, **`101` semantic SVG diagrams** (`19` core + `82` extra with text fallbacks), **`62` interactive visualizers** (`5` bespoke + `57` predefined JSON sims), **`18/18` Real-World Engineering Studios** (`72` hotspots, `/studios`), **20** Before/After Engineering Lab demos + **8** architectural case studies
- **Practice & Projects:** **668** unique questions (**`261` verified same-chapter lesson-linked Qs**), **`173` annotated code blocks (`446` line notes)**, Timed/Untimed Quiz Runner, and **21** projects + **21 Guided Build Clinics** (`72` verified lesson refs)
- **Security & Offline:** Strict CSP + HTTP header configs written for Cloudflare/Netlify (`public/_headers`), Vercel (`vercel.json`), Apache (`public/.htaccess`), and Nginx (`deploy/nginx-security-headers.conf.example`); local HTTP headers verified via `scripts/verify-headers.mjs`. Service Worker (`public/sw.js` → `dist/sw.js`) injects SHA-256 manifest **`tracejs-static-c53723a4d22d`** (**100 hashed JS/CSS/font assets**) with resilient precaching and obsolete-cache eviction.
- **Quality & Bundle:** `npm run check` exit **`0`** (**12/12 Vitest suites, 56/56 tests passed**, **146 `src/` files** validated, **46 prerendered route shells + `404.html`**), `npm audit` = **0 vulnerabilities**, entry JS **`83.89 kB` raw / `27.83 kB` gzip**, CSS **`52.23 kB` raw / `11.92 kB` gzip**, **0 Vite warnings**.
- **Honest Blockers:** No Chromium/Playwright binary exists in this sandbox (`REQ-TST-02` **BLOCKED**); live HTTPS HSTS/header verification pending external deployment (`REQ-SEC-01` **PARTIAL**). Branch stays local on `arena/671cd6f7-js` (not merged, pushed, or deployed).

## TRACE 2.2 UI/UX & Navigation Refinement Tracker (`arena/671cd6f7-js`, post-merge `938efb6`)

- [x] **T2.2-01** — Shared layout, navigation, CSS, search & storage audit + concise refinement plan
- [x] **T2.2-02** — Design tokens (fix missing `--surface-sunk`, `--surface-subtle`, `--ink-tertiary`, `--code-bg`), refined typography, spacing, focus & theme harmony
- [x] **T2.2-03** — 5-destination global navigation (`Home`, `Learn`, `Studios`, `Practice`, `My Learning`) + contextual sub-nav + compact mobile bottom bar + `Continue Learning` helper
- [x] **T2.2-04** — Calm, sequenced Homepage (Hero, Start/Continue, Roadmap, Featured Studios, Interactive Picks, Progress Preview)
- [x] **T2.2-05** — Chapter & Lesson reading UX (breadcrumbs, collapsible contents, Focus Mode, smart Prev/Next, progress bar)
- [x] **T2.2-06** — Engineering Studios sequential stage stepper + ConceptDiagram fullscreen dialog + responsive SVG scaling
- [x] **T2.2-07** — Unified grouped Search (incl. 94 lessons & 18 studios) + Practice / Projects / My Learning polish
- [x] **T2.2-08** — Single-active-modal discipline & clutter cleanup across shared shells
- [x] **T2.2-09** — Final verification (`npm run check` exit 0, 12/12 Vitest / 56/56, `npm audit` 0, entry JS `29.38 kB` gzip after splitting `chapter-meta.ts` & `studios/summaries.ts`, 0 warnings; no Chromium binary in sandbox so visual screenshots remain pending)
- [x] **T2.2-10** — Public homepage & navigation clarity (`arena/c5b23793-js`): spec nav (`Curriculum` `/roadmap`, `Interactive Labs` `/atlas`, `Projects` `/projects`, `My Progress` `/revision`) + accessible mobile `<dialog>` drawer + bottom tabs, concise hero (`TRACE · JAVASCRIPT, VISUALLY` → `/lessons/les-01-01` + `/projects`) with inert `Input → Trace → Result` visual, `See it` / `Practice it` / `Build it` value cards, 3 learning-path cards, `Stop guessing. Start tracing.` CTA, returning-learner continue strip only, warm off-white / deep navy / indigo + turquoise tokens, `prefers-reduced-motion` respected. Final `npm run check` passed (typecheck, content validation, production build/prerender, 12/12 Vitest files / 56/56 tests); `npm audit --omit=dev` reported 0 vulnerabilities. Preview HTTP checks returned 200 for all new nav/CTA routes; real-browser mobile/desktop visual verification remains pending (`NO_CHROMIUM_BINARY`).

## Curriculum Transformation — Phased Ledger (`arena/c5b23793-js`)

- [x] **CT-01 — Shared chapter/lesson learning-journey infrastructure and baseline ledger** — implemented across existing chapter/lesson readers without rewriting the curriculum or changing routes. Added chapter concept maps, lesson journey navigation, real prerequisite/project/practice/continuation links, responsive styles, and `docs/CURRICULUM_TRANSFORMATION_LEDGER.md`. `npm run check` passed (13/13 Vitest files, 58/58 tests; all 94 lesson pages render in the new suite); full prose/accuracy/narrative transformation and real-browser verification remain pending. See the ledger for the chapter-by-chapter status.
- [x] **CT-02 — All-chapter synthesis and transition layer** — implemented across CH01–CH18 using existing revision models and next-chapter investigation prompts, with chapter maps and responsive styles. `npm run check` passed (13/13 Vitest files, 59/59 tests); the new suite verifies synthesis and continuity for all 18 chapters and journey/connections for all 94 lessons. Full prose/accuracy/narrative transformation and real-browser verification remain pending. See `docs/CURRICULUM_TRANSFORMATION_LEDGER.md`.
- [x] **CT-03 — CH01 technical-accuracy review and improvement** — completed the CH01 overview and `LES-01-01`–`LES-01-07` review while preserving lesson IDs, routes, example/diagram inventory, and the 668-question total. Corrected misleading practice explanations, including opaque-origin handling, and added authoritative references. `npm run build` and `npm test` passed (13/13 Vitest files, 59/59 tests); focused jsdom checks rendered the CH01 chapter and all seven lesson pages, and preview HTTP checks returned 200 for those routes. Full curriculum transformation, CH01 narrative/visual review, and real-browser visual verification remain pending (`NO_CHROMIUM_BINARY`).
- [x] **CT-04 — CH01 exploratory story and visual integration** — added a distinct curiosity journey to all seven CH01 lessons, a six-scene chapter arc, accessible scene controls, exploration prompts and failure paths, and 11 new diagrams (112 total). Added RFC 9110/RFC 9114 sources (36 total) and focused interaction/content tests. `npm run build` passed (154 source files, 46 route shells + 404.html); `npm test` passed **14/14 files, 62/62 tests**. CH02–CH18 still need the same integrated transformation; real-browser visual QA remains blocked by `NO_CHROMIUM_BINARY`. See `docs/CURRICULUM_TRANSFORMATION_LEDGER.md`.
- [x] **CT-05 — CH02 curation and full-curriculum guided journeys** — added eight handcrafted CH02 journeys, six new diagrams, and targeted accuracy fixes. Added a content-grounded guided journey for the 79 CH03–CH18 lessons and 16 chapter arcs, so all **94 lessons and 18 chapters** now render exploratory journeys. Core and extended diagrams are supported without duplicate visuals. `npm run build` passed (157 source files, 118 diagrams, 46 route shells + 404.html); `npm test` passed **14/14 files, 64/64 tests**. CH03–CH18 still need independent technical/prose review; real-browser visual QA remains blocked by `NO_CHROMIUM_BINARY`. See `docs/CURRICULUM_TRANSFORMATION_LEDGER.md`.
- [x] **CT-06 — Individual CH03–CH18 research-led transformation** — replaced the generic guided experience for all **79 remaining lessons** with individually authored journeys and 16 chapter arcs. Added comics, timelines, galleries, comparison boards, investigation boards, optional real lab playback, and 14 new diagrams (**132 total**). Researched current iterator, Unicode, collection, regex, Temporal, JSON, weak-reference, containment, and service-worker material and recorded accuracy corrections in the ledger. Preserved all lesson IDs, routes, **668 questions**, simulations, projects, studios, and progress data. `npm run build` passed (**177 source files, 46 route shells + 404.html**); `npm test` passed **14/14 files, 66/66 tests**. Legacy prose audit and real-browser visual QA remain separately pending (`NO_CHROMIUM_BINARY`).

- [x] **CT-07 — Targeted curriculum accuracy and continuity refresh** — corrected numeric sorting, Map/Set and weak-collection semantics, closure retention, event-loop scheduling, async rejection/cancellation wording, security boundaries, Core Web Vitals, Node/libuv, proposal-stage classification, telemetry allowlisting, and stale project/diagram/bundle references. Preserved all **18 chapters, 94 lesson IDs/routes, 668 questions**, and existing visual/interactive data. `npm run check` passed (**182 modules, 46 route shells + `404.html`, 14/14 files, 66/66 tests**), local preview HTTP/header checks passed, and `npm audit --omit=dev` reported zero vulnerabilities. Full legacy prose review and real-browser/live-HTTPS QA remain pending.

## TRACE 2.1 Active Expansion Backlog (`arena/671cd6f7-js`, entry `035d8c5`)

See **`docs/TRACE21_BACKLOG.md`** for full baseline-vs-target gap reconciliation. Phase trackers below record completed milestones honestly — they do **not** claim final target completeness until audited in `T2.1-13`.

- [x] **T2.1-01** — Persistent backlog (`docs/TRACE21_BACKLOG.md`) & `README.md` TRACE 2.1 tracker
- [x] **T2.1-02** — Reusable CSP-safe `ConceptDiagram` SVG engine + Interactive Studio Hotspot Wireframe widget (+ first 42 semantic SVG diagrams in `src/data/diagrams-extra*.ts` → **61 total**)
- [x] **T2.1-03** — Complete remaining 12 Engineering Studios (`18/18`) + interactive hotspots (`72` regions) & SVG diagrams on all 18 studios
- [x] **T2.1-04** — Add 20 new interactive Concept Lab simulations (`42` → **`62` visualizers**)
- [x] **T2.1-05** — Add remaining semantic educational SVG diagrams (`19` → **`101` total**, filterable on `/atlas` & surfaced inside `/lessons/:id` & `/studios/:slug`)
- [x] **T2.1-06** — Deep Lesson Expansion Wave A (`CH03`–`CH06`, `+14` lessons / `+28` Node-v22-verified annotated examples)
- [x] **T2.1-07** — Deep Lesson Expansion Wave B (`CH07`–`CH11`, `+16` lessons / `18/18` Node-v22 snippets verified)
- [x] **T2.1-08** — Deep Lesson Expansion Wave C (`CH12`–`CH16`, `CH18`, `+16` lessons / `16/16` Node-v22 snippets verified → **`94` total lessons**)
- [x] **T2.1-09** — Trace Crew Storyboard & inline comic expansion (`54` → **`162` panels** across `54` strips)
- [x] **T2.1-10** — Glossary expansion (`81` → **`266` terms**, zero duplicates)
- [x] **T2.1-11** — Guided Project Experiences (`21/21` `P01`–`P21` build clinics, `72` verified lesson refs)
- [x] **T2.1-12** — High-precision question-to-lesson linking (`178` → **`261` verified same-chapter links**, `407` cross-cutting kept at Chapter Practice level)
- [x] **T2.1-13** — Independent final TRACE 2.1 educational depth audit (`docs/TRACE21_FINAL_AUDIT.md`) + `README.md`/UI sync + validator upgrade (`94` lessons & `101` diagrams validated)

## TRACE 2.0 Roadmap & Persistent Progress Tracker (`arena/671cd6f7-js`, entry slice `035d8c5`)

- [x] **Phase 1** — Research verification (ES2026 June 2026 + Stage 4/3/2.7), concept inventory & 5 master planning docs (`723f65e`)
- [x] **Phase 2** — Textbook schema, `AnnotatedCodeBlock` (line-by-line inert teaching), `/lessons/:id` & `/studios/:slug` routes, lazy loaders & validator upgrades (`01d955d`)
- [x] **Phase 3** — Absolute beginner foundations & missing syntax (`CH01` `LES-01-01..07` + `CH02` `LES-02-01..08` — 15 lessons, 22 annotated examples, `10,409w` prose) (`dde6b3e`)
- [x] **Phase 4** — Core JavaScript textbook lessons (`CH03`–`CH06`: 14 lessons, 20 annotated examples, `~8k` words) (`2f381c9`)
- [x] **Phase 5** — Advanced semantics & runtime internals (`CH07`, `CH17` — stale Stage 3 labels fixed to Stage 2.7) (`72ea514`)
- [x] **Phase 6** — Browser APIs, DOM, networking & async engineering (`CH08`–`CH11`) (`d9a7302`)
- [x] **Phase 7** — Professional engineering, security, perf, architecture & ecosystem (`CH12`–`CH16`, `CH18`: **18/18 chapters**, 48 lessons, 63 annotated examples, `28,527w` new textbook prose) (`524beb0`)
- [x] **Phase 8** — Real-World Website Engineering Studios (6 flagship studios live at `/studios`: `ST-01` YouTube, `ST-02` Search, `ST-03` Checkout, `ST-09` Gmail, `ST-16` Trace LMS, `ST-17` AI Chat Streaming) (`0eb9fd7`)
- [x] **Phase 9** — Inline doodles + **9 new interactive Concept Labs** (`LAB_SIMS_PART_3`) eliminating ALL 9 zero-sim chapters (`CH01, CH07, CH09, CH12, CH13, CH15–CH18` → **`18/18` chapters**, **`42` visualizers total: 5 bespoke + 37 JSON sims**)
- [x] **Phase 10** — Glossary expansion (`48` → **`81`** terms, `+656w`), cross-linking **`178`** existing question IDs into lesson pages, exact count sync across `home.ts`/`footer.ts`/`atlas.ts`
- [x] **Phase 11** — UI/progressive-disclosure polish, lazy chunking (`+1.43 kB` gzip entry cost across 48 lessons + 6 studios + 9 sims!), `34` prerendered routes + `71` SW hashed assets
- [x] **Phase 12** — Independent final educational depth audit & research reconciliation (`docs/TRACE2_FINAL_AUDIT.md`, **`60,509w`** strict theory prose = **2.19× baseline**, **`18/18`** chapters w/ lessons & visualizers)

## Release Candidate Tracker (`arena/671cd6f7-js`, baseline `a63ff4a`)

- [x] RC Task 1 — Final repository consistency (stale SW hash & file count synced)
- [x] RC Task 2 — Performance optimization: split lazy `questions` chunk (`516.31 kB` → 3 chapter packs)
- [x] RC Task 3 — Real-browser verification check (no browser binary in sandbox; Playwright suite preserved, `REQ-TST-02` remains `BLOCKED`)
- [x] RC Task 4 — Final security configuration verification across 5 host profiles (fixed Nginx `add_header` inheritance, Apache `sw.js` exclusion & HTTPS redirect, removed deprecated `interest-cohort=()`)
- [x] RC Task 5 — Deployment readiness guide (`docs/DEPLOYMENT.md`)
- [x] RC Task 6 — Final verification suite & audit doc sync (`npm run check` 50/50, `npm audit` 0, `28/28` routes, SW manifest `tracejs-static-e6fbf2a8e41f`, `verify-headers.mjs` exit 0)
- [x] RC Task 7 — Final release handover

## Scripts

```bash
npm run dev               # Start Vite dev server on 0.0.0.0:5173 (with local security headers)
npm run typecheck         # Strict TypeScript check
npm run validate:content  # Validate DAG, 668 unique Qs, rationales, SRC-* refs, hrefs, 132 diagrams, CSP & no-exec guard
npm run build             # Typecheck + validate + Vite build + prerender 46 routes + 404.html + inject SW manifest
npm run test              # Run all 14 Vitest suites (66 tests, excl. e2e/)
npm run preview           # Preview built dist/ on 0.0.0.0:4173 (with local security headers)
npm run check             # Full quality gate: typecheck + validate + build + test
node scripts/verify-headers.mjs http://127.0.0.1:4173   # Verify live HTTP security headers
```
