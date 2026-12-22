import type { ConceptLesson } from '../../types/schema';

export const CH18B_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-18-02',
    chapterId: 'CH18',
    order: 2,
    title: 'Production Release Gates, Observability, Feature Flags & Safe Rollbacks',
    tier: 'advanced',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['Community Pattern'],
    prerequisites: ['LES-18-01'],
    openingProblem: {
      scenario: 'A Friday evening deploy ships with a broken regex and zero monitoring. Customers notice checkout fails 4 hours later, and the team spends 90 minutes trying to "fix forward" instead of rolling back cleanly.',
      question: 'Which four safeguards shrink blast radius when a bug inevitably slips past code review?',
      reveal: '**Automated CI Release Gates**, **Structured Error/CSP Monitoring**, **Feature Flags / Gradual Rollouts**, and **One-Step Immutable Rollback**!',
    },
    whatItIs: 'Shipping software safely does not end when `npm run build` exits 0! Production readiness combines: (1) **Pre-deploy gates** (types, sink/CSP guards, tests, dependency audit), (2) **Runtime observability** (JS errors, `securitypolicyviolation` reports, field Core Web Vitals p75), (3) **Feature flags** decoupling deploy from launch, and (4) **Tested rollback** restoring the previous immutable artifact in seconds.',
    whyItExists: 'Even world-class teams ship bugs occasionally — mature engineering optimizes *detection time* and *recovery speed* rather than pretending perfection exists.',
    internals: 'Content-hashed artifacts (`/assets/app-HASH.js`) can remain immutable while the host points to a previous release snapshot. Entry documents and Service Worker updates still need revalidation and testing so clients actually receive the rollback. Never log secrets, PANs, passwords, or private emails inside telemetry payloads.',
    examples: [
      {
        id: 'EX-L18-02-A',
        label: 'Telemetry Allowlist Instead of a Sensitive-Key Denylist',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const ALLOWED_EVENTS = new Set(['checkout_started', 'checkout_failed']);
function sanitizeTelemetry(event) {
  if (!ALLOWED_EVENTS.has(event.name)) return null;
  const status = typeof event.status === 'number' && Number.isFinite(event.status) ? event.status : null;
  return { name: event.name, status };
}
console.log(sanitizeTelemetry({ name: 'checkout_failed', status: 503, token: 'secret_99' }));`,
        expectedOutput: "{ name: 'checkout_failed', status: 503 }",
        caption: 'Emit only allowlisted event names and explicitly selected safe fields. A denylist of sensitive key names can miss nested payloads, alternate names, and values hidden inside otherwise safe-looking strings.',
        annotations: [
          { line: 3, note: 'Reject event names that are not part of the telemetry contract.' },
          { line: 4, note: 'Validate field types and values; an allowlisted field can still contain sensitive data.' },
          { line: 5, note: 'Construct a new payload with selected fields instead of forwarding the original object.' },
        ],
      },
      {
        id: 'EX-L18-02-B',
        label: 'Trace’s Real Automated Pre-Release Gate Sequence',
        role: 'reference',
        language: 'text',
        runtimeLabel: 'CI / npm run check',
        verification: 'spec_reasoned_browser',
        code: `1. tsc --noEmit                  -> strict static type safety
2. node scripts/validate-content -> zero eval/innerHTML, CSP, DAG, 668 Qs, sources
3. vite build + prerender        -> hashed chunks + SW SHA-256 manifest + HTML shells
4. vitest run                    -> automated unit, DOM, SW, header & solution tests
5. (outside sandbox) Playwright  -> real Chromium E2E, mobile overflow & HTTPS HSTS`,
        caption: 'Keep real-browser and live-HTTPS checks explicit when a local sandbox cannot run them rather than treating automated tests as visual QA.',
        annotations: [
          { line: 5, note: 'Record these external checks and their evidence in the deployment documentation.' },
        ],
      },
    ],
    whenToUse: ['Every public web deployment: gate CI, hash assets, scrub logs, revalidate HTML/SW, rehearse rollback BEFORE incidents happen.'],
    whenNotToUse: ['Never ship raw unredacted form payloads or `localStorage` dumps to error-tracking dashboards!'],
    alternatives: [{ name: 'Blue/Green or Canary rollouts', tradeoffs: 'Shift a chosen percentage of traffic in stages to catch regressions before every user is affected.' }],
    commonMistakes: ['Testing only on `localhost` without refreshing SPA deep links or checking `Cache-Control` on `sw.js`.'],
    edgeCases: ['Rolling back a Service Worker release requires deploying a **new** `sw.js` hash containing the previous asset list (or unregistering cleanly) — users already holding a broken `sw.js` need a revalidated fetch!'],
    realWorldUse: 'Trace’s own `docs/DEPLOYMENT.md` rollback runbook, `scripts/verify-headers.mjs`, and `npm run check`.',
    revisionSummary: ['Gate builds with types, sink scans, tests, and audits.', 'Scrub PII/tokens before emitting error telemetry.', 'Rehearse fast immutable rollbacks (keep `index.html` & `sw.js` `no-cache`).'],
    linkedQuestionIds: [],
    sources: ['SRC-WEBDEV', 'SRC-MDN'],
  },
  {
    id: 'LES-18-03',
    chapterId: 'CH18',
    order: 3,
    title: 'Capstone Architecture Review: Client-vs-Server Trust Boundaries',
    tier: 'advanced',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['Community Pattern'],
    prerequisites: ['LES-18-01'],
    openingProblem: {
      scenario: 'A capstone e-commerce app hides the "Admin Delete" button with CSS `display: none` and sends `{ skuId: "phone", price: 1 }` from browser JS straight to `POST /api/orders`. A curious learner changes `price` in DevTools and buys a phone for ₹1!',
      question: 'Which single architectural rule prevents every client-bypass fraud bug instantly?',
      reveal: '**The browser is an untrusted environment you do not control!** Every price, discount, role check, stock count, ownership rule, and payment confirmation MUST be recomputed and enforced authoritatively on the **server**!',
    },
    whatItIs: 'Every full-stack JavaScript architecture splits responsibilities cleanly across a **Trust Boundary**: the **Browser** delivers fast, accessible, responsive UX (previews, helpful hints, optimistic UI, offline queues); the **Server + Database** hold authoritative truth (prices, ACLs, authentication, secrets, atomic inventory, signed webhooks).',
    whyItExists: 'Even if your frontend UI is spotless, anyone can call your HTTP endpoints straight from `curl` bypassing every button, timer, disabled attribute, and client validator!',
    internals: 'A solid capstone architecture review checks 6 pillars end-to-end: (1) **Data & Schema**, (2) **Trust & Auth Boundary**, (3) **Async/Failure Recovery**, (4) **Accessibility (keyboard/ARIA/contrast)**, (5) **Performance (bundles/LCP/INP/CLS/RAM caps)**, and (6) **Offline/Security Headers + Verification**.',
    examples: [
      {
        id: 'EX-L18-03-A',
        label: 'Authoritative Server Order Recalculation vs Client Preview',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22 Server Logic',
        verification: 'verified_node_v22',
        code: `const CATALOG_PAISE = new Map([['phone', 4999900], ['case', 49900]]);
function computeServerQuote(items) {
  let total = 0;
  for (const { skuId, qty } of items) {
    if (!Number.isInteger(qty) || qty <= 0 || qty > 10) throw new RangeError('Bad qty');
    const unit = CATALOG_PAISE.get(skuId);
    if (unit === undefined) throw new Error('Unknown SKU');
    total += unit * qty;
  }
  return total; // Completely ignores any client-sent "price" field!
}
console.log(computeServerQuote([{ skuId: 'case', qty: 2, price: 1 }]));`,
        expectedOutput: '99800',
        caption: 'Even though the malicious payload sent `price: 1`, the server reads `49900` from its authoritative catalog and charges **`99800` paise (₹998.00)**!',
        annotations: [
          { line: 5, note: 'Rejects negative quantities (`qty: -5` credit fraud!), floats (`0.5`), and huge quantities.' },
          { line: 10, note: 'Client-submitted price/discount/role fields are discarded completely.' },
        ],
      },
      {
        id: 'EX-L18-03-B',
        label: '6-Point Capstone Architecture Review Checklist',
        role: 'minimal',
        language: 'text',
        runtimeLabel: 'System Design Rubric',
        verification: 'spec_reasoned_browser',
        code: `[ ] 1. Server enforces prices, roles, stock & input validation (never UI-only)
[ ] 2. Safe DOM sinks, strict CSP, HttpOnly cookies, zero client secrets
[ ] 3. Async cancellation (AbortController), idempotency & clear failure states
[ ] 4. Full keyboard navigation, focus restore, ARIA & semantic HTML
[ ] 5. Lazy chunks, explicit image sizes, bounded caches & clean teardown
[ ] 6. Automated static + unit + integration + real-browser E2E gates`,
        caption: 'Apply this checklist to each project (`P01`–`P21`) and studio walkthrough (`ST-01`–`ST-18`).',
        annotations: [
          { line: 1, note: 'All 18 Engineering Studios in Trace apply these exact pillars end-to-end.' },
        ],
      },
    ],
    whenToUse: ['Every production design review, technical interview design prompt, or capstone project (`P01`–`P21`).'],
    whenNotToUse: ['Never equate "hiding a button in CSS" with authorization security!'],
    alternatives: [{ name: 'Pure local-first apps (like Trace itself!)', tradeoffs: 'Zero multi-user trust boundary needed because there is no server DB, auth, or payment state — just clearly document that progress is local-device only.' }],
    commonMistakes: ['Trusting `qty` sign (allowing negative cart quantities!), trusting URL `?status=paid`, or trusting client countdown timers to unlock sales.'],
    edgeCases: ['Rate-limit expensive endpoints (login, OTP, search, checkout) server-side to prevent brute-force & cost spikes.'],
    realWorldUse: 'Synthesis capstone tying together Checkout (ST-03), Flipkart Flash-Sale (ST-12), Payments PCI (ST-13), and Trace LMS (ST-16).',
    revisionSummary: ['Browser = untrusted UX layer; Server = authoritative truth.', 'Validate types, positive integer ranges, ownership, and prices server-side.', 'Review every app across Data, Security, Resilience, A11y, Perf & Verification.'],
    linkedQuestionIds: [],
    sources: ['SRC-OWASP-DOMXSS', 'SRC-WEBDEV', 'SRC-MDN'],
  },
];
