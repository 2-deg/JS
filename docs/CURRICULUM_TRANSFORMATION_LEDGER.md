# Curriculum Transformation Ledger

**Branch:** `arena/c5b23793-js`

**Phases:** CT-01 — shared chapter/lesson learning-journey infrastructure; CT-02 — all-chapter synthesis and transition layer; CT-03 — CH01 technical-accuracy review; CT-04 — CH01 exploratory story, scene, and visual integration; CT-05 — CH02 curation and full-curriculum guided journeys; CT-06 — individual CH03–CH18 research-led transformation; CT-07 — targeted curriculum accuracy and continuity refresh

**Status:** CT-01–CT-07 are implemented and verified at the content/rendering gate. CT-06 replaces the generic CH03–CH18 guided experience with 79 individually authored research-led journeys and 16 chapter arcs. CT-07 applies targeted corrections to legacy prose, examples, and repository-specific claims without replacing that authored layer or changing the 94 lesson IDs/routes and 668 questions. A complete line-by-line legacy-prose audit and real-browser/live-HTTPS QA remain pending.

## Scope and status rules

- This ledger inventories the existing curriculum while preserving lesson identifiers, routes, question totals, simulations, projects, studios, and progress data. CT-04–CT-06 add diagrams and story experiences without removing existing visual assets.
- **Shared infrastructure applied** means the existing chapter and lesson readers now render reusable navigation, concept maps, synthesis, transition, and connection links. It does **not** mean every lesson's educational content has been rewritten or independently re-verified.
- **Content review pending** means the chapter's prose, examples, analogies, technical claims, and narrative connections still require the requested chapter-by-chapter transformation.
- Ranges below are inclusive. The source inventory contains **18 chapters and 94 unique lessons**.

## Chapter and lesson ledger

| Chapter | Lesson inventory | Lessons | Shared infrastructure | Content transformation |
| --- | --- | ---: | --- | --- |
| CH01 | LES-01-01–LES-01-07 | 7 | Applied | Handcrafted technical/story/visual journeys complete; browser visual QA pending |
| CH02 | LES-02-01–LES-02-08 | 8 | Applied | Handcrafted journeys + accuracy corrections complete; browser visual QA pending |
| CH03 | LES-03-01–LES-03-08 | 8 | Applied | Individual research-led comic, timeline, gallery, and investigation journeys + chapter arc complete; legacy prose/browser QA pending |
| CH04 | LES-04-01–LES-04-06 | 6 | Applied | Individual research-led timeline, investigation, comparison, gallery, and comic journeys + chapter arc complete; legacy prose/browser QA pending |
| CH05 | LES-05-01–LES-05-08 | 8 | Applied | Individual research-led gallery, comparison, timeline, and investigation journeys + chapter arc complete; legacy prose/browser QA pending |
| CH06 | LES-06-01–LES-06-06 | 6 | Applied | Individual research-led gallery, timeline, comparison, and investigation journeys + chapter arc complete; legacy prose/browser QA pending |
| CH07 | LES-07-01–LES-07-05 | 5 | Applied | Individual research-led timeline, comparison, gallery, and investigation journeys + chapter arc complete; legacy prose/browser QA pending |
| CH08 | LES-08-01–LES-08-05 | 5 | Applied | Individual research-led timeline, comparison, and investigation journeys + chapter arc complete; legacy prose/browser QA pending |
| CH09 | LES-09-01–LES-09-05 | 5 | Applied | Individual research-led timeline, comparison, investigation, and gallery journeys + chapter arc complete; legacy prose/browser QA pending |
| CH10 | LES-10-01–LES-10-05 | 5 | Applied | Individual research-led timeline, comparison, and investigation journeys + chapter arc complete; legacy prose/browser QA pending |
| CH11 | LES-11-01–LES-11-06 | 6 | Applied | Individual research-led gallery, timeline, investigation, and comparison journeys + chapter arc complete; legacy prose/browser QA pending |
| CH12 | LES-12-01–LES-12-04 | 4 | Applied | Individual research-led timeline, investigation, and comparison journeys + chapter arc complete; legacy prose/browser QA pending |
| CH13 | LES-13-01–LES-13-03 | 3 | Applied | Individual research-led comparison and investigation journeys + chapter arc complete; legacy prose/browser QA pending |
| CH14 | LES-14-01–LES-14-04 | 4 | Applied | Individual research-led investigation and comparison journeys + chapter arc complete; legacy prose/browser QA pending |
| CH15 | LES-15-01–LES-15-04 | 4 | Applied | Individual research-led gallery, timeline, investigation, and comparison journeys + chapter arc complete; legacy prose/browser QA pending |
| CH16 | LES-16-01–LES-16-04 | 4 | Applied | Individual research-led comparison, timeline, and investigation journeys + chapter arc complete; legacy prose/browser QA pending |
| CH17 | LES-17-01–LES-17-03 | 3 | Applied | Individual research-led timeline, investigation, and comparison journeys + chapter arc complete; legacy prose/browser QA pending |
| CH18 | LES-18-01–LES-18-03 | 3 | Applied | Individual research-led gallery, timeline, and investigation journeys + chapter arc complete; legacy prose/browser QA pending |
| **Total** | **94 unique lessons** | **94** | **Shared components wired** | **CH01–CH18 have individual journeys and arcs; CT-06 covers all 79 CH03–CH18 lessons; legacy prose/browser QA pending** |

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

