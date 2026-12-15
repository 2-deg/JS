import type { EngineeringStudio } from '../../types/schema';

export const YOUTUBE_STUDIO: EngineeringStudio = {
  id: 'ST-01',
  slug: 'youtube',
  title: 'YouTube-Style Video Streaming Platform Studio',
  inspiredBy: 'YouTube-style adaptive video platforms (original educational reconstruction)',
  category: 'Media & Streaming',
  readingMinutes: 10,
  epistemicLabel: 'Illustrative Reconstruction — models public Web standards (HTTP/3, MSE, HTMLMediaElement, Fetch, IntersectionObserver). Not proprietary YouTube source code.',
  overview: 'Trace every millisecond from typing a video URL to smooth adaptive playback, live comments, debounced search, captions, keyboard shortcuts, and resilient network recovery. Video apps showcase almost the entire browser stack working together under strict frame and bandwidth budgets.',
  relatedChapters: ['CH01', 'CH08', 'CH09', 'CH10', 'CH11', 'CH15'],
  relatedLessons: ['LES-01-01', 'LES-01-04', 'LES-01-06', 'LES-08-02', 'LES-09-01', 'LES-10-01', 'LES-11-01', 'LES-15-01'],
  diagramId: 'render-pipeline',
  extraDiagramIds: ['DIAG-ST01-YT'],
  hotspots: [
    { id: 'hs-yt-url', region: 'Header / URL', label: 'Watch URL & Search Bar (?v=id)', summary: 'Canonical ?v= video ID allows instant sharing, Back/Forward replay, and deep links with ?t=90s timestamp.', jsApi: 'URLSearchParams, History.pushState', events: 'submit, popstate, input', network: 'Prefetches watch shell + video metadata JSON', failure: 'Invalid ?v= shows clean not-found recovery card with Home search CTA.', security: 'Never inject search query text or video IDs into innerHTML.', relatedLessons: ['LES-01-01', 'LES-14-01'] },
    { id: 'hs-yt-player', region: 'Primary View', label: 'Adaptive Video Player & MSE Buffer', summary: 'Fetches short 2–4s video segments matching measured throughput and feeds SourceBuffer without downloading gigabytes upfront.', jsApi: 'HTMLMediaElement, MediaSource, ReadableStream, AbortController', events: 'play, pause, waiting, stalled, error, keydown', network: 'CDN HTTP/2–3 byte-range chunks', failure: 'Stall drops ABR bitrate rung immediately and retries with backoff.', security: 'Restrict media origins strictly via CSP media-src; escape WebVTT cues.', relatedLessons: ['LES-10-01', 'LES-16-01'] },
    { id: 'hs-yt-controls', region: 'Action Bar', label: 'Optimistic Like / Save / Share Bar', summary: 'Toggles aria-pressed and increments count immediately while POST /api/like syncs in the background.', jsApi: 'Optimistic UI rollback, Clipboard API', events: 'click (delegated), keyboard Space/Enter', network: 'Idempotent PUT /api/likes/:videoId', failure: 'Rolls back visual count & shows polite error toast on HTTP 5xx.', security: 'Server enforces auth cookie + rate limits.', relatedLessons: ['LES-08-02', 'LES-10-02'] },
    { id: 'hs-yt-comments', region: 'Sidebar / Controls', label: 'Cursor-Paged Comment Thread', summary: 'Lazy-loads below-the-fold comments via dynamic import() + IntersectionObserver, rendering user text strictly via textContent.', jsApi: 'IntersectionObserver, dynamic import(), DocumentFragment', events: 'submit, scroll sentinel, click (reply)', network: 'GET /api/comments?after=cursor', failure: 'Preserves typed comment draft if POST fails transiently.', security: 'Comments are classic stored XSS vectors — zero innerHTML ever!', relatedLessons: ['LES-11-01', 'LES-14-01'] },
  ],
  stages: [
    { order: 1, title: 'URL → DNS → TLS → HTML Shell', actor: 'Network', summary: 'Browser parses origin/path/?v=id, resolves DNS, opens encrypted TCP/QUIC + TLS pipe, and receives lightweight HTML shell with Cache-Control + preload hints.', jsConcepts: 'new URL(), HTTP/2–3 multiplexing, Critical Rendering Path', relatedLessons: ['LES-01-01', 'LES-01-04'] },
    { order: 2, title: 'Non-Blocking Module Boot', actor: 'Browser', summary: 'Deferred <script type="module"> downloads in parallel with CSS while the HTML Preload Scanner discovers the poster thumbnail immediately (fetchpriority="high").', jsConcepts: 'Preload scanner, ES modules, dynamic import() splitting', relatedLessons: ['LES-01-06', 'LES-07-02'] },
    { order: 3, title: 'Recommendations Grid & CLS=0 Skeletons', actor: 'JS Runtime', summary: 'Initial feed cards reserve explicit 16:9 aspect-ratio boxes so layout never jumps (CLS = 0) while IntersectionObserver lazy-loads off-screen thumbnails.', jsConcepts: 'IntersectionObserver, aspect-ratio, DocumentFragment batching', relatedLessons: ['LES-11-01', 'LES-15-01'] },
    { order: 4, title: 'Adaptive Video Chunk Buffering (MSE Concept)', actor: 'JS Runtime', summary: 'Instead of downloading one 2 GB MP4, player logic fetches short 2–4s video segments (init + media chunks) at matching quality using measured throughput and feeds SourceBuffer via Media Source Extensions.', jsConcepts: 'fetch(), ReadableStream, AbortController, Uint8Array, state machine', relatedLessons: ['LES-10-01', 'LES-16-01'] },
    { order: 5, title: 'Player Controls, Captions & Shortcuts', actor: 'User', summary: 'Delegated button handlers + keyboard shortcuts (Space/K play-pause, M mute, J/L seek, C captions) respect typing inside comment inputs (ignore when target is input/textarea!).', jsConcepts: 'Event delegation, closest(), HTMLMediaElement, <track> WebVTT', relatedLessons: ['LES-09-01'] },
    { order: 6, title: 'Optimistic Likes & Paged Comments', actor: 'Server', summary: 'Clicking Like updates local count immediately (optimistic UI) while POST /api/like runs with an idempotency/state contract; HTTP failure rolls count back cleanly and announces an error.', jsConcepts: 'Optimistic UI rollback, cursor pagination, aria-live', relatedLessons: ['LES-08-02', 'LES-18-01'] },
  ],
  examples: [
    {
      id: 'EX-ST01-A',
      label: 'Adaptive Segment Quality Picker + Player State Machine',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Browser Player Logic (Illustrative)',
      verification: 'verified_node_v22',
      code: `const PLAYER_TRANSITIONS = {
  idle:      { LOAD: 'buffering' },
  buffering: { READY: 'playing', ERROR: 'error' },
  playing:   { PAUSE: 'paused', STALL: 'buffering', ERROR: 'error' },
  paused:    { PLAY: 'playing', LOAD: 'buffering' },
  error:     { RETRY: 'buffering' },
};

function pickBitrateKbps(measuredKbps, bufferSeconds, rungs = [400, 1200, 3000, 6000]) {
  const safeBudget = bufferSeconds < 4 ? measuredKbps * 0.55 : measuredKbps * 0.8;
  return rungs.findLast((r) => r <= safeBudget) ?? rungs[0];
}

console.log(PLAYER_TRANSITIONS.playing.STALL, pickBitrateKbps(4500, 8), pickBitrateKbps(4500, 2));`,
      expectedOutput: 'buffering 3000 1200',
      caption: 'Keep conservative headroom when bufferSeconds drops low so playback never stalls mid-sentence.',
      annotations: [
        { line: 1, note: 'Explicit player state machine guarantees impossible states (playing + error) never occur together.' },
        { line: 9, note: 'ABR (Adaptive Bitrate) drops conservatively to 55% budget when the buffer runs dangerously thin.' },
        { line: 11, note: 'ES2023 findLast picks the highest quality rung fitting inside safeBudget (falling back to 400 kbps).' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'Bandwidth drops mid-video from Wi-Fi to 3G', impact: 'High-bitrate segments time out and stall playback', recovery: 'Abort slow segment request, drop ABR rung immediately, retry with exponential backoff + jitter.' },
    { scenario: 'User clicks next video while previous chunk downloads', impact: 'Out-of-order bytes corrupt buffer', recovery: 'Abort previous video AbortController immediately and verify active videoId token before appending bytes.' },
    { scenario: 'Like POST fails with HTTP 503', impact: 'UI shows stale liked state', recovery: 'Roll back optimistic counter, restore aria-pressed state, surface polite toast retry.' },
  ],
  alternatives: [
    'Plain <video controls src="clip.mp4"> with range requests for simple short educational clips (zero MSE complexity!).',
    'Server-rendered HTML watch page with progressive enhancement for captions and transcript reading.',
  ],
  accessibilityNotes: [
    'Provide synchronized WebVTT captions (<track kind="captions">) and a searchable text transcript.',
    'Ignore global keyboard shortcuts (J/K/L/M/Space) when focus is inside <input>, <textarea>, or contenteditable.',
    'Keep controls reachable by Tab with high-contrast :focus-visible rings and accessible labels.',
  ],
  performanceNotes: [
    'Reserve explicit aspect-ratio: 16 / 9 on hero player and thumbnail cards to hold CLS near 0.',
    'Lazy-load comment threads, share dialogs, and transcript editors via dynamic import().',
  ],
  securityNotes: [
    'Render comment text strictly via textContent — never innerHTML (comments are prime XSS targets!).',
    'Serve uploaded video thumbnails/avatars from a separate isolated CDN domain.',
  ],
  exercises: [
    'Trace what happens if a user presses ArrowRight twice while a seek request is buffering.',
    'Extend pickBitrateKbps() with hysteresis so quality does not oscillate rapidly between two rungs.',
  ],
  sources: ['SRC-WHATWG-HTML', 'SRC-WHATWG-FETCH', 'SRC-WEBDEV', 'SRC-MDN'],
};
