import type { ConceptLesson } from '../../types/schema';

export const CH08B_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-08-03',
    chapterId: 'CH08',
    order: 3,
    title: 'Event Loop Starvation, Microtask Loops & `queueMicrotask`',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'ECMA-262'],
    prerequisites: ['LES-08-01'],
    openingProblem: {
      scenario: 'A recursive function schedules its next step via `Promise.resolve().then(step)` instead of `setTimeout(step, 0)`. The browser tab stops responding to clicks and rendering.',
      question: 'Why did yielding with `Promise.resolve().then()` starve rendering while a task-based yield could allow it?',
      reveal: 'A microtask checkpoint drains pending microtasks, including newly queued ones. Continuously queuing promise microtasks can starve rendering and user interaction; yielding through a task source such as `setTimeout`, or `scheduler.yield()` where supported, gives the browser an opportunity to render and process input.',
    },
    whatItIs: 'ECMAScript and WHATWG HTML define tasks, microtasks, microtask checkpoints, and rendering opportunities. A useful practical model is: run synchronous work, drain applicable microtasks, then allow a rendering opportunity before later tasks. Different task sources and browser scheduling mean `requestAnimationFrame` and timers do not promise exact paint timing.',
    whyItExists: 'Knowing microtask priority explains tricky output ordering puzzles AND shows how to break heavy computation across tasks so UI stays responsive under 200ms INP.',
    internals: 'Spec terminology: ECMA-262 calls microtasks **Jobs** in the *PromiseJobs* queue; WHATWG HTML defines **Task Queues**, the **Microtask Checkpoint**, and the **Rendering Opportunity**.',
    examples: [
      {
        id: 'EX-L08-03-A',
        label: 'Exact Sync → Microtask → Macrotask Order',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const order = [];
order.push('1-sync');
setTimeout(() => order.push('4-timer'), 0);
Promise.resolve().then(() => order.push('3-microtask'));
queueMicrotask(() => order.push('3b-microtask'));
order.push('2-sync');
setTimeout(() => console.log(order.join(' -> ')), 10);`,
        expectedOutput: '1-sync -> 2-sync -> 3-microtask -> 3b-microtask -> 4-timer',
        caption: 'All synchronous code finishes first; the queued promise and `queueMicrotask` callbacks run before the timer callback in this example!',
        annotations: [
          { line: 3, note: 'The timer callback waits until the current stack and applicable microtasks finish; 0ms is not a guarantee of immediate execution.' },
          { line: 5, note: '`queueMicrotask()` schedules a microtask directly; ordering depends on when it is queued relative to other work.' },
        ],
      },
      {
        id: 'EX-L08-03-B',
        label: 'Yielding Long Work Cleanly Between Macrotasks',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function runChunked(items, step, done) {
  let i = 0;
  function next() {
    const end = Math.min(i + 2, items.length);
    while (i < end) step(items[i++]);
    if (i < items.length) setTimeout(next, 0);
    else done();
  }
  next();
}
const seen = [];
runChunked([1, 2, 3, 4], (x) => seen.push(x), () => console.log(seen.join(',')));`,
        expectedOutput: '1,2,3,4',
        caption: 'Yielding via `setTimeout(next, 0)` (or `scheduler.yield()` where supported) creates an opportunity for rendering and input between chunks; it does not guarantee a precise delay.',
        annotations: [
          { line: 6, note: 'Queues the next slice as a task rather than recursively creating promise microtasks.' },
        ],
      },
    ],
    whenToUse: ['Use `queueMicrotask` for small continuation batches where appropriate; use a task-based yield or `scheduler.yield()` where supported when long work should allow rendering and input.'],
    whenNotToUse: ['Do not use an endless chain of microtasks as a "yield to UI" mechanism.'],
    alternatives: [{ name: 'Web Worker', tradeoffs: 'Can move CPU-heavy work off the main thread; communication and worker lifecycle still need handling.' }],
    commonMistakes: ['Assuming `setTimeout(fn, 0)` runs in exactly 0ms; browser/Node scheduling, clamping, and task sources affect timing.'],
    edgeCases: ['In Node.js, `process.nextTick()` has a separate queue and drains at different checkpoints from Promise microtasks; prefer portable browser APIs when targeting browsers.'],
    realWorldUse: 'Keeping autocomplete, video players, and dashboards responsive by avoiding long main-thread work.',
    revisionSummary: ['Run synchronous work, then applicable microtasks, then allow a rendering opportunity before later tasks.', 'Recursively queued microtasks can starve rendering and input.', 'Use task-based yields, `scheduler.yield()` where supported, or workers to avoid blocking the main thread.'],
    linkedQuestionIds: [],
    sources: ['SRC-WHATWG-HTML', 'SRC-ECMA262'],
  },
  {
    id: 'LES-08-04',
    chapterId: 'CH08',
    order: 4,
    title: 'Promise Combinators: `all`, `allSettled`, `race` & `any`',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-08-02'],
    openingProblem: {
      scenario: 'A dashboard fetches Profile, Notifications, and Weather via `Promise.all()`. When the Weather widget goes down (503), the entire dashboard crashes and hides Profile and Notifications too!',
      question: 'Which combinator lets partial dashboard widgets render cleanly when one non-critical API fails?',
      reveal: '**`Promise.allSettled()`** waits for every Promise to finish and returns `{ status: "fulfilled", value }` or `{ status: "rejected", reason }` — never throwing away healthy responses!',
    },
    whatItIs: 'The four static Promise combinators express distinct concurrency policies: **`all`** (fail-fast: ALL must succeed), **`allSettled`** (resilient: collect every outcome), **`race`** (first settlement wins — fulfill OR reject), and **`any`** (first fulfillment wins; rejects `AggregateError` only if ALL reject).',
    whyItExists: 'Picking the wrong combinator causes either fragile all-or-nothing outages or slow hanging UIs.',
    internals: 'Note combinators do NOT automatically cancel losing/sibling `fetch()` calls! Pair `Promise.race` timeouts with an `AbortController` so orphaned network requests stop wasting bandwidth and server compute.',
    examples: [
      {
        id: 'EX-L08-04-A',
        label: 'Side-by-Side Comparison of allSettled vs any',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const reqs = () => [
  Promise.reject(new Error('weather-down')),
  Promise.resolve('profile-ok'),
];
Promise.allSettled(reqs()).then((r) => console.log('allSettled:', r.map((x) => x.status)));
Promise.any(reqs()).then((v) => console.log('any:', v));`,
        expectedOutput: "allSettled: [ 'rejected', 'fulfilled' ]\nany: profile-ok",
        caption: '`allSettled` preserves every outcome; `any` skips failures and picks the fastest healthy response.',
        annotations: [
          { line: 5, note: 'Filter `status === "fulfilled"` to paint healthy widgets and show retry UI only on failed ones.' },
          { line: 6, note: 'Calling `reqs()` freshly avoids reusing already-settled Promises unnecessarily.' },
        ],
      },
      {
        id: 'EX-L08-04-B',
        label: 'Avoiding Unhandled Rejection With Promise.all',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `async function safeBatch(list) {
  try {
    return await Promise.all(list);
  } catch (err) {
    return { failed: err.message };
  }
}
safeBatch([Promise.resolve(1), Promise.reject(new Error('boom'))]).then((x) => console.log(x.failed));`,
        expectedOutput: 'boom',
        caption: 'Handle the combinator’s rejection with `try`/`catch` or `.catch()`. Combinators attach handlers to their input promises, but sibling side effects continue after an early failure.',
        annotations: [
          { line: 3, note: 'Fail-fast: returns immediately on `"boom"` without waiting for slower unresolved Promises.' },
        ],
      },
    ],
    whenToUse: ['`all` when all pieces are required (checkout prerequisites); `allSettled` for independent dashboard panels; `race` for timeout deadlines; `any` for redundant mirror fallbacks.'],
    whenNotToUse: ['Avoid sequential `await` loops for independent requests unless deliberate ordering or backpressure requires them.'],
    alternatives: [{ name: 'Concurrency-limited queue (`p-limit` pattern)', tradeoffs: 'Caps in-flight requests—for example, to 4 while processing 500 items—to help avoid overwhelming your own API.' }],
    commonMistakes: ['Passing non-atomic independent side effects into `Promise.all` expecting failed siblings to roll back automatically (they keep running!).'],
    edgeCases: ['`Promise.all([])` resolves immediately to `[]`; `Promise.race([])` stays **pending forever**; `Promise.any([])` rejects immediately with `AggregateError`.'],
    realWorldUse: 'Parallel startup fetches, multi-widget dashboards (ST-18), and resilient retry/timeout patterns.',
    revisionSummary: ['`all` = fail-fast; `allSettled` = collect input outcomes; `race` = first settle; `any` = first fulfill.', 'Pair timeouts with `AbortController` to actually stop wasted requests.', 'Limit concurrency on huge batches instead of `Promise.all` on 1,000 URLs.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-MDN'],
  },
  {
    id: 'LES-08-05',
    chapterId: 'CH08',
    order: 5,
    title: 'Parallel `await`, Waterfalls & Composable `AbortSignal`s',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'ECMA-262'],
    prerequisites: ['LES-08-04'],
    openingProblem: {
      scenario: 'A profile page takes 900ms to load because three independent 300ms API calls sit on consecutive lines: `await getUser(); await getOrders(); await getAlerts();`.',
      question: 'How do you cut total load time from 900ms down to ~300ms without changing a single backend endpoint?',
      reveal: 'Start all three Promises **first**, then `await Promise.all([p1, p2, p3])` so independent operations can overlap instead of waiting for each response before starting the next. Actual concurrency still depends on browser connection limits, HTTP versions, and server scheduling.',
    },
    whatItIs: '**Request waterfalls** happen when independent async tasks accidentally execute one-after-another instead of overlapping. Modern **`AbortSignal.timeout(ms)`** and **`AbortSignal.any([userSignal, timeoutSignal])`** compose cancellation cleanly across user clicks AND network deadlines without manual `setTimeout` cleanup bugs.',
    whyItExists: 'Fixing accidental `await` waterfalls is often the single highest-impact performance win in real frontend applications.',
    internals: '`await expr` suspends the enclosing `async` function, not the entire thread. Calling `fetch(...)` starts the request; delaying `await p` lets independent operations overlap, although browser connection limits and server scheduling still apply.',
    examples: [
      {
        id: 'EX-L08-05-A',
        label: 'Waterfall Fix: Start Promises Together, Then Await',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const fakeFetch = (label) => Promise.resolve(label);
async function loadDashboard() {
  const userP = fakeFetch('user');
  const prefsP = fakeFetch('prefs');
  const [user, prefs] = await Promise.all([userP, prefsP]);
  return \`\${user}+\${prefs}\`;
}
loadDashboard().then(console.log);`,
        expectedOutput: 'user+prefs',
        caption: 'Starting `userP` and `prefsP` before `await` overlaps both round-trips immediately.',
        annotations: [
          { line: 3, note: 'Both requests start in parallel before suspending at line 5.' },
          { line: 5, note: 'Destructures ordered results matching input Promise order — NOT completion order!' },
        ],
      },
      {
        id: 'EX-L08-05-B',
        label: 'Composing User Abort + Deadline Timeout',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const userAc = new AbortController();
const combined = AbortSignal.any([userAc.signal, AbortSignal.timeout(5000)]);
console.log('aborted initially:', combined.aborted);
userAc.abort(new Error('user-cancelled'));
console.log('after cancel:', combined.aborted, combined.reason.message);`,
        expectedOutput: 'aborted initially: false\nafter cancel: true user-cancelled',
        caption: '`AbortSignal.any()` fires whichever signal triggers first — manual Stop button OR 5s timeout — with zero timer leaks!',
        annotations: [
          { line: 2, note: 'Check browser baseline compatibility (Node 20+, modern evergreen browsers) before omitting fallback.' },
          { line: 4, note: 'Passing a custom reason clarifies why the request stopped in logs.' },
        ],
      },
    ],
    whenToUse: ['Always check whether consecutive `await` lines actually depend on each other; combine user + timeout abort signals cleanly.'],
    whenNotToUse: ['Keep `await` sequential ONLY when call B genuinely needs an output ID returned by call A (`token`, `userId`).'],
    alternatives: [{ name: 'Manual `setTimeout` + `clearTimeout` in `finally`', tradeoffs: 'Slightly more verbose fallback when supporting older environments lacking `AbortSignal.any`.' }],
    commonMistakes: ['Putting `await fetch(...)` directly inside a `for...of` loop accidentally serializing 20 independent calls.'],
    edgeCases: ['When promises are created before aggregation, attach rejection handlers immediately. Delaying `Promise.all` while awaiting another promise can leave a sibling rejection unhandled; `Promise.all` itself handles its input rejections.'],
    realWorldUse: 'AI Chat Stop button + timeout (ST-17), instant search autocomplete (ST-02), and flash-sale holds (ST-12).',
    revisionSummary: ['Start independent Promises before awaiting to erase waterfalls.', 'Results from `Promise.all` preserve input order, not finish order.', 'Combine `userAc.signal` + `AbortSignal.timeout()` via `AbortSignal.any()`.'],
    linkedQuestionIds: [],
    sources: ['SRC-WHATWG-FETCH', 'SRC-ECMA262', 'SRC-MDN'],
  },
];
