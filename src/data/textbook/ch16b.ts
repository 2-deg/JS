import type { ConceptLesson } from '../../types/schema';

export const CH16B_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-16-02',
    chapterId: 'CH16',
    order: 2,
    title: 'Client State Architecture: Reducers, Signals vs VDOM & Optimistic UI',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['Community Pattern'],
    prerequisites: ['LES-16-01'],
    openingProblem: {
      scenario: 'A chat app tracks `isLoading`, `hasError`, `messages`, and `isEmpty` as four separate booleans — ending up in an impossible bug state showing BOTH "Loading…" AND "Something went wrong!" AND "No messages" at the same time!',
      question: 'How do you make impossible UI states literally unrepresentable?',
      reveal: 'Replace loose boolean bags with a **single discriminated `status` state** (`"idle" | "loading" | "ready" | "error"`) updated by a **pure reducer** `(state, action) => nextState`!',
    },
    whatItIs: 'UI state architecture spans three clean mental models: **Finite State Machines / Reducers** (predictable transitions), **Virtual DOM diffing** (React-style re-run component tree & patch differences), and **Fine-Grained Signals** (Solid/Svelte-style direct subscriber dependency graph updating exact text nodes without tree re-execution). **Optimistic UI** paints expected success immediately and rolls back cleanly if the server fails.',
    whyItExists: 'Coherent state modeling prevents desynced spinners, ghost items, stale counters, and tangled spaghetti callbacks.',
    internals: 'Separating *server cache* (stale/revalidating async API data) from *client UI state* (open modal, active tab, draft text) keeps state minimal and derives computed values (`filteredItems`) on the fly instead of storing duplicate synchronized copies!',
    examples: [
      {
        id: 'EX-L16-02-A',
        label: 'Pure Optimistic Toggle Reducer With Safe Rollback',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function likeReducer(state, event) {
  switch (event.type) {
    case 'CLICK_OPTIMISTIC':
      return { prev: state.liked, liked: !state.liked, count: state.count + (state.liked ? -1 : 1), syncing: true };
    case 'SYNC_OK':
      return { ...state, prev: state.liked, syncing: false };
    case 'SYNC_FAIL':
      return { ...state, liked: state.prev, count: state.count + (state.prev ? 1 : -1), syncing: false };
    default:
      return state;
  }
}
const s1 = likeReducer({ prev: false, liked: false, count: 10, syncing: false }, { type: 'CLICK_OPTIMISTIC' });
const s2 = likeReducer(s1, { type: 'SYNC_FAIL' });
console.log(s1.liked, s1.count, '-> rollback ->', s2.liked, s2.count);`,
        expectedOutput: 'true 11 -> rollback -> false 10',
        caption: 'Capturing `prev` makes optimistic rollback deterministic and 100% unit-testable in milliseconds!',
        annotations: [
          { line: 4, note: 'UI flips instantaneously so taps feel crisp on high-latency mobile networks.' },
          { line: 8, note: 'HTTP 5xx restores exact pre-click state instead of lying silently to the user.' },
        ],
      },
      {
        id: 'EX-L16-02-B',
        label: 'Derive Instead of Duplicating State',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const items = [{ done: true }, { done: false }, { done: true }];
const remaining = items.filter((i) => !i.done).length; // Always accurate!
console.log(remaining);`,
        expectedOutput: '1',
        caption: 'Never store `remainingCount` separately beside `items` when it can be derived purely in one line!',
        annotations: [
          { line: 2, note: 'Single source of truth guarantees `items` and `remaining` can never drift out of sync.' },
        ],
      },
    ],
    whenToUse: ['Discriminated union state (`status`), pure reducers for complex flows (players ST-01, forms ST-08, undo ST-15).'],
    whenNotToUse: ['Avoid adopting massive global state libraries for tiny local dropdown/toggle state (`useState` / local closure suffices!).'],
    alternatives: [{ name: 'Vanilla explicit DOM updates', tradeoffs: 'Avoids a framework runtime while requiring explicit rendering, event, and state management for structured content apps.' }],
    commonMistakes: ['Storing derived data (`fullName`, `filteredList`, `total`) as mutable state fields that drift out of sync.'],
    edgeCases: ['Concurrent rapid double-clicks on optimistic toggles need either an in-flight lock or monotonic request version check so old failures don’t roll back newer clicks!'],
    realWorldUse: 'Video player machine (ST-01), Order tracker monotonic reducer (ST-14), Doc editor undo stack (ST-15).',
    revisionSummary: ['Model `status` as one enum/union, not tangled booleans.', 'Derive computed values instead of duplicating state.', 'Optimistic UI must always implement deterministic rollback.'],
    linkedQuestionIds: [],
    sources: ['SRC-MDN', 'SRC-EFFECTIVE'],
  },
  {
    id: 'LES-16-03',
    chapterId: 'CH16',
    order: 3,
    title: 'Node.js Internals: `libuv` Event Loop, Streams & Server Boundaries',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['Node.js', 'ECMA-262'],
    prerequisites: ['LES-08-01'],
    openingProblem: {
      scenario: 'An Express/Node API handler on its main thread runs a synchronous `fs.readFileSync("big.json")` + heavy JSON loop for one user. Other requests on that same Node process wait while it blocks!',
      question: 'Why did one slow synchronous handler delay unrelated HTTP requests in the same Node process?',
      reveal: 'On Node’s **main thread**, synchronous disk reads, ReDoS regexes, or heavy CPU loops block that thread’s event loop. `worker_threads` or separate processes can use other threads; they do not make synchronous work on the main thread non-blocking.',
    },
    whatItIs: '**Node.js** pairs V8 with **`libuv`**, which delegates network sockets to non-blocking OS kernels (`epoll`, `kqueue`, `IOCP`) and uses a configurable background **thread pool** (default 4 threads) for many filesystem, DNS, and crypto operations. **Streams** pipe large files chunk-by-chunk with **backpressure** instead of loading everything into RAM at once!',
    whyItExists: 'The same JavaScript language runs both browser UIs and build tooling, CLI validators (`scripts/validate-content.mjs`), SSR servers, and high-concurrency APIs.',
    internals: '`libuv` phases cycle through `timers` → `pending callbacks` → `idle`/`prepare` → `poll` (I/O) → `check` (`setImmediate`) → `close` callbacks. Node drains `process.nextTick` and Promise microtasks at defined checkpoints between callbacks/phases. Many filesystem, DNS, and crypto operations use libuv’s configurable thread pool (default 4 threads). Use `node --test` / Vitest, Web-standard `fetch`, `URL`, `crypto.randomUUID()`, and `node:` imports cleanly!',
    examples: [
      {
        id: 'EX-L16-03-A',
        label: 'Portable Web Standards Shared Across Browser & Node 22',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22 & Browsers',
        verification: 'verified_node_v22',
        code: `const u = new URL('https://api.example/items?limit=10');
const id = crypto.randomUUID();
const enc = new TextEncoder().encode('Trace');
console.log(u.searchParams.get('limit'), id.length, enc.byteLength);`,
        expectedOutput: '10 36 5',
        caption: 'Modern Node 22 shares `URL`, `fetch`, `AbortController`, `structuredClone`, `TextEncoder`, and `crypto` directly with browsers!',
        annotations: [
          { line: 2, note: 'Prefer Web-standard globals when writing isomorphic libraries shared between server and client.' },
        ],
      },
      {
        id: 'EX-L16-03-B',
        label: 'Avoid Blocking Main Thread With *Sync I/O in Request Handlers',
        role: 'minimal',
        language: 'text',
        runtimeLabel: 'Node.js Server Rule',
        verification: 'spec_reasoned_browser',
        code: `CLI / Startup script:  fs.readFileSync() is simple & acceptable (1 user!)
Live HTTP handler:     await fs.promises.readFile() / stream pipeline (500+ users!)`,
        caption: 'Trace’s own build scripts (`prerender-routes.mjs`) run offline at build time where `*Sync` is crisp and readable — live servers need async I/O and streams!',
        annotations: [
          { line: 2, note: 'Also offload heavy CPU hashing/image resizing to `worker_threads` or dedicated background jobs.' },
        ],
      },
    ],
    whenToUse: ['Async `fs/promises`, streams (`pipeline`), `node:` built-in prefix, Worker Threads for heavy CPU work, strict env validation at boot.'],
    whenNotToUse: ['Never use `*Sync` APIs, `exec` with unsanitized user strings (command injection!), or massive in-memory `Buffer` reads inside request handlers.'],
    alternatives: [{ name: 'Web-standard runtimes (Deno / Bun / Edge Workers)', tradeoffs: 'Share WinterCG Web APIs; check Node compatibility gaps before migrating production apps.' }],
    commonMistakes: ['Calling `child_process.exec("ls " + userInput)` (shell command injection!) — always use `execFile(cmd, [arg])` with argument arrays!'],
    edgeCases: ['Uncaught Promise rejections crash modern Node processes by default — always attach error boundaries and clean SIGTERM shutdown handlers.'],
    realWorldUse: 'Trace’s validator (`scripts/validate-content.mjs`), prerender pipeline (`scripts/prerender-routes.mjs`), and isolated solution VM runner (`tests/solutions.test.ts`).',
    revisionSummary: ['One V8 JS thread + `libuv` OS async I/O + 4-thread pool.', 'Never block HTTP handlers with `*Sync` calls or nested ReDoS regexes.', 'Use `node:` prefixes, streams, and `execFile` (never raw shell `exec`).'],
    linkedQuestionIds: [],
    sources: ['SRC-NODE-REL', 'SRC-MDN'],
  },
  {
    id: 'LES-16-04',
    chapterId: 'CH16',
    order: 4,
    title: 'TypeScript Structural Typing, Runtime Erasure & Framework / WASM Trade-offs',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['Community Pattern'],
    prerequisites: ['LES-16-01'],
    openingProblem: {
      scenario: 'A developer types `const user = (await res.json()) as User;` in TypeScript. When the backend renames `user.name` to `user.fullName`, `tsc` passes with **zero errors** — and production crashes with `undefined.toUpperCase()`!',
      question: 'Why did TypeScript allow a mismatched API response to crash in production?',
      reveal: '**Type erasure!** TypeScript checks types strictly at *compile time* and strips every `type`/`interface`/`as` annotation before shipping JavaScript! `as User` is a blind assertion telling the compiler "trust me" — it does ZERO runtime validation.',
    },
    whatItIs: '**TypeScript** adds a **structural** static type system ("if an object has the required shape `{ x: number }`, it fits!") on top of standard JavaScript, catching whole classes of typos, missing `null` checks, and broken refactors before code runs. **Frameworks** (React/Vue/Svelte) solve large-team UI structure; **WebAssembly (WASM)** compiles heavy numeric/codec code (video, Figma, SQLite) near native speed alongside JS.',
    whyItExists: 'Picking the right tool for the bottleneck prevents over-engineering simple sites AND under-building complex collaborative products.',
    internals: 'TypeScript’s `strict: true` (especially `strictNullChecks`, `noUncheckedIndexedAccess`) catches the bulk of real bugs. Validate untrusted network JSON, `localStorage`, and `postMessage` payloads with explicit runtime type guards (or Zod/Valibot schemas) right at the trust boundary!',
    examples: [
      {
        id: 'EX-L16-04-A',
        label: 'Runtime Type Guard Replacing Unsafe `as User` Cast',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function isUserPayload(raw) {
  return Boolean(
    raw && typeof raw === 'object' &&
    typeof raw.id === 'number' &&
    typeof raw.fullName === 'string'
  );
}
console.log(isUserPayload({ id: 1, name: 'Old' }), isUserPayload({ id: 1, fullName: 'New' }));`,
        expectedOutput: 'false true',
        caption: 'One 5-line runtime boundary guard catches renamed backend fields cleanly before bad data corrupts UI state!',
        annotations: [
          { line: 2, note: 'In TypeScript, annotate the return type `raw is User` so downstream code narrows automatically!' },
        ],
      },
      {
        id: 'EX-L16-04-B',
        label: 'Choosing Vanilla JS vs Framework vs WebAssembly',
        role: 'minimal',
        language: 'text',
        runtimeLabel: 'Architecture Decision Rule',
        verification: 'spec_reasoned_browser',
        code: `Vanilla TS/JS: Content apps and widgets; measure the production bundle
UI Framework:  Large interactive teams needing shared component ecosystems
WebAssembly:   Heavy codecs, CAD, image/audio DSP, in-browser SQLite (NOT plain DOM!)`,
        caption: 'WASM is not a replacement for small DOM updates; it generally needs JavaScript bindings, and crossing the JS↔WASM boundary adds overhead.',
        annotations: [
          { line: 3, note: 'Use JS for UI orchestration and reserve WASM strictly for sustained heavy compute.' },
        ],
      },
    ],
    whenToUse: ['TypeScript `strict: true` for nearly every JS app >200 lines; runtime guards at EVERY `fetch`/`storage`/`postMessage` boundary.'],
    whenNotToUse: ['Never trust `as Foo` casts on external JSON; do not rewrite a plain form app in Rust/WASM without a measured need.'],
    alternatives: [{ name: 'JSDoc TypeScript checking (`// @ts-check`)', tradeoffs: 'Gives full static typing with zero transpilation step for tiny scripts and libraries.' }],
    commonMistakes: ['Silencing real compiler errors with `any` or `!` non-null assertions instead of handling `undefined`.'],
    edgeCases: ['Structural typing means `{ x: 1, extra: 2 }` satisfies `{ x: number }` when passed via a variable (excess property checks apply only to fresh object literals!).'],
    realWorldUse: 'Trace uses strict TypeScript (`tsc --noEmit` in `npm run check`) compiling down to zero-framework vanilla DOM modules!',
    revisionSummary: ['Type annotations and type-only assertions are erased; constructs such as enums can emit runtime code.', 'Validate external JSON/storage/messages with real runtime guards.', 'Pick Vanilla vs Framework vs WASM based on the actual bottleneck.'],
    linkedQuestionIds: [],
    sources: ['SRC-MDN', 'SRC-EFFECTIVE'],
  },
];
