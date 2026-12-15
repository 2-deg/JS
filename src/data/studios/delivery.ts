import type { EngineeringStudio } from '../../types/schema';

export const DELIVERY_STUDIO: EngineeringStudio = {
  id: 'ST-14',
  slug: 'delivery',
  title: 'Food Delivery Live Order Tracker Studio',
  inspiredBy: 'Swiggy / Zomato / Uber Eats live order screens (original educational reconstruction)',
  category: 'Real-Time State Machines',
  readingMinutes: 7,
  epistemicLabel: 'Illustrative Reconstruction — models public Web standards (EventSource/SSE, polling fallback, monotonic state machine, aria-live milestones, Notifications API permissions). Not proprietary source code.',
  overview: 'Watching an order progress from placed → preparing → picked up → delivered looks simple until flaky elevator networks drop SSE streams, duplicate webhooks replay old steps, and browser tabs sit hidden for 15 minutes.',
  relatedChapters: ['CH08', 'CH09', 'CH10', 'CH11', 'CH16'],
  relatedLessons: ['LES-08-02', 'LES-09-01', 'LES-10-01', 'LES-11-01', 'LES-16-01'],
  extraDiagramIds: ['DIAG-ST14-DELIVERY'],
  hotspots: [
    {
      id: 'hs-dl-stepper',
      region: 'Primary View',
      label: 'Monotonic Order Stage Stepper',
      summary: 'Transitions strictly forward across placed → preparing → picked_up → delivered using version numbers so replayed stale events never move progress backward.',
      jsApi: 'Stage rank lookup + version comparison',
      events: 'EventSource message, visibilitychange resync',
      network: 'SSE GET /api/orders/:id/stream (Last-Event-ID auto-resume!)',
      failure: 'If SSE closes repeatedly, degrade smoothly to jittered 10s polling.',
      security: 'Authorize order stream URL against the logged-in customer session cookie.',
      relatedLessons: ['LES-10-01', 'LES-16-01'],
    },
    {
      id: 'hs-dl-eta',
      region: 'Header / URL',
      label: 'Live ETA & Last-Updated Timestamp',
      summary: 'Always displays "Updated 12s ago" alongside ETA so customers distinguish live tracking from a stale frozen connection.',
      jsApi: 'Date.now(), Intl.RelativeTimeFormat',
      events: 'setInterval display refresh (cleared on delivered/unmount!)',
      network: 'Server sends authoritative etaEpochMs + serverTimeMs',
      failure: 'Show amber "Reconnecting live updates…" pill when >30s without heartbeat.',
      security: 'Never expose courier personal phone numbers or exact home coordinates to unauthorized users.',
      relatedLessons: ['LES-05-03', 'LES-16-01'],
    },
    {
      id: 'hs-dl-notif',
      region: 'Action Bar',
      label: 'Opt-In Notification Permission Flow',
      summary: 'Only calls Notification.requestPermission() AFTER the user clicks "Notify me on pickup" — never ambushing users immediately on page load.',
      jsApi: 'Notification.permission, requestPermission()',
      events: 'click on explicit toggle button',
      network: 'Optional Web Push subscription when user opts in',
      failure: 'Gracefully keep visual + subtle title badge updates when permission is "denied".',
      security: 'Feature-detect Notification API (absent in some private/mobile contexts).',
      relatedLessons: ['LES-11-01'],
    },
    {
      id: 'hs-dl-live',
      region: 'Async Status / Toast',
      label: 'Milestone Screen-Reader Announcement',
      summary: 'Announces ONLY meaningful stage transitions ("Courier picked up your order") via aria-live="polite" — never shouting GPS jitter every 2 seconds.',
      jsApi: 'aria-live="polite"',
      events: 'Emitted strictly when stage changes',
      network: 'Driven by validated state machine transition',
      failure: 'Fallback summary text stays accurate even if map tile canvas fails to load.',
      security: 'Render courier note/instructions via textContent.',
      relatedLessons: ['LES-09-01'],
    },
  ],
  stages: [
    { order: 1, title: 'Load Initial Authoritative Snapshot', actor: 'Network', summary: 'Fetch GET /api/orders/:id first to render exact status, items, and version integer before opening the live stream.', jsConcepts: 'Initial snapshot + version cursor', relatedLessons: ['LES-10-01'] },
    { order: 2, title: 'Subscribe via Server-Sent Events (SSE)', actor: 'Network', summary: 'Because order updates flow one-way (server → browser), EventSource gives built-in automatic reconnect + Last-Event-ID over standard HTTP.', jsConcepts: 'EventSource, SSE vs WebSocket', relatedLessons: ['LES-10-01'] },
    { order: 3, title: 'Guard With Monotonic State Machine', actor: 'JS Runtime', summary: 'Accept incoming update only when incoming.version > current.version AND stage rank does not regress.', jsConcepts: 'Finite state machine, version ordering', relatedLessons: ['LES-16-01'] },
    { order: 4, title: 'Resync Immediately on Tab Wake', actor: 'Browser', summary: 'When user unlocks phone (visibilitychange -> visible), fire one fresh snapshot GET immediately and close stream once status hits terminal "delivered" or "cancelled".', jsConcepts: 'visibilitychange, resource cleanup', relatedLessons: ['LES-11-01'] },
    { order: 5, title: 'Fall Back to Polling Gracefully', actor: 'Network', summary: 'If strict corporate proxies block long-lived SSE streams, drop into exponential-backoff polling with clear connection freshness indicator.', jsConcepts: 'Graceful degradation, AbortController', relatedLessons: ['LES-08-02'] },
  ],
  examples: [
    {
      id: 'EX-ST14-A',
      label: 'Monotonic Versioned Order State Transition Guard',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Order Tracker Reducer (Illustrative)',
      verification: 'verified_node_v22',
      code: `const ORDER_RANK = { placed: 0, preparing: 1, picked_up: 2, delivered: 3, cancelled: 3 };

function applyOrderEvent(state, event) {
  if (state.stage === 'delivered' || state.stage === 'cancelled') return state;
  if (!(event.stage in ORDER_RANK)) return state;
  if (event.version <= state.version) return state;
  if (ORDER_RANK[event.stage] < ORDER_RANK[state.stage]) return state;
  return { ...state, stage: event.stage, version: event.version, updatedAt: event.at };
}

const s0 = { stage: 'picked_up', version: 4, updatedAt: 100 };
console.log(applyOrderEvent(s0, { stage: 'preparing', version: 5, at: 110 }).stage);
console.log(applyOrderEvent(s0, { stage: 'delivered', version: 5, at: 120 }).stage);`,
      expectedOutput: 'picked_up\ndelivered',
      caption: 'Terminal states lock permanently and stale/regressing events are ignored cleanly without corrupting UI progress.',
      annotations: [
        { line: 4, note: 'Once delivered or cancelled, ignore any further late packets and close the SSE stream.' },
        { line: 6, note: 'Monotonic version guard defeats duplicate replays cleanly.' },
        { line: 7, note: 'Stage rank check guarantees UI never steps backward from picked_up to preparing.' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'Phone enters elevator losing signal', impact: 'Frozen ETA looks trustworthy when stale', recovery: 'Show "Last updated X min ago" + amber reconnect indicator; resync on visibilitychange.' },
    { scenario: 'EventSource left open after delivery', impact: 'Wastes server sockets & mobile battery', recovery: 'Call es.close() immediately when entering delivered/cancelled terminal state.' },
    { scenario: 'Prompting Notification permission on page load', impact: 'Most users permanently click Block', recovery: 'Prompt only inside an explicit user click handler explaining value.' },
  ],
  alternatives: [
    'WebSocket only if bidirectional courier-customer live chat shares the exact same pipe.',
    'Simple 15s polling when real-time sub-second updates are unnecessary (zero persistent connections!).',
  ],
  accessibilityNotes: [
    'Render timeline as an ordered list (<ol>) with aria-current="step" on the active stage.',
    'Announce stage transitions politely — do not announce every map coordinate ping.',
  ],
  performanceNotes: [
    'Stop heartbeat timers, animation loops, and SSE streams immediately upon terminal order status.',
  ],
  securityNotes: [
    'Verify customer owns orderId on both snapshot REST endpoint and SSE stream.',
  ],
  exercises: [
    'Add an explicit retry-state tracker switching from EventSource to 10s fetch polling after 3 consecutive errors.',
  ],
  sources: ['SRC-WHATWG-HTML', 'SRC-WHATWG-FETCH', 'SRC-MDN'],
};
