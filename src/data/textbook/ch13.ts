import type { ConceptLesson } from '../../types/schema';

export const CH13_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-13-01',
    chapterId: 'CH13',
    order: 1,
    title: 'Testing Trophy (Unit / Integration / E2E), Debugging & Error Boundaries',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['Community Pattern', 'Node.js'],
    prerequisites: ['LES-12-01'],
    openingProblem: {
      scenario: 'A codebase reports 98% line coverage, but heavy DOM mocks never exercise the real Checkout button or its CSS overlay. A deployment hides the button from real users!',
      question: 'Why did high mocked unit coverage miss a broken user flow?',
      reveal: 'Because unit tests mocking everything verify *implementation details* in isolation, not whether real buttons, DOM wiring, routes, headers, and click handlers work together! Pair fast unit tests with DOM **integration tests** (jsdom/Testing Library) and focused **real-browser E2E tests** (Playwright)!',
    },
    whatItIs: 'Reliable JavaScript shipping balances four complementary layers plus disciplined debugging:\n- **Static Analysis** (TypeScript, ESLint, custom security/schema validators).\n- **Unit Tests** (Vitest/Node `node:test`): verify pure functions, DAG invariants, parsers, and storage logic in milliseconds.\n- **Integration Tests** (Vitest + jsdom): mount real components, click real buttons (`aria-pressed`, DOM output), assert accessible roles and user-visible outcomes.\n- **End-to-End Tests** (Playwright): drive real Chromium/Firefox/WebKit over HTTP to confirm layout, keyboard Tab flow, Service Workers, CSP headers, and zero console errors.\n\nFor **debugging**, replace scattershot `console.log` editing with **DevTools breakpoints**, **conditional breakpoints**, **Call Stack inspection**, and **blackboxing** third-party library frames.',
    whyItExists: 'Tests act as executable specifications that let you refactor confidently without fear of silently breaking unrelated routes.',
    internals: 'Avoid testing private internal variable names or exact helper call counts — test *observable contracts* ("clicking Explain line 2 sets `aria-pressed=\"true\"` and renders the line 2 note"). When a real bug is found, add a minimal **regression test** that reproduces it before fixing it where practical.',
    examples: [
      {
        id: 'EX-L13-01-A',
        label: 'Behavior-Focused Unit & DOM Test Pattern (Vitest)',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Vitest + jsdom',
        verification: 'illustrative_pattern',
        code: `import { describe, expect, it } from 'vitest';

describe('calculateDiscount', () => {
  it('caps percentage discount at 100% and rejects negative price', () => {
    expect(calculateDiscount(100, 150)).toBe(0);
    expect(() => calculateDiscount(-10, 10)).toThrow(RangeError);
  });
});`,
        caption: 'Test boundary conditions (0, negative, empty, max, malformed) — not just the sunny happy path.',
        annotations: [
          { line: 3, note: 'describe groups tests around a public contract, not internal helper file layout.' },
          { line: 5, note: 'Boundary test: verifies over-100% coupon never yields a negative refund total.' },
          { line: 6, note: 'Negative test: asserts invalid input throws explicitly rather than returning NaN.' },
        ],
      },
    ],
    whenToUse: [
      'Run pure unit tests for math/state/validators, DOM integration tests for interactive widgets, and targeted Playwright E2E flows for critical user journeys.',
    ],
    whenNotToUse: [
      'Avoid brittle pixel-diff snapshots across unrelated pages that train engineers to blindly click "Update snapshots".',
    ],
    alternatives: [
      { name: 'Property-based testing (fast-check)', tradeoffs: 'Auto-generates hundreds of edge inputs (emojis, huge numbers, empty strings) to find crashes humans forget.' },
    ],
    commonMistakes: [
      'Mocking the exact function under test (tautological green tests!).',
      'Declaring real-browser E2E "passing" from jsdom alone — jsdom does NOT implement real layout, CSS stacking, GPU painting, or real Service Worker caching!',
    ],
    edgeCases: [
      'Trace itself honestly labels `REQ-TST-02` as `BLOCKED` inside the sandbox because Chromium is absent — preserving `e2e/trace.spec.ts` for external CI!',
    ],
    realWorldUse: 'Trace’s own Vitest suites, Playwright suite (`e2e/trace.spec.ts`), and `validate-content.mjs` guardrails provide separate layers of verification.',
    crossCutting: {
      accessibility: 'Querying DOM nodes by accessible role/label (`getByRole`, `aria-label`) tests usability AND accessibility simultaneously.',
    },
    linkedQuestionIds: ['MCQ-13-01', 'CODING-13-01', 'DEBUG-13-01', 'CONCEPT-13-01'],
    revisionSummary: [
      'Layer static checks → unit tests → DOM integration → real-browser E2E (Playwright).',
      'Test observable behavior & edge boundaries, never internal implementation trivia.',
      'Reproduce every bug with a failing regression test first; jsdom never substitutes for real browser layout/SW checks.',
    ],
    sources: ['SRC-MDN', 'SRC-NODE-REL'],
  },
];
