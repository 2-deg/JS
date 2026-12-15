import type { ConceptLesson } from '../../types/schema';

export const CH15_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-15-01',
    chapterId: 'CH15',
    order: 1,
    title: 'Core Web Vitals (LCP, INP, CLS), Frame Budgets, Batching & Virtualization',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['W3C', 'WHATWG', 'V8 Engine-Specific'],
    prerequisites: ['LES-01-04', 'LES-08-01'],
    openingProblem: {
      scenario: 'A product page scores "fast" on desktop fiber, yet real Android users complain it jumps sideways while loading images, lags 400ms on tapping "Filter", and waits 4 seconds for the hero photo.',
      question: 'Which three user-centric metrics measure loading, responsiveness, and visual stability — and what fixes each?',
      reveal: '**Core Web Vitals:** **LCP** (Largest Contentful Paint ≤ 2.5s — optimize hero image/CSS/TTFB), **INP** (Interaction to Next Paint ≤ 200ms — break up >50ms Main Thread tasks & debounce heavy renders), and **CLS** (Cumulative Layout Shift ≤ 0.1 — reserve `width`/`height` or `aspect-ratio` on images/embeds)!',
    },
    whatItIs: 'Real performance engineering measures *first*, then fixes the biggest bottleneck — usually network bytes or Main Thread blocking, rarely micro-syntax tricks:\n- **Loading (LCP ≤ 2.5s):** Lazy-load non-critical routes (`import()`), preload the LCP image (`fetchpriority="high"`), eliminate render-blocking CSS/fonts, compress assets (Brotli/WOFF2).\n- **Responsiveness (INP ≤ 200ms):** Stay inside the ~16.6ms frame budget for 60fps animations (animate `transform`/`opacity` only!), avoid **layout thrashing** (interleaved style writes + layout reads), and virtualize 10,000-row lists (render only the ~30 visible rows!).\n- **Stability (CLS ≤ 0.1):** Always specify `width`/`height` or CSS `aspect-ratio` on images, ads, and skeleton placeholders; reserve banner space before async content arrives.',
    whyItExists: 'Speed correlates directly with user retention and mobile accessibility — a 200ms laptop micro-benchmark hides a 1,500ms stutter on a mid-range phone!',
    internals: 'Every time JS mutates a layout-affecting style (`el.style.width = ...`) and immediately reads geometry (`el.offsetWidth`), the browser is forced to abandon lazy batching and run a **synchronous forced reflow** right then and there. Read all geometry *first*, then write all styles *second* (or schedule visual updates inside `requestAnimationFrame`).',
    examples: [
      {
        id: 'EX-L15-01-A',
        label: 'Avoiding Forced Synchronous Reflow (Layout Thrashing)',
        role: 'alternative',
        language: 'js',
        runtimeLabel: 'Browser Rendering Pipeline',
        verification: 'spec_reasoned_browser',
        code: `// ❌ Bad: read → write → read → write forces N synchronous Layouts inside loop!
// for (const card of cards) {
//   card.style.height = \`\${card.offsetHeight + 10}px\`;
// }

// ✅ Good: batch ALL reads first, then ALL writes second = 1 single Layout!
const heights = cards.map((card) => card.offsetHeight);
cards.forEach((card, i) => {
  card.style.height = \`\${heights[i] + 10}px\`;
});`,
        caption: 'Separating the DOM read phase from the DOM write phase cuts O(N) forced reflows down to 1!',
        annotations: [
          { line: 7, note: 'Reads cached layout values cleanly before any node becomes invalidated.' },
          { line: 8, note: 'Applies all style mutations together; browser runs ONE single Layout pass afterward.' },
        ],
      },
    ],
    whenToUse: [
      'Measure real-user vitals (`PerformanceObserver` / Lighthouse / WebPageTest) on throttled mid-tier mobile profiles.',
      'Code-split heavy routes (just like Trace lazy-loads textbook chapters & question packs!).',
    ],
    whenNotToUse: [
      'Never spend hours micro-benchmarking `for` vs `.forEach` on a 12-item array while shipping a 3 MB hero PNG!',
    ],
    alternatives: [
      { name: 'CSS content-visibility: auto', tradeoffs: 'Skips off-screen Layout & Paint natively for long articles/feeds without complex JS virtualization.' },
    ],
    commonMistakes: [
      'Animating `top`, `left`, `width`, or `height` instead of GPU-composited `transform: translate(...)`.',
      'Adding `loading="lazy"` to the **above-the-fold LCP hero image** (delays your main visual!).',
    ],
    edgeCases: [
      'Always test performance on **production builds** (`npm run build`), never unminified dev servers.',
    ],
    realWorldUse: 'Trace’s RC Task 2 split the `516 kB` question chunk into 3 lazy chapter packs (`~160 kB` each) and keeps entry JS at `27.7 kB` gzip with zero Vite warnings.',
    crossCutting: {
      accessibility: 'Honor `@media (prefers-reduced-motion: reduce)` for all JS and CSS animations.',
    },
    linkedQuestionIds: ['MCQ-15-01', 'DESIGN-15-01', 'CODING-15-01', 'CONCEPT-15-01'],
    revisionSummary: [
      'CWV targets: **LCP ≤ 2.5s**, **INP ≤ 200ms**, **CLS ≤ 0.1**.',
      'Animate `transform`/`opacity` only; batch reads before writes to prevent layout thrashing.',
      'Split lazy chunks and measure on production builds + throttled mobile CPUs.',
    ],
    sources: ['SRC-WEBDEV', 'SRC-MDN', 'SRC-W3C'],
  },
];
