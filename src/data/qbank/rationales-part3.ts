// Bespoke option-specific rationales for QB-13..QB-18 (60 MCQs × 4 options = 240 explanations).
export const RATIONALES_PART_3: Record<string, [string, string, string, string]> = {
  // CH13
  'QB-13-M01': [
    'Animating `top` and `left` triggers Layout and Paint recalculation on every frame, causing visible jank on low-end phones.',
    'Animating `width` and `height` forces box-model reflow across surrounding sibling elements every frame.',
    'Correct: `transform` and `opacity` run strictly on the compositor thread, skipping Layout and Paint entirely.',
    'Changing `margin` or `padding` reflows adjacent elements just like `width`/`height`, dropping frames.',
  ],
  'QB-13-M02': [
    'LCP (Largest Contentful Paint) measures loading speed of the largest visible hero element, not interaction latency.',
    'CLS (Cumulative Layout Shift) measures unexpected layout jumps during loading, not click responsiveness.',
    'Correct: INP replaced FID in March 2024 to measure worst-case responsiveness across *all* clicks, taps, and keypresses.',
    'TTFB (Time to First Byte) measures initial server response latency, not client input responsiveness.',
  ],
  'QB-13-M03': [
    'Debounce resets its timer on every scroll tick—making a scroll progress gauge appear frozen until scrolling stops!',
    'Correct: throttle fires steadily at most once per interval throughout continuous scrolling or dragging.',
    'Promise.race resolves the fastest async promise; it is not a UI event rate limiter.',
    'Memoization caches pure function outputs by input arguments rather than rate-limiting scroll events.',
  ],
  'QB-13-M04': [
    '16.6ms is one 60Hz animation frame budget, whereas the Long Tasks API threshold is defined at 50ms.',
    'Correct: any task occupying the main thread for >50ms is classified as a Long Task that risks stalling user input.',
    '500ms is ten times the Long Task threshold—already far past noticeable UI stutter!',
    '2000ms (2s) represents a severely frozen tab, not the baseline Long Task definition.',
  ],
  'QB-13-M05': [
    'Workers parse JSON effortlessly—offloading giant `JSON.parse` calls to a Worker is a classic perf optimization.',
    'Workers support `fetch()` natively for background API synchronization and caching.',
    'Correct: dedicated Web Workers have zero access to `document`/`window` DOM nodes; communicate via `postMessage()`.',
    'Heavy cryptography (`crypto.subtle`) and numerical math run ideally inside Web Workers.',
  ],
  'QB-13-M06': [
    'PNG vs WebP/AVIF affects download size, yet images without reserved dimensions still jump layout when decoded.',
    'Correct: declaring explicit `width`/`height` (or CSS `aspect-ratio`) reserves space upfront so CLS stays below 0.1.',
    '`defer` applies to `<script>` tags, never `<img>` layout reservations.',
    'Flexbox alone still collapses an unsized image slot to 0px until bytes arrive unless dimensions are reserved.',
  ],
  'QB-13-M07': [
    'Excessive tiny HTTP requests carry overhead; splitting works because secondary route bytes are deferred off initial load.',
    'Correct: route-level code splitting shrinks initial JS download, parse, and compile cost for faster landing startup.',
    'Code splitting respects CSP `script-src \'self\'` completely—it never disables security headers.',
    'Dynamic JS imports split JavaScript modules; they do not replace CSS layout stylesheets.',
  ],
  'QB-13-M08': [
    'Unlike arbitrary `setTimeout`/`setInterval` timers, `requestAnimationFrame` locks onto browser vsync paint frames.',
    'Correct: runs right before the next repaint opportunity aligned to 60Hz/120Hz displays and pauses in background tabs.',
    'rAF runs in the rendering step of the Event Loop—after microtasks drain, not inside the Microtask Queue.',
    'Standard window `requestAnimationFrame` drives visual updates on the main thread (not generic Worker compute).',
  ],
  'QB-13-M09': [
    'Low idle CPU is normal and does not signal leaked DOM nodes sitting retained in heap memory.',
    'Correct: growing "Detached HTMLElement" counts after repeated open/close cycles indicate retained references/missing teardown.',
    'Zero loaded fonts indicates a styling or font-path issue, unrelated to DOM heap retention.',
    'Fast LCP measures loading speed rather than runtime memory leaks over prolonged usage.',
  ],
  'QB-13-M10': [
    '`prefers-color-scheme` detects light vs dark theme preference, not motion sensitivity.',
    'Correct: `prefers-reduced-motion: reduce` respects users with vestibular sensitivity by disabling non-essential motion.',
    '`prefers-contrast` detects high-contrast preferences, not animation reduction.',
    '`hover: none` detects touch-primary pointer hardware, not motion accessibility settings.',
  ],

  // CH14
  'QB-14-M01': [
    'Escaping whitespace characters leaves `<script>` tags and `onerror=` attributes 100% exploitable.',
    'Correct: `textContent` / `createTextNode` bypass the HTML parser completely so untrusted strings render as harmless text.',
    'Minification renames/shrinks JS source code without changing how unsafe `innerHTML` parses attacker strings.',
    'Replacing `var` with `let` improves scoping hygiene, yet `el.innerHTML = userStr` remains equally vulnerable to XSS.',
  ],
  'QB-14-M02': [
    '`script-src` restricts JavaScript sources/inline execution only; stylesheet rules are governed by `style-src`.',
    'Correct: `script-src \'self\'` without `unsafe-inline`/`unsafe-eval` blocks inline scripts, `onclick="..."`, and `eval()`/`new Function()`.',
    'Images are governed by `img-src`, not `script-src`.',
    'Fetch/XHR network destinations are governed by `connect-src`, not `script-src`.',
  ],
  'QB-14-M03': [
    'Dangerous URL schemes pose a script-execution vulnerability rather than a CSS parsing defect.',
    'Correct: `javascript:` URLs execute code on click even with zero `<` or `>` characters—allowlist `https:`/`http:` strictly.',
    'History API corruption is unrelated to `javascript:` protocol handler execution.',
    'Clicking a `javascript:` link executes immediately inside the current origin without making a CORS request.',
  ],
  'QB-14-M04': [
    'Hiding UI buttons stops casual clicks only—any attacker inspects bundles or sends API calls directly with curl.',
    'Correct: client-side role checks are UX convenience only; the backend MUST authenticate and authorize every endpoint.',
    'TypeScript types vanish at runtime and never block an attacker sending forged HTTP requests.',
    'Minification slows casual reading slightly without adding cryptographic protection or server authorization.',
  ],
  'QB-14-M05': [
    'XSS and CSRF have distinct threat models, attack origins, and defenses (safe sinks+CSP vs SameSite+CSRF tokens).',
    'Correct: XSS executes attacker JS inside your origin; CSRF abuses browser cookies to send forged cross-site requests.',
    'SQL injection targets backend database queries—CSRF operates through cross-site browser requests.',
    'XSS exploits desktop and mobile browsers equally wherever untrusted input reaches unsafe sinks.',
  ],
  'QB-14-M06': [
    'The `rel` attribute controls opener isolation and Referer headers, not network download speed.',
    'Correct: blocks legacy `window.opener` reverse-tabnabbing and prevents leaking sensitive query strings via `Referer`.',
    'Offline behavior is provided by Service Workers and Cache API, never link `rel` attributes.',
    'SEO crawling relies on semantic hrefs and sitemaps rather than `noopener`.',
  ],
  'QB-14-M07': [
    'Payload length never authenticates who sent the message; short strings can still hijack accounts.',
    'Correct: verify `ev.origin === "https://trusted.example"` strictly AND validate `ev.data` schema before acting.',
    '`ev.bubbles` describes DOM event propagation, not cross-window sender origin trust.',
    '`window.name` is controllable by the sender/navigating page and cannot establish origin authenticity.',
  ],
  'QB-14-M08': [
    'Ordinary keys like `"id"` create safe data properties without climbing prototype links.',
    'Correct: assigning dynamic keys named `"__proto__"` (plus `constructor` / `prototype`) can tamper with inherited prototypes.',
    '`"value"` is a standard non-special property name with no prototype-pollution significance.',
    '`"name"` is ordinary data (note: avoid mutating Function.name accidentally, yet it does not pollute Object.prototype).',
  ],
  'QB-14-M09': [
    'Vite replaces `import.meta.env.VITE_*` as plain-text literals inside the client JS sent to every visitor!',
    'Correct: any key prefixed `VITE_` ships publicly inside browser bundles—keep secret API keys strictly server-side.',
    'Minifying JS never hides embedded string secrets from DevTools or `grep`.',
    'HTTPS encrypts transport in transit; visitors still receive and read the full bundle containing any `VITE_` secret.',
  ],
  'QB-14-M10': [
    'Subresource Integrity validates file bytes after download; it cannot accelerate DNS lookup times.',
    'Correct: SRI hashes ensure a compromised third-party CDN cannot secretly serve altered malicious JS.',
    'SRI verifies external script hashes; local app DOM XSS is prevented with `textContent` and CSP.',
    'CSRF is mitigated with `SameSite` cookies and tokens, not script integrity hashes.',
  ],

  // CH15
  'QB-15-M01': [
    'Writing back and forth between DOM elements and scattered globals causes drift and hard-to-trace circular updates.',
    'Correct: Event → Action → Pure Reducer → New State → View keeps transitions deterministic and trivially testable.',
    'CSS does not drive JavaScript state mutations in unidirectional application architecture.',
    'Random background syncing breaks predictability and creates race conditions.',
  ],
  'QB-15-M02': [
    'Returning `null` would wipe out the entire application state whenever an unrelated action passes through!',
    'Correct: returning the exact unchanged `state` reference enables `Object.is(next, prev)` to skip unnecessary re-renders.',
    'Deep-cloning unchanged state wastes CPU and breaks reference-equality optimization checks.',
    'Reducers ignore unrelated actions peacefully rather than throwing exceptions in composite stores.',
  ],
  'QB-15-M03': [
    'Storing duplicate `subtotal`/`itemCount` invites drift bugs whenever one update path forgets to update both.',
    'Correct: deriving totals directly from canonical `items` guarantees exact consistency automatically.',
    'Cart totals derived from in-memory items do not belong in HTTP cookies (4KB limit, client-mutable).',
    'Duplicating totals inside a global variable adds hidden shared mutation bugs.',
  ],
  'QB-15-M04': [
    'Highly interactive canvas design tools genuinely benefit from structured reactive state engines.',
    'Correct: content-rich docs/marketing sites load fastest and break least with semantic HTML, CSS, and lean vanilla JS.',
    'Live multi-user spreadsheets require rich conflict-resolution state machinery where frameworks shine.',
    'Browser-based IDEs manage complex coordinated panels, buffers, and diagnostics suited to dedicated UI architectures.',
  ],
  'QB-15-M05': [
    'Normalization removes duplicate nested copies, typically reducing memory and simplifying updates.',
    'Correct: one canonical record per ID ensures editing an item updates every referencing view simultaneously.',
    'HTML imposes zero requirement on how JS stores state objects in memory.',
    'Normalized state has zero connection to dynamic code evaluation (`eval`).',
  ],
  'QB-15-M06': [
    'Teardown callbacks manage memory and active subscriptions rather than CSS rendering speeds.',
    'Correct: aborting signals and removing listeners/timers/observers on unmount prevents leaks and ghost callbacks.',
    'HTML5 does not syntactically mandate teardown methods; software reliability requires them.',
    'Unmounting a UI component should keep the user’s persisted `localStorage` data intact.',
  ],
  'QB-15-M07': [
    'Modern signal libraries use clean dependency graphs and closures—never `eval()`.',
    'Correct: fine-grained signals track exact bound reads and patch just the affected DOM node without diffing whole trees.',
    'Virtual DOM diffing is entirely JavaScript executing tree comparisons before applying minimal DOM patches.',
    'Both keep UI synced with state, yet differ fundamentally in update granularity and runtime mechanics.',
  ],
  'QB-15-M08': [
    'Discriminated status enums improve logical correctness rather than reducing stylesheet bytes.',
    'Correct: a single `status` union makes impossible combos like `isLoading && isError && isSuccess` unrepresentable.',
    'State shape modeling does not alter HTTP wire transfer speeds.',
    'Enum strings are roughly the same byte size as 3 boolean JSON keys; the win is eliminating invalid states.',
  ],
  'QB-15-M09': [
    'Secrets, tokens, and passwords must NEVER appear in URLs (leaked via browser history, server logs, and Referer).',
    'Correct: shareable filters, routes, pagination, and search queries belong in `URLSearchParams` so links reload accurately.',
    'Sensitive PII or payment card numbers must never be serialized into browser URLs.',
    'URLs have small practical length limits (~2KB–8KB) and cannot hold binary audio Blobs.',
  ],
  'QB-15-M10': [
    'Hydration is unrelated to CSS styling utilities or visual themes.',
    'Correct: hydration attaches JS event handlers and initializes reactive state over server-rendered HTML markup.',
    'Compiling TypeScript occurs at build time before deployment, not during browser hydration.',
    'Image compression happens in build/CDN pipelines rather than client hydration.',
  ],

  // CH16
  'QB-16-M01': [
    'TypeScript performs zero runtime type assertions once emitted to JavaScript!',
    'Correct: TypeScript types are completely erased during compilation—validate external JSON/inputs explicitly at runtime.',
    'Erasing types leaves standard JS math unchanged; no automatic 5x speedup occurs.',
    'TypeScript provides zero encryption or obfuscation guarantees.',
  ],
  'QB-16-M02': [
    'Math is core ECMAScript available everywhere (browsers, Node, Deno, Bun).',
    'Promise is core ECMAScript standardized identically across all JS runtimes.',
    'Correct: `process` and `node:fs` are Node.js OS host APIs unavailable natively inside sandboxed web browsers.',
    'The standard `URL` API is shared across browsers and modern Node.js alike.',
  ],
  'QB-16-M03': [
    '`fs.readFileSync` is not deprecated—it remains handy inside one-shot CLI startup scripts, just dangerous in HTTP servers.',
    'Correct: synchronous disk reads stall Node’s single event-loop thread, freezing every other concurrent client request.',
    'Reading UTF-8 text synchronously does not corrupt JSON syntax.',
    'File I/O mode does not alter TLS/HTTPS transport encryption.',
  ],
  'QB-16-M04': [
    'Source maps actually map minified code *back* to readable original source—the opposite of encryption.',
    'Correct: `.map` files map minified production stack frames back to exact original TS/JS file names and line numbers.',
    'Source maps are fetched lazily only when DevTools opens; they do not improve visitor LCP.',
    'ES Module support is unrelated to `.map` debugging metadata.',
  ],
  'QB-16-M05': [
    'CSS layout shift is a browser rendering metric with no OS execution surface on Node.js servers.',
    'Correct: Node serves real OS filesystems and child processes, exposing path traversal and command-injection risks.',
    'DOM `innerHTML` is a browser XSS sink rather than a headless server-side vulnerability.',
    '`requestAnimationFrame` is a browser visual loop absent from server APIs.',
  ],
  'QB-16-M06': [
    'Lockfiles ensure deterministic versions—they do not accelerate CPU execution speed of the shipped app.',
    'Correct: `package-lock.json` pins exact resolved sub-dependency versions so every machine and CI run builds identically.',
    'Lockfiles document `node_modules` resolution; they do not delete or replace installed packages.',
    'Content Security Policy headers are configured in HTML/HTTP, unrelated to npm lockfiles.',
  ],
  'QB-16-M07': [
    'Modern runtimes actively move away from legacy DOM libraries like jQuery toward native Web Standards.',
    'Correct: `fetch`, `URL`, `Request`/`Response`, `Web Crypto`, and streams form the portable baseline across runtimes.',
    'Every modern runtime supports `async`/`await` fully as core ECMAScript.',
    'All modern runtimes focus on ES2022–ES2026 standards, not legacy ES5.',
  ],
  'QB-16-M08': [
    '`allowJs` lets TypeScript typecheck plain `.js` files; it does not narrow array index lookups.',
    'Correct: `noUncheckedIndexedAccess: true` types `arr[i]` as `T | undefined`, catching out-of-bounds bugs statically.',
    '`skipLibCheck` skips checking `.d.ts` declaration files inside `node_modules` to speed compilation.',
    '`resolveJsonModule` permits importing static `.json` files in TS; unrelated to array bounds.',
  ],
  'QB-16-M09': [
    '`npm start` launches an application script; it does not perform clean reproducible CI installs.',
    'Correct: `npm ci` performs a clean install strictly matching `package-lock.json` and fails if lockfile drifts.',
    '`npm publish` uploads a package to a registry rather than installing CI dependencies.',
    '`npm link` creates local symlinked packages during development—not deterministic CI installs.',
  ],
  'QB-16-M10': [
    'Node drains `process.nextTick()` recursively before advancing libuv I/O phases—infinite loops starve everything!',
    'Correct: unbounded `nextTick` recursion blocks Promise microtasks, timers, and I/O forever; use `setImmediate` to yield.',
    'Node never auto-spawns Worker Threads when `nextTick` loops infinitely.',
    'Node applies zero automatic throttling to recursive `process.nextTick` callbacks.',
  ],

  // CH17
  'QB-17-M01': [
    'Rough ideas belong to Stage 0 (Strawperson) or Stage 1 (Proposal), never Stage 4.',
    'Correct: Stage 4 (Finished) means formal spec text, Test262 conformance tests, and shipping implementations are ready.',
    'Stage 4 features advance into ECMA-262 rather than being deprecated.',
    'Withdrawn/rejected drafts stop permanently; Stage 4 is unanimous TC39 approval.',
  ],
  'QB-17-M02': [
    'The old proposal `Array.prototype.group` was renamed to static `Object.groupBy` / `Map.groupBy` to avoid web-compat clashes.',
    'Object.groupBy returns a null-prototype plain object whose keys are coerced to strings—unable to hold object keys.',
    'Correct: ES2024 `Map.groupBy(items, fn)` preserves arbitrary non-string keys (objects, booleans, numbers) inside a Map.',
    'There is no `Set.group()` static method in ECMAScript.',
  ],
  'QB-17-M03': [
    'JavaScript Arrays have no `.replace()` method (that belongs to Strings).',
    'Correct: ES2023 `arr.with(i, v)` returns a brand-new array copy with index `i` replaced (supporting negative indices!).',
    '`arr.splice(i, 1, v)` mutates the original array in place rather than returning a fresh copy.',
    'Arrays have no `.set()` method (that belongs to `Map` and `TypedArray`).',
  ],
  'QB-17-M04': [
    'Stage 2 Draft proposals are NOT universally implemented natively in browsers or guaranteed final.',
    'Correct: Stage 2 syntax and semantics may change significantly or stall—keep drafts strictly isolated from core JS.',
    'Enabling strict mode cannot conjure unimplemented Stage 2 syntax inside a browser engine.',
    'No browser ships experimental Stage 2 syntax as guaranteed permanent ECMAScript baseline.',
  ],
  'QB-17-M05': [
    'User-Agent strings are frequently spoofed, frozen, or misparsed across forks like Brave, Edge, and Arc.',
    'Correct: feature detection (`typeof structuredClone === "function"`) checks actual runtime capability reliably.',
    'Viewport width bears zero relation to available JavaScript APIs.',
    'Calling a missing function throws ReferenceError or TypeError, not a parse-time SyntaxError.',
  ],
  'QB-17-M06': [
    'Temporal methods are actually more explicit (longer names) precisely to eliminate ambiguous Date traps.',
    'Correct: legacy `Date` is mutable, 0-indexes months, muddles UTC/local time, and parses strings inconsistently across browsers.',
    'Legacy `Date` tracks milliseconds since epoch, including seconds accurately.',
    '`Date` works identically in ES Modules and classic scripts.',
  ],
  'QB-17-M07': [
    'Bracket access `arr[-1]` returns `undefined`, whereas `.at(-1)` specifically resolves negative offsets from the end.',
    'Correct: ES2022 `.at(-1)` returns the last item (`30`), reading much cleaner than `arr[arr.length - 1]`.',
    '`.at(-1)` returns the element value at the last index (`30`), not the index `-1`.',
    'Out-of-bounds `.at()` returns `undefined` cleanly—it never throws RangeError.',
  ],
  'QB-17-M08': [
    'Experimental flags mark non-standard features behind toggles—the opposite of Baseline Widely Available.',
    'Correct: Baseline Widely Available confirms cross-engine interoperability across major browsers for ~30+ months.',
    'Baseline features are actively standardized and safe to rely on—not slated for deprecation.',
    'Baseline tracks browser engines (Chrome, Edge, Firefox, Safari), not Node-only APIs.',
  ],
  'QB-17-M09': [
    'Catastrophic backtracking safeguards are separate engine/pattern concerns; `v` adds Unicode set notation.',
    'Correct: ES2024 `v` (`unicodeSets`) introduces set intersection/subtraction and properties of strings (multi-code-point emojis).',
    'Regular expressions match text patterns; they do not perform structured JSON parsing.',
    'RegExp matching remains synchronous regardless of the `v` flag.',
  ],
  'QB-17-M10': [
    'Test262 is the engine conformance suite maintained by TC39, unrelated to React starters.',
    'Correct: Test262 validates every JS engine (V8, SpiderMonkey, JSC) against ECMA-262 before proposals hit Stage 4.',
    'Test262 tests JavaScript language semantics exclusively, not CSS reset stylesheets.',
    'ESLint/Biome lint developer code; Test262 tests the JavaScript engine implementations themselves.',
  ],

  // CH18
  'QB-18-M01': [
    'Rewriting entire modules blind discards working edge-case fixes and often introduces brand-new bugs.',
    'Correct: reproduce deterministically first, isolate the owning layer, inspect state, then make the smallest verified fix.',
    'Wrapping bugs in `setTimeout(0)` masks timing races temporarily instead of curing root causes.',
    'Disabling TypeScript removes safety nets precisely when diagnosing type/null mismatches.',
  ],
  'QB-18-M02': [
    '`innerHTML` + `eval` creates critical XSS and arbitrary code execution vulnerabilities.',
    'Correct: debounce + encoding + `res.ok` + `AbortController` + `textContent` hardens perf, URLs, HTTP, races, and XSS together.',
    '`setInterval` polling and mutable globals introduce leaks, drift, and wasted network load.',
    'Mutating `.sort()` and dumping arbitrary data in `localStorage` do not address async search races or XSS.',
  ],
  'QB-18-M03': [
    'Claiming guessed snippets are exact proprietary source fabricates facts and violates epistemic honesty.',
    'Correct: label reconstructions explicitly as hypothetical educational models grounded in public web standards.',
    'Educational platforms must never use or claim leaked proprietary internal code.',
    'External companies’ private architectures are not officially documented by hand-written hypothetical diagrams.',
  ],
  'QB-18-M04': [
    'GC cannot collect active listeners, running intervals, observers, or in-flight fetches acting as live roots!',
    'Correct: clean up all 4—listeners (AbortSignal), timers, observers, and fetches—so detached UI frees cleanly.',
    'Wiping `localStorage` destroys the learner’s saved progress rather than freeing JS memory.',
    'Removing CSS classes only changes styling; JavaScript callbacks and timers keep executing.',
  ],
  'QB-18-M05': [
    'Spaced repetition targets human memory consolidation, not browser RAM usage.',
    'Correct: active retrieval after partial forgetting across growing gaps (`1d → 3d → 7d → 21d`) builds durable recall.',
    'MDN documents web standards; spaced repetition originates from cognitive learning science research.',
    'Cramming feels faster upfront yet decays rapidly compared to spaced retrieval practice.',
  ],
  'QB-18-M06': [
    'Hover styles help pointer users only—keyboard-only navigators never trigger `:hover`.',
    'Correct: `role="tablist"`/`tab`, `aria-selected`, keyboard focusability, and visible `:focus-visible` ensure WCAG 2.2 AA parity.',
    'Font download speed improves LCP but does not make custom tabs keyboard operable.',
    'Dark background alone guarantees neither contrast ratio compliance nor keyboard tab navigation.',
  ],
  'QB-18-M07': [
    'Well-crafted JSON state traces match spec rules step-by-step faithfully and eliminate noisy runtime distractions.',
    'Correct: predefined JSON trace frames visualize runtime internals cleanly with zero arbitrary code execution risk.',
    'Static JSON steppers run 100% client-side with zero backend servers required.',
    'JSON steppers model Call Stacks, Heap references, Queues, Prototypes, and DOM events—not just CSS.',
  ],
  'QB-18-M08': [
    'Burying calculation logic inside DOM click handlers prevents reuse and makes fast unit testing impossible.',
    'Correct: keeping pure calculations in standalone modules lets Vitest/Node verify edge cases in milliseconds.',
    'CSS handles layout and presentation—not business scoring, grading, or DAG cycle algorithms.',
    'Inline HTML attributes (`onclick="..."`) violate strict CSP (`script-src \'self\'`) and tangle markup with logic.',
  ],
  'QB-18-M09': [
    'Re-reading feels quicker yet creates a false "illusion of competence" that collapses during real coding.',
    'Correct: retrying previously missed questions forces active retrieval directly on verified misconception gaps.',
    'Contrast improves legibility across all modes; it is not why targeted mistake review outperforms re-reading.',
    'Mistake review specifically uses active testing rather than avoiding assessments.',
  ],
  'QB-18-M10': [
    'Reporting unrun browser E2E checks as passed fabricates verification evidence and hides real layout risks.',
    'Correct: report blockers transparently (`BLOCKED`) alongside exact verified results (`jsdom`, `tsc`, HTTP `200`).',
    'Hiding missing verification misleads maintainers and violates production audit integrity.',
    'Deleting valid test plans destroys future reproducibility; document blockers and keep executable specs ready.',
  ],
};
