import type { EngineeringStudio } from '../../types/schema';

export const GMAIL_STUDIO: EngineeringStudio = {
  id: 'ST-09',
  slug: 'gmail',
  title: 'Gmail-Style Offline-First Mail Client Studio',
  inspiredBy: 'Offline-first webmail clients (original educational reconstruction)',
  category: 'Offline & Sync',
  readingMinutes: 8,
  epistemicLabel: 'Illustrative Reconstruction — models IndexedDB mutation queues, Service Worker caching, optimistic undo, and strict untrusted HTML email isolation.',
  overview: 'A production webmail client opens instantly even on airplane Wi-Fi, queues archive/star actions offline, supports instant "Undo" without race conditions, and renders untrusted external HTML emails without letting attackers execute a single line of JS inside your inbox.',
  relatedChapters: ['CH08', 'CH10', 'CH11', 'CH14', 'CH16'],
  relatedLessons: ['LES-10-02', 'LES-11-01', 'LES-14-01', 'LES-16-01'],
  extraDiagramIds: ['DIAG-ST09-GMAIL'],
  hotspots: [
    { id: 'hs-gm-shell', region: 'Header / URL', label: 'Service Worker App Shell', summary: 'Boots toolbar, folder nav, and styles straight from Cache API so opening mail feels instant even offline.', jsApi: 'Service Worker, Cache API (stale-while-revalidate)', events: 'install, activate, fetch', network: 'Syncs inbox delta API silently in background', failure: 'Keeps last synced inbox readable with clear Offline indicator.', security: 'Never cache personalized API bodies inside public shared CDN caches.', relatedLessons: ['LES-11-01'] },
    { id: 'hs-gm-idb', region: 'Primary View', label: 'IndexedDB Thread Store', summary: 'Stores thousands of thread summaries asynchronously off the main thread without blocking clicks like synchronous localStorage would.', jsApi: 'IndexedDB object stores + cursor indexes', events: 'read/write transactions, online resync', network: 'Flushes queued offline mutations sequentially on reconnect', failure: 'Handles QuotaExceededError cleanly by pruning oldest cached bodies.', security: 'BroadcastChannel sign-out wipes private stores across every open tab!', relatedLessons: ['LES-11-02'] },
    { id: 'hs-gm-undo', region: 'Async Status / Toast', label: '5-Second Cancellable Archive Undo', summary: 'Hides thread immediately while holding the server request for 5 seconds so Undo cancels before bytes even leave the device!', jsApi: 'setTimeout/clearTimeout, Map<id, timer>, pagehide flush', events: 'click (Undo), pagehide (flush pending)', network: 'Only sends HTTP PATCH if timer expires uncancelled', failure: 'Flushes uncancelled queue via keepalive/sendBeacon when closing tab.', security: 'No dangerous eval or HTML templating in toast content.', relatedLessons: ['LES-16-01'] },
    { id: 'hs-gm-body', region: 'Sidebar / Controls', label: 'Untrusted HTML Email Boundary', summary: 'Treats external email markup as hostile untrusted input — sanitizing strictly and stripping scripts/handlers/forms.', jsApi: 'Strict HTML sanitizer / isolated sandbox boundary', events: 'Optional "Load external images" user opt-in', network: 'Blocks tracking pixels by default until user clicks Load', failure: 'Falls back to readable plain-text email version cleanly.', security: 'Prevents inbox XSS, CSRF, and sneaky IP-leak tracking pixels.', relatedLessons: ['LES-14-01'] },
  ],
  stages: [
    { order: 1, title: 'Instant Shell From Service Worker', actor: 'Storage', summary: 'SW serves hashed app shell + CSS instantly from Cache API while fetching inbox deltas in the background.', jsConcepts: 'Service Worker, stale-while-revalidate', relatedLessons: ['LES-11-01'] },
    { order: 2, title: 'IndexedDB Local Thread Store', actor: 'Storage', summary: 'Reads cached thread summaries asynchronously from IndexedDB without freezing Main Thread (zero localStorage bloat!).', jsConcepts: 'IndexedDB, async transactions', relatedLessons: ['LES-11-01'] },
    { order: 3, title: 'Optimistic Archive + Undo Grace Window', actor: 'JS Runtime', summary: 'Removes thread visually immediately and delays the server DELETE/ARCHIVE 5 seconds behind a cancellable Undo timer.', jsConcepts: 'Closures, clearTimeout, state rollback', relatedLessons: ['LES-04-02', 'LES-16-01'] },
    { order: 4, title: 'BroadcastChannel Sign-Out', actor: 'Browser', summary: 'Signing out in one tab clears IndexedDB sensitive state and notifies every sibling tab immediately.', jsConcepts: 'BroadcastChannel', relatedLessons: ['LES-10-02'] },
    { order: 5, title: 'Untrusted Email Isolation', actor: 'Browser', summary: 'External HTML emails are sanitized heavily (allowlist tags/attributes, block scripts/forms/tracking pixels optionally) inside a strict isolated trust boundary.', jsConcepts: 'DOM XSS, CSP, protocol allowlist', relatedLessons: ['LES-14-01'] },
  ],
  examples: [
    {
      id: 'EX-ST09-A',
      label: 'Cancellable Undo Action Queue (No Wasted Round Trips)',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Node v22 & Browser',
      verification: 'verified_node_v22',
      code: `function createUndoQueue(commitFn, delayMs = 5000) {
  const pending = new Map();
  return {
    schedule(id, action) {
      if (pending.has(id)) clearTimeout(pending.get(id));
      const timer = setTimeout(() => {
        pending.delete(id);
        commitFn(id, action);
      }, delayMs);
      pending.set(id, timer);
    },
    undo(id) {
      const timer = pending.get(id);
      if (!timer) return false;
      clearTimeout(timer);
      pending.delete(id);
      return true;
    },
  };
}
const q = createUndoQueue(() => {}, 5000);
q.schedule('thread-42', 'archive');
console.log('undone:', q.undo('thread-42'), 'second undo:', q.undo('thread-42'));`,
      expectedOutput: 'undone: true second undo: false',
      caption: 'Delaying non-critical mutations briefly behind an Undo timer cuts wasted network writes AND gives users effortless recovery.',
      annotations: [
        { line: 2, note: 'Tracks pending timers per thread ID so rapid repeated actions replace rather than duplicate.' },
        { line: 12, note: 'Cancels the scheduled network commit cleanly before a single byte leaves the browser.' },
        { line: 23, note: 'First undo cancels and returns true; second undo sees nothing pending and returns false.' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'User closes tab 1 second after hitting Send/Archive', impact: 'Delayed timer never fires', recovery: 'Flush pending mutations synchronously to IndexedDB / sendBeacon on pagehide!' },
  ],
  alternatives: [
    'Plain-text-only mail reader (drastically smaller attack surface and instant rendering).',
  ],
  accessibilityNotes: [
    'Keyboard shortcuts (j/k next/prev thread, e archive) + Undo toast with aria-live="polite" and focusable Undo button.',
  ],
  performanceNotes: [
    'Virtualize long 500-message inbox lists so DOM node count stays well under 1,500.',
  ],
  securityNotes: [
    'Never inject raw email HTML into your origin DOM — sanitize strictly and block remote tracking images until consented.',
  ],
  exercises: [
    'Explain why flushing pending actions on `visibilitychange`/`pagehide` matters more than `beforeunload` on mobile browsers.',
  ],
  sources: ['SRC-WHATWG-HTML', 'SRC-OWASP-DOMXSS', 'SRC-MDN'],
};
