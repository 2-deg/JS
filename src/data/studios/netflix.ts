import type { EngineeringStudio } from '../../types/schema';

export const NETFLIX_STUDIO: EngineeringStudio = {
  id: 'ST-04',
  slug: 'netflix',
  title: 'Netflix-Style Adaptive Media Catalog Studio',
  inspiredBy: 'Netflix-style streaming catalogs (original educational reconstruction)',
  category: 'Media & Performance',
  readingMinutes: 8,
  epistemicLabel: 'Illustrative Reconstruction — models public Web standards (IntersectionObserver, aspect-ratio, responsive srcset/AVIF, ARIA roving tabindex, MSE concepts). Not proprietary Netflix source code.',
  overview: 'A streaming home screen juggles hundreds of high-resolution posters across horizontal carousels on phones, laptops, and smart TVs without shifting layout, exhausting memory, or breaking keyboard focus. Trace how media catalogs stay responsive from first byte to horizontal scroll.',
  relatedChapters: ['CH01', 'CH09', 'CH11', 'CH15', 'CH16'],
  relatedLessons: ['LES-01-04', 'LES-09-01', 'LES-11-01', 'LES-15-01', 'LES-16-01'],
  extraDiagramIds: ['DIAG-ST04-NETFLIX'],
  hotspots: [
    {
      id: 'hs-nf-hero',
      region: 'Header / URL',
      label: 'Hero Billboard & Trailer Preview',
      summary: 'Above-the-fold featured title reserves exact dimensions and loads eagerly (fetchpriority="high") while optional muted preview waits for idle time.',
      jsApi: 'HTMLImageElement.fetchPriority, prefers-reduced-motion',
      events: 'load, error, media change',
      network: 'Preloaded AVIF/WebP hero poster from CDN edge',
      failure: 'If trailer fails or Save-Data / reduced motion is active, keep static poster + primary Play CTA.',
      security: 'Never interpolate title metadata via innerHTML; validate image URLs against trusted HTTPS CDN origins.',
      relatedLessons: ['LES-01-04', 'LES-15-01'],
    },
    {
      id: 'hs-nf-row',
      region: 'Primary View',
      label: 'Virtualized Horizontal Carousel Row',
      summary: 'Only visible posters plus a small overscan window mount in the DOM so a 20-row catalog stays fast even on low-RAM TVs.',
      jsApi: 'IntersectionObserver (rootMargin: "200px"), DocumentFragment',
      events: 'scroll (passive), pointerdown, keydown (ArrowLeft/Right)',
      network: 'Lazy-loaded srcset artwork scaled to devicePixelRatio',
      failure: 'Broken artwork swaps to a clean styled title fallback card without collapsing row height.',
      security: 'Escape alt attributes cleanly via DOM property img.alt = title.',
      relatedLessons: ['LES-11-01', 'LES-15-01'],
    },
    {
      id: 'hs-nf-modal',
      region: 'Sidebar / Controls',
      label: 'Title Detail Preview Modal (<dialog>)',
      summary: 'Clicking or pressing Enter opens a native <dialog> trap keeping keyboard focus inside until Escape returns focus to the triggering card.',
      jsApi: 'HTMLDialogElement.showModal(), History.pushState',
      events: 'click, cancel (Escape), close, popstate',
      network: 'On-demand GET /api/titles/:id for episode list & captions metadata',
      failure: 'Show cached summary immediately + retry button if episode metadata times out.',
      security: 'Treat synopsis/credits as plain text nodes; disable unsafe deep-link protocols.',
      relatedLessons: ['LES-09-01', 'LES-14-01'],
    },
    {
      id: 'hs-nf-resume',
      region: 'Action Bar',
      label: 'Continue Watching Progress Sync',
      summary: 'Playback timestamps flush periodically and on visibilitychange via sendBeacon so closing a laptop keeps exact resume position.',
      jsApi: 'navigator.sendBeacon, visibilitychange, localStorage cache',
      events: 'timeupdate (throttled), pagehide, visibilitychange',
      network: 'POST /api/progress with titleId + positionMs + updatedAt',
      failure: 'Queue latest position locally and apply last-write-wins timestamp merge on reconnect.',
      security: 'Server verifies user session cookie owns the profile before updating watch history.',
      relatedLessons: ['LES-11-02', 'LES-10-02'],
    },
  ],
  stages: [
    { order: 1, title: 'Reserve Layout Before Bytes Arrive', actor: 'Browser', summary: 'Every poster slot specifies CSS aspect-ratio: 16 / 9 before image loading starts so Cumulative Layout Shift stays near 0.00.', jsConcepts: 'CSS aspect-ratio, CLS, intrinsic sizing', relatedLessons: ['LES-01-04', 'LES-15-01'] },
    { order: 2, title: 'Eager Hero, Lazy Catalog', actor: 'Network', summary: 'The hero image uses fetchpriority="high" with zero lazy delay, while below-the-fold rows attach IntersectionObserver with rootMargin so posters arrive right before scroll.', jsConcepts: 'IntersectionObserver, loading="lazy", srcset/sizes', relatedLessons: ['LES-11-01'] },
    { order: 3, title: 'Windowed Horizontal Row Rendering', actor: 'JS Runtime', summary: 'Compute visible card slice [start, end] from scrollLeft / cardWidth plus overscan buffer; swap nodes cleanly in one DocumentFragment instead of mounting 500 posters.', jsConcepts: 'Array.slice(), scrollLeft math, DocumentFragment', relatedLessons: ['LES-15-01'] },
    { order: 4, title: 'Roving-Tabindex TV & Keyboard Navigation', actor: 'User', summary: 'Each row exposes one tabIndex=0 anchor; ArrowLeft/ArrowRight shift active index inside the row without forcing keyboard users to Tab 200 times.', jsConcepts: 'WAI-ARIA roving tabindex, focus(), keydown', relatedLessons: ['LES-09-01'] },
    { order: 5, title: 'Throttled Continue-Watching Beacon', actor: 'Storage', summary: 'On pagehide/visibilitychange, emit resume position via navigator.sendBeacon so tab dismissal never loses progress.', jsConcepts: 'pagehide, sendBeacon, timestamp conflict resolution', relatedLessons: ['LES-11-02'] },
  ],
  examples: [
    {
      id: 'EX-ST04-A',
      label: 'Horizontal Carousel Window Calculator (Zero DOM Thrash)',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Pure JS Calculation (Illustrative)',
      verification: 'verified_node_v22',
      code: `function computeRowWindow(scrollLeft, viewportWidth, cardWidth, totalItems, overscan = 2) {
  const firstVisible = Math.floor(scrollLeft / cardWidth);
  const visibleCount = Math.ceil(viewportWidth / cardWidth);
  const start = Math.max(0, firstVisible - overscan);
  const end = Math.min(totalItems, firstVisible + visibleCount + overscan);
  return { start, end, offsetPx: start * cardWidth, rendered: end - start };
}

console.log(computeRowWindow(1200, 960, 240, 80));`,
      expectedOutput: '{ start: 3, end: 11, offsetPx: 720, rendered: 8 }',
      caption: 'Only 8 cards live in the DOM out of 80 — while offsetPx positions them smoothly inside the full scroll track.',
      annotations: [
        { line: 2, note: 'Math.floor finds the leftmost visible card index from current horizontal scroll offset.' },
        { line: 4, note: 'Overscan mounts 2 extra cards off each edge so rapid scrolling never shows empty boxes.' },
        { line: 6, note: 'offsetPx drives a single GPU-friendly transform: translateX(...) rather than mutating layout left/top.' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'CDN artwork fails on row 3', impact: 'Collapsed box or broken icon breaks grid rhythm', recovery: 'Maintain fixed aspect-ratio box and display accessible text title placeholder.' },
    { scenario: 'User scrolls rapidly across 15 rows', impact: 'Queued image decodes stall main thread', recovery: 'Use img.decoding = "async" and cancel unmounted row observers via disconnect().' },
    { scenario: 'Reduced-motion OS preference enabled', impact: 'Autoplay billboard previews cause discomfort', recovery: 'Check matchMedia("(prefers-reduced-motion: reduce)") before starting any motion.' },
  ],
  alternatives: [
    'CSS scroll-snap-type: x mandatory handles smooth carousel snapping natively without JS drag math.',
    'Native <img> loading="lazy" covers simple vertical catalogs without custom IntersectionObserver logic.',
  ],
  accessibilityNotes: [
    'Implement roving tabindex so Tab jumps between rows and Arrow keys move between titles.',
    'Respect prefers-reduced-motion by disabling autoplay hover previews.',
    'Return focus to the exact poster button when closing a detail <dialog>.',
  ],
  performanceNotes: [
    'Never put loading="lazy" on the above-the-fold hero LCP image.',
    'Prefer transform: translateX() over animating margin-left/left to stay on the compositor thread.',
  ],
  securityNotes: [
    'Verify poster CDN origins and serve user-uploaded artwork from a separate cookieless host.',
    'Use textContent for titles, synopses, and genre pills to prevent stored XSS.',
  ],
  exercises: [
    'Add keyboard Home/End support to computeRowWindow so users can jump straight to the first or last title.',
    'Write a small helper that clamps active card index when a filtered row shrinks from 20 cards to 3.',
  ],
  sources: ['SRC-WHATWG-HTML', 'SRC-W3C', 'SRC-WEBDEV', 'SRC-MDN'],
};
