import type { EngineeringStudio } from '../../types/schema';

export const SEARCH_STUDIO: EngineeringStudio = {
  id: 'ST-02',
  slug: 'search',
  title: 'Google-Style Instant Search Suggestions Studio',
  inspiredBy: 'Modern search autocomplete & typeahead widgets (original educational reconstruction)',
  category: 'Search & Interaction',
  readingMinutes: 7,
  epistemicLabel: 'Illustrative Reconstruction — models standard Fetch, AbortController, Map LRU, and WAI-ARIA Combobox patterns.',
  overview: 'A deceptively simple search box hides five hard frontend bugs: stale out-of-order responses, wasted keystroke requests, broken IME typing for non-Latin scripts, XSS when highlighting matched substrings, and broken keyboard navigation.',
  relatedChapters: ['CH05', 'CH08', 'CH09', 'CH10', 'CH14'],
  relatedLessons: ['LES-05-03', 'LES-08-02', 'LES-09-01', 'LES-10-01', 'LES-14-01'],
  diagramId: 'search-sequence',
  extraDiagramIds: ['DIAG-ST02-SEARCH'],
  hotspots: [
    { id: 'hs-sr-input', region: 'Header / URL', label: 'Combobox Input & IME Guard', summary: 'Skips premature fetches while composition is active (Hindi/Japanese/Chinese IME) and tracks aria-expanded + aria-activedescendant.', jsApi: 'KeyboardEvent.isComposing, WAI-ARIA Combobox', events: 'input, compositionstart, compositionend, keydown', network: 'Only triggers debounced query after 150–250ms idle', failure: 'Classic <form method="GET" action="/search"> works even without JS!', security: 'Cap query length cleanly before sending.', relatedLessons: ['LES-05-03', 'LES-09-01'] },
    { id: 'hs-sr-cache', region: 'Background / Network', label: 'Bounded LRU Map Cache', summary: 'Caches normalized recent query responses in a bounded Map so backspacing serves instant 0ms suggestions with zero wasted requests.', jsApi: 'Map insertion order, O(1) eviction', events: 'Checked before fetch()', network: 'Skips HTTP entirely on cache hit', failure: 'Evicts oldest key at cap so memory stays strictly flat.', security: 'Clear personalized suggestion caches immediately on sign-out.', relatedLessons: ['LES-05-03'] },
    { id: 'hs-sr-list', region: 'Primary View', label: 'Safe <mark> Highlight Listbox', summary: 'Splits matched substrings cleanly and appends Text nodes + <mark> via createElement — zero regex HTML string injection!', jsApi: 'createElement("mark"), textContent', events: 'click, pointerenter, ArrowUp/ArrowDown, Enter, Escape', network: 'Previous slow request aborted via AbortController', failure: 'Ignore AbortError quietly so cancelled fetches never flash error banners.', security: 'Neutralizes reflected/stored XSS from suggestion payloads.', relatedLessons: ['LES-08-02', 'LES-14-01'] },
    { id: 'hs-sr-live', region: 'Async Status / Toast', label: 'Result Count Screen-Reader Status', summary: 'Announces "8 suggestions available, use arrow keys to navigate" concisely via aria-live="polite".', jsApi: 'aria-live="polite"', events: 'Updated after suggestions settle', network: 'Driven strictly by active non-aborted query token', failure: 'Announces zero results calmly without trapping keyboard focus.', security: 'Plain text node only.', relatedLessons: ['LES-09-01'] },
  ],
  stages: [
    { order: 1, title: 'Keystroke + IME Composition Guard', actor: 'User', summary: 'Listen for input events while skipping premature queries during Japanese/Chinese/Hindi IME composition (isComposing).', jsConcepts: 'input event, compositionend', relatedLessons: ['LES-09-01'] },
    { order: 2, title: 'Debounce Timer (150–250ms)', actor: 'JS Runtime', summary: 'Wait briefly after typing pauses so "javascript" fires 1 request instead of 10.', jsConcepts: 'Closures, clearTimeout/setTimeout', relatedLessons: ['LES-04-02'] },
    { order: 3, title: 'LRU Map Cache Lookup', actor: 'Storage', summary: 'Check normalized query in a bounded Map cache (O(1)) — backspacing serves instant cached results with zero network call.', jsConcepts: 'Map insertion order, O(1) lookup', relatedLessons: ['LES-05-03'] },
    { order: 4, title: 'AbortController Race-Condition Guard', actor: 'Network', summary: 'Abort any earlier in-flight fetch before issuing the newer query so slow response "j" never overwrites fast response "js".', jsConcepts: 'AbortController, AbortSignal', relatedLessons: ['LES-08-02', 'LES-10-01'] },
    { order: 5, title: 'Safe Highlight Rendering (Zero XSS)', actor: 'Browser', summary: 'Build <mark> nodes with createElement + textContent slices — never replace() into innerHTML!', jsConcepts: 'textContent, createElement, DOM XSS prevention', relatedLessons: ['LES-14-01'] },
    { order: 6, title: 'WAI-ARIA Combobox Keyboard Matrix', actor: 'User', summary: 'Support ArrowDown/ArrowUp, Enter, Escape, aria-expanded, and aria-activedescendant cleanly.', jsConcepts: 'ARIA roles, keyboard focus', relatedLessons: ['LES-01-03'] },
  ],
  examples: [
    {
      id: 'EX-ST02-A',
      label: 'Bounded LRU Cache + AbortController Query Controller',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Browser & Node v22',
      verification: 'verified_node_v22',
      code: `function createSuggestionCache(max = 50) {
  const map = new Map();
  return {
    get(key) {
      if (!map.has(key)) return undefined;
      const val = map.get(key);
      map.delete(key); map.set(key, val); // promote to most-recently-used tail
      return val;
    },
    set(key, val) {
      if (map.has(key)) map.delete(key);
      map.set(key, val);
      if (map.size > max) map.delete(map.keys().next().value); // evict oldest!
    },
  };
}
const c = createSuggestionCache(2);
c.set('a', [1]); c.set('b', [2]); c.get('a'); c.set('c', [3]);
console.log(c.get('b'), c.get('a'));`,
      expectedOutput: 'undefined [1]',
      caption: 'Map maintains strict insertion order, making a textbook O(1) LRU cache possible in 14 clear lines.',
      annotations: [
        { line: 7, note: 'Deleting and re-inserting moves the key to the newest tail position.' },
        { line: 13, note: 'map.keys().next().value retrieves the oldest unused entry in O(1) and evicts it.' },
        { line: 19, note: '"b" was evicted because reading "a" promoted "a" ahead of it!' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'Fast query "js" resolves before slow query "j"', impact: 'Stale suggestions flash over current results', recovery: 'Cancel old AbortController + verify requestSeq === latestSeq before rendering.' },
    { scenario: 'Query contains HTML characters like <script>', impact: 'DOM XSS if highlighted via innerHTML', recovery: 'Split matched text into plain text nodes and <mark> elements via textContent only.' },
  ],
  alternatives: [
    'Local in-memory prefix/fuzzy index (like Trace’s own SearchModal!) when the entire corpus is small (<2,000 items).',
    'Standard HTML <form action="/search" method="GET"> baseline requiring zero JavaScript.',
  ],
  accessibilityNotes: [
    'Keep keyboard focus inside <input> while announcing selection via aria-activedescendant.',
    'Use an aria-live="polite" region to announce total suggestion count.',
  ],
  performanceNotes: [
    'Cap cache size (e.g. 50 entries) so memory stays bounded during long browsing sessions.',
    'Batch suggestion list updates inside a DocumentFragment.',
  ],
  securityNotes: [
    'Never interpolate query strings directly into RegExp without escaping (or use case-insensitive indexOf slices!).',
    'Encode query strings with encodeURIComponent() / URLSearchParams.',
  ],
  exercises: [
    'Trace what happens when a user types "re", hits Escape, then clicks back into the search box.',
    'Modify createSuggestionCache() to support a 60-second TTL expiration.',
  ],
  sources: ['SRC-WHATWG-FETCH', 'SRC-W3C', 'SRC-OWASP-DOMXSS', 'SRC-MDN'],
};
