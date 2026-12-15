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
      scenario: 'A recursive function schedules its next step via `Promise.resolve().then(step)` instead of `setTimeout(step, 0)`. The browser tab freezes completely — zero clicks, zero paints, even the Stop button stops responding!',
      question: 'Why did yielding with `Promise.resolve().then()` freeze the page while `setTimeout(step, 0)` kept clicks working?',
      reveal: 'Because the engine drains the **entire Microtask queue** (including newly queued microtasks!) BEFORE rendering a single pixel or handling the next user click macrotask! Infinite microtasks starve the Event Loop forever.',
    },
    whatItIs: 'Each Event Loop turn executes **one Task (macrotask)** (script, click handler, `setTimeout`), then drains **100% of pending Microtasks** (Promise `.then`/`catch`/`finally`, `await` continuations, `queueMicrotask`, `MutationObserver`), then (when ready) runs `requestAnimationFrame` + Layout/Paint.',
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
        caption: 'All synchronous code finishes first, then BOTH microtasks drain FIFO before the 0ms `setTimeout` runs!',
        annotations: [
          { line: 3, note: 'Macrotask queued even at 0ms waits until Call Stack + ALL microtasks finish.' },
          { line: 5, note: '`queueMicrotask()` schedules a microtask directly without allocating a dummy Promise!' },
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
        caption: 'Yielding via `setTimeout(next, 0)` (or `scheduler.yield()` where supported) lets paints & clicks slip cleanly between chunks.',
        annotations: [
          { line: 6, note: 'Schedules the next slice as a macrotask — NEVER a microtask!' },
        ],
      },
    ],
    whenToUse: ['`queueMicrotask` to batch synchronous changes before paint; `setTimeout` / `scheduler.yield()` to yield back to user input.'],
    whenNotToUse: ['Never use recursive microtasks as a "yield to UI" mechanism!'],
    alternatives: [{ name: 'Web Worker', tradeoffs: 'Moves heavy CPU work onto a true parallel OS thread with zero main-thread slicing needed.' }],
    commonMistakes: ['Assuming `setTimeout(fn, 0)` runs in exactly 0ms (browsers clamp nested timers ≥4ms and always wait for sync + microtasks!).'],
    edgeCases: ['In Node.js, `process.nextTick()` drains even before Promise microtasks (Node-specific quirk — prefer `queueMicrotask` for portable code).'],
    realWorldUse: 'Keeping autocomplete, video players (ST-01), and dashboards (ST-18) responsive under 200ms INP.',
    revisionSummary: ['Sync → ALL Microtasks (FIFO) → Paint / Next Macrotask.', 'Recursive microtasks starve painting and clicks completely.', 'Use `setTimeout(0)` / `scheduler.yield()` / Web Workers to keep UI responsive.'],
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
        caption: 'Remember to always `await` or attach `.catch()` to every combinator so Node/browsers never log unhandled rejection crashes!',
        annotations: [
          { line: 3, note: 'Fail-fast: returns immediately on `"boom"` without waiting for slower unresolved Promises.' },
        ],
      },
    ],
    whenToUse: ['`all` when all pieces are required (checkout prerequisites); `allSettled` for independent dashboard panels; `race` for timeout deadlines; `any` for redundant mirror fallbacks.'],
    whenNotToUse: ['Never wrap independent requests inside sequential `await` loops when they can run concurrently with `all`/`allSettled`!'],
    alternatives: [{ name: 'Concurrency-limited queue (`p-limit` pattern)', tradeoffs: 'Caps in-flight requests to e.g. 4 at a time when processing 500 items so you never DDoS your own API.' }],
    commonMistakes: ['Passing non-atomic independent side effects into `Promise.all` expecting failed siblings to roll back automatically (they keep running!).'],
    edgeCases: ['`Promise.all([])` resolves immediately to `[]`; `Promise.race([])` stays **pending forever**; `Promise.any([])` rejects immediately with `AggregateError`.'],
    realWorldUse: 'Parallel startup fetches, multi-widget dashboards (ST-18), and resilient retry/timeout patterns.',
    revisionSummary: ['`all` = fail-fast; `allSettled` = never rejects; `race` = first settle; `any` = first fulfill.', 'Pair timeouts with `AbortController` to actually stop wasted requests.', 'Limit concurrency on huge batches instead of `Promise.all` on 1,000 URLs.'],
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
      reveal: 'Start all three Promises **first** (before awaiting!), then `await Promise.all([p1, p2, p3])` so all three travel over HTTP/2 simultaneously instead of forming a sequential waterfall!',
    },
    whatItIs: '**Request waterfalls** happen when independent async tasks accidentally execute one-after-another instead of overlapping. Modern **`AbortSignal.timeout(ms)`** and **`AbortSignal.any([userSignal, timeoutSignal])`** compose cancellation cleanly across user clicks AND network deadlines without manual `setTimeout` cleanup bugs.',
    whyItExists: 'Fixing accidental `await` waterfalls is often the single highest-impact performance win in real frontend applications.',
    internals: '`await expr` suspends *only* the enclosing `async` function frame immediately. Launching `const p = fetch(...)` begins network I/O right away; delaying `await p` until needed lets multiple sockets run concurrently on the OS.',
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
    edgeCases: ['In `for...of` vs `Promise.all`, catch/attach rejection handlers immediately so early failure in sibling `p2` while awaiting `p1` does not become an unhandled rejection!'],
    realWorldUse: 'AI Chat Stop button + timeout (ST-17), instant search autocomplete (ST-02), and flash-sale holds (ST-12).',
    revisionSummary: ['Start independent Promises before awaiting to erase waterfalls.', 'Results from `Promise.all` preserve input order, not finish order.', 'Combine `userAc.signal` + `AbortSignal.timeout()` via `AbortSignal.any()`.'],
    linkedQuestionIds: [],
    sources: ['SRC-WHATWG-FETCH', 'SRC-ECMA262', 'SRC-MDN'],
  },
];
