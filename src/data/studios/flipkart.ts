import type { EngineeringStudio } from '../../types/schema';

export const FLIPKART_STUDIO: EngineeringStudio = {
  id: 'ST-12',
  slug: 'flipkart',
  title: 'Flipkart-Style Flash-Sale & Variant Selector Studio',
  inspiredBy: 'High-traffic flash-sale product pages (original educational reconstruction)',
  category: 'Commerce & Concurrency',
  readingMinutes: 8,
  epistemicLabel: 'Illustrative Reconstruction — models public Web standards (Map SKU matrix, Date.now()/performance.now() drift-free timers, authoritative server holds, aria-pressed). Not proprietary Flipkart source code.',
  overview: 'During a high-demand phone drop, client-side countdown timers drift if tabs sleep, variant combinations collide (Red + 256GB may be sold out while Black + 256GB exists), and two shoppers race for the final unit. Learn how deterministic UI matrices and server reservations prevent overselling.',
  relatedChapters: ['CH02', 'CH06', 'CH08', 'CH10', 'CH16'],
  relatedLessons: ['LES-02-02', 'LES-06-02', 'LES-08-02', 'LES-10-02', 'LES-16-01'],
  extraDiagramIds: ['DIAG-ST12-FLIPKART'],
  hotspots: [
    {
      id: 'hs-fk-sku',
      region: 'Primary View',
      label: 'Color × Storage SKU Variant Matrix',
      summary: 'Selecting Color instantly recomputes valid Storage options from a canonical Map keyed by color|storage, disabling out-of-stock combos cleanly.',
      jsApi: 'Map<string, Sku>, aria-disabled + clear text ("Out of stock")',
      events: 'change (radio fieldset) / click',
      network: 'Refresh stock/ETA badge via GET /api/sku/:id',
      failure: 'If selected storage disappears when changing color, fall back to first in-stock storage.',
      security: 'Never trust client pricePaise — send skuId only to checkout server!',
      relatedLessons: ['LES-06-02', 'LES-02-02'],
    },
    {
      id: 'hs-fk-timer',
      region: 'Header / URL',
      label: 'Drift-Free Flash-Sale Countdown',
      summary: 'Stores server-synced targetEndMs and computes remaining = Math.max(0, targetEndMs - (Date.now() + clockOffsetMs)) instead of blindly doing seconds--.',
      jsApi: 'Date.now(), server Date header offset, visibilitychange',
      events: 'setInterval (display tick only), visibilitychange snap',
      network: 'Sync server timestamp on initial fetch to defeat skewed phone clocks',
      failure: 'When tab wakes from laptop sleep, countdown snaps immediately to exact remaining time.',
      security: 'Countdown reaching 0 is UI display only — server rejects early/late purchase requests authoritatively!',
      relatedLessons: ['LES-16-01'],
    },
    {
      id: 'hs-fk-hold',
      region: 'Action Bar',
      label: 'Server Inventory Reservation Lock',
      summary: 'Clicking "Buy Now" asks the server for an atomic time-limited reservation (TTL 10 min) rather than claiming stock in browser memory.',
      jsApi: 'fetch POST + Idempotency-Key + AbortSignal.timeout',
      events: 'click (guarded against double-click)',
      network: 'HTTP 201 holdId | HTTP 409 Sold Out',
      failure: 'Show clear "Just sold out — notify me" recovery on 409 without silent spinners.',
      security: 'Authoritative atomic SQL/Redis decrement happens strictly server-side.',
      relatedLessons: ['LES-10-02'],
    },
    {
      id: 'hs-fk-price',
      region: 'Async Status / Toast',
      label: 'Integer-Paise Currency Formatter',
      summary: 'Formats prices from integer paise (₹49,999.00) using Intl.NumberFormat("en-IN") avoiding 0.1 + 0.2 floating-point display bugs.',
      jsApi: 'Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" })',
      events: 'Re-renders cleanly on SKU switch',
      network: 'Server sends authoritative integer minor units',
      failure: 'Gracefully handle coupon/delivery-fee recalculation errors.',
      security: 'Display-only — final payable amount is recalculated on server checkout.',
      relatedLessons: ['LES-02-02', 'LES-05-03'],
    },
  ],
  stages: [
    { order: 1, title: 'Index Variants by Canonical Composite Key', actor: 'JS Runtime', summary: 'Store SKUs in a Map keyed by `${color}|${storage}` for O(1) lookup of stock, MRP, and delivery ETA.', jsConcepts: 'Map, composite keys, pure helper functions', relatedLessons: ['LES-06-02'] },
    { order: 2, title: 'Compute Server Clock Offset', actor: 'Network', summary: 'Compare server timestamp against Date.now() once so users with wrong device clocks see accurate sale opening times.', jsConcepts: 'Clock skew, Date.now(), Math.max(0, ...)', relatedLessons: ['LES-16-01'] },
    { order: 3, title: 'Render Countdown From End Timestamp', actor: 'Browser', summary: 'Re-derive HH:MM:SS from targetEndMs - syncedNow() on each tick and visibilitychange — zero accumulated timer drift!', jsConcepts: 'Timer drift vs target timestamps, setInterval cleanup', relatedLessons: ['LES-16-01'] },
    { order: 4, title: 'Request Atomic Hold With Idempotency', actor: 'Server', summary: 'POST /api/holds { skuId } + Idempotency-Key returns either a 10-minute reservation or HTTP 409 Sold Out cleanly.', jsConcepts: 'HTTP 409 conflict, idempotency, race conditions', relatedLessons: ['LES-10-02'] },
    { order: 5, title: 'Handle Queueing & Exponential Jitter', actor: 'Network', summary: 'Under extreme spikes, honor server Retry-After headers instead of spamming retries every second.', jsConcepts: 'HTTP 429/503 Retry-After, jittered backoff', relatedLessons: ['LES-08-02'] },
  ],
  examples: [
    {
      id: 'EX-ST12-A',
      label: 'SKU Availability Matrix & Drift-Free Remaining Time',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Pure JS Commerce Helpers (Illustrative)',
      verification: 'verified_node_v22',
      code: `function buildSkuMap(skus) {
  return new Map(skus.map((s) => [\`\${s.color}|\${s.storage}\`, s]));
}

function formatRemaining(targetEndMs, nowMs) {
  const sec = Math.max(0, Math.floor((targetEndMs - nowMs) / 1000));
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return \`\${m}:\${s}\`;
}

const map = buildSkuMap([{ color: 'black', storage: '256', stock: 3 }, { color: 'red', storage: '256', stock: 0 }]);
console.log(map.get('red|256')?.stock ?? 0, formatRemaining(185_000, 120_000));`,
      expectedOutput: '0 01:05',
      caption: 'Even if a browser tab sleeps for 40 seconds, the next formatRemaining call jumps straight to the true clock delta.',
      annotations: [
        { line: 2, note: 'Composite key avoids fragile nested object mutation and handles arbitrary attribute lookups in O(1).' },
        { line: 6, note: 'Math.max(0, ...) prevents negative "-00:05" countdown displays after expiry.' },
        { line: 13, note: 'Optional chaining + nullish coalescing safely report 0 stock for missing combinations.' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'Laptop sleeps 5 min during countdown', impact: 'seconds-- timer falls 5 min behind real drop', recovery: 'Compute remaining time strictly from targetEndMs - syncedNow().' },
    { scenario: 'Shopper manipulates client price in DevTools', impact: 'Discount fraud attempt', recovery: 'Server looks up authoritative skuId price and ignores client totals.' },
    { scenario: 'Flash-sale endpoint returns HTTP 429', impact: 'Tight client retry loop worsens outage', recovery: 'Read Retry-After header and pause with jitter.' },
  ],
  alternatives: [
    'Server-sent waiting room / queue token page for ultra-high-demand ticket/phone drops.',
  ],
  accessibilityNotes: [
    'Do NOT put aria-live="polite" on a ticking 1-second countdown (screen readers would shout every second!) — announce only major milestones ("Sale begins in 1 minute").',
    'Group color/storage pickers inside <fieldset> + <legend> radio groups.',
  ],
  performanceNotes: [
    'Clear countdown interval on unmount / pagehide so background pages never leak timers.',
  ],
  securityNotes: [
    'All stock, discount, and sale-window enforcement belongs exclusively on the server.',
  ],
  exercises: [
    'Extend formatRemaining to display hours (HH:MM:SS) when remaining seconds >= 3600.',
    'Write a helper getValidStoragesForColor(map, color) returning available storage labels.',
  ],
  sources: ['SRC-ECMA262', 'SRC-WHATWG-FETCH', 'SRC-MDN'],
};
