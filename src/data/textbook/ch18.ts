import type { ConceptLesson } from '../../types/schema';

export const CH18_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-18-01',
    chapterId: 'CH18',
    order: 1,
    title: 'Real-World Frontend Systems Design: Reliability, Trade-offs & Capstone Checklist',
    tier: 'advanced',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['Community Pattern', 'W3C', 'WHATWG'],
    prerequisites: ['LES-10-01', 'LES-14-01', 'LES-15-01', 'LES-16-01'],
    openingProblem: {
      scenario: 'You are asked to architect a production video feed or checkout web app from scratch. Simply listing "React + API + Redis" misses everything that fails at scale: duplicate clicks, stale caches, offline drops, accessibility traps, XSS, and memory leaks!',
      question: 'What repeatable 7-point systems checklist keeps any JavaScript application resilient from prototype to production?',
      reveal: '1. **Data & State Model** (source of truth + state machines). 2. **Network & Sync** (caching, retries, cancellation, idempotency). 3. **Performance Budget** (CWV, lazy chunks, virtualization). 4. **Security & Privacy** (XSS/CSP/auth cookies/least data). 5. **Accessibility** (semantic HTML, focus management, keyboard + screen readers). 6. **Observability & Graceful Failure** (error boundaries, RUM, feature flags, instant rollback). 7. **Explicit Trade-offs** (why you chose X *and* what you gave up!).',
    },
    whatItIs: 'Real-world systems engineering never chases one "perfect" architecture — it chooses the **best explicit trade-off** for actual constraints (team size, latency target, offline tolerance, security sensitivity, device class). Pair that checklist with **safe progressive delivery**: feature flags (dark launches), canary rollouts, immutable hashed assets paired with quick rollback, and honest observability (measuring real-user LCP/INP/CLS + structured client error rates without harvesting private user data).',
    whyItExists: 'Senior engineering means predicting *how* a system breaks *before* launch — and designing recovery paths (idempotency keys, offline banners, degraded fallbacks, clean error messages) directly into the first architecture pass.',
    internals: 'Notice how **every** earlier chapter converges right here: HTTP/DNS/CRP (`CH01`), types/loops/errors (`CH02`), pure logic/closures/`this` (`CH03–04`), safe collections/data (`CH05–06`), lazy ESM (`CH07`), Promises/`AbortController` (`CH08`), accessible DOM/delegation (`CH09`), CORS/retries/streaming (`CH10`), storage/Workers (`CH11`), reproducible builds (`CH12`), testing (`CH13`), CSP/XSS/auth (`CH14`), Core Web Vitals (`CH15`), state machines/EDA (`CH16`), and standards literacy (`CH17`).',
    examples: [
      {
        id: 'EX-L18-01-A',
        label: 'Idempotent Action Guard (Preventing Double-Charge / Double-Submit)',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Browser & Fetch API',
        verification: 'spec_reasoned_browser',
        code: `async function submitOrderOnce(payload, idempotencyKey, btn) {
  if (btn.disabled) return; // client UX guard against rapid double clicks
  btn.disabled = true;
  try {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': idempotencyKey, // server enforces exactly-once execution!
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(\`Order failed (\${res.status})\`);
    return await res.json();
  } finally {
    btn.disabled = false; // ALWAYS restore control on finish or error
  }
}`,
        caption: 'Pair UI button disabling (UX) with server-enforced Idempotency-Key headers (real correctness across retries and lost tabs!).',
        annotations: [
          { line: 2, note: 'Prevents accidental double-taps on touchscreens while request is in flight.' },
          { line: 9, note: 'Unique key (crypto.randomUUID() generated per checkout attempt) lets the server deduplicate retries safely.' },
          { line: 16, note: 'finally restores button interactability whether the request succeeded or failed.' },
        ],
      },
    ],
    whenToUse: [
      'Walk through the 7-point systems checklist before building any major feature — and inside every Real-World Website Engineering Studio (`ST-01`–`ST-18`)!',
    ],
    whenNotToUse: [
      'Never rely solely on disabling a button client-side to prevent duplicate financial charges — enforce idempotency server-side!',
    ],
    alternatives: [
      { name: 'ADR (Architecture Decision Records)', tradeoffs: 'Short 1-page notes capturing context, decision, alternatives considered, and consequences.' },
    ],
    commonMistakes: [
      'Designing only the happy path while skipping empty, loading, error, offline, slow-3G, and keyboard-only states.',
      'Shipping big-bang releases with zero rollback plan or monitoring.',
    ],
    edgeCases: [
      'Generate `crypto.randomUUID()` once per user intent (NOT inside the retry loop!), so retries reuse the same `Idempotency-Key`.',
    ],
    realWorldUse: 'Explored hands-on inside Trace’s Engineering Studios (`/studios`) covering video feeds, Gmail-style inbox sync, Flipkart/Amazon checkouts, live docs, and AI chat streaming.',
    crossCutting: {
      accessibility: 'Use `aria-busy="true"` alongside disabled submit states and announce completion/error messages cleanly.',
      security: 'Pair every client guard with authoritative server validation and audit logs.',
    },
    linkedQuestionIds: ['DESIGN-18-01', 'DEBUG-18-01', 'MCQ-18-01', 'CONCEPT-18-01'],
    revisionSummary: [
      'Evaluate every system across 7 axes: State, Network, Perf, Security, A11y, Observability, Trade-offs.',
      'Client disabling is UX only — enforce `Idempotency-Key` and authorization on the server.',
      'Keep releases reversible with immutable hashes, feature flags, and honest error handling.',
    ],
    sources: ['SRC-WEBDEV', 'SRC-OWASP-DOMXSS', 'SRC-W3C', 'SRC-MDN'],
  },
];
