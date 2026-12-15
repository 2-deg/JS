import type { ConceptLesson } from '../../types/schema';

export const CH11_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-11-01',
    chapterId: 'CH11',
    order: 1,
    title: 'Client Storage Matrix (localStorage, IndexedDB, Cookies, Cache API) & Observers',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-09-01', 'LES-10-01'],
    openingProblem: {
      scenario: 'An app stores 8 MB of cached offline articles inside `localStorage`. On page load the UI freezes for 120ms reading it synchronously — and on the next save, `QuotaExceededError` crashes the app!',
      question: 'Which browser storage API handles megabytes of structured data asynchronously without stalling the Main Thread?',
      reveal: 'Use **`IndexedDB`** for large structured data (and **Cache API** inside Service Workers for HTTP Request/Response assets). Reserve **`localStorage`** strictly for tiny synchronous preferences (theme, sidebar flag) under ~5 MB!',
    },
    whatItIs: 'Browsers offer **four distinct storage tools** — picking the wrong one causes security holes or UI freezes:\n- **`Cookies`:** Tiny (~4 kB/cookie), automatically sent on HTTP requests; use **`HttpOnly; Secure; SameSite=Lax`** for session auth (JS cannot read `HttpOnly` cookies — defeating XSS token theft!).\n- **`localStorage` / `sessionStorage`:** Synchronous string key→value (~5 MB quota, Main Thread blocking); ideal for tiny UI preferences like theme or draft ID (NEVER store auth JWTs or secrets!).\n- **`IndexedDB`:** Async transactional NoSQL object store supporting indexes, `Blob`s, and hundreds of MBs.\n- **`Cache API`:** Async HTTP `Request → Response` cache backing Service Workers for offline-first apps (like Trace!).\n\nPair storage with the **Observer API family** — off-scroll-listener async notifications: **`IntersectionObserver`** (lazy images, infinite scroll), **`ResizeObserver`** (responsive charts/components), **`MutationObserver`** (DOM changes), and **`PerformanceObserver`** (real-user LCP/INP/CLS/Long-Task telemetry)!',
    whyItExists: 'Legacy `scroll` event handlers fired dozens of times per second and forced synchronous layout reads. Observers fire off the hot scroll path and report batch geometry cleanly. Proper storage choice protects auth tokens from XSS while keeping offline apps fast.',
    internals: 'Every `localStorage.getItem()` runs synchronously on the Main Thread and requires `JSON.parse()` for objects. `PerformanceObserver({ type: "longtask", buffered: true })` receives metrics emitted *even before* your monitoring script loaded thanks to `buffered: true` — standard Core Web Vitals collection!',
    examples: [
      {
        id: 'EX-L11-01-A',
        label: 'Lazy Image Loading With IntersectionObserver & Disconnect',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Browser APIs (W3C)',
        verification: 'spec_reasoned_browser',
        code: `const observer = new IntersectionObserver(
  (entries, obs) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const img = entry.target;
      if (img.dataset.src) img.src = img.dataset.src;
      obs.unobserve(img); // stops watching once triggered!
    }
  },
  { rootMargin: '200px 0px' } // preload slightly before scrolling into view
);

for (const img of document.querySelectorAll('img[data-src]')) {
  observer.observe(img);
}`,
        caption: 'Use native loading="lazy" first for simple images; reach for IntersectionObserver for custom reveal triggers, ads, or infinite feeds.',
        annotations: [
          { line: 4, note: 'Ignores entries exiting the viewport — triggers only when scrolling near.' },
          { line: 7, note: 'Unobserves immediately so the image is never processed twice or leaked.' },
          { line: 10, note: 'Starts fetching 200px before entering the visible screen for seamless UX.' },
        ],
      },
    ],
    whenToUse: [
      'Auth sessions → `HttpOnly; Secure; SameSite` cookies (never `localStorage`).',
      'Small UI prefs → `localStorage` wrapped in `try/catch` (private mode / quota).',
      'Offline datasets → `IndexedDB`; offline HTTP shells/assets → Service Worker Cache API.',
      'RUM Web Vitals → `PerformanceObserver` with `buffered: true`.',
    ],
    whenNotToUse: [
      'Never store sensitive tokens, passwords, or PII in `localStorage` or unencrypted `IndexedDB`.',
      'Never attach unthrottled `window.addEventListener("scroll", () => el.getBoundingClientRect())` when `IntersectionObserver` fits.',
    ],
    alternatives: [
      { name: 'OPFS (Origin Private File System)', tradeoffs: 'High-speed virtual filesystem inside Workers (powers SQLite WASM & video editors in the browser).' },
    ],
    commonMistakes: [
      'Forgetting `try/catch` around `localStorage.setItem()` (throws `QuotaExceededError` or `SecurityError` in strict privacy configs).',
      'Forgetting `observer.disconnect()` when tearing down components.',
    ],
    edgeCases: [
      'Safari ITP and storage eviction may clear script-writable storage (`localStorage`/`IndexedDB`) after prolonged inactivity unless persistent storage is granted.',
    ],
    realWorldUse: 'Trace stores local-only progress safely in `localStorage` wrapped in `try/catch` and caches its 55 static shell assets in the Service Worker Cache API.',
    crossCutting: {
      security: '`HttpOnly` cookies stay invisible to JS XSS scripts; pair with `SameSite=Lax` + CSRF tokens for mutation safety.',
    },
    linkedQuestionIds: ['MCQ-11-01', 'DESIGN-11-01', 'CONCEPT-11-01', 'QB-11-M01'],
    revisionSummary: [
      'Cookies (`HttpOnly`/`Secure`/`SameSite`) = auth; `localStorage` = tiny prefs; `IndexedDB` = large async data; Cache API = SW HTTP assets.',
      'Prefer `IntersectionObserver`, `ResizeObserver`, `MutationObserver`, and `PerformanceObserver` over scroll/resize polling.',
      'Always wrap `localStorage` in `try/catch` and disconnect observers on unmount.',
    ],
    sources: ['SRC-WHATWG-HTML', 'SRC-W3C', 'SRC-WEBDEV', 'SRC-OWASP-DOMXSS'],
  },
  {
    id: 'LES-11-02',
    chapterId: 'CH11',
    order: 2,
    title: 'Web Workers, Transferables, SharedArrayBuffer & Atomics.pause (Stage 4)',
    tier: 'advanced',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'ECMA-262', 'Stage 4 (ES2027)'],
    prerequisites: ['LES-01-02', 'LES-08-01'],
    openingProblem: {
      scenario: 'A client-side photo filter processes a 4K pixel buffer (32 MB) on the Main Thread, freezing the slider completely for 450ms. Moving the math to a Web Worker fixes the freeze — yet `postMessage(pixels)` copies all 32 MB!',
      question: 'How do you hand a 32 MB buffer to a Web Worker instantaneously with ZERO copying?',
      reveal: 'Pass the underlying `ArrayBuffer` in the **transfer list**: `worker.postMessage(buf, [buf])`! Ownership moves to the Worker in O(1) time (detaching `buf` in the sender so there is zero data race).',
    },
    whatItIs: '**Web Workers** run JavaScript on a separate OS thread with zero direct DOM access, communicating via `postMessage` (`structuredClone`). Passing a **`Transferable`** (`ArrayBuffer`, `MessagePort`, `ImageBitmap`, `ReadableStream`) transfers ownership in O(1) with zero byte copy. When multiple workers genuinely need *shared* memory, **`SharedArrayBuffer` (SAB)** + **`Atomics`** allow lock-free atomic reads/writes across threads — and require strict **cross-origin isolation headers** (`COOP: same-origin` + `COEP: require-corp`). **`Atomics.pause()`** (TC39 Stage 4, expected ES2027) hints the CPU inside short spin-wait loops to cut power usage and contention.',
    whyItExists: 'JavaScript’s main thread is sacred for smooth 60–120fps scrolling and instant button clicks. Heavy parsing, cryptography, image filtering, syntax highlighting, and search indexing belong off the Main Thread.',
    internals: 'Because `SharedArrayBuffer` lets workers build ultra-precise timer clocks (Spectre side-channel risk), browsers disable `SharedArrayBuffer` unless the top-level document serves both `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp` (`globalThis.crossOriginIsolated === true`).',
    examples: [
      {
        id: 'EX-L11-02-A',
        label: 'Zero-Copy Transferable ArrayBuffer Hand-off to Worker',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Browser Web Workers (WHATWG)',
        verification: 'spec_reasoned_browser',
        code: `const bytes = new Uint8Array(1024 * 1024); // 1 MB buffer
console.log('before transfer:', bytes.byteLength); // 1048576

// Second argument transfers ownership of bytes.buffer in O(1) — zero copy!
worker.postMessage({ buffer: bytes.buffer }, [bytes.buffer]);
console.log('after transfer:', bytes.byteLength); // 0 (neutered/detached on main thread!)`,
        caption: 'After transferring an ArrayBuffer, the sender can no longer read it — preventing data races by construction.',
        annotations: [
          { line: 1, note: 'Allocates 1 MB contiguous typed-array memory.' },
          { line: 5, note: 'Transfers ownership pointer to the Worker thread without duplicating 1 MB of RAM.' },
          { line: 6, note: 'Sender view detaches immediately to byteLength === 0 (single-owner safety).' },
        ],
      },
    ],
    whenToUse: [
      'Move sustained CPU tasks (>50ms) like video/image processing, fuzzy search indexing, CSV parsing, or WASM codecs into Web Workers.',
      'Use Transferable `[buffer]` whenever moving large binary buffers across threads.',
    ],
    whenNotToUse: [
      'Do not spawn a Worker for tiny 0.2ms operations (thread startup & `postMessage` serialization cost more than the work itself!).',
    ],
    alternatives: [
      { name: 'Chunked scheduling (`scheduler.yield()` / `setTimeout`)', tradeoffs: 'Simpler when tasks touch the DOM directly and stay under a few milliseconds per slice.' },
    ],
    commonMistakes: [
      'Trying to call `document.querySelector()` inside a Web Worker (Workers have zero DOM access).',
      'Trying to read `bytes[0]` on the Main Thread after transferring `bytes.buffer`.',
    ],
    edgeCases: [
      'Dedicated Workers serve one tab; Shared Workers serve multiple same-origin tabs (limited Safari history — check Can I Use); Service Workers act as programmable network proxies.',
      'Check `globalThis.crossOriginIsolated` before constructing a `SharedArrayBuffer`.',
    ],
    realWorldUse: 'Figma WASM canvas, Squoosh image compression, VS Code Web extension host, and Google Meet background blur.',
    crossCutting: {
      security: 'COOP/COEP cross-origin isolation gates `SharedArrayBuffer` against speculative-execution timing leaks.',
      performance: 'Zero-copy Transferables keep frame times flat when processing multi-megabyte media.',
    },
    linkedQuestionIds: ['DEBUG-11-01', 'CONCEPT-11-02', 'QB-11-M02', 'QB-11-M03'],
    revisionSummary: [
      'Web Workers run off the Main Thread with zero DOM access; talk via `postMessage`.',
      'Transferables (`[buf]`) move `ArrayBuffer` ownership in O(1) and detach the sender view.',
      '`SharedArrayBuffer` + `Atomics` (`Atomics.pause` Stage 4 / exp. ES2027) require COOP/COEP cross-origin isolation.',
    ],
    sources: ['SRC-WHATWG-HTML', 'SRC-TC39', 'SRC-MDN'],
  },
];
