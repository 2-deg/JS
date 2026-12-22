# Curriculum Transformation Ledger

**Branch:** `arena/c5b23793-js`

**Phases:** CT-01 — shared chapter/lesson learning-journey infrastructure; CT-02 — all-chapter synthesis and transition layer; CT-03 — CH01 technical-accuracy review; CT-04 — CH01 exploratory story, scene, and visual integration; CT-05 — CH02 curation and full-curriculum guided journeys

**Status:** CT-01–CT-04 are implemented and verified. CT-05 adds handcrafted CH02 journeys and a content-grounded guided journey for every remaining lesson and chapter, so all 94 lessons and 18 chapter readers now render exploratory arcs. CH03–CH18 still need independent technical/prose review; real-browser visual QA remains blocked by the sandbox.

## Scope and status rules

- This ledger inventories the existing curriculum while preserving lesson identifiers, routes, question totals, simulations, projects, studios, and progress data. CT-04–CT-05 add diagrams and story scenes without removing existing visual assets.
- **Shared infrastructure applied** means the existing chapter and lesson readers now render reusable navigation, concept maps, synthesis, transition, and connection links. It does **not** mean every lesson's educational content has been rewritten or independently re-verified.
- **Content review pending** means the chapter's prose, examples, analogies, technical claims, and narrative connections still require the requested chapter-by-chapter transformation.
- Ranges below are inclusive. The source inventory contains **18 chapters and 94 unique lessons**.

## Chapter and lesson ledger

| Chapter | Lesson inventory | Lessons | Shared infrastructure | Content transformation |
| --- | --- | ---: | --- | --- |
| CH01 | LES-01-01–LES-01-07 | 7 | Applied | Handcrafted technical/story/visual journeys complete; browser visual QA pending |
| CH02 | LES-02-01–LES-02-08 | 8 | Applied | Handcrafted journeys + accuracy corrections complete; browser visual QA pending |
| CH03 | LES-03-01–LES-03-08 | 8 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH04 | LES-04-01–LES-04-06 | 6 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH05 | LES-05-01–LES-05-08 | 8 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH06 | LES-06-01–LES-06-06 | 6 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH07 | LES-07-01–LES-07-05 | 5 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH08 | LES-08-01–LES-08-05 | 5 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH09 | LES-09-01–LES-09-05 | 5 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH10 | LES-10-01–LES-10-05 | 5 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH11 | LES-11-01–LES-11-06 | 6 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH12 | LES-12-01–LES-12-04 | 4 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH13 | LES-13-01–LES-13-03 | 3 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH14 | LES-14-01–LES-14-04 | 4 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH15 | LES-15-01–LES-15-04 | 4 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH16 | LES-16-01–LES-16-04 | 4 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH17 | LES-17-01–LES-17-03 | 3 | Applied | Guided journey applied; independent prose/accuracy review pending |
| CH18 | LES-18-01–LES-18-03 | 3 | Applied | Guided journey applied; independent prose/accuracy review pending |
| **Total** | **94 unique lessons** | **94** | **Shared components wired** | **All lessons have curated/guided journeys; CH03–CH18 independent review pending** |

## CT-01 implementation

- Added a reusable chapter concept map using existing theory terms and lesson routes.
- Added lesson journey navigation for the existing problem, concept, mental-model, investigation, practice, and connection sections.
- Added lesson continuation using existing prerequisite links, guided-project relationships, explicit studio links when present, chapter practice, and the next lesson/chapter's existing prediction prompt.
- Added responsive styles without introducing dependencies, inline styles, learner-code execution, or new routes.

## CT-02 implementation — all chapters

- Added a chapter synthesis section to every chapter reader using the existing revision notes as the mental-model summary.
- Added chapter-to-chapter continuity using the next chapter's existing prediction prompt, with a real route for CH01–CH17 and an opening-question revisit for CH18.
- Added links back to prerequisite chapters, the chapter map, and the project library; revision notes were moved rather than duplicated.
- Added coverage for synthesis and continuity across all 18 chapters.

## Verification completed for CT-01 and CT-02

- `npm run check` passed: typecheck, content validation, production build/prerender, and **13/13 Vitest files / 59/59 tests**.
- The new learning-journey suite rendered the concept maps and **all 94 lesson pages**, checking journey navigation, connection panels, and router-valid destinations.
- The same suite verified synthesis and next-chapter continuity for **all 18 chapters**.
- Content validation passed: **150 source files**, **18 chapters**, **94 lessons**, **101 diagrams**, **668 questions**, **25 sources**, and **0 broken static hrefs**.
- Production build prerendered **46 route shells + 404.html**; service-worker manifest: `tracejs-static-b460844a88cb` with **107 hashed assets**.
- `npm audit --omit=dev` reported **0 vulnerabilities**.
- Preview HTTP checks returned **200** for `/`, `/roadmap`, `/chapters/ch01`, `/lessons/les-01-01`, `/lessons/les-18-03`, `/projects`, `/practice?chapter=CH01`, and `/studios/youtube`.

