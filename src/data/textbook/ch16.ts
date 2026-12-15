import type { ConceptLesson } from '../../types/schema';

export const CH16_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-16-01',
    chapterId: 'CH16',
    order: 1,
    title: 'Software Architecture: Clean Boundaries, State Machines, Event-Driven Architecture (EDA) & SOLID',
    tier: 'advanced',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['Community Pattern'],
    prerequisites: ['LES-03-03', 'LES-06-02'],
    openingProblem: {
      scenario: 'A fetch controller tracks `{ isLoading, isError, isSuccess, data }` as four separate booleans. A race condition sets `isLoading: true` AND `isError: true` AND `isSuccess: true` simultaneously — rendering a spinner next to an error banner and stale data!',
      question: 'How do you make impossible UI states literally unrepresentable?',
      reveal: 'Replace loose boolean soup with an explicit **State Machine / Discriminated Union**: `{ status: "idle" | "loading" | "success" | "error", ... }` where only one state exists at any moment and explicit events drive allowed transitions!',
    },
    whatItIs: 'Scalable JavaScript apps rely on four clean architectural principles — without premature enterprise boilerplate:\n1. **Separation of Concerns (Functional Core / Imperative Shell):** Keep data models, validation, and transforms pure; isolate DOM, `fetch`, and `localStorage` at thin outer edges.\n2. **State Machines & Discriminated Unions:** Model lifecycle state with a single `status` tag instead of contradictory booleans.\n3. **Event-Driven Architecture (EDA / Pub-Sub):** Decouple producers from multiple independent consumers using typed event channels (DOM `CustomEvent`, `EventTarget`, or lightweight typed emitters) — remembering to unsubscribe on teardown!\n4. **Pragmatic Design Principles:** **Single Responsibility**, **Dependency Injection** (pass `fetchFn` or `storage` for effortless testing), **KISS/YAGNI** (avoid abstractions until you have 2–3 real callers!), and **Design Patterns** used intentionally (Strategy, Observer, Adapter, Facade).',
    whyItExists: 'Tangled god-files mixing network calls, state mutations, and DOM templating resist testing and spawn cascade bugs when one button changes. Clear boundaries keep changes local and predictable.',
    internals: 'Even in vanilla JavaScript, the browser ships **`EventTarget` + `CustomEvent`** natively — letting you build an idiomatic zero-dependency Pub/Sub bus that supports **`AbortController` (`{ signal }`)** automatic unsubscription!',
    examples: [
      {
        id: 'EX-L16-01-A',
        label: 'Explicit State Transition Table + Native EventTarget Pub/Sub',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22 & Browser',
        verification: 'verified_node_v22',
        code: `const TRANSITIONS = {
  idle:    { FETCH: 'loading' },
  loading: { RESOLVE: 'success', REJECT: 'error', CANCEL: 'idle' },
  success: { FETCH: 'loading', RESET: 'idle' },
  error:   { FETCH: 'loading', RESET: 'idle' },
};

function nextState(current, event) {
  return TRANSITIONS[current]?.[event] ?? current; // invalid events are safely ignored!
}

console.log(nextState('idle', 'FETCH'), nextState('idle', 'RESOLVE')); // 'loading' 'idle'`,
        caption: 'An explicit transition table prevents impossible states (like resolving before loading) in 10 readable lines.',
        annotations: [
          { line: 1, note: 'Declares every legal (state, event) → nextState transition in one inspectable table.' },
          { line: 9, note: 'Guards illegal transitions (e.g. RESOLVE arriving while already idle/cancelled).' },
          { line: 12, note: 'FETCH moves idle → loading; stray RESOLVE in idle stays safely in idle.' },
        ],
      },
    ],
    whenToUse: [
      'Use explicit state tags (`status: "idle" | "loading" | "error" | "success"`) for async forms, wizards, checkout flows, and media players.',
      'Use `EventTarget`/Pub-Sub when multiple independent modules react to domain events (`"lesson:completed"`, `"cart:updated"`).',
    ],
    whenNotToUse: [
      'Do not add indirection layers (factories of factories, global Redux buses) for a 30-line script — keep it simple until complexity actually demands boundaries!',
    ],
    alternatives: [
      { name: 'XState / reducer pattern', tradeoffs: 'Formalizes hierarchical/parallel states and visual statechart inspection for complex multi-step workflows.' },
    ],
    commonMistakes: [
      'Spaghetti event buses where `"updated"` triggers `"saved"` which triggers `"updated"` in hidden infinite cascades.',
      'Forgetting to pass `{ signal }` / unsubscribe EDA listeners on unmount (classic memory leak!).',
    ],
    edgeCases: [
      'Track a request ID or `AbortController` alongside `status: "loading"` so late stale responses never overwrite a newer fetch.',
    ],
    realWorldUse: 'Checkout payment flows, video players (`buffering`/`playing`/`paused`/`error`), Trace’s own modular separation (`data/` ↔ `utils/` ↔ `components/` ↔ `pages/`).',
    crossCutting: {
      accessibility: 'Announce state machine transitions (`"Loading results…"`, `"Saved"`) cleanly in `aria-live="polite"` status regions.',
    },
    linkedQuestionIds: ['MCQ-16-01', 'MCQ-16-02', 'CONCEPT-16-01', 'QB-16-M01'],
    revisionSummary: [
      'Replace contradictory booleans with single-tag state machines / transition tables.',
      'Separate pure logic from DOM/network/storage side effects; inject dependencies for clean tests.',
      'Native `EventTarget` + `CustomEvent` powers lightweight zero-dep EDA with `AbortController` cleanup.',
    ],
    sources: ['SRC-EFFECTIVE', 'SRC-MDN'],
  },
];
