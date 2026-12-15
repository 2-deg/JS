import type { ProjectGuide } from '../types/schema';

export const PROJECT_GUIDES: Record<string, ProjectGuide> = {
  P01: {
    projectId: 'P01',
    relatedLessons: ['LES-01-01', 'LES-09-01', 'LES-09-04'],
    debuggingClinic: [
      { symptom: 'Pressing Escape does not close the mobile drawer.', cause: 'Missing keydown listener or listener attached only to the toggle button.', fix: 'Attach Escape listener while open via AbortController and restore focus to the toggle button.' },
      { symptom: 'Screen reader still announces hidden menu links.', cause: 'Menu hidden with opacity: 0 instead of hidden/inert.', fix: 'Use the `hidden` attribute or `inert` alongside CSS transition.' },
    ],
    testingPlan: ['Tab through every link forward and backward at 390px and 1280px.', 'Press Escape when open and assert `document.activeElement === menuBtn`.', 'Verify zero horizontal overflow at 320px width.'],
    completionRubric: ['Keyboard-operable with visible focus rings', 'Zero aria-expanded desync on resize', 'Semantic `<nav>` and `<button>` elements only'],
  },
  P02: {
    projectId: 'P02',
    relatedLessons: ['LES-02-04', 'LES-03-02', 'LES-09-03'],
    debuggingClinic: [
      { symptom: 'Form flashes error messages before the user types anything.', cause: 'Running validation on initial render instead of blur/submit.', fix: 'Track touched fields in a `Set<string>` and reveal errors only after blur or Next click.' },
      { symptom: 'Step 1 answers vanish when clicking Back from Step 2.', cause: 'Storing step inputs solely in unmounted DOM elements.', fix: 'Persist normalized draft state inside a single JS state object across steps.' },
    ],
    testingPlan: ['Submit Step 1 empty and verify focus lands on the first invalid field.', 'Navigate Next → Back → Next and verify values persist intact.', 'Verify `aria-describedby` links every error message to its `<input>`.'],
    completionRubric: ['Pure validator functions decoupled from DOM', 'Live `aria-live="polite"` error announcements', 'Native constraint attrs mirrored clearly in JS'],
  },
  P03: {
    projectId: 'P03',
    relatedLessons: ['LES-04-02', 'LES-05-03', 'LES-06-02'],
    debuggingClinic: [
      { symptom: 'Cart total prints `$0.30000000000000004`.', cause: 'Adding decimal IEEE-754 floats instead of integer minor units.', fix: 'Store unit prices in integer cents/paise and divide by 100 solely for Intl.NumberFormat.' },
      { symptom: 'Entering quantity `-2` grants a free refund credit.', cause: 'Missing positive integer guard on quantity input.', fix: 'Validate `Number.isInteger(q) && q >= 1 && q <= 20` inside the reducer.' },
    ],
    testingPlan: ['Unit-test 0.10 + 0.20 = 30 cents exact.', 'Verify expired and minimum-spend coupons reject cleanly with reason.', 'Test double-applying the same promo code is idempotent.'],
    completionRubric: ['100% integer minor-unit arithmetic', 'Pure immutable cart reducer with unit tests', 'Clear server-recalculation warning note'],
  },
  P04: {
    projectId: 'P04',
    relatedLessons: ['LES-08-05', 'LES-10-02', 'LES-13-03'],
    debuggingClinic: [
      { symptom: 'Fast typing `"re"` then `"react"` renders `"re"` results last.', cause: 'Un-aborted stale fetch response overwrites fresh UI state.', fix: 'Pass `AbortController.signal` per query and verify `requestId === latestId` before rendering.' },
      { symptom: 'Autocomplete fires an HTTP request on every single keystroke.', cause: 'Missing debounce timer clearing previous scheduled search.', fix: 'Wrap input handler in a 220ms debounce with immediate abort on clear.' },
    ],
    testingPlan: ['Use fake timers in Vitest to confirm 5 rapid keys trigger strictly 1 search.', 'Simulate slow req #1 resolving after fast req #2 and assert req #2 wins.', 'Test empty/whitespace queries clear suggestions without fetching.'],
    completionRubric: ['Zero stale-response races under out-of-order latency', 'Deterministic unit tests using fake timers + injected clock', 'Keyboard ArrowUp/Down/Enter/Escape combobox support'],
  },
  P05: {
    projectId: 'P05',
    relatedLessons: ['LES-05-03', 'LES-06-01', 'LES-09-02', 'LES-15-03'],
    debuggingClinic: [
      { symptom: 'Clicking the SVG trash icon inside a task row does nothing.', cause: 'Checking `e.target.matches("[data-del]")` instead of `closest()`.', fix: 'Use `e.target.closest("[data-del]")` inside one delegated container listener.' },
      { symptom: 'Undo stack mutates past snapshots accidentally.', cause: 'Pushing direct references to mutable arrays onto history.', fix: 'Clone snapshots immutably (or store inverse command records) and cap stack length at 50.' },
    ],
    testingPlan: ['Add 5 tasks, delete #3, Undo, Redo, and assert exact array order.', 'Verify 1 delegated listener handles 500 task rows cleanly.', 'Verify Undo stack caps strictly at 50 entries.'],
    completionRubric: ['Single delegated event handler on task list', 'Bounded undo/redo history with Ctrl+Z / Ctrl+Shift+Z', 'Safe `textContent` task rendering (XSS-immune)'],
  },
  P06: {
    projectId: 'P06',
    relatedLessons: ['LES-05-03', 'LES-07-03', 'LES-13-02', 'LES-15-02'],
    debuggingClinic: [
      { symptom: 'Category totals scramble when sorting currency strings.', cause: 'Sorting formatted strings (`"$90"` > `"$100"` lexicographically).', fix: 'Sort raw numeric minor-unit amounts first; format via `Intl.NumberFormat` at render only.' },
      { symptom: 'Charts flicker or stretch blurry on Retina displays.', cause: 'Setting CSS canvas size without scaling backing buffer by `devicePixelRatio`.', fix: 'Multiply canvas width/height by `window.devicePixelRatio` and apply `ctx.scale(dpr, dpr)`.' },
    ],
    testingPlan: ['Verify `reduce()` totals match independent sum check for 100 transactions.', 'Test empty-month state renders helpful CTA instead of NaN% bar.', 'Test `Intl.NumberFormat("en-IN")` and `"en-US"` switching cleanly.'],
    completionRubric: ['Derived monthly aggregates (zero duplicated state)', 'HiDPI crisp canvas/SVG chart with text table fallback', 'Safe CSV export guarding formula injection (`=`, `+`, `-`, `@`)'],
  },
  P07: {
    projectId: 'P07',
    relatedLessons: ['LES-08-04', 'LES-10-03', 'LES-11-03'],
    debuggingClinic: [
      { symptom: 'Refreshing `/catalog?page=3&sort=price` resets back to page 1.', cause: 'Keeping filter/page state solely in memory instead of URLSearchParams.', fix: 'Sync page/sort/query straight to URL with `replaceState`/`pushState` and hydrate on boot.' },
      { symptom: 'HTTP 404 still triggers JSON parsing crash.', cause: 'Assuming `fetch()` rejects on non-2xx HTTP responses.', fix: 'Guard `if (!res.ok) throw new HttpError(res.status)` before `res.json()`.' },
    ],
    testingPlan: ['Back/Forward browser buttons restore exact page & filter.', 'Retry button works cleanly after simulated 503 failure.', 'Test empty results page shows clear reset-filters button.'],
    completionRubric: ['Shareable URL-driven pagination & sort', 'Explicit loading, empty, error & retry UI states', 'No duplicate requests for cached pages'],
  },
  P08: {
    projectId: 'P08',
    relatedLessons: ['LES-11-04', 'LES-11-05', 'LES-14-02'],
    debuggingClinic: [
      { symptom: 'Large note attachments throw `QuotaExceededError`.', cause: 'Persisting megabytes of note text inside synchronous `localStorage`.', fix: 'Use asynchronous `IndexedDB` with clean quota fallback UI and JSON export.' },
      { symptom: 'Markdown note preview executes `<img onerror=alert(1)>`.', cause: 'Passing untrusted note text directly to `innerHTML`.', fix: 'Render strictly via safe DOM element builders (`document.createElement` + `textContent`) and URL allowlist.' },
    ],
    testingPlan: ['Reload page offline and assert saved notes remain readable and editable.', 'Import a tampered JSON note containing `<script>` and assert literal text only.', 'Verify quota error handling shows recoverable banner without data loss.'],
    completionRubric: ['Zero raw `innerHTML` across markdown preview', 'Offline-capable IndexedDB persistence + JSON export/import', 'Schema validation rejecting malformed imports cleanly'],
  },
  P09: {
    projectId: 'P09',
    relatedLessons: ['LES-15-04', 'LES-16-02', 'LES-17-01', 'LES-18-03'],
    debuggingClinic: [
      { symptom: 'Bundle bloat pushes initial route over 150 kB gzip.', cause: 'Importing every view, search index, and chart library eagerly in `main.ts`.', fix: 'Code-split heavy panels behind dynamic `import()` routes.' },
      { symptom: 'New Service Worker deployment leaves tabs serving stale JS.', cause: 'Missing `no-cache` header on `sw.js`/`index.html` or unhashed filenames.', fix: 'Keep content hashes on `/assets/*` and revalidate `index.html` + `sw.js`.' },
    ],
    testingPlan: ['Run `tsc --noEmit`, unit tests, and production build + prerender audit.', 'Verify keyboard navigation, offline shell reload, and strict CSP meta.', 'Verify local export/import round-trips 100% of hub data intact.'],
    completionRubric: ['Clean modular architecture with strict trust/safety notes', 'Offline-first PWA shell with deterministic cache busting', 'Documented architecture review matching Trace’s 6-point checklist'],
  },
  P10: {
    projectId: 'P10',
    relatedLessons: ['LES-02-02', 'LES-04-02', 'LES-09-01'],
    debuggingClinic: [
      { symptom: 'Incrementing after Undo still keeps stale Redo items.', cause: 'Appending a new value without clearing the redo future stack.', fix: 'Truncate `redo = []` whenever a brand-new user mutation occurs.' },
      { symptom: 'Rapid clicks print NaN when step input is blank.', cause: 'Calling `Number("")` or unvalidated `parseInt`.', fix: 'Guard `Number.isInteger(step) && step > 0` before dispatch.' },
    ],
    testingPlan: ['Inc +1, +5, Undo, Undo → assert exact value 0.', 'Inc +1, Undo, Inc +2 → assert Redo button becomes disabled.', 'Verify `aria-live="polite"` announces updated count once.'],
    completionRubric: ['Bounded immutable history stack', 'Zero global mutable counter variables', 'Disabled Undo/Redo reflect true stack emptiness'],
  },
  P11: {
    projectId: 'P11',
    relatedLessons: ['LES-02-03', 'LES-03-04', 'LES-14-01'],
    debuggingClinic: [
      { symptom: 'Using `eval(display.value)` opens trivial code execution.', cause: 'Treating expression parsing as JS evaluation.', fix: 'Implement a tiny tokenizer + shunting-yard / recursive-descent parser for `+ - * / ( )` only.' },
      { symptom: 'Dividing `1 / 0` leaves `Infinity` stuck on screen.', cause: 'Missing finite-number check on arithmetic output.', fix: 'Detect `!Number.isFinite(result)` and display friendly "Cannot divide by zero".' },
    ],
    testingPlan: ['Test operator precedence: `2 + 3 * 4 === 14` and `(2 + 3) * 4 === 20`.', 'Verify malicious string `alert(1)` rejects cleanly as syntax error.', 'Verify `0.1 + 0.2` formats cleanly without trailing noise.'],
    completionRubric: ['Zero `eval` / `new Function` anywhere', 'Correct operator precedence + parentheses + negative numbers', 'Full keyboard input (`0-9`, `+ - * /`, `Enter`, `Backspace`, `Escape`)'],
  },
  P12: {
    projectId: 'P12',
    relatedLessons: ['LES-08-03', 'LES-09-04', 'LES-15-03'],
    debuggingClinic: [
      { symptom: 'Countdown drifts 15 seconds behind in a background tab.', cause: 'Decrementing `seconds--` inside `setInterval(..., 1000)` blindly.', fix: 'Compute `remaining = Math.max(0, endAtMs - Date.now())` on every tick!' },
      { symptom: 'Pressing Start twice speeds the clock up 2×.', cause: 'Calling `setInterval` without clearing any existing interval ID.', fix: 'Enforce single active interval timer with explicit Stop/Reset cleanup.' },
    ],
    testingPlan: ['Simulate jumping clock forward 60s and verify timer hits 00:00 immediately.', 'Click Start 5 times fast and verify only 1 timer runs.', 'Test Pause → Resume preserves exact millisecond remainder.'],
    completionRubric: ['Drift-free timestamp delta calculation', 'Single active timer + clean unmount teardown', 'Accessible status announcement at completion only (not every second!)'],
  },
  P13: {
    projectId: 'P13',
    relatedLessons: ['LES-05-01', 'LES-09-03', 'LES-11-04'],
    debuggingClinic: [
      { symptom: 'Saved progress points to the wrong question after reordering.', cause: 'Keying progress by array index `0, 1, 2` instead of stable IDs.', fix: 'Assign immutable string IDs (`Q-001`) and store answers in a `Map`/`Record` keyed by ID.' },
      { symptom: 'Reload loses current quiz score.', cause: 'Delaying persistence until final submit only.', fix: 'Persist answer selection incrementally inside `try/catch` storage wrapper.' },
    ],
    testingPlan: ['Shuffle question order and assert prior saved score matches identical IDs.', 'Verify `localStorage` corrupt JSON resets cleanly without crashing page.', 'Verify radio button labels stay clickable with keyboard arrows.'],
    completionRubric: ['Immutable stable question IDs', 'Resilient corrupt-storage recovery', 'Summary screen breaks down missed topics with review links'],
  },
  P14: {
    projectId: 'P14',
    relatedLessons: ['LES-01-03', 'LES-11-04', 'LES-13-02'],
    debuggingClinic: [
      { symptom: 'Bright white flash occurs for 150ms before dark mode applies.', cause: 'Applying `data-theme` only inside late deferred ES module.', fix: 'Keep default CSS tokens aligned with `prefers-color-scheme` and minimize blocking script or CSP-hashed inline boot.' },
      { symptom: 'Manual theme toggle stops syncing across open browser tabs.', cause: 'Never listening to the `window` `storage` event.', fix: 'Listen to `storage` event for the theme key and reapply `data-theme` cleanly.' },
    ],
    testingPlan: ['Check WCAG AA contrast (≥4.5:1) for text on both light and dark tokens.', 'Toggle System → Dark → Light and verify persistence across reload.', 'Verify `aria-pressed` accurately reflects active theme button.'],
    completionRubric: ['Three explicit states: System / Light / Dark', 'Cross-tab sync via `storage` event', 'CSS custom-property semantic tokens only (no hardcoded hex overrides)'],
  },
  P15: {
    projectId: 'P15',
    relatedLessons: ['LES-05-03', 'LES-09-04', 'LES-11-04', 'LES-15-02'],
    debuggingClinic: [
      { symptom: 'Keyboard-only learners cannot move cards between columns.', cause: 'Implementing HTML5 drag-and-drop only without accessible button controls.', fix: 'Provide explicit `Move ← / Move →` actions (plus roving tabindex) alongside drag-and-drop!' },
      { symptom: 'Reordering drops cards to bottom or duplicates IDs.', cause: 'Inserting card into target column without removing it from source array atomically.', fix: 'Run pure `moveCard(board, cardId, toCol, toIndex)` reducer returning cloned columns.' },
    ],
    testingPlan: ['Move card keyboard-only from To Do → Doing → Done.', 'Reload browser and assert exact column ordering persisted.', 'Unit-test moving nonexistent card ID returns unchanged board safely.'],
    completionRubric: ['100% keyboard-operable alternative to pointer drag', 'Pure atomic move reducer + unit tests', 'Clear column card counts announced politely'],
  },
  P16: {
    projectId: 'P16',
    relatedLessons: ['LES-08-05', 'LES-10-04', 'LES-12-02'],
    debuggingClinic: [
      { symptom: 'App crashes offline or hits rate-limit error immediately.', cause: 'Hardcoding raw live `fetch` calls directly inside view rendering.', fix: 'Create a clean `WeatherAdapter` interface with a default deterministic fixture adapter and optional live adapter.' },
      { symptom: 'API key accidentally leaks inside bundled `dist/assets/*.js`.', cause: 'Using `VITE_WEATHER_SECRET` in frontend code.', fix: 'Proxy authenticated keys strictly on a backend server — never ship secrets in browser JS!' },
    ],
    testingPlan: ['Switch fixture adapter between Sunny, Storm, Rate-Limited (429), and Offline modes.', 'Test C/F unit toggle recomputes display values without re-fetching.', 'Verify stale cache timestamp renders honestly ("Updated 12m ago").'],
    completionRubric: ['Clean adapter seam separating UI from transport', 'Zero API secrets in client source/bundle', 'Graceful stale-data & retry UI'],
  },
  P17: {
    projectId: 'P17',
    relatedLessons: ['LES-05-03', 'LES-11-04', 'LES-14-04'],
    debuggingClinic: [
      { symptom: 'Importing `{ "__proto__": { "admin": true } }` pollutes prototypes.', cause: 'Deep-merging untrusted JSON objects directly with bracket assignment.', fix: 'Use `Map` or reject `__proto__`, `constructor`, and `prototype` keys explicitly!' },
      { symptom: 'Private browsing crashes app on `localStorage.setItem`.', cause: 'Uncaught `SecurityError` or `QuotaExceededError`.', fix: 'Wrap every storage access in `try/catch` returning typed `{ ok, reason }` results.' },
    ],
    testingPlan: ['Feed `{ "__proto__": { "polluted": 1 } }` and assert `({}).polluted === undefined`.', 'Verify byte-size estimator accounts accurately for UTF-16 code units.', 'Test clean fallback when storage is mocked to throw.'],
    completionRubric: ['Zero prototype pollution vectors', 'Accurate UTF-16 byte quota estimation + warning thresholds', 'Clean typed error envelope (never throws uncaught)'],
  },
  P18: {
    projectId: 'P18',
    relatedLessons: ['LES-04-02', 'LES-06-03', 'LES-15-03'],
    debuggingClinic: [
      { symptom: 'Unsubscribing inside a listener skips the next subscriber!', cause: 'Mutating the subscriber array in place while iterating over it.', fix: 'Iterate over a shallow snapshot (`[...listeners]`) or `Set` snapshot during notify.' },
      { symptom: 'Closed UI widgets keep receiving store updates forever.', cause: 'Forgetting to invoke the unsubscribe closure returned by `subscribe()`.', fix: 'Return an idempotent cleanup function and integrate with `AbortSignal` teardown.' },
    ],
    testingPlan: ['Test unsubscribe-during-dispatch executes remaining listeners cleanly.', 'Verify identical state object skips redundant DOM notifications (`Object.is`).', 'Test memory stays flat across 1,000 mount/unmount subscribe cycles.'],
    completionRubric: ['Tiny <40-line zero-dep unidirectional store', 'Snapshot-safe notify + idempotent unsubscribe', 'Optional selector equality short-circuit'],
  },
  P19: {
    projectId: 'P19',
    relatedLessons: ['LES-06-01', 'LES-09-03', 'LES-14-02', 'LES-15-02'],
    debuggingClinic: [
      { symptom: 'Helper accidentally assigns `el.innerHTML` for raw strings.', cause: 'Using unsafe string convenience shortcut.', fix: 'Construct elements exclusively via `document.createElement` + `textContent` + allowlisted attrs.' },
      { symptom: 'User-entered `javascript:alert(1)` link renders clickable.', cause: 'Copying arbitrary `href` strings onto `<a>` nodes blindly.', fix: 'Run `sanitizeUrl()` checking `new URL()` protocol allowlist (`https:`, `http:`, `/`).' },
    ],
    testingPlan: ['Render `<img src=x onerror=alert(1)>` as prop text and verify zero `<script>`/`<img>` created.', 'Verify `javascript:` href is stripped to safe fallback or disabled text.', 'Test `DocumentFragment` mounts 100 list rows in one append.'],
    completionRubric: ['Zero `innerHTML`, `outerHTML`, `insertAdjacentHTML`, or `eval`', 'Protocol-allowlisted URLs', 'Matches Trace’s own `h()` security guarantees'],
  },
  P20: {
    projectId: 'P20',
    relatedLessons: ['LES-03-01', 'LES-04-01', 'LES-08-03', 'LES-13-02'],
    debuggingClinic: [
      { symptom: 'Simulator runs `setTimeout` callbacks before microtasks.', cause: 'Treating all async callbacks as one unified FIFO queue.', fix: 'Model distinct Call Stack, Microtask Queue (drain 100%!), Task Queue, and Render step.' },
      { symptom: 'Recursive microtask scenario freezes the simulator tab itself.', cause: 'Executing unbounded real Promises instead of a deterministic virtual step model.', fix: 'Simulate queue items as plain data objects stepped strictly on user button click!' },
    ],
    testingPlan: ['Verify `sync -> Promise.then -> setTimeout(0)` trace order matches Node v22.', 'Test nested microtask enqueued inside microtask runs before Task 1.', 'Verify Step Back restores exact previous queue snapshot.'],
    completionRubric: ['Pure deterministic virtual event-loop engine', 'Step Forward / Step Back / Reset controls', 'Clear epistemic note noting real host render timing varies'],
  },
  P21: {
    projectId: 'P21',
    relatedLessons: ['LES-07-05', 'LES-12-04', 'LES-13-02', 'LES-14-02', 'LES-16-04', 'LES-18-02'],
    debuggingClinic: [
      { symptom: 'Deep link `/docs/routing` returns HTTP 404 on static refresh.', cause: 'SPA relies on History API without prerendered shells or rewrite fallback.', fix: 'Prerender static route HTML shells at build time or configure host SPA fallback.' },
      { symptom: 'One route throws and whitescreens the whole app.', cause: 'No route-level error boundary around lazy `import()` loaders.', fix: 'Wrap async route rendering in `try/catch` with clean recovery link + error code.' },
    ],
    testingPlan: ['Verify `tsc --noEmit`, validator sink scan, Vite build, and Vitest smoke pass.', 'Verify lazy route chunks split cleanly keeping initial shell <40 kB gzip.', 'Verify direct navigation + refresh on every route renders cleanly.'],
    completionRubric: ['Clean modular folder separation (`data/`, `components/`, `pages/`, `utils/`)', 'Strict TypeScript + CSP-safe DOM + automated CI check', 'Complete README documenting build, architecture & rollback'],
  },
};
