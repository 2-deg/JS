// Bespoke option-specific rationales for QB-07..QB-12 (60 MCQs × 4 options = 240 explanations).
export const RATIONALES_PART_2: Record<string, [string, string, string, string]> = {
  // CH07
  'QB-07-M01': [
    'Copying primitive values at import time is CommonJS `require()` behavior—NOT how ES Modules work.',
    'Correct: ESM exports live read-only bindings pointing straight to the exporter’s variable slot, so `b.js` sees updates immediately.',
    'Reading an updated exported `let` throws no error once the exporting module has finished initialization.',
    'Initialized live bindings never reset to `undefined` simply because the exporting module reassigned them.',
  ],
  'QB-07-M02': [
    'File byte length has no bearing on whether unused exports can be proven unreachable at build time.',
    'Correct: static `import`/`export` syntax lets bundlers map the exact dependency graph before executing any code.',
    'CommonJS modules export functions, objects, and values freely—the hurdle is dynamic runtime `require()` calls.',
    'Both ES Modules and CommonJS are UTF-8 JavaScript text files, not binary formats.',
  ],
  'QB-07-M03': [
    'Synchronous loading on the browser main thread would freeze rendering; dynamic `import()` is strictly asynchronous.',
    'Correct: `import("./chart.js")` returns a Promise resolving to the module namespace object, enabling lazy code splitting.',
    'Dynamic `import()` never returns the raw JS source file as a string.',
    'It returns a standard Promise; `AbortController` is a separate cancellation Web API.',
  ],
  'QB-07-M04': [
    'Custom `{ item, finished }` property names are not recognized by `for...of` or spread syntax.',
    'Correct: the Iteration Protocol strictly expects `{ value, done }` objects returned from `.next()`.',
    'Tuple arrays `[value, index]` match `entries()` values, not the iterator protocol result wrapper.',
    'Returning a raw value loses the explicit `done` flag needed when an iterable legitimately yields `null` or `undefined`.',
  ],
  'QB-07-M05': [
    'Calling `gen()` does NOT execute the body up to the first yield—it returns a suspended Generator object first.',
    'Correct: calling a generator returns a paused Generator iterator; the body starts only on the first `.next()` call.',
    'Async generators (`async function*`) return Promises from `.next()`, whereas `function*` returns an iterator immediately.',
    'Calling a generator never eagerly collects all yielded values into an array (use `[...gen()]` for that).',
  ],
  'QB-07-M06': [
    'ES2025 Iterator Helpers run on the normal single JS thread, not on a GPU shader.',
    'Correct: lazy evaluation pulls one item at a time through `.filter/.map/.take(5)` with zero giant intermediate arrays.',
    'ES2025 Iterator Helpers obey normal strict/sloppy rules; they do not disable strict mode.',
    'They are implemented directly as built-in ECMAScript iterator methods, not WebAssembly modules.',
  ],
  'QB-07-M07': [
    'Named and default exports share the same runtime performance once bound.',
    'Correct: named exports enforce consistent identifiers across files, improving grepability, refactors, and IDE autocomplete.',
    'Export style does not change emitted HTML markup size.',
    'CSS stylesheets never import JavaScript named or default exports.',
  ],
  'QB-07-M08': [
    'Top-level `await` has been valid standardized ES Module syntax since ES2022.',
    'Correct: an awaiting module stalls evaluation of every parent module waiting on its import graph branch.',
    'Using top-level await keeps the file an ES Module (CommonJS cannot even use top-level await).',
    'ES Modules always stay in strict mode regardless of top-level await.',
  ],
  'QB-07-M09': [
    'Plain `for...of` calls synchronous `[Symbol.iterator]` and fails on AsyncIterables lacking it.',
    'Correct: `for await...of` pulls each async step and awaits the Promise sequentially.',
    'There is no standard `forEachSync()` method on AsyncIterables or streams.',
    'Manually looping `while (stream.next())` never exits because a Promise object is always truthy!',
  ],
  'QB-07-M10': [
    'Property mutation on an exported non-frozen object is allowed even though reassigning the binding itself is blocked.',
    'Correct: `cfg = {}` throws TypeError (read-only live binding), yet `cfg.mode = "prod"` succeeds unless `Object.freeze(cfg)`.',
    'Importers can never reassign an imported ES Module binding (`cfg = {}` always throws TypeError).',
    'It is the exact opposite: reassigning `cfg` throws, while mutating its nested properties succeeds.',
  ],

  // CH08
  'QB-08-M01': [
    'Macrotask (task) queues run strictly ONE task per turn *after* the Microtask Queue drains completely.',
    'Correct: the Event Loop drains the entire Microtask Queue (`Promise.then`, `await`, `queueMicrotask`) before the next task.',
    'requestAnimationFrame runs during the optional rendering opportunity *after* microtasks complete, not before them.',
    'Network socket callbacks enqueue tasks into task queues only once data arrives, behind pending microtasks.',
  ],
  'QB-08-M02': [
    'Promise.all short-circuits and rejects as soon as the very first input promise rejects.',
    'Correct: Promise.allSettled waits for every promise to finish, returning `{ status: "fulfilled" | "rejected", ... }` objects.',
    'Promise.race settles immediately on the single fastest promise (fulfill OR reject), ignoring slower ones.',
    'Promise.any resolves on the FIRST fulfillment and ignores earlier rejections (unless all reject).',
  ],
  'QB-08-M03': [
    'Promise.any never silently resolves to undefined when every candidate fails.',
    'Correct: if every promise passed to `Promise.any` rejects, it rejects with an `AggregateError` holding `.errors`.',
    'It settles promptly as soon as the final remaining promise rejects; it never hangs forever.',
    'Resolving to null would hide total failure; callers receive an `AggregateError` instead.',
  ],
  'QB-08-M04': [
    'Plain `return 42` is wrapped automatically—calling `foo()` never yields raw primitive `42`.',
    'Correct: every `async` function always returns a Promise (fulfilled with `42` here, or rejected if it throws).',
    'Only an async function with no return statement resolves to `undefined` inside its returned Promise.',
    'Generators use `function*` syntax; `async function` returns a Promise, not a generator.',
  ],
  'QB-08-M05': [
    'Infinite microtasks do far worse than slowing CSS slightly—they block paint and input events indefinitely.',
    'Correct: newly queued microtasks run inside the same checkpoint, starving rendering, clicks, and timers completely.',
    'JavaScript microtasks run strictly on the main thread, never automatically migrated onto background CPU cores.',
    'Garbage collectors only reclaim unreachable memory; they never terminate live recursive microtask chains.',
  ],
  'QB-08-M06': [
    '300ms would only hold if all 3 independent fetches started in parallel via `Promise.all([a(), b(), c()])`.',
    'Correct: awaiting one call before invoking the next creates a sequential waterfall totaling ~300 + 300 + 300 = 900ms.',
    'Async awaits never divide network latency below a single round-trip time.',
    'Network I/O always takes real round-trip latency; it never resolves in 0ms.',
  ],
  'QB-08-M07': [
    'Request cancellation belongs to `AbortController`, not `Promise.try()`.',
    'Correct: ES2025 `Promise.try(fn)` runs `fn` synchronously and wraps either a return value, Promise, or thrown error in a Promise.',
    'Promises never parallelize synchronous CPU loops onto multiple threads.',
    'Promise.try invokes `fn` exactly once with zero automatic retry logic.',
  ],
  'QB-08-M08': [
    'Only `.then`/`.catch`/`.finally` reaction handlers run as microtasks—not the `new Promise` executor itself!',
    'Correct: the executor callback runs synchronously during `new Promise(...)` construction before the constructor returns.',
    'Promise executors never defer onto the `setTimeout` macrotask queue.',
    'The executor starts immediately whether or not any caller ever attaches `.then()`.',
  ],
  'QB-08-M09': [
    'Inside `try/catch`, `return await` vs bare `return` produces a crucial error-handling difference!',
    'Correct: returning a bare rejected Promise exits the `try` block before rejection, bypassing the local `catch` completely.',
    'Extra memory is negligible; the behavioral bug is the skipped `catch` block.',
    '`return await work()` is valid ES2017 syntax inside any `async function`.',
  ],
  'QB-08-M10': [
    'It returns an object with named properties—not a positional array tuple `[resolve, reject]`.',
    'Correct: ES2024 `Promise.withResolvers()` returns `{ promise, resolve, reject }` cleanly without outer `let` vars.',
    'AbortController is constructed separately via `new AbortController()` for cancellation signals.',
    'The returned `promise` starts in the pending state so the caller can resolve or reject it later.',
  ],

  // CH09
  'QB-09-M01': [
    'That reverses the actual DOM spec order; events travel down first (capture) before bubbling upward.',
    'Correct: WHATWG DOM dispatches Capture (window → parent), Target (origin element), then Bubble (parent → window).',
    'Capture always runs before Target—never after it.',
    'Standard events execute capture and target phases too, even when listeners mostly listen during bubbling.',
  ],
  'QB-09-M02': [
    'The deepest clicked `<span>` is `event.target`, not `event.currentTarget`.',
    'The `<button>` is an ancestor found via `event.target.closest("button")`, not where the listener was attached.',
    'Correct: `event.currentTarget` always refers to the `<ul>` element to which the executing listener is attached.',
    '`document` receives the event later during bubbling unless stopped; it is not `currentTarget` here.',
  ],
  'QB-09-M03': [
    'click bubbles reliably up through every ancestor element to `window`.',
    'keydown bubbles up the DOM tree (ideal for delegated keyboard shortcuts).',
    'Correct: `focus` and `blur` do NOT bubble—use `focusin`/`focusout` or `{ capture: true }` for delegation.',
    'input events bubble normally across form elements to ancestor listeners.',
  ],
  'QB-09-M04': [
    'innerHTML invokes the HTML parser, turning `<img onerror=...>` strings into live DOM XSS execution!',
    'outerHTML parses HTML just like innerHTML and additionally replaces the target element itself.',
    'Correct: `textContent` writes strictly a plain text node with zero HTML parsing—eliminating DOM XSS.',
    'insertAdjacentHTML parses untrusted HTML strings directly into the DOM tree, creating XSS risk.',
  ],
  'QB-09-M05': [
    'A plain `<div class="modal">` requires manual focus traps, Escape key wiring, inert backgrounds, and ARIA roles.',
    'Correct: native `<dialog>` opened with `.showModal()` provides top-layer stacking, backdrop, Escape close, and focus restoration.',
    'Adding `role="dialog"` announces semantics only—it provides zero native Escape closing or focus management.',
    '<details> implements an inline disclosure/accordion widget, not a modal dialog overlay.',
  ],
  'QB-09-M06': [
    'Passive listeners still receive clicks and touches normally; passive restricts only `preventDefault()`.',
    'Correct: `{ passive: true }` promises the browser you will not call `preventDefault()`, allowing immediate compositor scrolling.',
    'Running only once is controlled by `{ once: true }`, not `{ passive: true }`.',
    'Stopping event bubbling requires `event.stopPropagation()`, unrelated to passive scrolling.',
  ],
  'QB-09-M07': [
    '`list.replaceChildren(...)` replaces the element’s *children*, leaving the `list` element itself intact in the DOM.',
    'Correct: clears existing child nodes and appends new nodes/text cleanly in one XSS-safe operation without innerHTML.',
    'Cloning nodes is performed via `node.cloneNode(true)`, not `replaceChildren()`.',
    'Sorting child order must be done on the JS array before passing nodes into `replaceChildren()`.',
  ],
  'QB-09-M08': [
    'opacity runs directly on the GPU compositor layer without forcing Layout or Paint recalculation.',
    'Correct: alternating style writes and geometry reads (`offsetHeight`) forces synchronous layout recalculation each iteration.',
    'Setting textContent updates text safely without reading geometry inside a write/read loop.',
    'Batching classList toggles without reading computed layout metrics avoids forced synchronous reflow.',
  ],
  'QB-09-M09': [
    'Browsers do not provide a standard `element.removeAllListeners()` DOM method.',
    'Correct: passing one `{ signal: ac.signal }` lets a single `ac.abort()` detach every listener cleanly on unmount.',
    'Setting a local variable `el = null` only drops your variable reference—listeners stay alive if `el` remains in the DOM.',
    'stopPropagation() stops the current event from bubbling; it never removes registered event listeners.',
  ],
  'QB-09-M10': [
    'CSS payload difference is tiny; the decisive gain is built-in accessibility and keyboard semantics.',
    'Correct: native `<button>` gives Tab focus, Enter/Space activation, `disabled`, and screen-reader button role free.',
    'HTML element tag choice has zero effect on `fetch()` network latency.',
    'CORS applies strictly to cross-origin network requests, never to `<button>` vs `<div>`.',
  ],

  // CH10
  'QB-10-M01': [
    'A classic bug! `fetch()` only rejects on network failures, CORS blocks, or aborts—never on HTTP 404/500 responses.',
    'Correct: HTTP 404 resolves cleanly with `res.ok === false` and `res.status === 404`; always check `if (!res.ok)`.',
    'fetch() returns a Promise<Response>, never null when a server replies with an error status.',
    'Browsers perform zero automatic application-level retry loops on 404 responses.',
  ],
  'QB-10-M02': [
    'Servers send `Access-Control-*` headers, yet enforcement happens in the browser—curl/Postman ignore CORS completely.',
    'Correct: the user’s browser enforces CORS to stop malicious sites from reading authenticated cross-origin responses.',
    'DNS resolves hostnames to IP addresses and plays zero role in HTTP CORS headers.',
    'Node.js `fetch()` is a server client outside browser cookie sandboxes and does not enforce browser CORS.',
  ],
  'QB-10-M03': [
    'HTTP response compression uses `Content-Encoding` (gzip/brotli), unrelated to `AbortController`.',
    'Correct: aborting the prior query cancels stale in-flight fetches so slower old replies never overwrite newer UI.',
    'AbortController only cancels requests; it never bypasses browser CORS restrictions.',
    'Response caching uses HTTP `Cache-Control` / Cache API, not AbortSignal.',
  ],
  'QB-10-M04': [
    'Raw concatenation lets `&`, `#`, or `+` break out into new query params or truncate the URL fragment.',
    'Correct: `URLSearchParams` / `encodeURIComponent` percent-encodes reserved characters safely for query strings.',
    'JSON.stringify wraps strings in quotes and escapes JSON syntax—it does not encode `&` or `#` for URLs.',
    'Global `escape()` is deprecated and leaves `+`, `/`, and `@` unencoded, corrupting query parameters.',
  ],
  'QB-10-M05': [
    'Retrying `POST /charge-card` after a lost response can double-charge the customer unless keyed with an idempotency token!',
    'Correct: `GET` is safe and idempotent—retrying after a transient timeout causes zero duplicate side effects.',
    'Retrying `POST /send-email` risks spamming users with duplicate transactional emails.',
    'Non-idempotent write/create endpoints must never auto-retry blindly without server idempotency guarantees.',
  ],
  'QB-10-M06': [
    'An explicit exact origin like `https://app.example` IS the required secure server response value.',
    'Correct: the Fetch spec forbids wildcard `"*"` when `credentials: "include"` is set; echo a vetted exact origin.',
    'Reflecting a validated origin checked against a strict server allowlist is permitted (never reflect blind arbitrary origins!).',
    'Same scheme alone isn’t blocked—wildcard `"*"` with credentials is explicitly prohibited.',
  ],
  'QB-10-M07': [
    'They encode distinct auth states: 401 asks "who are you?" while 403 says "you are known, access denied."',
    'Correct: 401 = unauthenticated (login/token needed); 403 = authenticated yet lacking permission for this resource.',
    'Missing route is HTTP 404 Not Found, not 403 Forbidden.',
    'Server crashes return 5xx errors (e.g., 500 Internal Server Error), not 401.',
  ],
  'QB-10-M08': [
    'AbortSignal.any composes cancellation signals—it does not merge HTTP JSON payloads.',
    'Correct: cancels automatically as soon as EITHER manual user abort OR the 5s timeout signal fires first.',
    'AbortSignal triggers cancellation; retry loops must be authored separately.',
    'Running requests in parallel uses `Promise.all()`, not `AbortSignal.any()`.',
  ],
  'QB-10-M09': [
    'Response bodies are one-shot ReadableStreams—calling `.json()` does not cache the object for a second `.json()` call.',
    'Correct: consuming the stream twice throws `TypeError: body stream already read`; store the parsed result or call `res.clone()`.',
    'Calling `.json()` never re-issues an HTTP network request.',
    'The second read throws TypeError instead of silently returning null.',
  ],
  'QB-10-M10': [
    'Accept describes what response format the client wants back—not the format of the outgoing POST body.',
    'Correct: `Content-Type: application/json` tells the server body parser to decode the request payload as JSON.',
    '`X-JSON: 1` is a fictional non-standard header ignored by HTTP JSON parsers.',
    'Cache-Control directs HTTP caching policy, not request body serialization format.',
  ],

  // CH11
  'QB-11-M01': [
    'Theme preference should persist cleanly across page navigations without cluttering shareable URL hashes.',
    'Correct: tiny non-sensitive string settings fit `localStorage` cleanly (always guarded with `try/catch`).',
    'A SQL database is overkill for a local browser visual preference before authentication.',
    'sessionStorage forgets the user’s theme choice every time they close the tab.',
  ],
  'QB-11-M02': [
    'Any injected XSS script reads `localStorage.getItem(...)` in a single line and exfiltrates the token.',
    'sessionStorage is just as readable to same-origin XSS scripts as `localStorage`.',
    'Correct: `HttpOnly; Secure; SameSite=Lax` cookies cannot be read by JavaScript (`document.cookie` omits them).',
    'IndexedDB is fully accessible to any script running on the origin, including XSS payloads.',
  ],
  'QB-11-M03': [
    'Persisting indefinitely across browser restarts describes `localStorage`, not `sessionStorage`.',
    'Correct: `sessionStorage` survives reloads within one tab/origin and clears automatically when that tab closes.',
    'Web Storage has no fixed 5-minute TTL expiration timer.',
    'sessionStorage stays strictly local to a single tab on one device—zero cross-device syncing.',
  ],
  'QB-11-M04': [
    'Matching hostname alone is insufficient—browsers compare the full `(scheme, host, port)` tuple.',
    'Correct: `https://` and `http://` are separate origins with completely isolated storage partitions.',
    'Storage isolation applies to localStorage, sessionStorage, IndexedDB, and Cache API alike—not just cookies.',
    'Origin isolation is enforced uniformly across all browsers per the HTML/URL standards, not only Safari.',
  ],
  'QB-11-M05': [
    'Synchronous disk reads block the single main thread, making large `localStorage` reads *slower* for interactivity.',
    'Correct: IndexedDB is asynchronous, stores structured records/Blobs, supports indexes, and keeps typing/scrolling fluid.',
    'Neither localStorage nor IndexedDB automatically encrypts stored data at the app layer.',
    'IndexedDB is a separate structured client database—it does not store entries in HTTP cookies.',
  ],
  'QB-11-M06': [
    'localStorage silently stringifies values via `toString()`, losing numbers, booleans, and object structure.',
    'Correct: Web Storage stores strings exclusively; deserialize structured values with `JSON.parse` inside `try/catch`.',
    'Binary Blobs belong in IndexedDB or Cache API; localStorage returns strings only.',
    'localStorage is synchronous and returns `string | null` directly—never a Promise.',
  ],
  'QB-11-M07': [
    '`change` fires on form controls (`<input>`, `<select>`), not cross-tab localStorage updates.',
    'Correct: the window `storage` event notifies all *other* same-origin open tabs when localStorage mutates.',
    'There is no standard window `sync` event for localStorage changes.',
    'There is no standard window `update` event dispatched by Web Storage.',
  ],
  'QB-11-M08': [
    'Browser profiles do not guarantee permanent cloud backup of origin storage (and private modes wipe on close).',
    'Correct: OS disk pressure, user clears, or browser eviction policies can purge client storage unless synced remotely.',
    'Eviction can clear localStorage, IndexedDB, and Cache API as well—not only cookies.',
    'Browsers specify no 10-year durability guarantee for origin storage.',
  ],
  'QB-11-M09': [
    'Adding a version number adds a few bytes rather than shrinking JSON backups.',
    'Correct: explicit schema versioning enables safe `v1 → v2` migrations and clean rejection of unknown formats.',
    'Schema fields inside local JSON files have zero effect on HTTP CORS headers.',
    'MDN documents best practices; schema versioning is an engineering choice, not a browser spec requirement.',
  ],
  'QB-11-M10': [
    'DOM XSS injects script inside the same origin; SameSite cookies cannot stop same-origin script execution.',
    'Correct: `SameSite=Lax` stops browsers from attaching cookies to cross-site POST form/fetch requests (CSRF defense).',
    'Clickjacking is mitigated via CSP `frame-ancestors` / `X-Frame-Options`, not cookie SameSite flags.',
    'SQL injection is a backend database parameterization concern unrelated to browser cookie attributes.',
  ],

  // CH12
  'QB-12-M01': [
    'Live production APIs make unit tests slow, flaky, and unsafe to run in parallel offline CI.',
    'Correct: unit tests isolate a single pure contract with deterministic inputs and zero network or sleep delays.',
    'Coupling tests to private helper line numbers breaks harmless refactors without catching real bugs.',
    'Fast unit suites run thousands of assertions per second; 30 seconds signals an integration/E2E test.',
  ],
  'QB-12-M02': [
    '"Always Assert Async" is not an industry test-structure acronym.',
    'Correct: Arrange sets up inputs/fixtures, Act invokes the behavior, Assert verifies the exact outcome.',
    '"Abort, Await, Apply" describes unrelated APIs, not the AAA unit-test pattern.',
    '"Analyze, Audit, Archive" refers to governance steps rather than structuring a unit test.',
  ],
  'QB-12-M03': [
    'Spying on helper call counts adds negligible runtime cost; the real problem is brittleness on refactor.',
    'Correct: over-specifying private internals causes false test failures whenever code is cleanly reorganized.',
    'Memory impact of call spies is minimal; test maintainability is the real concern.',
    'Vitest supports spies when verifying true external boundary contracts (like `fetchImpl` or email sender).',
  ],
  'QB-12-M04': [
    'Real sleeps slow suites dramatically and flake randomly whenever CI CPU spikes.',
    'Correct: fake timers advance virtual clocks deterministically in 0ms—just remember to restore real timers afterward.',
    'Busy-looping burns CPU without reliably triggering queued `setTimeout` callbacks on the Event Loop.',
    'Skipping debounce tests leaves timer leaks and stale-callback bugs undetected.',
  ],
  'QB-12-M05': [
    'Pure JS array, object, and state logic executes faithfully inside Node.js + `jsdom`.',
    'Correct: `jsdom` omits a real layout/paint/font engine, so it cannot verify CSS geometry, contrast, or scroll feel.',
    '`jsdom` implements the Web Storage `localStorage` API shape for unit testing.',
    'DOM `textContent` escaping vs element creation works reliably in `jsdom` security tests.',
  ],
  'QB-12-M06': [
    'Comments document intent yet never alert anyone if a future commit reintroduces the bug.',
    'Correct: a failing-before / passing-after regression test locks the fix in permanently.',
    'Temporary console logs add noise and provide zero automated CI protection.',
    'Adding extra CSS does not guard JavaScript logic defects against regression.',
  ],
  'QB-12-M07': [
    'Benign text like `"Hello"` exercises the happy path while leaving XSS escaping completely untested.',
    'Correct: asserting zero injected `<img>` elements exist for `<img src=x onerror=alert(1)>` verifies sink safety directly.',
    'Bundle size checks monitor performance, not whether HTML sinks sanitize untrusted strings.',
    'HTTP 200 proves the file loaded, saying nothing about DOM XSS safety.',
  ],
  'QB-12-M08': [
    'Hardcoding production URLs ties tests to external network uptime and prevents mocking 500/Abort scenarios.',
    'Correct: injecting `fetchImpl = fetch` keeps unit tests clean, offline, parallel-safe, and free of global monkey-patching.',
    'eval() introduces severe security risks and is strictly prohibited—unrelated to dependency injection.',
    'Skipping HTTP 404/500/timeout tests leaves the trickiest real-world failure paths unverified.',
  ],
  'QB-12-M09': [
    'TypeScript verifies type shapes, not whether a business discount should be 10% or 20%.',
    'Correct: `tsc --noEmit` catches misspelled names, missing properties, nullable dereferences, and mismatched signatures.',
    'Static JS/TS checking never analyzes backend SQL query execution plans.',
    'TypeScript checks program types only, never visual CSS aesthetics or spacing.',
  ],
  'QB-12-M10': [
    '100% line coverage only proves every line executed—not that edge cases or outputs were asserted!',
    'Correct: coverage reveals untested gaps, while strong assertions on boundaries and error paths prove correctness.',
    'The coverage myth applies identically across Node.js, browsers, and every runtime.',
    'All test runners (Vitest, Jest, Node test runner) measure coverage the same way; assertions still rule.',
  ],
};
