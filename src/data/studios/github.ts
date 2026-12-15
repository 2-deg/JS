import type { EngineeringStudio } from '../../types/schema';

export const GITHUB_STUDIO: EngineeringStudio = {
  id: 'ST-06',
  slug: 'github',
  title: 'GitHub-Style Issue Filters & Deep-Link Studio',
  inspiredBy: 'GitHub Issues / PR filter workflows (original educational reconstruction)',
  category: 'Routing & URL State',
  readingMinutes: 7,
  epistemicLabel: 'Illustrative Reconstruction — models public Web standards (URL, URLSearchParams, History API, fetch AbortController, progressive enhancement). Not proprietary GitHub source code.',
  overview: 'Developer tools succeed when every filtered view is a shareable URL that survives Refresh, Back/Forward buttons, middle-click open-in-new-tab, and even slow or failed JavaScript.',
  relatedChapters: ['CH05', 'CH08', 'CH09', 'CH10', 'CH11'],
  relatedLessons: ['LES-05-01', 'LES-08-02', 'LES-09-01', 'LES-10-01', 'LES-11-01'],
  extraDiagramIds: ['DIAG-ST06-GITHUB'],
  hotspots: [
    {
      id: 'hs-gh-url',
      region: 'Header / URL',
      label: 'Address Bar as Single Source of Truth',
      summary: 'URL ?q=is:open+label:bug&cursor=abc encodes the entire active filter instead of hiding state inside invisible JS variables.',
      jsApi: 'new URL(location.href), URLSearchParams, history.pushState',
      events: 'popstate, submit',
      network: 'GET /api/issues?q=...&cursor=...',
      failure: 'Unrecognized tokens fall back cleanly to literal keyword text instead of throwing.',
      security: 'Never pass query values to innerHTML; allowlist sortable column names server-side.',
      relatedLessons: ['LES-11-01', 'LES-14-01'],
    },
    {
      id: 'hs-gh-chips',
      region: 'Sidebar / Controls',
      label: 'Filter Token Builder & Quick Chips',
      summary: 'Toggling label:bug updates the serialized query string, pushes history, and re-fetches — keeping input bar and chips perfectly synchronized.',
      jsApi: 'Map, Set, string tokenization',
      events: 'click (delegated), input, change',
      network: 'Cancels previous pending filter fetch via AbortController',
      failure: 'Keep previous rows dimmed with aria-busy="true" while refreshing.',
      security: 'Reject prototype-pollution keys (__proto__, constructor) when storing dynamic filter maps.',
      relatedLessons: ['LES-05-04', 'LES-08-02'],
    },
    {
      id: 'hs-gh-list',
      region: 'Primary View',
      label: 'Cursor-Paginated Issue Rows',
      summary: 'Real links (<a href="/issues/42">) ensure Ctrl/Cmd+Click opens new tabs natively without fragile JS click hacks.',
      jsApi: 'HTMLAnchorElement, DocumentFragment',
      events: 'click (only intercept unmodified same-origin left clicks)',
      network: 'Opaque cursor pagination prevents skipped/duplicated rows under live updates',
      failure: 'Display inline Retry banner while preserving filter URL intact.',
      security: 'Render user issue titles strictly via textContent.',
      relatedLessons: ['LES-09-01', 'LES-10-01'],
    },
    {
      id: 'hs-gh-status',
      region: 'Async Status / Toast',
      label: 'Accessible Result Count Live Region',
      summary: 'Announces "14 open issues matching label:bug" politely after each filter completes so screen-reader users know results changed.',
      jsApi: 'aria-live="polite", aria-busy',
      events: 'DOM update after fetch resolves',
      network: 'Read total count header/field from JSON payload',
      failure: 'Announce network failure message concisely with retry button.',
      security: 'Sanitize nothing via regex HTML — plain text announcement only.',
      relatedLessons: ['LES-09-01'],
    },
  ],
  stages: [
    { order: 1, title: 'Parse Query String Safely', actor: 'JS Runtime', summary: 'Split tokens respecting quotes (label:"good first issue") into a Map/Set — using Object.create(null) or Map to eliminate prototype key collisions.', jsConcepts: 'URLSearchParams, Map, token parser', relatedLessons: ['LES-05-04'] },
    { order: 2, title: 'Push Shareable URL State', actor: 'Browser', summary: 'Serialize canonical filter state via history.pushState so copying the URL or clicking Back reproduces the exact view.', jsConcepts: 'History API, pushState vs replaceState', relatedLessons: ['LES-11-01'] },
    { order: 3, title: 'Abort Superseded Requests', actor: 'Network', summary: 'Cancel the previous GET /api/issues fetch before starting the next so fast label toggles never paint stale rows last.', jsConcepts: 'AbortController, AbortError check', relatedLessons: ['LES-08-02'] },
    { order: 4, title: 'Swap Rows with Progressive Links', actor: 'Browser', summary: 'Render real <a> rows inside a DocumentFragment and update aria-live result summary.', jsConcepts: 'DocumentFragment, progressive enhancement', relatedLessons: ['LES-09-01'] },
    { order: 5, title: 'Zero-JS Baseline Fallback', actor: 'Server', summary: 'A classic <form method="GET" action="/issues"> ensures filtering still works if JavaScript fails or is disabled.', jsConcepts: 'Progressive enhancement, semantic forms', relatedLessons: ['LES-01-01'] },
  ],
  examples: [
    {
      id: 'EX-ST06-A',
      label: 'Safe Issue Query Parser (Prototype-Pollution Resistant)',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Pure JS Filter Parser (Illustrative)',
      verification: 'verified_node_v22',
      code: `function parseFilterQuery(raw) {
  const qualifiers = new Map();
  const terms = [];
  for (const token of raw.trim().split(/\\s+/).filter(Boolean)) {
    const colon = token.indexOf(':');
    if (colon > 0) {
      const key = token.slice(0, colon).toLowerCase();
      const val = token.slice(colon + 1);
      if (['is', 'label', 'author', 'sort'].includes(key) && val) {
        qualifiers.set(key, [...(qualifiers.get(key) ?? []), val]);
        continue;
      }
    }
    terms.push(token);
  }
  return { qualifiers, terms };
}

const q = parseFilterQuery('is:open label:bug label:a11y router');
console.log(q.qualifiers.get('label'), q.terms);`,
      expectedOutput: "[ 'bug', 'a11y' ] [ 'router' ]",
      caption: 'Map + explicit qualifier allowlist stops arbitrary keys like __proto__:x from polluting state.',
      annotations: [
        { line: 2, note: 'Map has no Object.prototype inheritance, eliminating prototype key collisions.' },
        { line: 9, note: 'Allowlist ensures only documented qualifiers become structured filters; unknown strings become text search.' },
        { line: 10, note: 'Appends multiple values (label:bug label:a11y) cleanly into an immutable array copy.' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'Fast clicks toggle 3 filters in 200ms', impact: 'Slow response #1 overwrites fresh response #3', recovery: 'AbortController cancels older requests and ignores AbortError.' },
    { scenario: 'User clicks Back after pushing 10 keystrokes', impact: 'History polluted with half-typed queries', recovery: 'Use replaceState during typing; pushState only on committed filters/submit.' },
    { scenario: 'New issue arrives while viewing page 1', impact: 'Offset pagination repeats bottom row on page 2', recovery: 'Switch to opaque cursor pagination (?after=lastId).' },
  ],
  alternatives: [
    'Full server-rendered HTML pages with Turbo/htmx-style fragment swaps for minimal client JS.',
    'In-memory client filtering for tiny static datasets (<500 items like Trace search index!).',
  ],
  accessibilityNotes: [
    'Keep every issue item a genuine <a> element so screen readers list links accurately.',
    'Announce updated result counts via aria-live="polite" after async fetch completion.',
  ],
  performanceNotes: [
    'Keep pushState history entries clean by debouncing search box updates via replaceState.',
    'Debounce keystroke filtering (~200ms) while letting chip clicks trigger immediately.',
  ],
  securityNotes: [
    'Server must parameterize SQL queries and allowlist sort columns — client parsing is UX only.',
    'Never echo raw ?q= strings directly into HTML without safe textContent APIs.',
  ],
  exercises: [
    'Extend parseFilterQuery to support quoted values like label:"good first issue".',
    'Write a serializeFilterQuery function that guarantees round-trip idempotence with parseFilterQuery.',
  ],
  sources: ['SRC-WHATWG-HTML', 'SRC-WHATWG-FETCH', 'SRC-MDN'],
};