## CT-06 individual CH03–CH18 research-led transformation

- Replaced the final guided experience for **all 79 lessons in CH03–CH18** with individually authored journeys. Each lesson has its own title, premise, three or more subject-specific beats, observations, failure paths, comparison, and open-ended investigation. The generic builder remains only a defensive fallback for future content, not the CH03–CH18 experience.
- Added **16 individually written chapter arcs** connecting each chapter's lessons instead of reusing a single guided lens. CH01 and CH02 handcrafted work is preserved.
- Added format-specific rendering for **comics, timelines, galleries, comparisons, investigations, and scene players**. Comics show panels and speech/caption fallbacks; timelines show ordered beats; galleries foreground diagrams; comparisons show decision cards; investigations show evidence boards. Only the `scenes` format uses previous/next controls. Existing labs can be attached when they add a real simulation.
- Added **14 new diagrams** (four CH03 visuals and ten cross-curriculum visuals), bringing the validated inventory to **132 diagrams: 19 core + 113 extra**. Every diagram has an accessible text fallback and Mermaid source. All journey diagram and lab references are checked by tests.
- Researched current primary/reference material for iterator protocols, `Intl.Segmenter`, `Map.getOrInsert`/`getOrInsertComputed`, `RegExp.escape`, `Temporal`, `JSON.parse`/`JSON.rawJSON`, `WeakRef`, CSS containment, and Service Workers. Research notes: [MDN Iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator), [MDN Intl.Segmenter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter), [MDN Map.getOrInsert](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/getOrInsert), [MDN RegExp.escape](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/escape), [MDN Temporal](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal), [MDN JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse), [MDN JSON.rawJSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/rawJSON), [MDN WeakRef](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakRef), [MDN CSS containment](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment), and [MDN Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API).
- Accuracy corrections in the new experiences include: closure retention is not based on undocumented engine heuristics; sparse arrays distinguish holes from explicit `undefined`; `JSON.rawJSON` preserves raw primitive JSON during serialization while a parse reviver can use `context.source`; newer Map upsert methods require runtime support checks; promise combinators do not cancel sibling requests; Shadow DOM is not a security sandbox; and proposal stage is separate from browser support.
- Preserved all **94 lesson IDs, 18 chapter routes, 668 questions, simulations, projects, studios, and progress data**. The new coverage suite renders every CH03–CH18 journey and checks unique titles, explicit presentations, valid references, and format-specific DOM output.
- `npm run build` passed typecheck, content/security validation, production build, and prerendering (**177 source files scanned, 132 diagrams, 46 route shells + 404.html**). `npm test` passed **14/14 Vitest files / 66/66 tests**.

