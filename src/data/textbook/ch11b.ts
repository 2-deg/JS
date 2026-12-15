import type { ConceptLesson } from '../../types/schema';

export const CH11B_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-11-03',
    chapterId: 'CH11',
    order: 3,
    title: 'Client-Side Routing, History API & URL-as-State Discipline',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-11-01'],
    openingProblem: {
      scenario: 'A learner builds an SPA router with `el.addEventListener("click", (e) => { e.preventDefault(); navigate(a.href); })`. Immediately, Ctrl+Click stops opening new tabs, external GitHub links break, and pressing Back leaves the wrong title announced.',
      question: 'Which exact guard conditions must an SPA link interceptor check before calling `e.preventDefault()`?',
      reveal: 'Intercept ONLY primary unmodified left-clicks (`button === 0 && !metaKey && !ctrlKey && !shiftKey && !altKey`) on same-origin links without `target="_blank"` or `download`!',
    },
    whatItIs: 'The **History API** (`pushState`, `replaceState`, `popstate`) lets SPAs update the address bar cleanly without full page reloads while keeping URLs bookmarkable and shareable. Encoding filters, active tabs, and search queries in **`URLSearchParams`** makes the URL your single source of truth.',
    whyItExists: 'Full-page refreshes work automatically for traditional links — SPAs must deliberately restore scroll position, document `<title>`, focus on the new `<h1>`, and Back/Forward behavior so users lose zero native browser ergonomics.',
    internals: 'Note `history.pushState()` does **NOT** fire the `popstate` event (`popstate` fires only on Back/Forward or `history.back()`). Static hosts must serve `index.html` or prerendered route shells (like Trace’s 46 prerendered routes!) so refreshing `/studios/youtube` returns `200 OK` instead of `404`!',
    examples: [
      {
        id: 'EX-L11-03-A',
        label: 'Safe SPA Link Click Guard (Pure Function)',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function shouldInterceptLink({ button, metaKey, ctrlKey, shiftKey, altKey, target, hasDownload, hrefOrigin, pageOrigin }) {
  if (button !== 0 || metaKey || ctrlKey || shiftKey || altKey) return false;
  if (target && target !== '_self') return false;
  if (hasDownload) return false;
  return hrefOrigin === pageOrigin;
}
console.log(
  shouldInterceptLink({ button: 0, metaKey: true, ctrlKey: false, shiftKey: false, altKey: false, target: '', hasDownload: false, hrefOrigin: 'https://a.test', pageOrigin: 'https://a.test' }),
  shouldInterceptLink({ button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, target: '', hasDownload: false, hrefOrigin: 'https://a.test', pageOrigin: 'https://a.test' })
);`,
        expectedOutput: 'false true',
        caption: 'Ctrl/Cmd+Click passes straight through to the browser so power users can open chapters in background tabs natively!',
        annotations: [
          { line: 2, note: 'Preserves middle-click (`button === 1`) and all modifier keys.' },
          { line: 5, note: 'External origins always navigate natively.' },
        ],
      },
      {
        id: 'EX-L11-03-B',
        label: 'Serializing Filter State Cleanly With URLSearchParams',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const params = new URLSearchParams({ ch: 'CH08', diff: 'hard' });
params.set('q', 'promise race');
console.log('?' + params.toString(), params.get('q'));`,
        expectedOutput: '?ch=CH08&diff=hard&q=promise+race promise race',
        caption: '`URLSearchParams` handles UTF-8 percent-encoding and decoding reliably — never concatenate `?q=` strings by hand!',
        annotations: [
          { line: 2, note: 'Encodes spaces/symbols automatically without breaking URL parsing.' },
        ],
      },
    ],
    whenToUse: ['SPAs with multi-view navigation, shareable filter dashboards (ST-06), persistent audio players (ST-10).'],
    whenNotToUse: ['Simple content sites where classic Multi-Page HTML navigation gives instant zero-JS resilience and automatic accessibility.'],
    alternatives: [{ name: 'Navigation API (progressive enhancement)', tradeoffs: 'Modern unified routing event API; check target browser support before dropping `popstate`.' }],
    commonMistakes: ['Using `pushState` on every keystroke instead of `replaceState` (breaks Back button!).', 'Forgetting to move keyboard focus and update `document.title` after swapping route DOM.'],
    edgeCases: ['Static SPA hosts return 404 on deep link refresh unless configured with prerendered shells or fallback routing.'],
    realWorldUse: 'Trace’s own router (`src/utils/router.ts` + 46 prerendered HTML shells) and GitHub-style deep links (ST-06).',
    revisionSummary: ['Intercept only unmodified left-clicks on same-origin non-download links.', 'Use `replaceState` while typing; `pushState` on committed navigation.', 'Update `document.title` and focus after every SPA route swap.'],
    linkedQuestionIds: [],
    sources: ['SRC-WHATWG-HTML', 'SRC-MDN'],
  },
  {
    id: 'LES-11-04',
    chapterId: 'CH11',
    order: 4,
    title: 'Choosing Browser Storage: Cookies vs `localStorage` vs `IndexedDB` vs Cache API',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-11-01'],
    openingProblem: {
      scenario: 'A webmail prototype stores 4,000 cached email JSON objects inside `localStorage` AND stores the user’s JWT access token right beside them. Result: clicking folders freezes the UI for 120ms, quota explodes past 5 MB, and any XSS script steals the token instantly!',
      question: 'Which browser storage layer belongs to auth tokens, tiny UI preferences, large offline datasets, and HTTP app shells?',
      reveal: '**`HttpOnly` Cookies** for session auth, **`localStorage`** (~5 MB sync) only for tiny prefs wrapped in `try/catch`, **`IndexedDB`** (async, 100s MB) for structured offline datasets, and **Cache API** for Service Worker HTTP responses!',
    },
    whatItIs: 'Browsers provide four purpose-built storage engines — each with radically different **size limits**, **sync vs async blocking**, **HTTP attachment**, and **XSS exposure**. Never pick one just because its API looks shortest!',
    whyItExists: 'Picking `localStorage` for everything introduces synchronous frame drops, quota crashes in private browsing, and avoidable XSS account takeovers.',
    internals: '`localStorage` blocks the Main Thread synchronously on reads/writes and accepts UTF-16 strings only (~5 MB per origin). `IndexedDB` uses async transactional storage cloning objects, `Blob`s, and `TypedArray`s directly off the UI thread. Remember browsers may **evict** origin storage under low disk space unless durable persistent storage is granted!',
    examples: [
      {
        id: 'EX-L11-04-A',
        label: 'Safe JSON localStorage Read/Write Wrapper',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Browser Storage (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `function savePref(storage, key, value) {
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false; // QuotaExceededError or blocked privacy mode!
  }
}
function loadPref(storage, key, fallback) {
  try {
    const raw = storage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback; // Corrupt JSON or blocked storage!
  }
}`,
        caption: 'Wrapping storage in `try/catch` AND accepting `storage` as a parameter keeps your app alive in private mode AND trivially unit-testable!',
        annotations: [
          { line: 5, note: 'Calling `setItem` without `try/catch` crashes whole pages on QuotaExceededError.' },
          { line: 12, note: 'Distinguish missing key (`raw === null`) from stored falsy values (`"false"`, `"0"`).' },
        ],
      },
      {
        id: 'EX-L11-04-B',
        label: 'Never Store Passwords, CVVs, or Auth Tokens in localStorage',
        role: 'failure',
        language: 'js',
        runtimeLabel: 'Security Boundary',
        verification: 'spec_reasoned_browser',
        code: `// AVOID: Any injected JS or compromised dependency can read localStorage!
// localStorage.setItem('auth_token', jwt);
// PREFER: Server sets Set-Cookie: session=...; HttpOnly; Secure; SameSite=Lax`,
        caption: 'JavaScript cannot read `HttpOnly` cookies at all — eliminating trivial token theft via `document.cookie` or `localStorage`.',
        annotations: [
          { line: 3, note: 'Always pair cookie auth with CSRF defenses (`SameSite=Lax` + anti-CSRF token for state writes).' },
        ],
      },
    ],
    whenToUse: ['Cookies = auth sessions; `localStorage` = theme/small prefs; `sessionStorage` = single-tab form draft (non-secret!); `IndexedDB` = offline mail/docs/chat outbox; Cache API = SW assets.'],
    whenNotToUse: ['Never treat client storage as permanent backup — users clear browsing data and OSes evict caches under disk pressure!'],
    alternatives: [{ name: 'Server database + Export/Import JSON backup', tradeoffs: 'Trace stays 100% local-only by design and exposes JSON Export/Import so learners keep control of progress.' }],
    commonMistakes: ['Saving sensitive secrets/JWTs in `localStorage`.', 'Ignoring `storage` event or `BroadcastChannel` for multi-tab sign-out consistency.'],
    edgeCases: ['In `localStorage`, the `storage` window event fires in **other** tabs of the same origin — NOT the tab that called `setItem()`.'],
    realWorldUse: 'Gmail IndexedDB + SW (ST-09), WhatsApp outbox (ST-05), Trace `storage.ts` progress backup (ST-16), Forms safe draft (ST-08).',
    revisionSummary: ['`HttpOnly` Cookies for auth; NEVER store tokens/CVVs in `localStorage`.', 'Always wrap `localStorage` in `try/catch`.', 'Use `IndexedDB` for large/structured offline data and Cache API for HTTP assets.'],
    linkedQuestionIds: [],
    sources: ['SRC-WHATWG-HTML', 'SRC-OWASP-DOMXSS', 'SRC-MDN'],
  },
  {
    id: 'LES-11-05',
    chapterId: 'CH11',
    order: 5,
    title: 'Service Worker Lifecycle, Offline Fallbacks & PWA Manifests',
    tier: 'advanced',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['W3C', 'WHATWG'],
    prerequisites: ['LES-11-04'],
    openingProblem: {
      scenario: 'A team deploys v2 of their app with a new Service Worker. Users hit Refresh once and still see v1 — confused until they close all tabs and reopen!',
      question: 'Why do browsers deliberately hold a newly installed Service Worker in the `waiting` state?',
      reveal: 'To protect open tabs! If v2 activated immediately while an open v1 tab lazily imported a deleted v1 chunk, the live app would crash mid-click. Waiting ensures each tab runs one coherent version.',
    },
    whatItIs: 'A **Service Worker** is a programmable background network proxy sitting between your pages and the network (requiring **HTTPS** or `localhost`). Lifecycle: **`register` → `install` (precache hashed shell) → `waiting` → `activate` (evict old caches) → `fetch` intercept**. Paired with a **Web App Manifest** (`manifest.webmanifest`), it enables offline launches and home-screen installability.',
    whyItExists: 'Turns fragile network-dependent web apps into instant, resilient offline-first experiences — essential on subways, flaky rural links, and static textbooks like Trace.',
    internals: 'Serve `sw.js` with `Cache-Control: no-cache` so browsers notice byte changes promptly. Bake a deterministic SHA-256 hash into `CACHE_NAME` (e.g., `tracejs-static-221cb901cdf9`) so `activate` deletes obsolete versions deterministically while leaving the live cache intact.',
    examples: [
      {
        id: 'EX-L11-05-A',
        label: 'Cache-First Strategy With Safe Fallback Skeleton',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Service Worker Pattern (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `async function cacheFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(req);
  if (cached) return cached;
  const fresh = await fetch(req);
  if (fresh.ok && req.method === 'GET') cache.put(req, fresh.clone());
  return fresh;
}`,
        caption: '`fresh.clone()` is mandatory because HTTP Response bodies are single-use readable streams!',
        annotations: [
          { line: 6, note: 'Check `fresh.ok` so you never poison the offline cache with a 404/500 page!' },
          { line: 6, note: 'Cloning lets Cache API store one copy while the browser consumes the other.' },
        ],
      },
      {
        id: 'EX-L11-05-B',
        label: 'Evicting Obsolete Cache Buckets on Activate',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Service Worker Pattern (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `async function pruneOldCaches(activeName, prefix = 'tracejs-static-') {
  const keys = await caches.keys();
  await Promise.all(
    keys
      .filter((k) => k.startsWith(prefix) && k !== activeName)
      .map((k) => caches.delete(k))
  );
}`,
        caption: 'Filtering by `prefix` ensures you never wipe an unrelated library or app cache on the same origin.',
        annotations: [
          { line: 5, note: 'Deletes only stale `tracejs-static-*` versions, keeping `activeName` untouched.' },
        ],
      },
    ],
    whenToUse: ['Static docs/textbooks (Trace!), offline mail/notes/POS tools, repeatable asset shells.'],
    whenNotToUse: ['Never cache personalized private API responses or auth endpoints unless cleared aggressively on sign-out!'],
    alternatives: [{ name: 'Plain HTTP `Cache-Control: immutable`', tradeoffs: 'Zero SW update complexity when full offline launch is not required.' }],
    commonMistakes: ['Caching `sw.js` itself or omitting `try/catch` around `cache.addAll` (one failed asset rejects the whole install!).'],
    edgeCases: ['Service Workers have zero access to `DOM`, `window`, or synchronous `localStorage`.'],
    realWorldUse: 'Trace’s own `public/sw.js` + `scripts/prerender-routes.mjs` SHA-256 manifest, verified offline by `tests/sw.test.ts` (ST-16).',
    revisionSummary: ['SW lifecycle: install → waiting → activate → fetch.', 'Always serve `sw.js` with `Cache-Control: no-cache`.', 'Clone responses before caching and check `res.ok` first!'],
    linkedQuestionIds: [],
    sources: ['SRC-W3C', 'SRC-WEBDEV', 'SRC-MDN'],
  },
  {
    id: 'LES-11-06',
    chapterId: 'CH11',
    order: 6,
    title: 'Web Workers, HiDPI Canvas Scaling & Media APIs',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-11-02'],
    openingProblem: {
      scenario: 'A crisp chart drawn on `<canvas width="400" height="200">` looks fuzzy on a Retina laptop screen, AND sorting 200,000 log rows before drawing locks the entire browser tab for 1.2 seconds!',
      question: 'How do you keep Canvas razor-sharp on HiDPI displays AND keep sorting off the UI thread?',
      reveal: 'Multiply the Canvas backing bitmap (`width`/`height`) by **`window.devicePixelRatio`** while calling `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)`, and move heavy parsing/sorting into a **Web Worker**!',
    },
    whatItIs: '**Web Workers** run JavaScript on a separate OS thread communicating via `postMessage` (structured clone or zero-copy `Transferable` buffers) with zero DOM access — keeping UI silky at 60fps. **HiDPI Canvas** scales drawing coordinates cleanly to physical pixels. **`HTMLMediaElement`** (`<audio>`/`<video>`) exposes playback state, `<track>` captions, and Media Session hardware controls.',
    whyItExists: 'Even the smartest async `Promise` still executes JS on the single Main Thread — true CPU parallelism in browsers requires Web Workers (or WASM inside Workers).',
    internals: '`postMessage(buf, [buf])` transfers ownership of an `ArrayBuffer` in O(1) without copying megabytes, detaching the sender’s buffer (`buf.byteLength === 0`). `SharedArrayBuffer` allows concurrent access only when cross-origin isolation headers (`COOP` + `COEP`) are set.',
    examples: [
      {
        id: 'EX-L11-06-A',
        label: 'HiDPI Canvas Sizing Helper',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Browser Canvas 2D (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `function resizeCanvasDpr(canvas, cssWidth, cssHeight) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.style.width = \`\${cssWidth}px\`;
  canvas.style.height = \`\${cssHeight}px\`;
  canvas.width = Math.round(cssWidth * dpr);
  canvas.height = Math.round(cssHeight * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}`,
        caption: 'Capping DPR at `2` avoids massive 9× pixel fill costs on 3x phones while remaining razor-sharp!',
        annotations: [
          { line: 8, note: '`setTransform` resets prior scale cleanly instead of compounding `ctx.scale` on every resize!' },
        ],
      },
      {
        id: 'EX-L11-06-B',
        label: 'Graceful Handling of Autoplay Blocked play() Promise',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Browser Media API (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `async function safePlay(mediaEl, showPlayPrompt) {
  try {
    await mediaEl.play();
  } catch (err) {
    if (err?.name === 'NotAllowedError') showPlayPrompt();
    else throw err;
  }
}`,
        caption: 'Modern browsers reject `mediaEl.play()` outside a user gesture — catch `NotAllowedError` cleanly instead of leaking console errors.',
        annotations: [
          { line: 5, note: 'Re-throw unexpected errors so broken media URLs stay visible in diagnostics.' },
        ],
      },
    ],
    whenToUse: ['Workers for CPU-heavy parsing, search indexing, image filters, crypto, or telemetry aggregation (ST-18); HiDPI scaling on every `<canvas>`.'],
    whenNotToUse: ['Do not spin up a Worker for tiny 2ms array sorts — `postMessage` serialization overhead can outweigh tiny jobs!'],
    alternatives: [{ name: 'SVG for sharp low-count charts/diagrams', tradeoffs: 'Automatically resolution-independent, CSS-themable, and natively accessible to screen readers (like Trace’s 101 SVG diagrams!).' }],
    commonMistakes: ['Calling `ctx.scale(dpr, dpr)` repeatedly on resize (zooms exponentially!) instead of `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)`.', 'Forgetting an HTML table / text fallback alongside Canvas visuals (invisible to screen readers!).'],
    edgeCases: ['Strict CSP requires `worker-src \'self\'` (or matching script origin) to load same-origin Workers.'],
    realWorldUse: 'Maps tile canvas (ST-07), Spotify persistent `<audio>` (ST-10), Observability Worker aggregator (ST-18).',
    revisionSummary: ['Workers run true parallel JS off the Main Thread (zero DOM access).', 'Use `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)` on Canvas resize.', 'Always provide accessible HTML text/table parity for Canvas graphics.'],
    linkedQuestionIds: [],
    sources: ['SRC-WHATWG-HTML', 'SRC-W3C', 'SRC-MDN'],
  },
];
