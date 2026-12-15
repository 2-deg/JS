# TRACE 2.0 — Educational Quality Rubric & Verification Standard

> **Prime Rule:** Word count is a **planning indicator, never a grading criterion**. Repeating definitions, inflating intros, or padding prose with generic advice lowers quality. Every sentence must teach a mechanism, contrast, failure mode, or engineering decision.

## 1. Mandatory Anatomy of a Comprehensive Concept Lesson

A `ConceptLesson` is marked `COMPREHENSIVE` only when it contains **applicable, non-empty, technically verified** sections covering:

1. **Identity & Metadata:** Stable ID (`LES-XX-YY`), title, chapter link, tier (`beginner`/`intermediate`/`advanced`), classification (`core`/`advanced`/`optional`), **separated** `readingMinutes` (prose), `practiceMinutes` (linked Qs), prerequisites (`LES-*`), standards tag (`ECMA-262`, `WHATWG`, `V8-specific`, `Stage 4/3/2.7`, `Illustrative`), and source refs (`SRC-*`).
2. **Opening Real-World Problem & Prediction Prompt** (curiosity before definition).
3. **Core Explanation (Immediate, Progressive):**
   - *What it is* (plain-language intuition + formal spec-aligned definition)
   - *Why it exists & historical motivation*
   - *How it works internally* (memory, runtime, browser, or engine mechanics)
   - *Syntax, parameters & return values* (where applicable)
4. **Analogy + Explicit Mapping + Where It Breaks** (prevents false mental models).
5. **Visual Mental Model:** Embedded semantic SVG diagram, inline Trace Crew doodle, or linked Concept Lab sim where helpful.
6. **Code Teaching Suite (100% Inert, Annotated):**
   - *Minimal example* + *Realistic example* + *Failure case* + *Alternative approach* (or before/after)
   - **Line-by-line annotations** for every meaningful line of substantive examples (`line: number`, `note: string`, optional `stateDelta`)
   - *Expected output & runtime context* (strict mode, ESM/script, Node/browser, verification badge)
   - *Manual execution trace / state snapshot table* for non-trivial control flow or async timing
7. **Engineering Judgment:**
   - *When to use it* & *When NOT to use it*
   - *Advantages & disadvantages* / *Alternative approaches*
   - *Common mistakes* & *Edge cases* (NaN, `-0`, `null`/`undefined`, empty inputs, Unicode, errors, races, leaks)
   - *Debugging walkthrough* (symptom → root cause → fix → prevention)
   - *Real-world website application* (linking to `ST-XX` studios where relevant)
   - *Performance, Security & Accessibility implications* + *Browser compatibility note*
8. **Consolidation:** Linked existing `QUESTIONS` IDs (`668`-item pool preserved), concise revision summary, and `SRC-*` references.

*Target length:* **~400–800 meaningful words** for focused concepts; **800–1,800+ words** for foundational/complex topics (closures, event loop, prototypes, Fetch/CORS, security). Simple syntax helpers (e.g., comments) stay crisp without artificial padding.

## 2. Line-by-Line Annotated Code Rules

- Displayed via the upgraded inert `AnnotatedCodeBlock` (`src/components/codeBlock.ts`): line numbers, clickable/keyboard-focusable line buttons (`aria-pressed`), active line highlight, inline/side explanation panel, optional variable state snapshot table, expected output strip, copy button, and `Inert` verification badge.
- Zero `eval`, zero `new Function`, zero `innerHTML`, zero user code execution.
- Every annotated line number must satisfy `1 <= line <= code.split('\n').length` — enforced automatically by `scripts/validate-content.mjs` and Vitest.
- Every code snippet uses realistic, strict-mode-clean modern JS/TS/HTML/CSS and states whether outputs are **Verified (Node v22)** or **Spec-Reasoned (Browser / ES2025 / ES2026 / Stage 4/3/2.7)**.

## 3. Depth Classification Rubric (Used in Final Audit)

| Level | Criteria |
| --- | --- |
| **Mentioned only** | Keyword/badge/list item only (`≤12w`, no syntax/mechanism/example) |
| **Basic** | Short 1-sentence summary (`13–24w`) stating *what* it is |
| **Intermediate** | Clear mechanism + comparison table/diagram/trace, `<400w` or missing line-by-line / edge cases |
| **Detailed** | Multi-paragraph mechanism, syntax, edge cases, and annotated examples (`400–700w`) |
| **Advanced** | Deep internals, runtime/engine caveats, failure modes, trade-offs, security/perf/a11y |
| **Comprehensive w/ Practical Apps** | Complete lesson meeting Section 1 (`what`, `why`, `internals`, `when NOT`, `alternatives`, `mistakes`, `edge cases`, `annotated code`, `real-world app`, `linked Qs`) |

## 4. Technical Accuracy & Citation Rules

- Verify ECMAScript editions and proposal stages against TC39 records (`tc39.es/ecma262/`, `tc39/proposals`). Never label Stage 4 ES2027 candidates (`Temporal`, `using`, `Atomics.pause`, `Iterator.zip`) as ES2026, and never label Stage 2.7 proposals (`Decorators`, `Immutable ArrayBuffers`, `ShadowRealm`) as Stage 3.
- Separate engine implementation details (V8 Ignition/Sparkplug/Maglev/TurboFan, hidden classes, scope pruning) from language guarantees.
- Never claim knowledge of proprietary website internals (YouTube, Google, Amazon, Netflix, etc.); label reconstructions explicitly.
- Reference-solution snippets checked in developer-side Node `vm` tests (`tests/solutions.test.ts`) stay completely outside `dist/`.

## 5. UX, Accessibility & Performance Gates

- Progressive disclosure: fundamentals open immediately; advanced spec notes, debugging deep dives, and full Mermaid source collapse cleanly inside `<details>` or focused tabs so pages never become walls of text.
- WCAG AA contrast in light & dark themes; keyboard-operable line annotations, tabs, modals, and lab controls; `aria-live` announcements for dynamic updates; `prefers-reduced-motion` respected.
- Route- and chapter-scoped lazy chunks keep initial entry JS lean (`< 120 kB` raw target).
- `npm run check` (strict TS + content/security/annotation validation + Vite build + SW manifest + full Vitest suite) must pass before committing every phase/task.
