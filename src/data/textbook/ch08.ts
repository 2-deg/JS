import type { ConceptLesson } from '../../types/schema';

export const CH08_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-08-01',
    chapterId: 'CH08',
    order: 1,
    title: 'Event Loop, Task Queue vs Microtask Queue & Rendering Turns',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['ECMA-262', 'WHATWG'],
    prerequisites: ['LES-04-01'],
    openingProblem: {
      scenario: 'A snippet queues setTimeout(() => console.log("timeout"), 0) BEFORE Promise.resolve().then(() => console.log("promise")) — yet "promise" ALWAYS prints before "timeout"!',
      question: 'Why did a 0ms timer lose to a Promise reaction queued *after* it?',
      reveal: 'Because JavaScript has **two priority queues**, not one! After the Call Stack clears, the Event Loop drains the **entire Microtask Queue** (`Promise.then`/`catch`/`finally`, `queueMicrotask`, `MutationObserver`) *before* taking the next single Macrotask (`setTimeout`, click event, I/O callback) or painting the screen!',
    },
    whatItIs: 'Because JavaScript runs on one Main Thread, the host Event Loop coordinates asynchronous callbacks through a repeating turn cycle:\n1. Run the current **task** (script, click, timer, network response) to completion.\n2. When the Call Stack empties, drain **every microtask** — including new microtasks scheduled *by* other microtasks — until the Microtask Queue is empty!\n3. If a frame boundary (~16.6ms at 60Hz) is due, run `requestAnimationFrame` callbacks, Style/Layout/Paint, and Composite.\n4. Pick the next single **task** (macrotask) from a task queue.',
    whyItExists: 'Microtasks let Promise chains resolve rapidly before the browser wastes a frame painting half-updated state — while task queues ensure independent timers, user clicks, and paints stay fairly interleaved without blocking one another.',
    internals: 'Note a crucial starvation hazard: scheduling a microtask that recursively schedules another microtask forever (`function spin() { queueMicrotask(spin); }`) **freezes rendering and clicks completely** because the Event Loop never exits Step 2! By contrast, recursive `setTimeout(fn, 0)` yields back between turns so input and painting proceed (though browsers clamp nested timers ≥4ms after 5 levels per WHATWG HTML).',
    doodle: {
      speaker: 'looper',
      mood: 'aha',
      speech: 'Microtasks cut right to the front of the line — ALL of them run before I touch the next timer or paint!',
      caption: 'Looper drains the Microtask Queue to empty at the end of every task.',
    },
    examples: [
      {
        id: 'EX-L08-01-A',
        label: 'Predicting Sync → Microtask → Macrotask Order',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Browser & Node v22',
        verification: 'verified_node_v22',
        code: `console.log('1 sync');

setTimeout(() => console.log('4 timeout'), 0);

Promise.resolve()
  .then(() => console.log('2 microtask-A'))
  .then(() => console.log('3 microtask-B'));

console.log('1b sync');`,
        expectedOutput: '1 sync | 1b sync | 2 microtask-A | 3 microtask-B | 4 timeout',
        caption: 'Synchronous lines always finish first; then ALL chained microtasks drain completely before the 0ms timer task fires.',
        annotations: [
          { line: 1, note: 'Runs immediately inside the initial task.', stateDelta: 'out: ["1 sync"]' },
          { line: 3, note: 'Schedules callback into the Timer Task Queue (macrotask) — even with 0ms delay.' },
          { line: 5, note: 'Already fulfilled Promise pushes .then #1 onto the Microtask Queue.' },
          { line: 9, note: 'Completes the synchronous task before ANY queue drains.', stateDelta: 'out: ["1 sync", "1b sync"]' },
          { line: 6, note: 'Runs microtask-A and queues microtask-B onto the STILL-draining Microtask Queue.' },
          { line: 7, note: 'Runs microtask-B BEFORE the Event Loop moves to the timer queue!' },
        ],
      },
    ],
    whenToUse: [
      'Use `queueMicrotask()` when batching synchronous property updates before the next paint or macrotask.',
      'Use `requestAnimationFrame()` for smooth visual animations aligned to display refresh.',
      'Use `setTimeout(..., 0)` (or `scheduler.yield()`) to break heavy CPU loops into paintable chunks.',
    ],
    whenNotToUse: [
      'Never schedule unbounded recursive microtasks (starves clicks, scroll, and paint permanently!).',
    ],
    alternatives: [
      { name: 'scheduler.yield() / MessageChannel', tradeoffs: 'Yields without the HTML 4ms nested-timer clamp when supported.' },
    ],
    commonMistakes: [
      'Expecting `setTimeout(fn, 100)` to guarantee execution at *exactly* 100ms (it means *minimum* 100ms wait before queueing!).',
      'Thinking `new Promise((resolve) => { console.log("sync!"); resolve(); })` runs the executor asynchronously — the executor runs **synchronously**!',
    ],
    edgeCases: [
      'Node.js `process.nextTick()` runs even *before* Promise microtasks (Node-specific legacy queue; prefer `queueMicrotask()` for portable code).',
    ],
    realWorldUse: 'Explains why React batches multiple `setState()` calls, why spinners do not repaint during tight loops, and how to read async flame graphs.',
    crossCutting: {
      performance: 'Yield long work every ~50ms so click/input events stay responsive (low INP).',
    },
    linkedQuestionIds: ['MCQ-08-01', 'PREDICT-08-01', 'CONCEPT-08-01', 'QB-08-M01'],
    revisionSummary: [
      'Order: Synchronous task → ALL Microtasks (incl. newly queued) → Render (if due) → next single Task.',
      'Promise executor runs **synchronously**; `.then`/`.catch`/`.finally` run as **microtasks**.',
      '`setTimeout(fn, 0)` guarantees a *minimum* delay, never exact timing.',
    ],
    sources: ['SRC-WHATWG-HTML', 'SRC-ECMA262', 'SRC-MDN'],
  },
  {
    id: 'LES-08-02',
    chapterId: 'CH08',
    order: 2,
    title: 'Promises, async/await Concurrency, Combinators, Promise.try & Cancellation',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['ECMA-262', 'ES2025', 'WHATWG'],
    prerequisites: ['LES-08-01', 'LES-02-08'],
    openingProblem: {
      scenario: 'A dashboard awaits three completely independent endpoints sequentially: `const a = await getA(); const b = await getB(); const c = await getC();`. Total wait is 1,200ms even though each endpoint takes only 400ms!',
      question: 'How do you run independent requests concurrently AND handle partial failure gracefully?',
      reveal: 'Kick off the promises *together* with `Promise.all([getA(), getB(), getC()])` (fails fast on first rejection, ~400ms total) or **`Promise.allSettled([...])`** (waits for every request and reports `{ status: "fulfilled" | "rejected" }` per item)!',
    },
    whatItIs: 'A **Promise** represents an eventual single completion: `pending` → irreversibly settled as either `fulfilled(value)` or `rejected(reason)`. **`async/await`** is readable syntax over Promises: every `async` function returns a Promise, and `await expr` pauses *only that function*, returning control to the Event Loop until `expr` settles. Four combinators govern concurrency: **`Promise.all`** (all must succeed), **`Promise.allSettled`** (never rejects; inspect every outcome), **`Promise.race`** (first settlement wins, fulfilled or rejected — great for timeouts), and **`Promise.any`** (first *fulfillment* wins; throws `AggregateError` if all reject). **ES2025** added **`Promise.try(fn)`** to wrap sync-or-async functions uniformly.',
    whyItExists: 'Before Promises, nested callbacks ("callback hell") tangled error handling and race conditions. Promises make errors propagate cleanly like exceptions, unify sync/async values, and let combinators express parallel orchestration concisely.',
    internals: 'Every `async` function splits at `await`: everything before the first `await` runs **synchronously** on the Call Stack! The remainder is packaged as a Promise reaction microtask. Always handle every Promise rejection: an unhandled rejection fires `unhandledrejection` in browsers and **crashes the process by default in Node.js 15+**!',
    examples: [
      {
        id: 'EX-L08-02-A',
        label: 'Sequential Waterfall vs Promise.allSettled() Parallelism',
        role: 'alternative',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `async function loadDashboard(ids, signal) {
  // Runs ALL requests concurrently & tolerates single-card failure:
  const results = await Promise.allSettled(
    ids.map((id) => fetch(\`/api/card/\${encodeURIComponent(id)}\`, { signal }).then((r) => {
      if (!r.ok) throw new Error(\`HTTP \${r.status}\`);
      return r.json();
    }))
  );

  return results.map((res, i) =>
    res.status === 'fulfilled'
      ? { id: ids[i], data: res.value }
      : { id: ids[i], error: res.reason.message }
  );
}`,
        caption: 'Pass AbortSignal into every fetch inside parallel fan-out so navigating away cancels obsolete work cleanly.',
        annotations: [
          { line: 3, note: 'Promise.allSettled NEVER rejects — every card resolves to { status: "fulfilled"|"rejected" }.' },
          { line: 4, note: 'Encodes path param safely and threads AbortSignal for instant cancellation.' },
          { line: 5, note: 'CRITICAL: fetch() does NOT reject on 404/500 — always check r.ok explicitly!' },
          { line: 11, note: 'One failed widget shows a neat inline error while healthy widgets still render.' },
        ],
      },
    ],
    whenToUse: [
      'Use `Promise.all` when all parallel tasks are mandatory together.',
      'Use `Promise.allSettled` when partial UI results should survive individual failures.',
      'Use `AbortController` (`{ signal }`) on every cancellable request, search typeahead, and tab navigation.',
    ],
    whenNotToUse: [
      'Avoid sequential `await` inside a `for...of` loop when iterations are independent (creates network waterfalls!).',
      'Avoid `new Promise(async (resolve) => ...)` (the Promise constructor anti-pattern — errors thrown inside async executor are swallowed silently!).',
    ],
    alternatives: [
      { name: 'Bounded concurrency pool (e.g. max 4 in flight)', tradeoffs: 'Prevents hammering APIs or browsers with 500 simultaneous uploads via `Promise.all`.' },
    ],
    commonMistakes: [
      'Writing `return await fn()` inside `try { ... } catch`? That one IS good! Omitting `await` inside `try/catch` bypasses `catch` completely!',
      'Assuming `Promise.race` cancels the losing Promises (it does NOT — pass an `AbortSignal` to stop losing fetches).',
    ],
    edgeCases: [
      'Passing `Promise.all([])` fulfills immediately with `[]`.',
      'ES2024 `Promise.withResolvers()` cleanly exposes `{ promise, resolve, reject }` when resolving externally.',
    ],
    realWorldUse: 'Typeahead search aborting stale requests, dashboard card fan-outs, image upload queues, and resilient timeout wrappers.',
    crossCutting: {
      security: 'Always check `r.ok` and validate parsed JSON schemas before trusting remote data.',
    },
    linkedQuestionIds: ['MCQ-08-02', 'CODING-08-01', 'CONCEPT-08-02', 'QB-08-M02', 'QB-08-M03'],
    revisionSummary: [
      'Use `Promise.all` / `allSettled` for independent work instead of sequential `await` waterfalls.',
      'Always `return await` inside `try/catch` so rejections are caught locally.',
      'Pair `AbortController` with `fetch` — `Promise.race` does NOT cancel losing work.',
    ],
    sources: ['SRC-ECMA262', 'SRC-WHATWG-FETCH', 'SRC-MDN'],
  },
];
