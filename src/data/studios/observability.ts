import type { EngineeringStudio } from '../../types/schema';

export const OBSERVABILITY_STUDIO: EngineeringStudio = {
  id: 'ST-18',
  slug: 'observability',
  title: 'Real-Time Observability Dashboard Studio',
  inspiredBy: 'Grafana / Datadog-style live metrics consoles (original educational reconstruction)',
  category: 'Performance & Telemetry',
  readingMinutes: 8,
  epistemicLabel: 'Illustrative Reconstruction — models public Web standards (Ring Buffers, TypedArrays, Web Workers, requestAnimationFrame, SSE streaming, alert throttling). Not proprietary Grafana/Datadog source code.',
  overview: 'A naive dashboard pushing incoming metrics into an unbounded array at 100 events/sec will slow down within minutes and crash tabs left open overnight. Learn how fixed-capacity ring buffers, Web Workers, rAF chart batching, and throttled alerts keep telemetry smooth forever.',
  relatedChapters: ['CH05', 'CH08', 'CH10', 'CH15', 'CH16'],
  relatedLessons: ['LES-05-04', 'LES-08-02', 'LES-10-01', 'LES-15-01', 'LES-16-01'],
  extraDiagramIds: ['DIAG-ST18-DASH'],
  hotspots: [
    {
      id: 'hs-ob-worker',
      region: 'Background / Network',
      label: 'Web Worker Stream Ingestion & Percentiles',
      summary: 'Moves JSON parsing, rolling p50/p95/p99 sorting, and bucketing off the Main Thread so chart filters remain silky even during incident bursts.',
      jsApi: 'new Worker(), structured clone / Transferable ArrayBuffer',
      events: 'worker.onmessage (1 batched snapshot per ~250ms)',
      network: 'SSE/WebSocket telemetry stream inside Worker',
      failure: 'If Worker crashes or is unavailable, degrade gracefully to throttled main-thread ingest.',
      security: 'Same-origin worker script; strict CSP worker-src \'self\'.',
      relatedLessons: ['LES-15-01', 'LES-16-01'],
    },
    {
      id: 'hs-ob-ring',
      region: 'Primary View',
      label: 'Fixed-Capacity Ring Buffer (O(1) RAM)',
      summary: 'Backed by a Float64Array of length N (e.g. 1,000 samples); writes wrap cleanly modulo capacity so an open monitor tab stays flat in memory for weeks!',
      jsApi: 'Float64Array, modulo write head index',
      events: 'Overwrites oldest slot automatically when full',
      network: 'Downsampled history fetched only when zooming out to 24h/7d',
      failure: 'Zero unbounded array.push() leaks or GC pauses!',
      security: 'Validate incoming numeric fields (Number.isFinite) to reject NaN/Infinity poisoning.',
      relatedLessons: ['LES-15-01', 'LES-05-04'],
    },
    {
      id: 'hs-ob-chart',
      region: 'Sidebar / Controls',
      label: 'rAF-Batched Canvas Sparkline & Accessible Table',
      summary: 'Redraws at most once per animation frame with dirty flag, paired with a toggleable HTML <table> summary for screen-reader and copy/export parity.',
      jsApi: 'requestAnimationFrame, ResizeObserver, Canvas 2D',
      events: 'Hover tooltip, Pause/Resume toggle, timeframe selector',
      network: 'Respects Pause toggle so engineers can inspect spikes cleanly',
      failure: 'Handle DPR resizing cleanly and skip drawing when document.hidden === true!',
      security: 'Render metric/host labels via textContent — logs can carry XSS payloads!',
      relatedLessons: ['LES-09-01', 'LES-15-01'],
    },
    {
      id: 'hs-ob-alert',
      region: 'Async Status / Toast',
      label: 'Cooldown-Throttled Incident Alert Banner',
      summary: 'Prevents alert storms by enforcing a cooldown window (e.g., 1 toast per 30s per metric) instead of firing 100 overlapping alerts during an outage.',
      jsApi: 'Map<metricId, lastAlertMs>, aria-live="polite"',
      events: 'Triggered when threshold breached outside cooldown window',
      network: 'Alert rules evaluated authoritatively on backend too',
      failure: 'Keep banner visible until acknowledged or recovered.',
      security: 'Never interpolate untrusted log lines into HTML alert templates.',
      relatedLessons: ['LES-14-01'],
    },
  ],
  stages: [
    { order: 1, title: 'Ingest & Parse Off the Main Thread', actor: 'JS Runtime', summary: 'Receive bursty SSE/WebSocket events inside a Web Worker so JSON.parse and percentile math never cause dropped animation frames.', jsConcepts: 'Web Worker, Transferable buffers', relatedLessons: ['LES-15-01'] },
    { order: 2, title: 'Store Samples in a Fixed Ring Buffer', actor: 'JS Runtime', summary: 'Pre-allocate a Float64Array(1000); advance head = (head + 1) % cap for O(1) push and strictly constant RAM forever.', jsConcepts: 'TypedArrays, ring buffers, GC pressure', relatedLessons: ['LES-05-04'] },
    { order: 3, title: 'Guard Hidden Tabs & Batch With rAF', actor: 'Browser', summary: 'Skip painting frames when document.hidden is true; coalesce bursts into a single requestAnimationFrame redraw.', jsConcepts: 'Page Visibility API, requestAnimationFrame', relatedLessons: ['LES-15-01'] },
    { order: 4, title: 'Throttle Alert Toasts With Cooldown', actor: 'User', summary: 'Deduplicate breaches per metric key across a 30s cooldown so screens stay readable during real incidents.', jsConcepts: 'Map cooldown tracking, aria-live hygiene', relatedLessons: ['LES-16-01'] },
    { order: 5, title: 'Expose Accessible Data-Table Parity', actor: 'Browser', summary: 'Provide current p50/p95/max readouts and a compact tabular view so keyboard and screen-reader users read exact metrics.', jsConcepts: 'Semantic HTML tables, WCAG non-visual parity', relatedLessons: ['LES-09-01'] },
  ],
  examples: [
    {
      id: 'EX-ST18-A',
      label: 'Constant-Memory Ring Buffer (Float64Array)',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Zero-Leak Metrics Buffer (Illustrative)',
      verification: 'verified_node_v22',
      code: `function createRingBuffer(capacity) {
  const buf = new Float64Array(capacity);
  let head = 0;
  let size = 0;
  return {
    push(val) {
      if (!Number.isFinite(val)) return;
      buf[head] = val;
      head = (head + 1) % capacity;
      if (size < capacity) size += 1;
    },
    toArray() {
      const out = new Array(size);
      const start = size < capacity ? 0 : head;
      for (let i = 0; i < size; i++) out[i] = buf[(start + i) % capacity];
      return out;
    },
  };
}

const rb = createRingBuffer(3);
[10, 20, 30, 40].forEach((n) => rb.push(n));
console.log(rb.toArray());`,
      expectedOutput: '[ 20, 30, 40 ]',
      caption: 'Even after 10 million samples, buf stays exactly capacity × 8 bytes — zero array shifting or GC thrash!',
      annotations: [
        { line: 2, note: 'Contiguous Float64Array stores raw 64-bit numbers compactly with zero object wrapper overhead.' },
        { line: 7, note: 'Rejecting NaN/Infinity prevents poisoned payloads from blanking out entire chart scales.' },
        { line: 14, note: 'When full, oldest sample lives right at head — reading modulo capacity restores chronological order.' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'Monitor TV left open 7 days straight', impact: 'array.push() leaks GB of RAM until tab crashes', recovery: 'Store samples strictly in a fixed-capacity Float64Array ring buffer.' },
    { scenario: 'Log message contains <script> payload', impact: 'Stored XSS executes inside admin dashboard!', recovery: 'Always render logs, hostnames, and error strings with textContent.' },
    { scenario: 'Spike triggers 500 breaches/sec', impact: 'Unthrottled alert toasts freeze DOM', recovery: 'Apply per-metric cooldown Map + summarize counts ("+499 more").' },
  ],
  alternatives: [
    'SVG charts for small static datasets (<200 points) where CSS styling and native accessibility shine.',
    'Canvas / WebGL for dense high-frequency time-series (>1,000 points updating live).',
  ],
  accessibilityNotes: [
    'Always accompany Canvas/SVG charts with a readable summary & HTML <table> fallback.',
    'Never rely on red vs green lines alone — pair distinct dash patterns, markers, and legend labels.',
    'Include an explicit Pause Live Updates button so users can read values calmly.',
  ],
  performanceNotes: [
    'Batch incoming telemetry snapshots and skip Canvas repaints while document.hidden is true.',
  ],
  securityNotes: [
    'Observability tools routinely display untrusted attacker-controlled strings (HTTP paths, User-Agents, SQL errors) — treat ALL telemetry text as hostile XSS input!',
  ],
  exercises: [
    'Add a percentile(p) method (e.g., p=0.95) over a sorted copy of rb.toArray().',
    'Write a shouldEmitAlert(lastSeenMap, metric, nowMs, cooldownMs) helper enforcing per-metric alert throttling.',
  ],
  sources: ['SRC-ECMA262', 'SRC-OWASP-DOMXSS', 'SRC-WEBDEV', 'SRC-MDN'],
};
