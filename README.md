# Trace — JavaScript Learning Platform

> **Stop guessing. Trace how JavaScript actually works.**
> A static, accessible, zero-learner-code-execution JavaScript learning platform taking learners from web foundations (`CH01`) to ECMAScript 2026 semantics (`CH18`) through visual storytelling, explicit analogies, predefined JSON simulations, real-world website reconstructions, 583 unique practice items, 21 progressive projects, and honest local-first mastery tracking.

## Non-Negotiable Architectural Invariant

**Strictly zero learner code execution.** Code is displayed as inert, tokenized DOM text with copy controls and verification badges. Zero `eval`, `new Function`, sandboxed iframes, remote runners, or execution-based grading — enforced by `scripts/validate-content.mjs`.

## Audit Reports & Preserved Research

- **`docs/RESEARCH_TRACEABILITY_MATRIX.md`** — Requirement-by-requirement matrix linking both research documents to actual code, routes, tests, evidence, statuses, and commits
- **`docs/RESEARCH_GAP_ANALYSIS.md`** — All 8 defects fixed during the audit (`6f40e09`–`8062616`), 6 honest remaining gaps/blockers, and resolved plan conflicts
- **`docs/FINAL_SYSTEM_AUDIT.md`** — Consolidated final audit (**86.5% = 32/37** applicable mandatory requirements fully implemented & independently verified; 4 partial, 1 blocked by sandbox)
- `docs/Javascript_Complete_Master_Research.md` — Primary master specification (*preserved untouched*)
- `docs/JavaScript_Master_Research_Prompt.md` — Original user research prompt (*preserved untouched*)

## Verified Snapshot (`arena/671cd6f7-js`)

- **Curriculum:** 18 chapters (`CH01`–`CH18`, 0 DAG cycles), **178/178** Prompt §5 subtopics matched, 18 3-tier depth guides, **48** glossary terms, **25** deduplicated sources (0 dangling `SRC-*` refs)
- **Visual & Interactive Labs:** 10 recurring Trace Crew SVG characters + 18 storyboards (`/story`), **19** semantic SVG diagrams with Mermaid source & text fallbacks, **33** interactive visualizers (5 bespoke + 28 predefined JSON sims), **20** Before/After Engineering Lab demos + **8** architectural case studies
- **Practice & Projects:** **583** unique questions (zero duplicate IDs or prompts; 213 MCQ, 98 predict, 99 coding, 61 debug, 58 scenario, 54 interview) + Timed/Untimed Quiz Runner + **21** projects (7 Beginner / 7 Intermediate / 7 Advanced)
- **Mastery System:** Transparent formula (40% completion + 40% MCQ key accuracy + 20% confidence), real 15s visible-tab study timer, editable goals, honest streaks, spaced repetition (`1d/3d/7d/21d`), `v1 → v2` migration & prototype-pollution-safe JSON backup
- **Quality & Bundle:** `npm run check` green (**7/7 Vitest suites, 29/29 tests passed**, 62 `src/` files validated, **27 prerendered static routes + `404.html`**), `npm audit` = **0 vulnerabilities** (prod & dev), entry JS **`78.21 kB` raw / `26.12 kB` gzip**, CSS **`45.02 kB` raw / `10.89 kB` gzip**, 0 Vite chunk warnings
- **Honest Blockers:** No Chromium/Playwright binary exists in this sandbox, so real-browser screenshots, visual viewport audits, Service Worker offline reload, and screen-reader testing remain recommended locally. Branch stays local on `arena/671cd6f7-js` (not merged, pushed, or deployed).

## Scripts

```bash
npm run dev               # Start Vite dev server on 0.0.0.0:5173
npm run typecheck         # Strict TypeScript check
npm run validate:content  # Validate DAG, 583 unique Qs, ALL SRC-* refs, static hrefs, 19 diagram fallbacks, CSP & no-execution guard
npm run test              # Run all 7 Vitest suites (29 tests)
npm run build             # Typecheck + validate + Vite build + prerender 27 routes
npm run preview           # Preview built dist/ on 0.0.0.0:4173
npm run check             # Full quality gate suite
```
