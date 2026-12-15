import type { EngineeringStudio } from '../../types/schema';

export const INSTAGRAM_STUDIO: EngineeringStudio = {
  id: 'ST-11',
  slug: 'instagram',
  title: 'Instagram-Style Infinite Media Feed Studio',
  inspiredBy: 'Visual social media feeds (original educational reconstruction)',
  category: 'Media & Pagination',
  readingMinutes: 7,
  epistemicLabel: 'Illustrative Reconstruction — models public Web standards (IntersectionObserver, opaque cursor pagination, Pointer Events, optimistic UI, responsive images). Not proprietary Instagram/Meta source code.',
  overview: 'Scrolling through hundreds of high-resolution photos on a mid-range phone requires three disciplines working together: cursor pagination so posts never duplicate, disciplined image priority so the top photo paints instantly, and optimistic interactions that survive offline taps.',
  relatedChapters: ['CH08', 'CH09', 'CH10', 'CH11', 'CH15'],
  relatedLessons: ['LES-08-02', 'LES-09-01', 'LES-10-01', 'LES-11-01', 'LES-15-01'],
  extraDiagramIds: ['DIAG-ST11-IG'],
  hotspots: [
    {
      id: 'hs-ig-first',
      region: 'Header / URL',
      label: 'First Feed Post (LCP Hero)',
      summary: 'First card skips lazy loading and sets fetchpriority="high" plus explicit aspect-ratio so Largest Contentful Paint finishes fast with CLS = 0.',
      jsApi: 'aspect-ratio CSS, fetchpriority="high", decoding="sync"',
      events: 'load, error',
      network: 'Responsive srcset delivers 480w phone vs 1080w desktop image',
      failure: 'Render neutral blur/tone box + retry button if CDN image fails.',
      security: 'Serve UGC media from separate isolated CDN origin with stripped EXIF metadata server-side.',
      relatedLessons: ['LES-15-01'],
    },
    {
      id: 'hs-ig-like',
      region: 'Action Bar',
      label: 'Optimistic Heart & Double-Tap Parity',
      summary: 'Tapping the Heart button or double-tapping toggles aria-pressed and count immediately while keeping an accessible button for keyboard/SR users.',
      jsApi: 'Optimistic update + Abort/rollback, PointerEvent',
      events: 'click, dblclick (optional enhancer only — button is primary!)',
      network: 'PUT /api/posts/:id/like (idempotent!)',
      failure: 'Rollback count and announce error if HTTP request fails.',
      security: 'PUT idempotency prevents double-likes on network retry.',
      relatedLessons: ['LES-08-02', 'LES-10-02'],
    },
    {
      id: 'hs-ig-sentinel',
      region: 'Primary View',
      label: 'Cursor-Paginated Infinite Sentinel',
      summary: 'A bottom sentinel observed with rootMargin: "400px" fetches the next page using an opaque cursor (?after=lastId), preventing duplicates when new posts publish live.',
      jsApi: 'IntersectionObserver, in-flight loading lock, Set dedup',
      events: 'IntersectionObserver callback',
      network: 'GET /api/feed?after=cursor_x&limit=10',
      failure: 'Stop auto-retrying after failure and reveal an explicit "Load more posts" button.',
      security: 'Never allow client to request limit=100000; cap page size server-side.',
      relatedLessons: ['LES-11-01', 'LES-10-01'],
    },
    {
      id: 'hs-ig-caption',
      region: 'Sidebar / Controls',
      label: 'Safe Caption & Hashtag Tokenizer',
      summary: 'Parses @mentions and #hashtags using plain string scanning and builds <a> nodes with createElement — never regex-replacing into innerHTML!',
      jsApi: 'createElement("a"), document.createTextNode()',
      events: 'click on hashtag link',
      network: 'Links to /tags/:tag route',
      failure: 'Long unbroken URLs wrap safely via overflow-wrap: anywhere.',
      security: 'Eliminates stored XSS from malicious captions like #<img src=x onerror=alert(1)>.',
      relatedLessons: ['LES-14-01'],
    },
  ],
  stages: [
    { order: 1, title: 'Prioritize Top Post Immediately', actor: 'Network', summary: 'Give post #0 eager loading + fetchpriority="high" while assigning loading="lazy" + decoding="async" to post #1 onwards.', jsConcepts: 'LCP optimization, srcset/sizes', relatedLessons: ['LES-15-01'] },
    { order: 2, title: 'Trigger Cursor Fetch via Sentinel', actor: 'Browser', summary: 'Observe a lightweight bottom sentinel with IntersectionObserver (guarding with isFetching + seenIds Set so fast scrolling never fires duplicate pages).', jsConcepts: 'IntersectionObserver, Set deduplication', relatedLessons: ['LES-11-01'] },
    { order: 3, title: 'Deduplicate & Append in One Fragment', actor: 'JS Runtime', summary: 'Filter incoming posts against seenIds, build DOM cards inside a DocumentFragment, and append once to minimize layout thrashing.', jsConcepts: 'DocumentFragment, Set, aspect-ratio', relatedLessons: ['LES-09-01'] },
    { order: 4, title: 'Handle Optimistic Likes Idempotently', actor: 'Server', summary: 'Use PUT/DELETE /like (setting desired boolean state) instead of POST /toggle-like so retrying a dropped packet never flips the state twice!', jsConcepts: 'Idempotent HTTP semantics, rollback', relatedLessons: ['LES-10-02'] },
    { order: 5, title: 'Tokenize Mentions Safely', actor: 'JS Runtime', summary: 'Convert plain text captions into interleaved Text nodes and <a> elements using safe DOM builders.', jsConcepts: 'Zero innerHTML, XSS prevention', relatedLessons: ['LES-14-01'] },
  ],
  examples: [
    {
      id: 'EX-ST11-A',
      label: 'Cursor Deduplication & Safe Hashtag Token Splitter',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Feed Helper Logic (Illustrative)',
      verification: 'verified_node_v22',
      code: `function mergeCursorPage(existingIds, incomingPosts) {
  const fresh = [];
  for (const post of incomingPosts) {
    if (!existingIds.has(post.id)) {
      existingIds.add(post.id);
      fresh.push(post);
    }
  }
  return fresh;
}

function tokenizeCaption(text) {
  return text.split(/(#[a-zA-Z0-9_]+)/g).filter(Boolean).map((part) => ({
    kind: part.startsWith('#') ? 'tag' : 'text',
    value: part,
  }));
}

console.log(mergeCursorPage(new Set(['p1']), [{ id: 'p1' }, { id: 'p2' }]).length, tokenizeCaption('Hi #js!'));`,
      expectedOutput: "1 [ { kind: 'text', value: 'Hi ' }, { kind: 'tag', value: '#js' }, { kind: 'text', value: '!' } ]",
      caption: 'Returning structured tokens lets DOM builders safely append Text nodes and validated <a> links — zero HTML string concatenation.',
      annotations: [
        { line: 4, note: 'Set membership check runs in O(1), rejecting overlapping cursor items cleanly.' },
        { line: 13, note: 'Capturing group in split keeps both literal text and #hashtag segments in exact order.' },
        { line: 14, note: 'Pure token objects cleanly separate parsing from DOM creation (trivial to unit test!).' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'User scrolls rapidly across bottom edge', impact: 'Fires 4 identical next-page requests simultaneously', recovery: 'Gate callback with isLoading flag and disconnect sentinel when hasMore === false.' },
    { scenario: 'Infinite scroll traps footer links forever', impact: 'Keyboard/mouse users can never reach Help/Privacy footer', recovery: 'Provide a "Load more" button after ~3 automatic pages (better A11y & footer access!).' },
    { scenario: 'POST /toggle-like retried on flaky mobile', impact: 'Heart toggles ON then immediately OFF', recovery: 'Use idempotent PUT { liked: true } / DELETE semantics.' },
  ],
  alternatives: [
    'Explicit "Load more" button instead of infinite scroll for superior keyboard footer reachability.',
    'Classic numbered pagination (?page=2) when users need to cite or bookmark exact page positions.',
  ],
  accessibilityNotes: [
    'Provide meaningful alt text (or mark decorative images empty) and keep Heart/Save buttons real <button aria-pressed> controls.',
    'Avoid infinite-scroll loops that block access to footer links.',
  ],
  performanceNotes: [
    'Add touch-action: manipulation to like buttons to eliminate legacy double-tap click delay on mobile.',
  ],
  securityNotes: [
    'Never trust regex replacement + innerHTML for captions, bios, or comments.',
    'Strip EXIF GPS metadata from user-uploaded photos on the server before publishing.',
  ],
  exercises: [
    'Extend tokenizeCaption to distinguish @mentions from #hashtags while rejecting punctuation trailing at the end.',
    'Add a hard cap so auto-load pauses every 3 pages and shows an accessible "Load more" button.',
  ],
  sources: ['SRC-WHATWG-HTML', 'SRC-OWASP-DOMXSS', 'SRC-WEBDEV', 'SRC-MDN'],
};