## CT-07 targeted accuracy and continuity refresh

- Applied targeted corrections to legacy prose and examples across CH04–CH18, plus the shared footer, Trace LMS studio, studio summary, glossary entry, and diagram metadata. The work is intentionally a continuity/accuracy refresh, not a wholesale rewrite or a claim that every legacy section has been independently re-verified.
- Corrected numeric sorting, Map/Set and weak-collection behavior, closure retention, event-loop/microtask scheduling, promise rejection and abort semantics, `postMessage` sender checks, prototype-pollution guidance, Core Web Vitals measurement, Node/libuv scheduling, telemetry allowlisting, and Service Worker cache/update behavior.
- Reconciled proposal language with the current TC39 registry: finished proposals have expected publication years, while Decorators and other active Stage 2.7 proposals remain distinct. Runtime support is checked separately; no blanket Stage 4/runtime-availability claim is made.
- Verified the real data inventory: **18 chapters, 94 lessons, 21 projects (`P01`–`P21`), 18 studios, 132 diagrams (19 core + 113 extra), 62 visualizers, 54 storyboards/162 panels, 266 glossary terms, and 668 questions**. All existing IDs, routes, simulations, projects, studios, and progress data remain preserved.
- Ran targeted Node `v22.22.3` probes for the changed JSON, sorting, Set/Map, and telemetry examples. The full legacy `verified_node_v22` label set was not rerun; browser-only examples remain labeled as specification-reasoned rather than visually/runtime verified.
- Final `npm run check` passed: typecheck, content/security validation, **182 modules**, **46 route shells + `404.html`**, Service Worker manifest **`tracejs-static-78fe785558d6` with 128 hashed assets**, and **14/14 Vitest files / 66/66 tests**. Entry JS measured **36.00 kB raw / 11.82 kB gzip**; CSS measured **65.88 kB raw / 14.12 kB gzip**.
- `npm audit --omit=dev` reported **0 vulnerabilities**. The built preview on port **4176** returned **200** for 13 sampled routes, and `scripts/verify-headers.mjs` passed local HTTP security-header checks. HSTS and live HTTPS behavior remain unverified.

- Continuation preserved authored chapter and lesson material in collapsed reference, visual, example, and practice archives; added content-driven lesson sequencing; kept predefined lab variations inert; and rendered project/studio and investigation notation as safe prose without dropping scene prompts or failure notes.
- Final continuation `npm run check` passed: typecheck, content/security validation (**180 source files**), production build (**185 modules**), **46 route shells + `404.html`**, Service Worker manifest **`tracejs-static-12c784f20d98` with 128 hashed assets**, and **17/17 Vitest files / 77/77 tests**. The publication suite asserts safe rendering and fragment targets across curriculum readers, question cards, projects, and interactive studio states; preservation audits cover authored prose across all 94 lessons and 18 chapters.

## Remaining and blocked

- CT-06 journeys are complete, and CT-07 applied targeted legacy-prose corrections. The original textbook prose still needs a separate line-by-line technical-accuracy, prose-quality, narrative-continuity, and duplication audit; neither phase claims to rewrite or re-verify every legacy reference section.
- Real-browser mobile/desktop screenshots, keyboard/focus testing, overflow testing, and live HTTPS/header verification remain **pending/blocked by the sandbox's `NO_CHROMIUM_BINARY` limitation and lack of a live HTTPS deployment**. jsdom rendering and preview HTTP checks are not visual QA.
- Deferred legacy items remain: `conceptDiagram.ts` routes `layout: 'state'` through `buildFlowSvg`; the full legacy `verified_node_v22` label set was not rerun; 407 cross-cutting questions remain chapter-level; the Decorators comment in `src/data/sources.ts` remains cleanup.
- CT-07 changes are committed locally on this branch; no push, merge, or deployment has been performed.
