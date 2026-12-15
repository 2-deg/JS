# JavaScript Learning Platform — Research & Build Plan

This repository contains the research and product specification for a comprehensive JavaScript learning platform. It is the **planning/content phase**, not a working website or application yet.

## Source of truth

- [`JavaScript_Complete_Master_Research.md`](./JavaScript_Complete_Master_Research.md) — master specification covering the 18-chapter curriculum, learning approach, standards and evidence notes, assessment bank, project library, accessibility/security requirements, content model, and phased implementation roadmap.

The specification is a substantial working document. Before implementation, review its limitations and open verification items—especially the standards-status notes and the quality-assurance section—and update time-sensitive compatibility claims against primary sources.

## Current status

- Research and platform specification drafted; the current snapshot is dated **December 15, 2026**.
- The specification describes 540 assessment questions and 18 mini-projects.
- **No website, application source, package manifest, build pipeline, or deployment exists yet.** There is currently no `npm install`, `npm run dev`, or test command for an application.
- The document records limited, ad hoc code checks. They are not a repeatable test suite and do not validate every example, browser, or claim.

For now, open the master Markdown document in GitHub or any Markdown viewer. Do not treat this repository as a deployable product.

## Non-negotiable architecture and safety rule

**Never execute learner-submitted code.** The future platform must not provide a compiler, interpreter, playground, evaluator, sandbox, remote execution service, or execution-based grading. Do not use `eval()` or `new Function()` on learner content, URLs, imported progress, or stored data.

Permitted learning interactions include static, escaped code examples; authored answer keys for multiple-choice items; manual tracing; and visual stepper widgets driven only by reviewed, static data. Any application code is limited to ordinary first-party interface behavior. Keep this boundary explicit in design reviews, tests, and security policy.

## Suggested implementation sequence

Use §10.3 of the master specification as the detailed roadmap. A practical sequence is:

1. **Turn requirements into checks.** Resolve or clearly label outstanding research questions; define a dated browser/runtime support policy; establish a versioned content schema; and create validators for required fields, unique IDs, source references, chapter coverage, and the prerequisite DAG.
2. **Build the content pipeline.** Keep lesson and visualization content as structured, reviewed data. Validate links and references, escape code examples, sanitize any supported rich text with a strict allowlist, and reject executable HTML or script-like content.
3. **Create a small static reader.** Choose a static-friendly framework only after confirming the deployment and accessibility needs. Start with navigation, chapter reading, glossary/source views, responsive layout, keyboard support, and copyable inert examples. Do not build a learner-code editor or runner.
4. **Add visual learning components.** Implement the specified diagrams and step-through traces from fixed data fixtures. Provide text alternatives, keyboard operation, reduced-motion behavior, and a deterministic reset state.
5. **Add assessments and local progress.** Check multiple-choice responses against authored static keys. Keep coding/design work self-assessed with rubrics and reference solutions. If progress is stored or imported/exported, validate it as untrusted data and keep it local by default; do not transmit learner progress without a separately reviewed privacy design.
6. **Add offline support only after the core works.** Define cache freshness and storage limits, then verify offline paths and disclose stale or unavailable content clearly.
7. **Review before release.** Run schema/content tests, accessibility and keyboard checks, security-policy checks, representative device/browser testing, and performance measurements. A Lighthouse score is a target/diagnostic, not proof of accessibility, security, or real-user performance.

### First implementation milestone

Start with the content model and repeatable validators—not the full interface. Make the checks fail clearly for duplicate assessment IDs, missing source references, malformed chapter content, and prerequisite cycles. Then build one small static chapter-reader slice and prove the no-execution invariant before expanding the curriculum.

## Development guidance for future contributors

- Treat the master specification as the requirements baseline, but record decisions when implementation reveals a conflict or an incomplete requirement.
- Keep standards claims tied to dated primary-source evidence. Distinguish published ECMAScript editions, proposal stage, runtime support, and browser support; none implies the others.
- Keep code presented to learners inert. Tests may exercise the platform's own UI code, but must not evaluate learner-provided snippets.
- Prefer small changes with explicit acceptance criteria. Add repeatable validation whenever a structural claim is made about content.
- Do not claim the platform is secure, accessible, compatible, or production-ready from a single lint run, spot check, or automated score.

## License and project maturity

No project license or application release policy has been established in this repository yet. Confirm ownership, licensing, contribution expectations, and deployment/privacy requirements before accepting outside contributions or publishing a production service.
