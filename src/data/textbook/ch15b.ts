import type { ConceptLesson } from '../../types/schema';

export const CH15B_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-15-02',
    chapterId: 'CH15',
    order: 2,
    title: '60fps Frame Budgets, Layout Thrashing & Compositor Animations',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['W3C', 'V8 Engine-Specific'],
    prerequisites: ['LES-15-01'],
    openingProblem: {
      scenario: 'Animating a sidebar width from `0px` to `300px` using `setInterval` drops mobile scrolling to choppy 20fps while consuming battery fast.',
      question: 'Which two CSS properties let the GPU animate smoothly without re-running Layout or Paint on every frame?',
      reveal: '**`transform`** (`translateX`, `scale`) and **`opacity`**! Animating them skips CPU Style/Layout/Paint and composites straight on the GPU inside `requestAnimationFrame` / CSS transitions.',
    },
    whatItIs: 'At 60Hz, every frame gets only **16.6ms** total (8.3ms at 120Hz!) across JavaScript → Style → Layout → Paint → GPU Composite. **Layout Thrashing** occurs when code writes a style (`el.style.width = ...`) and immediately reads a geometry property (`el.offsetWidth`) inside a loop, forcing dozens of synchronous layout passes inside one single frame!',
    whyItExists: 'Smooth transitions and responsive sliders build instant trust; janky 200ms stalls make web apps feel broken on mid-range Android devices.',
    internals: 'Batch ALL DOM geometry reads together first, store numbers in plain JS variables, THEN perform ALL DOM style writes together — or schedule updates inside `requestAnimationFrame()` so writes sync directly to the screen’s refresh cycle.',
    examples: [
      {
        id: 'EX-L15-02-A',
        label: 'Batching Reads Before Writes (Zero Thrash)',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Browser DOM API (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `function growCardsCleanly(cards, deltaPx) {
  // Phase 1: ALL reads (1 clean layout snapshot!)
  const widths = cards.map((el) => el.offsetWidth);
  // Phase 2: ALL writes (no interleaved forced reflow!)
  cards.forEach((el, i) => {
    el.style.transform = \`scaleX(\${(widths[i] + deltaPx) / widths[i]})\`;
  });
}`,
        caption: 'Separating read and write phases turns 200 forced synchronous layouts into **1**.',
        annotations: [
          { line: 3, note: 'Reads geometry cleanly before anything invalidates style/layout.' },
          { line: 6, note: 'Using `transform` avoids invalidating sibling elements’ geometry too!' },
        ],
      },
      {
        id: 'EX-L15-02-B',
        label: 'Dirty-Flag requestAnimationFrame Batcher',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Browser Frame Helper (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `function createRafBatcher(render) {
  let scheduled = false;
  return () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      render();
    });
  };
}`,
        caption: 'Even if 150 `pointermove` or SSE events fire between frames, `render()` runs strictly **once**!',
        annotations: [
          { line: 4, note: 'Coalesces bursty events automatically inside the current frame budget.' },
        ],
      },
    ],
    whenToUse: ['Animations (`transform`/`opacity`), scroll/drag loops (`rAF` batching), bulk DOM adjustments.'],
    whenNotToUse: ['Do not spam `will-change: transform` on hundreds of elements (each promoted layer wastes GPU VRAM!).'],
    alternatives: [{ name: 'CSS transitions & `@media (prefers-reduced-motion: reduce)`', tradeoffs: 'Declarative, simpler, hardware-accelerated, and honors user accessibility settings effortlessly.' }],
    commonMistakes: ['Calling `el.getBoundingClientRect()` right after mutating classes inside a loop.', 'Animating `top`/`left`/`width`/`height`/`box-shadow` on low-end mobile devices.'],
    edgeCases: ['`requestAnimationFrame` automatically pauses inside background tabs — never rely on `rAF` for wall-clock countdown timers!'],
    realWorldUse: 'Netflix horizontal carousel `translateX` (ST-04), Maps drag canvas (ST-07), Observability chart redraws (ST-18).',
    revisionSummary: ['60fps = 16.6ms budget per frame.', 'Batch DOM reads first, then DOM writes.', 'Animate `transform`/`opacity` and always respect `prefers-reduced-motion`.'],
    linkedQuestionIds: [],
    sources: ['SRC-WEBDEV', 'SRC-MDN'],
  },
  {
    id: 'LES-15-03',
    chapterId: 'CH15',
    order: 3,
    title: 'Diagnosing Memory Leaks: Listeners, Timers, Detached DOM & Caches',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['V8 Engine-Specific', 'Community Pattern'],
    prerequisites: ['LES-15-01'],
    openingProblem: {
      scenario: 'A single-page dashboard opens cleanly at 45 MB RAM. After switching between tabs for 30 minutes, heap usage climbs steadily to 900 MB until the browser kills the tab with "Aw, Snap!".',
      question: 'Why did JavaScript’s automatic Garbage Collector refuse to free objects from closed tabs?',
      reveal: 'Garbage Collection ONLY reclaims **unreachable** objects! Forgotten `window` event listeners, active `setInterval` callbacks, global arrays holding detached DOM nodes, or uncapped `Map` caches remain reachable from GC roots forever.',
    },
    whatItIs: 'A **memory leak** in GC languages is unintentional **object retention**. The 4 classic browser leak classes are: (1) unremoved global listeners (`window`/`document`), (2) forgotten `setInterval` / open `EventSource` / `WebSocket` handles, (3) **Detached DOM trees** referenced inside JS arrays/closures, and (4) **unbounded caches** (`cache.set(url, body)` with no eviction cap!).',
    whyItExists: 'Short scripts mask leaks; long-lived SPAs, music players, mail clients, and TV dashboards (ST-18) accumulate leaks until crashing.',
    internals: 'Use DevTools **Memory → Heap Snapshot** comparison (take Snapshot 1 → open & close route 5× → take Snapshot 2 → filter *"Detached HTMLElement"* or *"Objects allocated between Snapshot 1 and 2"*) and read the **Retainers** path back to the GC root holding it alive.',
    examples: [
      {
        id: 'EX-L15-03-A',
        label: 'One-Call Teardown With AbortController Signal',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Browser DOM API (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `function mountShortcuts(onSave) {
  const ac = new AbortController();
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 's') onSave();
  }, { signal: ac.signal });
  window.addEventListener('resize', () => {}, { signal: ac.signal });
  return () => ac.abort(); // Tears down ALL listeners at once!
}`,
        caption: 'One `{ signal }` kills the entire category of mismatched `.bind()` / `removeEventListener` leaks!',
        annotations: [
          { line: 5, note: 'Works cleanly for `keydown`, `resize`, `scroll`, AND `fetch` requests inside the same view.' },
        ],
      },
      {
        id: 'EX-L15-03-B',
        label: 'Capping In-Memory Arrays & Maps Strictly',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function pushBounded(log, entry, max = 3) {
  log.push(entry);
  if (log.length > max) log.shift();
  return log;
}
const history = [];
['a', 'b', 'c', 'd'].forEach((x) => pushBounded(history, x));
console.log(history);`,
        expectedOutput: "[ 'b', 'c', 'd' ]",
        caption: 'Every growing cache, log array, or undo stack MUST have an explicit upper bound or LRU eviction rule!',
        annotations: [
          { line: 3, note: 'For huge queues (>10k items), use a `Float64Array` ring buffer (ST-18) so eviction stays O(1).' },
        ],
      },
    ],
    whenToUse: ['Return a cleanup function from every mount/subscription; cap every cache, undo stack, and telemetry buffer explicitly.'],
    whenNotToUse: ['Do not optimize micro-allocations before measuring — hunt genuine retained-growth sawtooth plateaus in DevTools Memory snapshots first!'],
    alternatives: [{ name: '`WeakMap` / `WeakSet` for per-object caches', tradeoffs: 'Automatically drops entries when the key object is collected — zero manual teardown needed.' }],
    commonMistakes: ['Calling `setInterval` inside a route render without `clearInterval` on route exit.', 'Pushing every DOM row into a module-level array that never clears.'],
    edgeCases: ['`console.log(bigObj)` left open in DevTools can retain `bigObj` in memory until the console clears!'],
    realWorldUse: 'Observability dashboard ring buffer (ST-18), bounded doc-editor undo history (ST-15), Search LRU cache (ST-02).',
    revisionSummary: ['GC frees *unreachable* objects — leaks happen via accidental live references.', 'Check 4 suspects: listeners, timers/streams, detached DOM, unbounded caches.', 'Use `AbortController`, `WeakMap`, and explicit caps everywhere.'],
    linkedQuestionIds: [],
    sources: ['SRC-V8-MAGLEV', 'SRC-WEBDEV', 'SRC-MDN'],
  },
  {
    id: 'LES-15-04',
    chapterId: 'CH15',
    order: 4,
    title: 'Core Web Vitals in Practice: LCP, INP & CLS Engineering',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['W3C', 'Community Pattern'],
    prerequisites: ['LES-15-01'],
    openingProblem: {
      scenario: 'A storefront looks fast on a developer’s fiber laptop, yet mobile shoppers abandon it: the hero banner jumps down 180px after ads load, and clicking "Add to Cart" feels stuck for 420ms.',
      question: 'Which Core Web Vital corresponds to load speed, tap responsiveness, and visual stability?',
      reveal: '**LCP** (Largest Contentful Paint), **INP** (Interaction to Next Paint), and **CLS** (Cumulative Layout Shift). Their good thresholds are LCP ≤ 2.5s, INP ≤ 200ms, and CLS ≤ 0.1 at the 75th percentile of real-user field data.',
    },
    whatItIs: '**Core Web Vitals** measure loading (**LCP**), responsiveness (**INP**, a field assessment of interaction latency across a page visit, replacing FID), and stability (**CLS**). Good status is assessed at p75 of real-user field data: LCP ≤ 2.5s, INP ≤ 200ms, and CLS ≤ 0.1.',
    whyItExists: 'Synthetic lab benchmarks miss slow phones, high-latency 4G links, and heavy hydration pauses that real users feel daily.',
    internals: 'Key concrete levers: (1) **LCP** → prioritize the actual LCP candidate, consider preload/`fetchpriority="high"`, avoid lazy-loading an above-the-fold hero, and reduce render-blocking bytes; (2) **INP** → break up long tasks, defer nonessential analytics, and avoid layout thrashing; (3) **CLS** → specify `width`/`height` or CSS `aspect-ratio` where appropriate and reserve space for late-loading content.',
    examples: [
      {
        id: 'EX-L15-04-A',
        label: 'Hero Image Priority vs Below-the-Fold Lazy Loading',
        role: 'reference',
        language: 'html',
        runtimeLabel: 'HTML Markup Best Practice',
        verification: 'spec_reasoned_browser',
        code: `<!-- Hero LCP image: eager + high priority + reserved dimensions -->
<img src="hero.avif" width="1200" height="675" fetchpriority="high" alt="Featured lesson" />
<!-- Below-the-fold card: lazy + async decode + reserved aspect ratio -->
<img src="card.avif" width="400" height="225" loading="lazy" decoding="async" alt="Card preview" />`,
        caption: 'Explicit `width` + `height` can let the browser reserve an aspect ratio before the image loads; avoid lazy-loading the actual LCP candidate.',
        annotations: [
          { line: 2, note: 'Prioritize the actual LCP candidate; preloading is useful only when profiling shows it helps.' },
          { line: 4, note: 'Lazy-loading below-the-fold media can defer offscreen work; dimensions can reserve layout space.' },
        ],
      },
      {
        id: 'EX-L15-04-B',
        label: 'Quick Threshold Classifier Helper',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function gradeVitals({ lcpMs, inpMs, cls }) {
  return {
    lcp: lcpMs <= 2500 ? 'good' : lcpMs <= 4000 ? 'needs-work' : 'poor',
    inp: inpMs <= 200 ? 'good' : inpMs <= 500 ? 'needs-work' : 'poor',
    cls: cls <= 0.1 ? 'good' : cls <= 0.25 ? 'needs-work' : 'poor',
  };
}
console.log(gradeVitals({ lcpMs: 1800, inpMs: 110, cls: 0.02 }));`,
        expectedOutput: "{ lcp: 'good', inp: 'good', cls: 'good' }",
        caption: 'This helper classifies a supplied measurement; it does not calculate INP or evaluate p75. Collect field data across representative users and use lab tools separately for controlled profiling.',
        annotations: [
          { line: 2, note: 'Official Web Vitals "good" thresholds: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1.' },
        ],
      },
    ],
    whenToUse: ['Every user-facing site: reserve media dimensions where appropriate, lazy-split JS chunks, reduce long tasks, and prioritize the actual LCP candidate.'],
    whenNotToUse: ['Do not ship heavy unused JS polyfills or blindly chase a synthetic 100/100 score while breaking accessibility!'],
    alternatives: [{ name: 'Server-rendered / prerendered static HTML shells', tradeoffs: 'Can deliver readable HTML before client JavaScript boots; validate caching, navigation, and hydration behavior.' }],
    commonMistakes: ['Lazy-loading the actual above-the-fold LCP candidate.', 'Inserting cookie/promo banners into layout after content has painted.'],
    edgeCases: ['Web fonts without `font-display: swap` can hide text (FOIT); self-hosted subsetted `.woff2` files can reduce transfer cost, but font loading still needs measurement.'],
    realWorldUse: 'Reserve image/embed dimensions, prioritize the real LCP element, reduce main-thread work, and measure p75 field data on representative devices.',
    revisionSummary: ['Good CWV thresholds are LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at p75.', 'Avoid lazy-loading the actual hero/LCP candidate.', 'Measure real-user field data as well as controlled lab profiles.'],
    linkedQuestionIds: [],
    sources: ['SRC-WEBDEV', 'SRC-MDN'],
  },
];
