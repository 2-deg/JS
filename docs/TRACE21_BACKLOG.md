# TRACE 2.1 — Persistent Educational Expansion Backlog

**Branch:** `arena/671cd6f7-js` · **Entry Baseline:** `035d8c5` · **Created:** 2026-12-15

> This backlog tracks every **unfinished** educational objective relative to both original research documents, `docs/CONCEPT_COVERAGE_MATRIX.md`, `docs/REAL_WORLD_CASE_STUDY_PLAN.md`, `docs/VISUAL_LEARNING_PLAN.md`, `docs/EDUCATIONAL_QUALITY_RUBRIC.md`, and `docs/TRACE2_FINAL_AUDIT.md`. No item is marked complete until real rendered prose, verified code, diagrams/sims, and tests ship in `src/`.

## Verified Entry Baseline (`035d8c5`) vs Flexible Targets

| Dimension | Entry (`035d8c5`) | TRACE 2.1 Target | Gap at Entry |
| --- | ---: | ---: | --- |
| Strict rendered theory prose | `60,509w` | `150,000–250,000w` | Substantial depth missing in `CH03`–`CH18` |
| Dedicated `ConceptLesson` modules | `48` | `250–350` (where justified; `78+` core matrix modules min.) | `CH12–CH16/CH18` have only 1 lesson each; `CH07–CH11` only 2 each |
| Real-World Engineering Studios | `6 / 18` | `18 / 18` + interactive hotspots & richer UI reconstructions | `12` studios missing (`ST-04..08`, `ST-10..15`, `ST-18`) |
| Semantic SVG Diagrams | `19` | `100–150` | `81+` missing (including studio sequence/architecture SVGs) |
| Storyboard & Comic Panels | `54` | `150–250` | `96+` missing (inline concept strips across chapters) |
| Interactive Visualizers | `42` (`5` bespoke + `37` JSON) | `60–80` | `18+` high-value labs from `VISUAL_LEARNING_PLAN.md` missing |
| Annotated Code Blocks | `69` (`265` notes) | `300–500` | `231+` annotated examples missing |
| Glossary Terms | `81` | `250–400` | `169+` terms missing |
| Questions Directly Linked to Lessons | `178 / 668` | All educationally relevant links | `490` unlinked questions |
| Guided Project Expansions (`P01`–`P21`) | Base specs | Guided builds (arch, stages, annotated snippets, debug, test, completion criteria) | Enhanced guide layer not yet authored |

## Task Sequence (One Atomic Task & Commit at a Time)

- [x] **T2.1-01** — Persistent backlog (`docs/TRACE21_BACKLOG.md`) + `README.md` TRACE 2.1 tracker
- [x] **T2.1-02** — Reusable CSP-safe `ConceptDiagram` renderer + **Interactive Website Hotspot Wireframe** widget inside `src/pages/studioPage.ts` (+ 42 semantic SVG diagrams in `src/data/diagrams-extra*.ts` → `61` total)
- [x] **T2.1-03** — Complete **remaining 12 Engineering Studios** (`ST-04` Netflix, `ST-05` WhatsApp Web, `ST-06` GitHub, `ST-07` Google Maps, `ST-08` Forms, `ST-10` Spotify, `ST-11` Instagram, `ST-12` Flipkart Flash-Sale, `ST-13` Payment PCI, `ST-14` Food Delivery, `ST-15` Document Editor, `ST-18` Observability Dashboard) + enrich `ST-01..03, ST-09, ST-16, ST-17` with interactive hotspot feature maps → **`18/18` studios live** (`72` hotspots, `18` studio SVGs, all 12 new JS snippets verified in Node v22!)
- [x] **T2.1-04** — Add **20 new interactive Concept Lab simulations** (`src/data/lab-sims-part4a.ts` + `lab-sims-part4b.ts`) from `VISUAL_LEARNING_PLAN.md` (`LAB-SCRIPT`, `LAB-PREC`, `LAB-LOOP`, `LAB-REGEX`, `LAB-UNICODE`, `LAB-ARR`, `LAB-ITER`, `LAB-CORS`, `LAB-WS`, `LAB-IDB`, `LAB-SW`, `LAB-THRASH`, `LAB-STORE`, `LAB-REALM`, `LAB-SAB`, `LAB-PROMISE-COMB`, `LAB-ABORT-RACE`, `LAB-CSP-SINK`, `LAB-PROXY-TRAP`, `LAB-CSS-BOX`) → **`62` total visualizers** (`5` bespoke + `57` JSON sims)
- [x] **T2.1-05** — Expand semantic SVG educational diagrams (`19` original + `42` core/studio + `40` deep = **`101` total!**; filterable by chapter on `/atlas` & progressive `<details>` inside `/lessons/:id`)
- [x] **T2.1-06** — Deep Lesson Expansion Wave A: **`CH03`–`CH06`** (`+14` comprehensive lessons in `ch03b.ts`–`ch06b.ts`, `28/28` annotated examples verified in Node v22 — Devanagari `\p{Mark}` catch fixed!)
- [ ] **T2.1-07** — Deep Lesson Expansion Wave B: **`CH07`–`CH11`** (`+18` comprehensive lessons: async iterators, circular ESM, callbacks, combinators, Event Loop starvation, DOM nodes/attrs, `<dialog>`/focus, Observers, HTTP caching/auth/CSRF, retries/idempotency, History/Navigation API, SW lifecycle/PWA, Canvas/Media)
- [ ] **T2.1-08** — Deep Lesson Expansion Wave C: **`CH12`–`CH16`, `CH18`** (`+16` comprehensive lessons: DevTools debugging, testing pyramid & jsdom limits, Git branching/PRs, bundlers/source maps, rAF/compositor/profiling, heap leak classes, CSP3/Trusted Types, CSRF/Clickjacking/postMessage/URL allowlisting, reducers/signals vs VDOM, client routing/optimistic UI, Node `libuv`, TypeScript structural typing/erasure, frameworks vs WASM, release gates & observability)
- [ ] **T2.1-09** — Expand **Trace Crew Storyboards & Inline Concept Comics** (`54` → **`150+` panels** in `src/data/characters-extra.ts` + inline strip rendering across `/story` and lessons)
- [ ] **T2.1-10** — Expand **Glossary** (`81` → **`250+` terms** in `src/data/glossary-extra.ts`) with layer badges, chapter links & crisp definitions
- [ ] **T2.1-11** — **Guided Project Experiences** (`P01`–`P21` enrichment: architecture walkthrough, annotated starter/reference snippets, debugging clinic, test plan, completion rubric, linked lessons)
- [ ] **T2.1-12** — **Question-to-Lesson Integration** — Audit & wire all educationally relevant remaining questions from the `668`-item bank into matching `ConceptLesson` records (`src/data/textbook/questionLinks.ts` overlay so lessons stay lean & zero fake links!)
- [ ] **T2.1-13** — Independent final TRACE 2.1 depth audit (`docs/TRACE21_FINAL_AUDIT.md`), recounting every category separately, syncing `home.ts`/`footer.ts`/`README.md`, running full `npm run check`, and reporting honestly what is Complete, Partial, Blocked, or Deferred.

## Non-Negotiable Constraints
- Zero learner code execution (`eval`, `new Function`, `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `srcdoc`, `unsafe-inline`/`unsafe-eval`).
- Preserve all `668` questions, `21` projects, `10` Trace Crew characters, `19` original diagrams, `54` original panels, `33` original visualizers, both untouched research docs, stable IDs, localStorage progress schema, themes, offline SW, and responsive layout.
- No merging into `main`, pushing externally, or public deployment without authorization.
