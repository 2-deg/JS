import type { EngineeringStudio } from '../../types/schema';

export const TRACE_LMS_STUDIO: EngineeringStudio = {
  id: 'ST-16',
  slug: 'trace-lms',
  title: 'Self-Hosted Learning Platform Studio (Trace Itself!)',
  inspiredBy: 'Trace’s own zero-execution static architecture (verified directly against this repo)',
  category: 'Architecture & Security',
  readingMinutes: 6,
  epistemicLabel: 'Verified Source Code — every claim in this studio corresponds directly to real files in this repository (2-deg/JS).',
  overview: 'Inspect the exact platform you are reading right now: Trace provides an 18-chapter, 94-lesson textbook, a 668-item quiz runner, 62 visualizers, 132 semantic diagrams, and offline Service Worker support without third-party client-side JavaScript runtime libraries or learner code execution.',
  relatedChapters: ['CH01', 'CH07', 'CH11', 'CH12', 'CH14', 'CH15'],
  relatedLessons: ['LES-01-06', 'LES-07-02', 'LES-11-01', 'LES-12-01', 'LES-14-01', 'LES-15-01'],
  extraDiagramIds: ['DIAG-ST16-TRACE'],
  hotspots: [
    { id: 'hs-tr-dom', region: 'Primary View', label: 'Zero-Execution DOM Layer (src/utils/dom.ts)', summary: 'Every element in Trace is constructed exclusively via createElement/textContent/svgEl — zero eval, new Function, or innerHTML anywhere in src/.', jsApi: 'document.createElement, textContent, createElementNS', events: 'Explicit addEventListener bindings (zero inline onclick!)', network: 'Zero remote code runners or third-party scripts!', failure: 'scripts/validate-content.mjs fails CI immediately if a forbidden sink ever appears.', security: 'Enforces strict Content-Security-Policy compatibility offline & online.', relatedLessons: ['LES-09-01', 'LES-14-01'] },
    { id: 'hs-tr-split', region: 'Background / Network', label: 'Lazy Per-Chapter & Studio Chunks', summary: 'Dynamic import() splits textbook chapters, studios, and the 668-question bank into lazy, content-hashed chunks; inspect each route’s initial download after a production build.', jsApi: 'ES dynamic import(), Vite Rollup manualChunks', events: 'Loaded when its route or pack is requested', network: 'Each chunk receives a content hash for cache invalidation', failure: 'The Service Worker precache manifest can support offline chunk loading when those assets were included.', security: 'Same-origin static assets only.', relatedLessons: ['LES-07-02', 'LES-15-01'] },
    { id: 'hs-tr-sw', region: 'Header / URL', label: 'SHA-256 SW Manifest & Prerendered Routes', summary: 'scripts/prerender-routes.mjs hashes dist/assets/* into sw.js and outputs static HTML shells for deep links.', jsApi: 'Cache API, Service Worker install/activate eviction', events: 'install, activate, fetch', network: 'Offline-first reload for all prerendered routes', failure: 'Evicts obsolete CACHE_NAME prefixes safely on activate.', security: 'Serves sw.js no-cache so updates propagate cleanly.', relatedLessons: ['LES-11-01'] },
    { id: 'hs-tr-store', region: 'Sidebar / Controls', label: 'Local-Only Mastery Store (storage.ts)', summary: 'Bookmarks, quiz attempts, review queues, and notes remain 100% on the learner’s device inside try/catch localStorage.', jsApi: 'localStorage, schema version field, JSON export/import', events: 'storage event, manual backup export', network: 'Zero telemetry, zero accounts, zero tracking!', failure: 'Gracefully runs in-memory if private browsing blocks storage.', security: 'Validates imported JSON backups strictly before merging.', relatedLessons: ['LES-02-08', 'LES-11-01'] },
  ],
  stages: [
    { order: 1, title: 'Strict Zero-Execution DOM Layer', actor: 'JS Runtime', summary: 'src/utils/dom.ts builds every element exclusively via createElement + textContent; scripts/validate-content.mjs scans src/ to block eval, innerHTML, and srcdoc.', jsConcepts: 'createElement, textContent, static guards', relatedLessons: ['LES-09-01', 'LES-14-01'] },
    { order: 2, title: 'Dynamic Per-Chapter Code Splitting', actor: 'Network', summary: 'The question bank splits into three lazy packs (about 159–169 kB uncompressed in the current build), and textbook chapters split into separate lazy chunks. Measure the entry and each loaded pack after every production build.', jsConcepts: 'dynamic import(), Vite Rollup chunks', relatedLessons: ['LES-07-02', 'LES-15-01'] },
    { order: 3, title: 'SHA-256 Service Worker Asset Manifest', actor: 'Storage', summary: 'scripts/prerender-routes.mjs hashes dist/assets/* into sw.js (CACHE_NAME = tracejs-static-...) for resilient offline precaching + old-cache cleanup.', jsConcepts: 'Service Worker, Cache API, immutable assets', relatedLessons: ['LES-10-01', 'LES-11-01'] },
    { order: 4, title: 'Local-Only Progress Persistence', actor: 'Storage', summary: 'src/utils/storage.ts persists completed chapters, scores, bookmarks, notes, and streaks strictly in browser localStorage wrapped in try/catch.', jsConcepts: 'localStorage safety, zero tracking', relatedLessons: ['LES-02-08', 'LES-11-01'] },
    { order: 5, title: 'Inert Line-by-Line Code Teaching', actor: 'Browser', summary: 'src/components/codeBlock.ts tokenizes code purely as text spans, attaching clickable line explanation buttons with aria-pressed — zero execution ever!', jsConcepts: 'Lexical tokenization, ARIA state, progressive disclosure', relatedLessons: ['LES-01-03', 'LES-13-01'] },
  ],
  examples: [
    {
      id: 'EX-ST16-A',
      label: 'Trace’s Lazy Per-Chapter Textbook Loader Pattern',
      role: 'reference',
      language: 'js',
      runtimeLabel: 'src/data/textbook/index.ts (Simplified)',
      verification: 'verified_node_v22',
      code: `const CHAPTER_PACKS = {
  CH01: async () => (await import('./ch01')).CH01_LESSONS,
  CH02: async () => (await import('./ch02')).CH02_LESSONS,
};

async function loadChapter(id) {
  const loader = CHAPTER_PACKS[id];
  return loader ? loader() : [];
}
console.log(Object.keys(CHAPTER_PACKS));`,
      expectedOutput: "['CH01', 'CH02']",
      caption: 'One lookup map plus dynamic import() lets the initial loader request CH01 without explicitly importing CH02; Service Worker precaching may still download other chunks separately.',
      annotations: [
        { line: 2, note: 'Vite automatically detects dynamic import() and emits a separate hashed JS chunk per file.' },
        { line: 7, note: 'Returns an empty array gracefully for unregistered chapters instead of throwing.' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'Private-browsing mode disables or fills localStorage', impact: 'Storage write throws QuotaExceededError', recovery: 'Every read/write runs inside try/catch with in-memory fallback so the reader never crashes.' },
    { scenario: 'New deploy changes hashed JS filenames', impact: 'Old SW cache serves stale index.html', recovery: 'index.html uses must-revalidate, sw.js is uncached, and SW activate deletes old CACHE_NAME prefixes.' },
  ],
  alternatives: [
    'Full-stack LMS with accounts + server database (needed only when multi-device sync, proctoring, or graded classrooms matter).',
  ],
  accessibilityNotes: [
    'Semantic landmarks (<main>, <nav>, <footer>), skip links, keyboard-navigable code line buttons, and light/dark contrast tokens.',
  ],
  performanceNotes: [
    'No third-party client-side JavaScript runtime libraries; self-hosted WOFF2 fonts. Inspect the generated entry JS and its gzip size after each production build.',
  ],
  securityNotes: [
    'Strict CSP headers configured for Cloudflare/Netlify, Vercel, Apache, and Nginx; zero unsafe-inline / unsafe-eval.',
  ],
  exercises: [
    'Open src/data/textbook/index.ts and scripts/validate-content.mjs to trace how adding one invalid innerHTML line stops npm run build immediately.',
  ],
  sources: ['SRC-W3C', 'SRC-OWASP-DOMXSS', 'SRC-WEBDEV', 'SRC-MDN'],
};
