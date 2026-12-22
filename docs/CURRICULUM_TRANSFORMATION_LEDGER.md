# Curriculum Transformation Ledger

**Branch:** `arena/c5b23793-js`

**Phases:** CT-01 — shared chapter/lesson learning-journey infrastructure; CT-02 — all-chapter synthesis and transition layer; CT-03 — CH01 technical-accuracy review

**Status:** CT-01 and CT-02 are implemented and verified; CT-03's CH01 technical-accuracy review is complete. Full prose, accuracy, narrative, and visual transformation remains pending chapter by chapter, including CH01 narrative/visual review.

## Scope and status rules

- This ledger inventories the existing curriculum without changing lesson identifiers, routes, questions, diagrams, simulations, projects, studios, or progress data.
- **Shared infrastructure applied** means the existing chapter and lesson readers now render reusable navigation, concept maps, synthesis, transition, and connection links. It does **not** mean every lesson's educational content has been rewritten or independently re-verified.
- **Content review pending** means the chapter's prose, examples, analogies, technical claims, and narrative connections still require the requested chapter-by-chapter transformation.
- Ranges below are inclusive. The source inventory contains **18 chapters and 94 unique lessons**.

## Chapter and lesson ledger

| Chapter | Lesson inventory | Lessons | Shared infrastructure | Content transformation |
| --- | --- | ---: | --- | --- |
| CH01 | LES-01-01–LES-01-07 | 7 | Applied | Technical-accuracy review complete; narrative/visual review pending |
| CH02 | LES-02-01–LES-02-08 | 8 | Applied | Pending chapter review |
| CH03 | LES-03-01–LES-03-08 | 8 | Applied | Pending chapter review |
| CH04 | LES-04-01–LES-04-06 | 6 | Applied | Pending chapter review |
| CH05 | LES-05-01–LES-05-08 | 8 | Applied | Pending chapter review |
| CH06 | LES-06-01–LES-06-06 | 6 | Applied | Pending chapter review |
| CH07 | LES-07-01–LES-07-05 | 5 | Applied | Pending chapter review |
| CH08 | LES-08-01–LES-08-05 | 5 | Applied | Pending chapter review |
| CH09 | LES-09-01–LES-09-05 | 5 | Applied | Pending chapter review |
| CH10 | LES-10-01–LES-10-05 | 5 | Applied | Pending chapter review |
| CH11 | LES-11-01–LES-11-06 | 6 | Applied | Pending chapter review |
| CH12 | LES-12-01–LES-12-04 | 4 | Applied | Pending chapter review |
| CH13 | LES-13-01–LES-13-03 | 3 | Applied | Pending chapter review |
| CH14 | LES-14-01–LES-14-04 | 4 | Applied | Pending chapter review |
| CH15 | LES-15-01–LES-15-04 | 4 | Applied | Pending chapter review |
| CH16 | LES-16-01–LES-16-04 | 4 | Applied | Pending chapter review |
| CH17 | LES-17-01–LES-17-03 | 3 | Applied | Pending chapter review |
| CH18 | LES-18-01–LES-18-03 | 3 | Applied | Pending chapter review |
| **Total** | **94 unique lessons** | **94** | **Shared components wired** | **CH01 technical review complete; full transformation pending** |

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

## Remaining and blocked

- Full chapter/lesson prose transformation, technical-accuracy review for CH02–CH18, narrative continuity review, duplication review, and visual accuracy review are **not complete**. CH01 narrative/visual review also remains pending.
- Real-browser mobile/desktop screenshots, keyboard/focus testing, overflow testing, and live HTTPS/header verification remain **pending/blocked by the sandbox's `NO_CHROMIUM_BINARY` limitation and lack of a live HTTPS deployment**.
- No push, merge, or deployment has been performed for this phase.
