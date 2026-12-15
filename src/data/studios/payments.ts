import type { EngineeringStudio } from '../../types/schema';

export const PAYMENTS_STUDIO: EngineeringStudio = {
  id: 'ST-13',
  slug: 'payments',
  title: 'Online Payment Interface (PCI Boundary) Studio',
  inspiredBy: 'Stripe / Razorpay hosted-field checkout flows (original educational reconstruction)',
  category: 'Security & Trust Boundaries',
  readingMinutes: 8,
  epistemicLabel: 'Illustrative Reconstruction — models public Web standards (Same-Origin Policy, cross-origin iframes, postMessage origin validation, idempotency, signed webhooks concepts). Not a PCI DSS audit or legal advice.',
  overview: 'Why should your frontend JavaScript never see a raw credit-card number (PAN) or CVV? Trace the strict origin boundary separating merchant UI from payment-provider hosted fields, opaque tokens, 3DS redirects, and webhook settlement.',
  relatedChapters: ['CH08', 'CH10', 'CH14', 'CH18'],
  relatedLessons: ['LES-08-02', 'LES-10-02', 'LES-14-01', 'LES-18-01'],
  extraDiagramIds: ['DIAG-ST13-PCI'],
  hotspots: [
    {
      id: 'hs-pay-iframe',
      region: 'Primary View',
      label: 'Isolated Hosted Payment Field (Cross-Origin iframe)',
      summary: 'Card PAN and CVV inputs live on pay.provider.example, NOT your domain — Same-Origin Policy blocks any merchant script (or compromised analytics tag!) from reading them.',
      jsApi: 'Same-Origin Policy, window.postMessage (strict event.origin check!)',
      events: 'message (validate event.origin === EXACT_PROVIDER_ORIGIN)',
      network: 'Browser submits card directly over TLS to PCI-compliant PSP vault',
      failure: 'Timeout or blocked third-party frame shows clear accessible fallback message.',
      security: 'Dramatically shrinks PCI DSS scope because raw card data never enters your JS or server!',
      relatedLessons: ['LES-14-01'],
    },
    {
      id: 'hs-pay-btn',
      region: 'Action Bar',
      label: 'Double-Submit-Proof Pay Button',
      summary: 'Locks immediately on click, creates one stable Idempotency-Key per checkout attempt, and recovers gracefully across 3DS bank redirects.',
      jsApi: 'crypto.randomUUID(), disabled + aria-busy="true"',
      events: 'submit / click',
      network: 'POST /api/payments { token, orderId } + Idempotency-Key',
      failure: 'If connection drops before HTTP response arrives, RETRY with the exact SAME Idempotency-Key!',
      security: 'Never pass card tokens or secret keys in URL query strings (logs/Referer leak them!).',
      relatedLessons: ['LES-10-02'],
    },
    {
      id: 'hs-pay-3ds',
      region: 'Async Status / Toast',
      label: 'Pending / 3DS Verification Recovery State',
      summary: 'After returning from a bank OTP / UPI / 3DS challenge, browser polls authoritative server status instead of blindly trusting ?status=success in the URL!',
      jsApi: 'URLSearchParams (display hint only) + GET /api/orders/:id/status',
      events: 'DOMContentLoaded, visibilitychange',
      network: 'PSP sends HMAC-signed webhook directly to merchant server',
      failure: 'Show "Confirming payment with your bank..." while awaiting webhook completion.',
      security: 'Spoofing ?status=success in the address bar NEVER marks an order paid.',
      relatedLessons: ['LES-14-01', 'LES-18-01'],
    },
    {
      id: 'hs-pay-csp',
      region: 'Header / URL',
      label: 'Strict Checkout CSP & Subresource Defense',
      summary: 'Checkout pages restrict script-src strictly, lock frame-src to the payment provider only, and forbid arbitrary third-party marketing trackers.',
      jsApi: 'HTTP Content-Security-Policy (frame-src, script-src, connect-src)',
      events: 'securitypolicyviolation reporting',
      network: 'Served strictly over HTTPS with HSTS + X-Frame-Options: DENY',
      failure: 'CSP violations alert engineering immediately instead of silently skimming data.',
      security: 'Defends against Magecart-style supply-chain script injection.',
      relatedLessons: ['LES-14-01'],
    },
  ],
  stages: [
    { order: 1, title: 'Isolate Card Inputs Across Origins', actor: 'Browser', summary: 'Render PAN/CVV inside the PSP’s cross-origin iframe so merchant JS never holds sensitive card digits in variables or DOM attributes.', jsConcepts: 'Same-Origin Policy, iframe isolation, CSP frame-src', relatedLessons: ['LES-14-01'] },
    { order: 2, title: 'Validate postMessage Strictly', actor: 'JS Runtime', summary: 'Verify event.origin === "https://vault.example" AND event.source === iframe.contentWindow before reading validation/height events.', jsConcepts: 'window.postMessage security checks', relatedLessons: ['LES-14-01'] },
    { order: 3, title: 'Exchange Directly for Opaque Token', actor: 'Network', summary: 'Hosted field sends card details straight to PSP vault and hands merchant JS an opaque one-time token (e.g. tok_abc123).', jsConcepts: 'Tokenization trust boundary', relatedLessons: ['LES-10-02'] },
    { order: 4, title: 'Charge Server-Side With Idempotency-Key', actor: 'Server', summary: 'Merchant backend verifies amount from database, calls PSP charge API with fixed Idempotency-Key, and handles timeouts safely.', jsConcepts: 'Idempotency-Key, authoritative totals', relatedLessons: ['LES-10-02', 'LES-18-01'] },
    { order: 5, title: 'Confirm Final Settlement via Signed Webhook', actor: 'Server', summary: 'Treat browser redirects as hints only; unlock digital goods or shipping strictly when PSP’s HMAC-signed webhook confirms payment.', jsConcepts: 'Webhook source of truth, polling status', relatedLessons: ['LES-14-01'] },
  ],
  examples: [
    {
      id: 'EX-ST13-A',
      label: 'Strict postMessage Origin & Payload Validator',
      role: 'realistic',
      language: 'js',
      runtimeLabel: 'Payment Bridge Guard (Illustrative)',
      verification: 'verified_node_v22',
      code: `const TRUSTED_PSP_ORIGIN = 'https://vault.payments.example';

function handlePspMessage(event, expectedWindow, onToken) {
  if (event.origin !== TRUSTED_PSP_ORIGIN) return false;
  if (event.source !== expectedWindow) return false;
  const data = event.data;
  if (!data || typeof data !== 'object') return false;
  if (data.type !== 'TOKEN_READY' || typeof data.token !== 'string') return false;
  if (!/^tok_[a-zA-Z0-9_]{8,64}$/.test(data.token)) return false;
  onToken(data.token);
  return true;
}

console.log(handlePspMessage({ origin: 'https://evil.example', source: null, data: {} }, null, () => {}));`,
      expectedOutput: 'false',
      caption: 'Checking BOTH exact origin AND source window AND payload shape blocks cross-site spoofing cleanly.',
      annotations: [
        { line: 4, note: 'Exact equality (===) — never use .includes() or .startsWith() (https://vault.example.evil.com!).' },
        { line: 5, note: 'Verify event.source matches the exact iframe window reference we mounted.' },
        { line: 9, note: 'Schema-validate opaque token format strictly before passing onward.' },
      ],
    },
  ],
  failureModes: [
    { scenario: 'Mobile network drops right after clicking Pay', impact: 'User uncertain whether card was charged', recovery: 'Retry status check / submit reusing the SAME Idempotency-Key; never generate a fresh key mid-retry!' },
    { scenario: 'Attacker opens /order?status=success manually', impact: 'Fake confirmation page attempt', recovery: 'Ignore URL query string for truth — fetch server order payment status.' },
    { scenario: 'Loose origin check uses origin.includes("payments")', impact: 'Spoofed iframe injects fake token', recovery: 'Use exact string equality against canonical https:// origin.' },
  ],
  alternatives: [
    'Full-page PSP-hosted checkout redirect — simplest integration, zero card UI inside merchant origin at all!',
  ],
  accessibilityNotes: [
    'Give the hosted payment iframe a descriptive title="Secure card payment input".',
    'Keep error messages plain-language ("Card declined — try another method") with focus moved clearly to recovery actions.',
  ],
  performanceNotes: [
    'Avoid loading heavy analytics, chat widgets, or A/B scripts on checkout pages (both faster AND far safer!).',
  ],
  securityNotes: [
    'Never store PAN, CVV, or payment secrets in localStorage, sessionStorage, URL params, or console logs.',
    'Keep merchant secret API keys exclusively on the server — NEVER inside bundled frontend JS.',
  ],
  exercises: [
    'Explain why https://vault.payments.example.attacker.com passes .startsWith(TRUSTED_PSP_ORIGIN) but fails ===.',
    'Trace the 5 state transitions: draft → submitting → awaiting_3ds → succeeded | failed.',
  ],
  sources: ['SRC-OWASP-DOMXSS', 'SRC-WHATWG-HTML', 'SRC-MDN'],
};
