import type { EngineeringStudio } from '../../types/schema';

export const WHATSAPP_STUDIO: EngineeringStudio = {
  id: 'ST-05',
  slug: 'whatsapp',
  title: 'WhatsApp Web-Style Live Messaging Studio',
  inspiredBy: 'WhatsApp Web / Signal-style real-time messengers (original educational reconstruction)',
  category: 'Real-Time & Sync',
  readingMinutes: 9,
  epistemicLabel: 'Illustrative Reconstruction — models public Web standards (WebSocket, IndexedDB, Crypto concepts, BroadcastChannel, IntersectionObserver). Not proprietary WhatsApp/Meta source code or E2EE protocol audit.',
  overview: 'A web messenger must deliver messages instantaneously over flaky mobile links, survive laptop sleep/reconnect cycles without duplicating or losing messages, handle multi-byte emoji safely, and avoid hijacking scroll when you are reading older history.',
  relatedChapters: ['CH05', 'CH08', 'CH10', 'CH11', 'CH14'],
  relatedLessons: ['LES-05-01', 'LES-08-02', 'LES-10-01', 'LES-11-02', 'LES-14-01'],
  extraDiagramIds: ['DIAG-ST05-WHATSAPP'],
  hotspots: [
    {
      id: 'hs-wa-status',
      region: 'Header / URL',
      label: 'Connection State Banner',
      summary: 'Distinguishes Connecting, Live, Offline Queued, and Reconnecting (backoff timer) clearly via aria-live="polite".',
      jsApi: 'WebSocket.readyState, online/offline events (hint only!)',
      events: 'open, close, error, online, offline, visibilitychange',
      network: 'wss:// heartbeat ping/pong detects silent zombie sockets',
      failure: 'Trigger exponential backoff + jitter reconnect; never hammer server in a tight loop.',
      security: 'Require wss:// (TLS); authenticate upgrade via HttpOnly cookie or short-lived token.',
      relatedLessons: ['LES-10-01', 'LES-11-02'],
    },
    {
      id: 'hs-wa-list',
      region: 'Primary View',
      label: 'Pinned Message Timeline',
      summary: 'Auto-scrolls to newest message ONLY if user is already within ~80px of the bottom; otherwise shows a "New messages ↓" button.',
      jsApi: 'scrollHeight - scrollTop - clientHeight <= 80',
      events: 'scroll (passive), resize',
      network: 'Cursor pagination (?before=msgId) loads older history cleanly',
      failure: 'Preserve exact visual anchor height when prepending older messages upward.',
      security: 'Render message bodies strictly via textContent — untrusted chat text is prime XSS bait!',
      relatedLessons: ['LES-09-01', 'LES-14-01'],
    },
    {
      id: 'hs-wa-composer',
      region: 'Action Bar',
      label: 'Offline-Safe Message Composer',
      summary: 'Respects IME composition (isComposing) so pressing Enter in Hindi/Japanese/Chinese selects a character instead of sending prematurely.',
      jsApi: 'crypto.randomUUID(), KeyboardEvent.isComposing, IndexedDB outbox',
      events: 'keydown, compositionstart, compositionend, input',
      network: 'Persist locally first (status: pending), then send over WebSocket',
      failure: 'If ACK never arrives, keep queued message with Retry button and reuse identical clientMsgId.',
      security: 'Validate link previews server-side; block javascript: URLs strictly.',
      relatedLessons: ['LES-05-01', 'LES-11-02'],
    },
    {
      id: 'hs-wa-outbox',
      region: 'Background / Network',
      label: 'Dedup & ACK State Machine',
      summary: 'Maps server ACK frame by clientMsgId to transition pending → sent → delivered → read monotonically (ignoring duplicate replays).',
      jsApi: 'Map<string, Message>, BroadcastChannel cross-tab sync',
      events: 'message (WS), message (BroadcastChannel)',
      network: 'Idempotent server deduplication by (senderId, clientMsgId)',
      failure: 'Re-send unacked outbox entries in FIFO order once socket reopens.',
      security: 'Do not store decrypted sensitive payloads inside unencrypted shared caches.',
      relatedLessons: ['LES-08-02', 'LES-11-02'],
    },
  ],
  stages: [
    { order: 1, title: 'Upgrade to Authenticated wss://', actor: 'Network', summary: 'Open a TLS-encrypted WebSocket upgrade; never trust navigator.onLine alone because captive Wi-Fi portals lie.', jsConcepts: 'WebSocket, heartbeat timers, readyState', relatedLessons: ['LES-10-01'] },
    { order: 2, title: 'Write Locally Before Sending', actor: 'Storage', summary: 'Generate a unique clientMsgId via crypto.randomUUID(), save to IndexedDB outbox with status "pending", and render optimistically.', jsConcepts: 'IndexedDB transactions, crypto.randomUUID()', relatedLessons: ['LES-11-02'] },
    { order: 3, title: 'Transmit & Deduplicate on ACK', actor: 'Server', summary: 'Server deduplicates retries using clientMsgId and broadcasts ACK back to transition pending → sent → delivered.', jsConcepts: 'Idempotency, monotonic state rank', relatedLessons: ['LES-10-02'] },
    { order: 4, title: 'Smart Scroll Pinning', actor: 'JS Runtime', summary: 'Check bottom distance before appending incoming messages so users reading older threads never jump violently.', jsConcepts: 'scrollHeight, clientHeight, scrollTop', relatedLessons: ['LES-09-01'] },
    { order: 5, title: 'Jittered Exponential Reconnect', actor: 'Network', summary: 'Wait min(30s, 500ms * 2^attempt) + random jitter on close so 100,000 reconnecting users never create a thundering herd.', jsConcepts: 'Exponential backoff, AbortController, visibilitychange', relatedLessons: ['LES-08-02'] },
  ],
  examples: [
    {
      id: 'EX-ST05-A',
      label: 'Monotonic Delivery State + Jittered Reconnect Delay',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Messaging Client Logic (Illustrative)',
      verification: 'verified_node_v22',
      code: `const RANK = { pending: 0, sent: 1, delivered: 2, read: 3 };

function advanceStatus(current, incoming) {
  if (!(incoming in RANK) || RANK[incoming] < RANK[current]) return current;
  return incoming;
}

function reconnectDelayMs(attempt, jitter = Math.random()) {
  const capped = Math.min(30_000, 500 * 2 ** attempt);
  return Math.round(capped * (0.5 + jitter * 0.5));
}

console.log(advanceStatus('delivered', 'sent'), advanceStatus('pending', 'sent'));`,
      expectedOutput: 'delivered sent',
      caption: 'Out-of-order network ACKs can never downgrade "delivered" back to "sent".',
      annotations: [
        { line: 1, note: 'Numeric rank establishes a strict monotonic ordering for message receipts.' },
        { line: 4, note: 'Late duplicate "sent" packets are safely ignored once status reaches "delivered".' },
        { line: 9, note: 'Multiplying capped exponential backoff by [0.5, 1.0) spreads reconnect storms smoothly.' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'Server restarts dropping 50k clients simultaneously', impact: 'Synchronized retry storm crashes backend', recovery: 'Random jittered exponential backoff spreads reconnects across seconds.' },
    { scenario: 'Duplicate WS frame arrives after reconnect', impact: 'Same message renders twice in chat', recovery: 'Deduplicate strictly by clientMsgId key in Map / IndexedDB.' },
    { scenario: 'User hits Enter during IME composition', impact: 'Half-typed Hindi/Japanese word sends early', recovery: 'Check event.isComposing before treating Enter as Send.' },
  ],
  alternatives: [
    'Server-Sent Events (EventSource) + POST fetch for one-way live feeds that need automatic Last-Event-ID reconnect.',
    'Short-interval polling as a restricted-firewall fallback where WebSockets are blocked.',
  ],
  accessibilityNotes: [
    'Announce new incoming messages politely via aria-live="polite" only when tab/thread is active.',
    'Preserve Shift+Enter for newline vs Enter for send, and expose an explicit Send button.',
    'Never communicate sent/read status by color alone — pair tick icons with accessible text labels.',
  ],
  performanceNotes: [
    'Keep only recent messages mounted in DOM and paginate older history on upward scroll.',
    'Batch rapid burst messages inside requestAnimationFrame to prevent repeated forced reflows.',
  ],
  securityNotes: [
    'Never render chat messages or link previews via innerHTML.',
    'Clearly note that real end-to-end encryption requires peer-reviewed cryptographic protocols (never roll custom crypto!).',
  ],
  exercises: [
    'Write a safe URL checker allowing only https: and http: links inside message text.',
    'Trace what happens to two browser tabs sharing one IndexedDB outbox without a BroadcastChannel leader lock.',
  ],
  sources: ['SRC-WHATWG-HTML', 'SRC-OWASP-DOMXSS', 'SRC-MDN'],
};
