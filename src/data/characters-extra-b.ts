import type { ChapterStoryboard } from '../types/schema';

export const EXTRA_STORYBOARDS_B: ChapterStoryboard[] = [
  {
    chapterId: 'CH10',
    title: 'Strip 10B — Why `fetch()` Resolves on HTTP 404',
    leadCast: 'pip',
    boundaryNote: 'Network failure rejects; HTTP error status resolves!',
    panels: [
      { speaker: 'pip', mood: 'warn', speech: 'My `catch (err)` never ran when the server sent HTTP 500!', caption: 'Missed error.' },
      { speaker: 'courier', mood: 'calm', speech: 'The server DID reply — so fetch fulfilled with `res.ok === false`!', caption: 'Transport vs status.' },
      { speaker: 'vee', mood: 'aha', speech: 'Always guard `if (!res.ok) throw new Error(...)` before calling `res.json()`!', caption: 'Clean boundary.' },
    ],
  },
  {
    chapterId: 'CH10',
    title: 'Strip 10C — One `Idempotency-Key` Stops Double Charges',
    leadCast: 'courier',
    boundaryNote: 'Retrying safely through subway packet drops.',
    panels: [
      { speaker: 'courier', mood: 'busy', speech: 'Response dropped in the tunnel — should I retry POST /pay?', caption: 'Network ambiguity.' },
      { speaker: 'vault', mood: 'aha', speech: 'ONLY if you resend the exact SAME Idempotency-Key generated before attempt #1!', caption: 'Safe retry.' },
      { speaker: 'browsera', mood: 'celebrate', speech: 'Server spots the duplicate key and returns receipt #1 with zero double bill!', caption: 'Zero duplicate.' },
    ],
  },
  {
    chapterId: 'CH11',
    title: 'Strip 11B — Four Storage Tools, Four Jobs',
    leadCast: 'vault',
    boundaryNote: 'Don’t cram auth tokens and 20 MB mail into `localStorage`!',
    panels: [
      { speaker: 'vault', mood: 'warn', speech: 'Keep JWT/auth tokens out of localStorage — use HttpOnly cookies!', caption: 'XSS shield.' },
      { speaker: 'heap', mood: 'calm', speech: 'Tiny theme prefs? localStorage inside try/catch. Big offline records? IndexedDB!', caption: 'Size & blocking.' },
      { speaker: 'browsera', mood: 'celebrate', speech: 'And HTTP app shells belong in Cache API managed by the Service Worker!', caption: 'Right tool.' },
    ],
  },
  {
    chapterId: 'CH11',
    title: 'Strip 11C — Why a New Service Worker Waits Politely',
    leadCast: 'pip',
    boundaryNote: 'Protecting open v1 tabs from sudden v2 chunk mismatch.',
    panels: [
      { speaker: 'pip', mood: 'curious', speech: 'I refreshed once — why is the new Service Worker still saying "waiting"?', caption: 'SW puzzle.' },
      { speaker: 'browsera', mood: 'calm', speech: 'Another tab is still running v1! Swapping mid-session could crash lazy imports.', caption: 'Safety first.' },
      { speaker: 'sweeper', mood: 'celebrate', speech: 'Once old tabs close, v2 activates and sweeps stale caches cleanly!', caption: 'Coherent upgrade.' },
    ],
  },
  {
    chapterId: 'CH12',
    title: 'Strip 12B — Fail Loudly Right at the `NaN` Source',
    leadCast: 'pip',
    boundaryNote: 'Breakpoints beat 14 scattered `console.log("here")` lines.',
    panels: [
      { speaker: 'pip', mood: 'busy', speech: 'Total printed NaN fifty lines later — where did it start?!', caption: 'Mystery NaN.' },
      { speaker: 'stack', mood: 'aha', speech: 'Check `Number.isFinite()` at the input gate and set a conditional breakpoint!', caption: 'Instant isolate.' },
      { speaker: 'vee', mood: 'celebrate', speech: 'One exact TypeError pinpoints `price=undefined` immediately!', caption: 'Root cause found.' },
    ],
  },
  {
    chapterId: 'CH12',
    title: 'Strip 12C — Frontend Env Vars Are Always Public',
    leadCast: 'pip',
    boundaryNote: 'Never put `sk_live_...` inside `VITE_*` variables!',
    panels: [
      { speaker: 'pip', mood: 'curious', speech: 'If I put my secret key in `.env` as `VITE_API_SECRET`, is it safe?', caption: 'Common mistake.' },
      { speaker: 'vault', mood: 'warn', speech: 'NO! Vite pastes `VITE_*` literally into public browser JS anyone can read!', caption: 'Leaked key.' },
      { speaker: 'browsera', mood: 'celebrate', speech: 'Keep secrets exclusively on the backend server and proxy calls over HTTPS!', caption: 'Trust boundary.' },
    ],
  },
  {
    chapterId: 'CH13',
    title: 'Strip 13B — jsdom Green ≠ Real Browser Layout',
    leadCast: 'pip',
    boundaryNote: 'Knowing honestly what synthetic DOM tests cannot see.',
    panels: [
      { speaker: 'pip', mood: 'celebrate', speech: 'All 56 Vitest tests are green — zero bugs possible!', caption: 'Overconfidence.' },
      { speaker: 'browsera', mood: 'warn', speech: 'Hold on! jsdom has NO CSS layout engine, NO real fonts, and NO Service Worker!', caption: 'Test limits.' },
      { speaker: 'vault', mood: 'aha', speech: 'Run Playwright real-browser E2E outside the sandbox to verify layout, SW & CSP!', caption: 'Honest layers.' },
    ],
  },
  {
    chapterId: 'CH13',
    title: 'Strip 13C — Killing Flaky Sleep Tests',
    leadCast: 'looper',
    boundaryNote: 'Inject clocks & RNG instead of hoping `sleep(220)` wins the race.',
    panels: [
      { speaker: 'looper', mood: 'busy', speech: 'CI slowed down 40ms today so `sleep(220)` failed a healthy test!', caption: 'Flaky CI.' },
      { speaker: 'vee', mood: 'aha', speech: 'Pass `nowMs` and `rng` as optional args (or use fake timers)!', caption: 'Deterministic.' },
      { speaker: 'pip', mood: 'celebrate', speech: 'Instant 1ms execution and identical pass/fail every single run!', caption: 'Rock solid.' },
    ],
  },
  {
    chapterId: 'CH14',
    title: 'Strip 14B — `javascript:` Link Sneaks Past Zero-innerHTML',
    leadCast: 'vault',
    boundaryNote: 'Validating URLs with `new URL()` + exact protocol allowlist.',
    panels: [
      { speaker: 'vault', mood: 'warn', speech: 'Even with zero innerHTML, `a.href = "JaVaScRiPt:alert(1)"` runs code on click!', caption: 'Hidden sink.' },
      { speaker: 'pip', mood: 'curious', speech: 'Can I block it with `!url.includes("javascript")`?', caption: 'Fragile blacklist.' },
      { speaker: 'vault', mood: 'celebrate', speech: 'Parse with `new URL()` and strictly allowlist `https:` and `http:` only!', caption: 'Allowlist wins.' },
    ],
  },
  {
    chapterId: 'CH14',
    title: 'Strip 14C — Exact `postMessage` Origin Check',
    leadCast: 'vault',
    boundaryNote: 'Why `.startsWith()` gets bypassed by evil subdomains.',
    panels: [
      { speaker: 'vault', mood: 'warn', speech: 'https://pay.example.evil.test passes `.startsWith("https://pay.example")`!', caption: 'Bypass caught.' },
      { speaker: 'browsera', mood: 'aha', speech: 'Compare `event.origin === "https://pay.example"` with strict triple-equals!', caption: 'Exact match.' },
      { speaker: 'pip', mood: 'celebrate', speech: 'Plus check `event.source === iframe.contentWindow` and validate payload shape!', caption: 'Locked tight.' },
    ],
  },
  {
    chapterId: 'CH15',
    title: 'Strip 15B — GPU `transform` vs CPU `width`',
    leadCast: 'browsera',
    boundaryNote: 'Staying smoothly inside the 16.6ms 60fps budget.',
    panels: [
      { speaker: 'browsera', mood: 'busy', speech: 'Animating `width` forces Layout + Paint + Composite 60 times a second!', caption: 'Janky frame.' },
      { speaker: 'looper', mood: 'aha', speech: 'Switch to `transform: translateX()` or `opacity` — skips Layout and Paint!', caption: 'Compositor path.' },
      { speaker: 'pip', mood: 'celebrate', speech: 'Silky 60fps even on budget phones — and respect `prefers-reduced-motion`!', caption: 'Accessible speed.' },
    ],
  },
  {
    chapterId: 'CH15',
    title: 'Strip 15C — Never Lazy-Load Your Hero Image',
    leadCast: 'pip',
    boundaryNote: 'Speeding up Largest Contentful Paint (LCP).',
    panels: [
      { speaker: 'pip', mood: 'busy', speech: 'I added `loading="lazy"` to EVERY `<img>` — why did LCP get slower?', caption: 'Misapplied rule.' },
      { speaker: 'courier', mood: 'warn', speech: 'Lazy made the browser wait until layout finished before even fetching the hero!', caption: 'Delayed hero.' },
      { speaker: 'browsera', mood: 'celebrate', speech: 'Give the top hero `fetchpriority="high"` + width/height; lazy-load only below the fold!', caption: 'CLS=0 + fast LCP.' },
    ],
  },
  {
    chapterId: 'CH16',
    title: 'Strip 16B — TypeScript Erases Types at Runtime',
    leadCast: 'pip',
    boundaryNote: 'Why `res.json() as User` cannot stop renamed backend fields.',
    panels: [
      { speaker: 'pip', mood: 'curious', speech: '`tsc` passed green with zero warnings — how did `user.name` crash?!', caption: 'Runtime mismatch.' },
      { speaker: 'vee', mood: 'calm', speech: 'I only execute emitted JavaScript — every TypeScript interface vanished at build!', caption: 'Type erasure.' },
      { speaker: 'vault', mood: 'celebrate', speech: 'Add a tiny runtime type guard at every fetch/storage/postMessage boundary!', caption: 'Verified shape.' },
    ],
  },
  {
    chapterId: 'CH16',
    title: 'Strip 16C — One Blocking `*Sync` Call Halts Node',
    leadCast: 'stack',
    boundaryNote: 'Protecting all 500 concurrent HTTP requests.',
    panels: [
      { speaker: 'stack', mood: 'warn', speech: '`fs.readFileSync()` froze Node’s single V8 thread for 2 full seconds!', caption: 'Blocked server.' },
      { speaker: 'courier', mood: 'busy', speech: 'All 500 other users piled up waiting on `/health`!', caption: 'Outage cascade.' },
      { speaker: 'looper', mood: 'celebrate', speech: 'Use `fs.promises` and streams inside live handlers so libuv keeps flying!', caption: 'Non-blocking I/O.' },
    ],
  },
  {
    chapterId: 'CH17',
    title: 'Strip 17B — Cross-Realm `instanceof Array` Trap',
    leadCast: 'arbor',
    boundaryNote: 'Why iframe arrays fool `instanceof` but never `Array.isArray`.',
    panels: [
      { speaker: 'arbor', mood: 'calm', speech: 'Each iframe owns its own brand-new `Array.prototype` realm!', caption: 'Separate realms.' },
      { speaker: 'pip', mood: 'warn', speech: 'So `childArr instanceof Array` returns FALSE?!', caption: 'Chain mismatch.' },
      { speaker: 'vee', mood: 'celebrate', speech: '`Array.isArray(childArr)` checks the internal slot directly — true in every realm!', caption: 'Safe check.' },
    ],
  },
  {
    chapterId: 'CH17',
    title: 'Strip 17C — Spec vs Proposal Discipline',
    leadCast: 'arbor',
    boundaryNote: 'Tracking TC39 Stage 2.7 vs Stage 4 accurately.',
    panels: [
      { speaker: 'arbor', mood: 'calm', speech: 'Don’t trust stale blogs calling every exciting syntax "coming this year"!', caption: 'Spec accuracy.' },
      { speaker: 'pip', mood: 'curious', speech: 'When does a feature actually ship into the annual ECMA-262 edition?', caption: 'TC39 stages.' },
      { speaker: 'browsera', mood: 'celebrate', speech: 'Stage 4 — two independent engine implementations + complete Test262 suite!', caption: 'Real standard.' },
    ],
  },
  {
    chapterId: 'CH18',
    title: 'Strip 18B — Never Trust Client Price Fields',
    leadCast: 'pip',
    boundaryNote: 'Browser = UX preview; Server = authoritative truth.',
    panels: [
      { speaker: 'pip', mood: 'warn', speech: 'Someone edited `{ price: 1 }` in DevTools and submitted the checkout form!', caption: 'Tampered JSON.' },
      { speaker: 'vault', mood: 'calm', speech: 'The browser belongs to the user — never treat hidden UI or client totals as security!', caption: 'Trust boundary.' },
      { speaker: 'browsera', mood: 'celebrate', speech: 'Send only `{ skuId, qty }`; let the server recalculate price, tax, and stock atomically!', caption: 'Unforgeable order.' },
    ],
  },
  {
    chapterId: 'CH18',
    title: 'Strip 18C — Rehearse Rollbacks Before Friday',
    leadCast: 'sweeper',
    boundaryNote: 'Immutable hashed builds make reverting painless.',
    panels: [
      { speaker: 'sweeper', mood: 'calm', speech: 'Keep content-hashed JS immutable, and keep `index.html` + `sw.js` `no-cache`!', caption: 'Cache hygiene.' },
      { speaker: 'vault', mood: 'aha', speech: 'Scrub passwords, tokens, and emails out of error logs before sending telemetry!', caption: 'Safe monitoring.' },
      { speaker: 'pip', mood: 'celebrate', speech: 'Now if a bug slips past CI, flipping back takes seconds — calm engineering!', caption: 'Ship safely.' },
    ],
  },
];
