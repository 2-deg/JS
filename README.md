# Trace — JavaScript Learning Platform

> **Stop guessing. Trace how JavaScript actually works.**
> A static, accessible, zero-learner-code-execution JavaScript learning platform taking learners from web foundations (`CH01`) to ECMAScript 2026 semantics (`CH18`) through visual storytelling, explicit analogies, predefined JSON simulations, real-world website reconstructions, **668 unique practice items**, **21 progressive projects**, and honest local-first mastery tracking.

## Non-Negotiable Architectural Invariant

**Strictly zero learner code execution.** Code is displayed as inert, tokenized DOM text with copy controls and verification badges. Zero `eval`, `new Function`, sandboxed iframes, remote runners, or execution-based grading — enforced by `scripts/validate-content.mjs`. Developer-side reference-solution tests run strictly in an isolated Node `vm` inside `tests/solutions.test.ts` and are never bundled into `dist/`.

## Audit Reports & Preserved Research

- **`docs/RESEARCH_TRACEABILITY_MATRIX.md`** — Requirement-by-requirement matrix linking both research documents to actual code, routes, tests, evidence, statuses, and commits
- **`docs/RESEARCH_GAP_ANALYSIS.md`** — All 13 defects/gaps remediated (`6f40e09`–Task 10), honest remaining blockers/notes, and resolved plan conflicts
- **`docs/FINAL_SYSTEM_AUDIT.md`** — Final reconciliation (**94.6% = 35/37** applicable mandatory requirements verified, up from baseline **86.5% = 32/37**; 1 partial awaiting live HTTPS host verification, 1 blocked by missing Chromium binary)
- **`e2e/README.md`** — Instructions for running the reproducible Playwright real-browser suite (`playwright.config.ts`, `e2e/trace.spec.ts`)
- **`docs/DEPLOYMENT.md`** — Static hosting guide (Cloudflare Pages, Netlify, Vercel, Nginx, Apache), cache/SW behavior, post-deploy verification, and rollback procedure
- **TRACE 2.0 Planning Suite:** `docs/TEXTBOOK_EXPANSION_PLAN.md`, `docs/CONCEPT_COVERAGE_MATRIX.md`, `docs/REAL_WORLD_CASE_STUDY_PLAN.md`, `docs/VISUAL_LEARNING_PLAN.md`, `docs/EDUCATIONAL_QUALITY_RUBRIC.md`
- `docs/Javascript_Complete_Master_Research.md` — Primary master specification (*preserved untouched*)
- `docs/JavaScript_Master_Research_Prompt.md` — Original user research prompt (*preserved untouched*)

## Verified Snapshot (`arena/671cd6f7-js`)

- **Curriculum:** 18 chapters (`CH01`–`CH18`, 0 DAG cycles), **178/178** Prompt §5 subtopics matched, 18 3-tier depth guides, **48** glossary terms, **25** deduplicated sources (**668/668** questions cited, 0 dangling `SRC-*` refs)
- **Visual & Interactive Labs:** 10 recurring Trace Crew SVG characters + 18 storyboards (54 panels, `/story`), **19** semantic SVG diagrams with Mermaid source & text fallbacks, **33** interactive visualizers (5 bespoke + 28 predefined JSON sims), **20** Before/After Engineering Lab demos + **8** architectural case studies
- **Practice & Projects:** **668** unique questions (`206` mcq-single, `2` mcq-multi, **`90` standalone open-ended conceptual — 5/chapter**, `98` predict, `99` coding, `61` debug, `4` design, `54` scenario, `54` interview), **100% distinct option-specific rationales across all 208 MCQs**, **41 genuine coding alternatives + trade-off comparisons** (isolated VM-tested), Timed/Untimed Quiz Runner, and **21** projects (7 Beg / 7 Int / 7 Adv)
- **Security & Offline:** Strict CSP + HTTP header configs written for Cloudflare/Netlify (`public/_headers`), Vercel (`vercel.json`), Apache (`public/.htaccess`), and Nginx (`deploy/nginx-security-headers.conf.example`); Nginx `add_header` scoping & Apache `sw.js` exclusion hardened, local HTTP headers verified via `scripts/verify-headers.mjs`. Service Worker (`public/sw.js` → `dist/sw.js`) injects a SHA-256 cache hash (`tracejs-static-e6fbf2a8e41f`) + all **42 hashed JS/CSS/font assets** with resilient precaching and obsolete-cache eviction (VM-verified).
- **Quality & Bundle:** `npm run check` green (**11/11 Vitest suites, 50/50 tests passed**, 73 `src/` files validated, **27 prerendered non-root route shells + `/` + `404.html`**), `npm audit` = **0 vulnerabilities**, entry JS **`78.54 kB` raw / `26.28 kB` gzip**, CSS **`45.02 kB` raw / `10.89 kB` gzip**, **0 Vite warnings** (lazy question bank split into 3 chapter packs: `159.17–165.47 kB` raw + shared `31.67 kB` `legacy-enrichment`).
- **Honest Blockers:** No Chromium/Playwright binary exists in this sandbox, so real-browser E2E (`REQ-TST-02`), visual screenshots, real-browser offline SW reload, Trusted Types report check, and live HTTPS HSTS verification remain pending outside the sandbox. Branch stays local on `arena/671cd6f7-js` (not merged, pushed, or deployed).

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
- [ ] **T2.1-13** — Independent final TRACE 2.1 educational depth audit (`docs/TRACE21_FINAL_AUDIT.md`)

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
npm run validate:content  # Validate DAG, 668 unique Qs, MCQ rationales, ALL SRC-* refs, hrefs, 19 diagrams, CSP & no-exec guard
npm run build             # Typecheck + validate + Vite build + prerender 27 routes + inject SW asset manifest
npm run test              # Run all 11 Vitest suites (50 tests, excl. e2e/)
npm run preview           # Preview built dist/ on 0.0.0.0:4173 (with local security headers)
npm run check             # Full quality gate: typecheck + validate + build + test
node scripts/verify-headers.mjs http://127.0.0.1:4173   # Verify live HTTP security headers
```