## CT-03 CH01 technical-accuracy review

- Reviewed the CH01 overview and all seven CH01 lessons, preserving lesson IDs, routes, the example/diagram inventory, and the 668-question total.
- Replaced overconfident or repetitive claims with runtime- and implementation-specific qualifications and predefined investigations; corrected CH01 practice answers and option rationales without adding or removing questions.
- Fixed the same-origin practice solution and alternative to reject invalid and opaque origins, and added authoritative URL, scripting, browser-architecture, rendering, ECMAScript, accessibility, strict-mode, and HTTP/3 references.
- `npm run build` passed typecheck, content/security validation, production build, and prerendering; `npm test` passed **13/13 Vitest files / 59/59 tests**.
- Focused jsdom checks rendered the CH01 chapter and all seven lesson pages; preview HTTP checks returned **200** for `/chapters/ch01`, `/lessons/les-01-01` through `/lessons/les-01-07`, and `/sources`.

## CT-04 CH01 exploratory story and visual integration

- Added a reusable, predefined curiosity-scene player with accessible previous/next and direct scene controls, observations, failure paths, cast characters, comparisons, exploration prompts, and diagram lookup. It does not execute learner code or use `innerHTML`.
- Added one distinct lesson journey for each of `LES-01-01` through `LES-01-07`: URL-to-pixels, process versus thread boundaries, semantic fallbacks, rendering visibility, host boundaries, script-loading races, and strict mode/realms. The chapter reader also has a six-scene tap-to-pixel arc.
- Added 11 CH01 diagrams with text fallbacks and Mermaid sources; reused existing browser, rendering, preload, ESM, and realm visuals where they clarify a scene. The curriculum now has **112 diagrams** (19 core + 93 extra), while preserving the existing assets.
- Integrated journeys into chapter and lesson readers, added the Explore jump link and responsive scene styles, and kept lesson loading lazy. Existing lesson examples, questions, routes, and technical corrections remain intact.
- Added RFC 9110 and RFC 9114 to the bibliography for HTTP semantics and HTTP/3-over-QUIC claims, bringing the deduplicated source count to **36**.
- Added `tests/curiosityJourney.test.ts`: all seven CH01 lessons render journeys and Explore links, scene navigation works, all new diagrams have valid graph references and accessible SVG summaries.
- `npm run build` passed typecheck, content/security validation, production build, and prerendering (**46 route shells + 404.html**). `npm test` passed **14/14 Vitest files / 62/62 tests**. Validation scanned **154 source files**, found **0 cycles**, **94 lessons**, **668 questions**, and **0 broken static hrefs**.

## CT-05 CH02 curation and full-curriculum guided journeys

- Added eight handcrafted CH02 lesson journeys and a six-scene checkout arc covering ASI, bindings/TDZ, primitive types, operators/equality, switch fall-through, loops, coercion, and error recovery.
- Added six CH02 diagrams and corrected the existing ASI diagram: a newline after `throw` is a SyntaxError, not an implicit semicolon. Also corrected CH02 prose around ASI, TDZ/`let`, the legacy `typeof null` explanation, nested loop labels, `Error.stack`, and `Error.isError` support qualifications.
- Added `guided.ts`, which builds five-scene journeys for the **79 lessons in CH03–CH18** from each lesson's own opening problem, analogy (or a no-analogy fallback), mechanism, example, debugging notes, revision summary, and core diagram. Added 16 corresponding chapter arcs using chapter-specific narrative lenses.
- The scene player now supports both core `DiagramSpec` visuals and extended `ConceptDiagramSpec` visuals. Lesson/chapter renderers suppress only visuals already included in a journey, rather than hiding all chapter diagrams.
- All **94 lessons** and **18 chapter readers** now have a curiosity journey. The focused suite checks curated CH01/CH02 content, full-curriculum coverage, scene controls, and all 17 new diagrams with accessible SVG summaries.
- `npm run build` passed typecheck, content/security validation, production build, and prerendering (**157 source files, 118 diagrams, 46 route shells + 404.html**). `npm test` passed **14/14 Vitest files / 64/64 tests**.

## Remaining and blocked

- CH03–CH18 still need independent technical-accuracy, prose-quality, narrative-continuity, duplication, and visual review. The guided layer reuses their existing material and does not claim to be a substitute for that review.
- Real-browser mobile/desktop screenshots, keyboard/focus testing, overflow testing, and live HTTPS/header verification remain **pending/blocked by the sandbox's `NO_CHROMIUM_BINARY` limitation and lack of a live HTTPS deployment**.
- No push, merge, or deployment has been performed for this phase.
