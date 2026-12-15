import type { EngineeringStudio } from '../../types/schema';

export const CHECKOUT_STUDIO: EngineeringStudio = {
  id: 'ST-03',
  slug: 'checkout',
  title: 'Flipkart/Amazon-Style Cart, Integer Pricing & Checkout Studio',
  inspiredBy: 'Modern e-commerce shopping carts & checkout pipelines (original educational reconstruction)',
  category: 'Commerce & Trust Boundaries',
  readingMinutes: 8,
  epistemicLabel: 'Illustrative Reconstruction — models integer minor-unit pricing, BroadcastChannel sync, Idempotency-Key, and server-authoritative totals.',
  overview: 'Money bugs, cross-tab cart drift, double-clicked payment buttons, and client-trusted prices destroy user trust instantly. Walk through the exact client/server boundary that keeps e-commerce carts accurate and safe.',
  relatedChapters: ['CH02', 'CH05', 'CH10', 'CH11', 'CH14', 'CH18'],
  relatedLessons: ['LES-02-03', 'LES-05-01', 'LES-10-02', 'LES-14-01', 'LES-18-01'],
  extraDiagramIds: ['DIAG-ST03-CHECKOUT'],
  hotspots: [
    { id: 'hs-ck-items', region: 'Primary View', label: 'Line-Item Quantity & Integer Totals', summary: 'Every price uses integer paise/cents so ₹199.50 × 2 never accumulates 0.30000000000000004 rounding drift.', jsApi: 'Math.round minor units, Intl.NumberFormat("en-IN")', events: 'change, click (+/- qty)', network: 'Updates server cart quote asynchronously', failure: 'Rollback quantity if server returns HTTP 409 (out of stock).', security: 'Client math is preview ONLY — server recalculates all prices & taxes!', relatedLessons: ['LES-02-03', 'LES-18-01'] },
    { id: 'hs-ck-sync', region: 'Background / Network', label: 'BroadcastChannel Multi-Tab Cart Sync', summary: 'Adding headphones in Tab 1 updates the cart badge in Tab 2 immediately without polling the server.', jsApi: 'BroadcastChannel("cart-sync")', events: 'message (BroadcastChannel)', network: 'Zero extra network call between sibling tabs', failure: 'Falls back to fresh GET /api/cart on visibilitychange.', security: 'Same-origin channel; validate message shape strictly.', relatedLessons: ['LES-10-02'] },
    { id: 'hs-ck-pay', region: 'Action Bar', label: 'Idempotent Place-Order Button', summary: 'Locks immediately with aria-busy="true" and attaches a fixed crypto.randomUUID() Idempotency-Key per checkout attempt.', jsApi: 'crypto.randomUUID(), disabled state', events: 'submit / click', network: 'POST /api/orders + Idempotency-Key header', failure: 'Safe to retry on timeout because server returns cached order under identical key!', security: 'Server validates stock, coupon, tax, and session atomically.', relatedLessons: ['LES-10-02', 'LES-14-01'] },
    { id: 'hs-ck-status', region: 'Async Status / Toast', label: 'HTTP 409 Stock-Conflict Recovery', summary: 'Explains cleanly which item ran out and lets the shopper adjust quantity without losing their shipping address.', jsApi: 'role="alert", focus management', events: 'Triggered on 409/422 JSON response', network: 'Server returns authoritative remainingStock count', failure: 'Retains all non-conflicting cart items & address fields.', security: 'Display error details via textContent only.', relatedLessons: ['LES-09-01'] },
  ],
  stages: [
    { order: 1, title: 'Integer Minor-Unit Pricing', actor: 'JS Runtime', summary: 'Store prices in integer paise/cents (₹199.50 → 19950) so addition never produces 0.30000000000000004!', jsConcepts: 'IEEE-754 floats, Intl.NumberFormat', relatedLessons: ['LES-02-03', 'LES-05-01'] },
    { order: 2, title: 'Cross-Tab Cart Sync', actor: 'Storage', summary: 'BroadcastChannel broadcasts quantity changes across open product/cart tabs instantaneously.', jsConcepts: 'BroadcastChannel, localStorage prefs', relatedLessons: ['LES-10-02'] },
    { order: 3, title: 'Guest-to-Auth Merge', actor: 'Server', summary: 'On sign-in, merge guest cart SKUs server-side summing quantities up to max available stock.', jsConcepts: 'Map deduplication, HTTP POST', relatedLessons: ['LES-05-03'] },
    { order: 4, title: 'Authoritative Server Quote', actor: 'Server', summary: 'Client previews totals for UX ONLY — server recalculates discounts, tax, shipping, and stock from its database (never trusts client price fields!).', jsConcepts: 'Trust boundary, HTTP 409 Conflict', relatedLessons: ['LES-14-01', 'LES-18-01'] },
    { order: 5, title: 'Idempotent Order Submission', actor: 'Network', summary: 'Generate one crypto.randomUUID() Idempotency-Key per checkout attempt so retries/network drops never charge twice.', jsConcepts: 'Idempotency-Key, disabled + aria-busy', relatedLessons: ['LES-18-01'] },
  ],
  examples: [
    {
      id: 'EX-ST03-A',
      label: 'Exact Integer-Cents Cart Total + Locale Currency Formatter',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Node v22 & Browser',
      verification: 'verified_node_v22',
      code: `function calculateCartPaise(items, discountPct = 0) {
  const subtotal = items.reduce((sum, item) => sum + item.unitPaise * item.qty, 0);
  const clampedPct = Math.min(100, Math.max(0, discountPct));
  const discount = Math.round((subtotal * clampedPct) / 100);
  return { subtotal, discount, total: subtotal - discount };
}

const fmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
const quote = calculateCartPaise([{ unitPaise: 19950, qty: 2 }, { unitPaise: 9999, qty: 1 }], 10);
console.log(quote, fmt.format(quote.total / 100));`,
      expectedOutput: '{ subtotal: 49899, discount: 4990, total: 44909 } ₹449.09',
      caption: 'Keep every arithmetic step in integers and divide by 100 ONLY at the final display edge via Intl.NumberFormat.',
      annotations: [
        { line: 2, note: 'All intermediate values stay exact integers — zero binary float drift.' },
        { line: 3, note: 'Clamps discount strictly to [0, 100] preventing negative totals.' },
        { line: 4, note: 'Defines one explicit deterministic rounding rule (Math.round).' },
        { line: 10, note: 'Formats cleanly as ₹449.09 using Indian locale conventions.' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'Item sells out between Cart view and Pay click', impact: 'Cannot fulfill reservation', recovery: 'Server replies HTTP 409 Conflict with updated stock; UI refreshes cart and asks user to confirm.' },
    { scenario: 'Network drops right after POST /orders succeeds', impact: 'User retries checkout button', recovery: 'Re-send identical Idempotency-Key so server returns the existing order instead of charging twice.' },
  ],
  alternatives: [
    'Server-rendered multi-page checkout (ultra resilient, zero heavy client JS).',
    'PCI-hosted payment iframes/fields (raw card PANs never touch merchant JavaScript!).',
  ],
  accessibilityNotes: [
    'Link every checkout error to its field via aria-describedby and move focus to an error summary on submit failure.',
    'Label quantity steppers clearly ("Increase quantity of Blue Shirt").',
  ],
  performanceNotes: [
    'Keep cart bundle lean and split payment provider SDKs until the user enters the checkout step.',
  ],
  securityNotes: [
    'Never compute authoritative charges in client JavaScript — anyone can edit POST payloads in DevTools.',
    'Never store CVV, card PANs, or session tokens in localStorage or sessionStorage.',
  ],
  exercises: [
    'Add a per-SKU quantity cap (`maxPerOrder`) to calculateCartPaise and throw RangeError on invalid negative quantities.',
  ],
  sources: ['SRC-ECMA262', 'SRC-OWASP-DOMXSS', 'SRC-MDN'],
};
