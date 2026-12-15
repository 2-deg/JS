import type { EngineeringStudio } from '../../types/schema';

export const SPOTIFY_STUDIO: EngineeringStudio = {
  id: 'ST-10',
  slug: 'spotify',
  title: 'Spotify-Style Persistent Audio Player Studio',
  inspiredBy: 'Spotify / Apple Music Web Players (original educational reconstruction)',
  category: 'Media & Shell Architecture',
  readingMinutes: 8,
  epistemicLabel: 'Illustrative Reconstruction — models public Web standards (HTMLAudioElement, Media Session API, BroadcastChannel, Fisher-Yates shuffle, History API). Not proprietary Spotify source code.',
  overview: 'Navigate from Search to Playlist to Artist page without interrupting a single beat of music! Persistent audio shells demonstrate why layout lifecycle separation, OS media integration, and cross-tab coordination matter so much in SPA engineering.',
  relatedChapters: ['CH03', 'CH06', 'CH09', 'CH11', 'CH15'],
  relatedLessons: ['LES-03-02', 'LES-06-02', 'LES-09-01', 'LES-11-01', 'LES-11-02'],
  extraDiagramIds: ['DIAG-ST10-SPOTIFY'],
  hotspots: [
    {
      id: 'hs-sp-outlet',
      region: 'Primary View',
      label: 'Swappable Route Content Outlet',
      summary: 'Navigating /search → /playlist/9 replaces ONLY the inner main outlet so the persistent <audio> element never unmounts.',
      jsApi: 'History.pushState, Router outlet replaceChildren()',
      events: 'click on internal links, popstate',
      network: 'Lazy-load route JSON + artwork without resetting player state',
      failure: 'Gracefully show cached playlist shell if offline during route swap.',
      security: 'Validate internal routes before pushing; render track/artist names via textContent.',
      relatedLessons: ['LES-11-01'],
    },
    {
      id: 'hs-sp-dock',
      region: 'Action Bar',
      label: 'Persistent Audio Dock & Scrub Bar',
      summary: 'Owns the single HTMLAudioElement instance, play/pause/next state machine, volume clamp, and keyboard-accessible <input type="range"> seek bar.',
      jsApi: 'HTMLAudioElement, requestAnimationFrame progress bar',
      events: 'play, pause, timeupdate, ended, error, input (seek)',
      network: 'HTTP Range requests allow instant jump-seeking mid-track',
      failure: 'On playback error or expired stream URL, refresh signed URL once or skip cleanly to next track.',
      security: 'Only load audio URLs from HTTPS allowlisted media CDN origins.',
      relatedLessons: ['LES-09-01', 'LES-15-01'],
    },
    {
      id: 'hs-sp-ms',
      region: 'Background / Network',
      label: 'OS Media Session Integration',
      summary: 'Connects laptop hardware media keys, phone lock-screen controls, and Bluetooth headsets straight to your player callbacks.',
      jsApi: 'navigator.mediaSession.metadata & setActionHandler()',
      events: 'play, pause, previoustrack, nexttrack, seekto',
      network: 'Artwork icons cached cleanly for lock-screen rendering',
      failure: 'Feature-detect ("mediaSession" in navigator) so older browsers degrade cleanly.',
      security: 'No sensitive tokens embedded in lock-screen metadata strings.',
      relatedLessons: ['LES-11-01'],
    },
    {
      id: 'hs-sp-bc',
      region: 'Async Status / Toast',
      label: 'Cross-Tab Playback Coordinator',
      summary: 'Broadcasts "CLAIMED_PLAYBACK" across open tabs so starting a song in Tab B automatically pauses Tab A — no double-audio chaos!',
      jsApi: 'BroadcastChannel("trace-audio-lock")',
      events: 'message (BroadcastChannel)',
      network: 'Zero server round-trip needed for same-browser coordination',
      failure: 'Close BroadcastChannel cleanly or degrade silently where unsupported.',
      security: 'Same-origin only; validate incoming message shape before acting.',
      relatedLessons: ['LES-11-02'],
    },
  ],
  stages: [
    { order: 1, title: 'Mount Audio Shell Outside Router Outlet', actor: 'Browser', summary: 'Keep header, queue store, and <audio> dock mounted at the app root while routes swap exclusively inside <main id="outlet">.', jsConcepts: 'Persistent shell vs page teardown', relatedLessons: ['LES-11-01'] },
    { order: 2, title: 'Handle Browser Autoplay Policies', actor: 'User', summary: 'Call audio.play() directly inside a user gesture handler and always catch the returned Promise (NotAllowedError if blocked!).', jsConcepts: 'Async play() Promise, autoplay policy', relatedLessons: ['LES-08-02'] },
    { order: 3, title: 'Unbiased Queue Shuffling', actor: 'JS Runtime', summary: 'Shuffle upcoming track IDs with Fisher-Yates rather than biased .sort(() => Math.random() - 0.5), keeping original order saved for un-shuffle.', jsConcepts: 'Fisher-Yates shuffle, immutable copies', relatedLessons: ['LES-06-02'] },
    { order: 4, title: 'Sync Hardware & Lock-Screen Keys', actor: 'Browser', summary: 'Populate MediaMetadata and register play/pause/next/seek handlers on navigator.mediaSession.', jsConcepts: 'Media Session API, feature detection', relatedLessons: ['LES-11-01'] },
    { order: 5, title: 'Pause Duplicate Tabs via BroadcastChannel', actor: 'Storage', summary: 'Emit { type: "PLAYING", tabId } whenever a tab starts playing; other tabs hearing a foreign tabId pause immediately.', jsConcepts: 'BroadcastChannel, cross-tab messaging', relatedLessons: ['LES-11-02'] },
  ],
  examples: [
    {
      id: 'EX-ST10-A',
      label: 'Unbiased Fisher-Yates Queue Shuffle (Keeps Current Track First)',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Pure JS Queue Helper (Illustrative)',
      verification: 'verified_node_v22',
      code: `function shuffleQueue(tracks, currentId, rng = Math.random) {
  const current = tracks.find((t) => t.id === currentId);
  const rest = tracks.filter((t) => t.id !== currentId);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return current ? [current, ...rest] : rest;
}

const list = [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }];
console.log(shuffleQueue(list, 'b', () => 0).map((t) => t.id));`,
      expectedOutput: "[ 'b', 'c', 'd', 'a' ]",
      caption: 'Deterministic rng injection lets unit tests verify Fisher-Yates without flakiness; current song stays playing uninterrupted.',
      annotations: [
        { line: 1, note: 'Accepting an optional rng parameter makes shuffle behavior trivially testable in Vitest.' },
        { line: 3, note: 'filter() creates a fresh copy so the user’s original playlist order is never mutated.' },
        { line: 5, note: 'Swap index j ∈ [0, i] gives every permutation mathematically equal probability!' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'User clicks route link while audio plays', impact: 'Music cuts out if player sits inside page template', recovery: 'Keep <audio> dock mounted permanently outside route outlet.' },
    { scenario: 'Browser blocks autoplay on page refresh', impact: 'Unhandled Promise rejection in console', recovery: 'Await audio.play() inside try/catch and show clear Play button on NotAllowedError.' },
    { scenario: 'Two tabs play simultaneously', impact: 'Overlapping music confuses listener', recovery: 'Use BroadcastChannel to pause other same-origin tabs on play.' },
  ],
  alternatives: [
    'MPA + persistent popup/Picture-in-Picture mini-player (less seamless than SPA shell).',
    'Web Audio API graph only when DSP/equalizer/crossfade nodes are genuinely required.',
  ],
  accessibilityNotes: [
    'Use native <input type="range"> for seek and volume with human-readable aria-valuetext ("1 minute 24 seconds").',
    'Toggle aria-pressed or clear label changes between Play and Pause buttons.',
  ],
  performanceNotes: [
    'Throttle progress UI updates; avoid re-rendering entire playlist DOM on every timeupdate event.',
  ],
  securityNotes: [
    'Always validate BroadcastChannel event payloads before mutating player state.',
    'Note client DRM/EME protects licensed streams only imperfectly — never confuse client obfuscation with cryptographic secrecy.',
  ],
  exercises: [
    'Write a formatDuration(seconds) helper that outputs "3:05" safely for NaN/Infinity before metadata loads.',
    'Add a Repeat-One / Repeat-All / Off state transition table.',
  ],
  sources: ['SRC-WHATWG-HTML', 'SRC-W3C', 'SRC-MDN'],
};
