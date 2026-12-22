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
      reveal: '**Core Web Vitals** are evaluated at the 75th percentile of real-user field data: **LCP** (Largest Contentful Paint, good ≤ 2.5s), **INP** (Interaction to Next Paint, good ≤ 200ms), and **CLS** (Cumulative Layout Shift, good ≤ 0.1). Optimize the LCP candidate, reduce main-thread work, and reserve space for late content.',
    },
    whatItIs: 'Real performance engineering measures *first*, then fixes the biggest bottleneck:\n- **Loading (LCP):** Optimize the actual largest contentful element, lazy-load non-critical routes (`import()`), consider `fetchpriority="high"` for a critical image, eliminate render-blocking CSS/fonts, and compress assets (Brotli/WOFF2). Good real-user LCP is ≤ 2.5s at p75.\n- **Responsiveness (INP):** Reduce long tasks and avoid forced layout. Good real-user INP is ≤ 200ms at p75; a ~16.6ms frame budget applies to 60fps rendering, not to every interaction.\n- **Stability (CLS):** Specify `width`/`height` or CSS `aspect-ratio` where appropriate and reserve space for late content. Good real-user CLS is ≤ 0.1 at p75.',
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
        caption: 'Separating DOM reads from writes avoids forcing a synchronous layout after every iteration; the browser can batch the remaining work.',
        annotations: [
          { line: 7, note: 'Reads cached layout values cleanly before any node becomes invalidated.' },
          { line: 8, note: 'Applies style mutations after the reads, allowing the browser to batch layout work instead of forcing it after every write.' },
        ],
      },
    ],
    whenToUse: [
      'Measure real-user vitals with tools such as `web-vitals`/`PerformanceObserver`, and use Lighthouse or WebPageTest for controlled lab profiling on representative throttled profiles.',
      'Code-split heavy routes (just like Trace lazy-loads textbook chapters & question packs!).',
    ],
    whenNotToUse: [
      'Never spend hours micro-benchmarking `for` vs `.forEach` on a 12-item array while shipping a multi-megabyte hero image!',
    ],
    alternatives: [
      { name: 'CSS content-visibility: auto', tradeoffs: 'Can skip rendering work for off-screen content in long articles/feeds; test sizing and scroll-position behavior before adopting it.' },
    ],
    commonMistakes: [
      'Animating `top`, `left`, `width`, or `height` when those properties trigger layout/paint; `transform` and `opacity` are often cheaper but still need measurement.',
      'Adding `loading="lazy"` to the actual above-the-fold LCP candidate can delay its discovery and paint.',
    ],
    edgeCases: [
      'Always test performance on **production builds** (`npm run build`), never unminified dev servers.',
    ],
    realWorldUse: 'Trace lazy-loads chapter and question packs so the initial page does not download the entire curriculum; measure the production bundle rather than relying on a fixed size claim.',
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
