import type { ConceptLesson } from '../../types/schema';

export const CH13B_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-13-02',
    chapterId: 'CH13',
    order: 2,
    title: 'Testing Strategy: Static Guards, Unit, jsdom Integration & Real-Browser E2E',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['Community Pattern', 'W3C'],
    prerequisites: ['LES-13-01'],
    openingProblem: {
      scenario: 'All 56 Vitest/jsdom tests pass green — yet in a real phone browser, a fixed bottom bar overlaps the Submit button and the Service Worker fails to serve offline!',
      question: 'Why did 100% passing jsdom tests completely miss CSS overlap and Service Worker behavior?',
      reveal: '**jsdom** simulates JavaScript DOM APIs inside Node without a real CSS layout engine, GPU compositor, real fonts, CSP enforcement, or Service Worker lifecycle! You need layered confidence — static checks + unit + jsdom integration + focused real-browser Playwright E2E.',
    },
    whatItIs: 'A balanced verification suite layers four complementary tools: (1) **Static Guards** (`tsc --noEmit`, sink/CSP scanners), (2) **Pure Unit Tests** (millisecond math, parsers, DAG checks), (3) **Integration / DOM Tests** (jsdom clicks, ARIA state, storage round-trips), and (4) **End-to-End Real Browser Tests** (Playwright checking real layout, keyboard focus, CSP headers, and offline reload).',
    whyItExists: 'Relying solely on E2E is slow and brittle; relying solely on unit/jsdom tests misses real rendering, font, SW, and security-header bugs.',
    internals: 'Every test follows **Arrange → Act → Assert** (AAA) verifying observable **behavior** ("clicking Reveal shows answer text & sets `aria-expanded=true`") rather than brittle internal implementation details (private helper names or exact CSS class strings!).',
    examples: [
      {
        id: 'EX-L13-02-A',
        label: 'Fast Pure Unit Test (Zero DOM or Network Needed)',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}
// Zero framework needed to verify invariants!
const checks = [
  clamp(-5, 0, 10) === 0,
  clamp(5, 0, 10) === 5,
  clamp(99, 0, 10) === 10,
];
console.log(checks.every(Boolean));`,
        expectedOutput: 'true',
        caption: 'Pure boundary checks (below min, inside, above max) execute in microseconds and survive internal refactors intact.',
        annotations: [
          { line: 5, note: 'Always test boundary values — off-by-one bugs hide at `min`, `max`, `0`, empty string, and `null`!' },
        ],
      },
      {
        id: 'EX-L13-02-B',
        label: 'Honest Capability Matrix: jsdom vs Chromium',
        role: 'minimal',
        language: 'text',
        runtimeLabel: 'Verification Scope',
        verification: 'spec_reasoned_browser',
        code: `jsdom VERIFIES:    DOM nodes, textContent, clicks, ARIA attrs, storage, state
Chromium VERIFIES: CSS overlap/sticky layout, fonts, real SW offline, CSP blocks`,
        caption: 'Trace honestly marks real-browser E2E (`REQ-TST-02`) as BLOCKED whenever Chromium is absent from a sandbox instead of pretending jsdom equals Chromium!',
        annotations: [
          { line: 2, note: 'Reproducible `e2e/trace.spec.ts` ships in the repo ready to run wherever Chromium is installed.' },
        ],
      },
    ],
    whenToUse: ['Push business rules down into pure functions tested in ms; cover interactive flows in jsdom; cover critical user journeys & security headers in Playwright E2E.'],
    whenNotToUse: ['Do not chase "100% line coverage" with meaningless assertions (`expect(true).toBe(true)`) or tests that mirror implementation line-by-line!'],
    alternatives: [{ name: 'Vitest Browser Mode / Playwright Component Testing', tradeoffs: 'Executes component tests inside real Chromium when CSS geometry or layout APIs matter.' }],
    commonMistakes: ['Claiming passing unit/jsdom tests prove visual layout, mobile overflow, or real offline Service Worker behavior.', 'Writing assertions coupled to internal private variables instead of user-visible text/ARIA roles.'],
    edgeCases: ['Mocking too aggressively makes tests pass while the real integration contract is completely broken!'],
    realWorldUse: 'Trace runs `tsc`, `validate-content.mjs` (sink/CSP/DAG/668-Q guard), `56` Vitest unit/jsdom/VM tests, and ships `e2e/trace.spec.ts`.',
    revisionSummary: ['Layer Static → Unit → jsdom Integration → Real-Browser E2E.', 'Test user-observable behavior & ARIA state, not internal implementation details.', 'Stay honest about what jsdom cannot test (layout, SW, CSP, fonts).'],
    linkedQuestionIds: [],
    sources: ['SRC-W3C', 'SRC-MDN'],
  },
  {
    id: 'LES-13-03',
    chapterId: 'CH13',
    order: 3,
    title: 'Deterministic Tests: Eliminating Flakiness, Clocks & Test Doubles',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['Community Pattern'],
    prerequisites: ['LES-13-02'],
    openingProblem: {
      scenario: 'A search-debounce test passes 9 times out of 10 on a fast laptop and fails intermittently on CI because it sleeps `await sleep(220)` for a 200ms timer!',
      question: 'Why are real-clock `sleep()` calls the #1 source of flaky test suites?',
      reveal: 'CI CPU load fluctuates! When the scheduler stalls 40ms, `220ms` fires before the timer settles. **Fake timers**, **injected clocks/RNG**, and **awaiting real observable state** make tests 100% deterministic and instantaneous!',
    },
    whatItIs: 'Test suites stay trustworthy only when they are **repeatable** — identical code always yields identical pass/fail results. Key techniques: **Dependency Injection** (`nowFn`, `rng`, `storage`), **Fake Timers** (`vi.useFakeTimers()`), **Stubs/Fakes** (in-memory `Map` replacing real `fetch`/storage), and **Regression Tests** written directly from real discovered bugs.',
    whyItExists: 'One flaky test trains developers to ignore red CI banners — eventually letting real broken commits slip straight into production!',
    internals: 'Every test must isolate shared mutable state (`beforeEach` resets `localStorage`, mocks, timers, and DOM roots) so test execution order never changes outcomes.',
    examples: [
      {
        id: 'EX-L13-03-A',
        label: 'Injecting Fake Clock & RNG For Zero-Flake Tests',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function makeSessionToken(nowMs = Date.now(), rng = Math.random) {
  const randHex = Math.floor(rng() * 0xffff).toString(16).padStart(4, '0');
  return \`sess_\${nowMs}_\${randHex}\`;
}
console.log(makeSessionToken(1700000000000, () => 0.5));`,
        expectedOutput: 'sess_1700000000000_7fff',
        caption: 'Two optional parameters eliminate mocking libraries completely AND lock expected output forever!',
        annotations: [
          { line: 1, note: 'Production callers omit args; tests supply deterministic fixed values.' },
          { line: 5, note: 'Note: use `crypto.getRandomValues()` / `randomUUID()` for real security tokens — `Math.random` is NOT cryptographically safe!' },
        ],
      },
      {
        id: 'EX-L13-03-B',
        label: 'In-Memory Storage Double Pattern',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { map.set(k, String(v)); },
  };
}
const s = createMemoryStorage();
s.setItem('theme', 'dark');
console.log(s.getItem('theme'), s.getItem('missing'));`,
        expectedOutput: 'dark null',
        caption: 'A tiny 6-line fake honoring the real Web Storage contract (`null` on miss, string coercion) beats complex monkey-patching.',
        annotations: [
          { line: 4, note: 'Matches `localStorage.getItem` returning `null` (not `undefined`) on missing keys.' },
        ],
      },
    ],
    whenToUse: ['Whenever functions depend on time, randomness, network, or browser storage.'],
    whenNotToUse: ['Never use `Math.random()` for real auth tokens, IDs needing collision resistance, or security nonces — use Web Crypto!'],
    alternatives: [{ name: 'MSW (Mock Service Worker) for HTTP contract mocking', tradeoffs: 'Intercepts real `fetch` calls cleanly at the network layer instead of stubbing global functions awkwardly.' }],
    commonMistakes: ['Forgetting `vi.useRealTimers()` / cleanup in `afterEach`, leaking fake state into later test files.'],
    edgeCases: ['Running tests in randomized order exposes hidden cross-test global state pollution immediately!'],
    realWorldUse: 'Deterministic `rng` injection in Spotify shuffle (ST-10) and retry backoff (ST-05/CH10) right inside this repo.',
    revisionSummary: ['Inject `now`, `rng`, and `storage` to kill flaky tests cleanly.', 'Never trust `Math.random()` for security tokens.', 'Clean up timers, globals, and DOM after every test.'],
    linkedQuestionIds: [],
    sources: ['SRC-MDN', 'SRC-EFFECTIVE'],
  },
];
