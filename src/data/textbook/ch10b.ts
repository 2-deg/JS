import type { ConceptLesson } from '../../types/schema';

export const CH10B_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-10-03',
    chapterId: 'CH10',
    order: 3,
    title: 'HTTP Caching (`Cache-Control`, `ETag`) & CORS Preflights',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-10-01'],
    openingProblem: {
      scenario: 'A developer calls `fetch("https://api.other.example/orders/9", { method: "DELETE" })` from their SPA and gets blocked with a red CORS error — even though the exact same URL succeeds instantly in `curl`!',
      question: 'Why did the browser block a request that `curl` executed effortlessly?',
      reveal: '**CORS (Cross-Origin Resource Sharing)** is a **browser-enforced** security policy protecting users’ ambient cookies and private intranets from rogue websites! Servers must opt in explicitly via `Access-Control-Allow-Origin`, and non-simple requests trigger an automatic **`OPTIONS` preflight** first.',
    },
    whatItIs: 'Two HTTP headers govern speed and cross-origin safety on every web app: **`Cache-Control`** (`public, max-age=31536000, immutable` for content-hashed JS/CSS bundles vs `no-cache` + `ETag` for `index.html`/`sw.js`) and **CORS** (`Access-Control-Allow-Origin`, `-Methods`, `-Headers`, `-Credentials`).',
    whyItExists: 'Proper caching turns repeat visits into 0ms local loads while immutable hashes stop stale-bundle crashes. CORS stops arbitrary evil tabs from silently reading your logged-in Gmail or banking APIs.',
    internals: 'A cross-origin request avoids an `OPTIONS` preflight ONLY if it is a "simple" request (`GET`/`HEAD`/`POST` with safe headers and standard form/text `Content-Type`). Adding `Authorization: Bearer ...`, `Content-Type: application/json`, or `DELETE`/`PUT` triggers preflight.',
    examples: [
      {
        id: 'EX-L10-03-A',
        label: 'Checking fetch res.ok & Parsing JSON Safely',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Browser/Node Fetch (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `async function getJson(url, signal) {
  const res = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(\`HTTP \${res.status} loading \${url}\`);
  const ct = res.headers.get('content-type') ?? '';
  if (!ct.includes('application/json')) throw new Error('Expected JSON response');
  return res.json();
}`,
        caption: '`fetch()` ONLY rejects on network failure — HTTP `404` and `500` **resolve** with `res.ok === false`!',
        annotations: [
          { line: 3, note: 'Always check `res.ok` (true for HTTP 200–299) before calling `res.json()`!' },
          { line: 4, note: 'Guards against captive portals or SPA fallback pages returning `200 OK` HTML instead of JSON.' },
        ],
      },
      {
        id: 'EX-L10-03-B',
        label: 'Hashing vs Revalidation Header Rule',
        role: 'minimal',
        language: 'text',
        runtimeLabel: 'HTTP Response Policy',
        verification: 'spec_reasoned_browser',
        code: `/assets/index-D7YQ0REQ.js -> Cache-Control: public, max-age=31536000, immutable
/index.html               -> Cache-Control: no-cache
/sw.js                    -> Cache-Control: no-cache`,
        caption: 'Never mark `index.html` or `sw.js` `immutable` — users would be stuck on an old release for a whole year!',
        annotations: [
          { line: 1, note: 'Safe for 1 year because editing code changes the filename hash automatically.' },
          { line: 3, note: 'Trace verifies `sw.js` revalidation explicitly in `tests/security-headers.test.ts`.' },
        ],
      },
    ],
    whenToUse: ['Immutable caching for hashed static assets; `no-cache` + ETag for HTML/SW; exact origin allowlists in CORS headers.'],
    whenNotToUse: ['Never set `Access-Control-Allow-Origin: *` together with `Allow-Credentials: true` (browsers reject it for safety!), and never reflect arbitrary `Origin` headers blindly!'],
    alternatives: [{ name: 'Same-origin reverse proxy (`/api/*`)', tradeoffs: 'Eliminates CORS preflights completely and simplifies `SameSite` cookie auth.' }],
    commonMistakes: ['Forgetting `if (!res.ok)` on `fetch()`.', 'Caching private authenticated `/api/me` responses inside shared CDN caches (`Cache-Control: private, no-store` instead!).'],
    edgeCases: ['`no-cache` does NOT mean "do not store" — it means "store, but revalidate with the origin server (`ETag`/`304`) before reusing"! `no-store` forbids writing to disk.'],
    realWorldUse: 'Trace’s own Cloudflare/Netlify/Vercel/Nginx header configs and every studio API call (ST-01..ST-18).',
    revisionSummary: ['CORS is browser-enforced; servers opt in with exact origin headers.', '`fetch()` resolves on HTTP 404/500 — always check `res.ok`!', 'Hash JS/CSS (`immutable`); revalidate `index.html` & `sw.js` (`no-cache`).'],
    linkedQuestionIds: [],
    sources: ['SRC-WHATWG-FETCH', 'SRC-MDN'],
  },
  {
    id: 'LES-10-04',
    chapterId: 'CH10',
    order: 4,
    title: 'Idempotency Keys, Safe Retries, Exponential Backoff & Rate Limits',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'Community Pattern'],
    prerequisites: ['LES-10-02'],
    openingProblem: {
      scenario: 'A retry helper wraps `POST /api/orders` and retries three times on any timeout. A customer riding a subway train gets billed **three separate times** for the same headphones.',
      question: 'When is automatically retrying an HTTP request safe, and how do you prevent duplicate charges on `POST`?',
      reveal: 'Only retry **idempotent** requests (`GET`, `PUT`, `DELETE`, or `POST` carrying a **fixed `Idempotency-Key`**!) and only on transient errors (network drop, `429`, `502`/`503`/`504`) — never blindly on `400`/`401`/`404`!',
    },
    whatItIs: 'An **idempotent** operation produces the same final server state whether executed once or ten times (`PUT /like { liked: true }`). Non-idempotent `POST` creations become safe to retry when the client generates one `crypto.randomUUID()` **`Idempotency-Key`** per user intent so the server caches and replays the first outcome.',
    whyItExists: 'Mobile networks drop responses *after* the server already processed the write. Without idempotency + jittered backoff, retries either duplicate records or DDoS recovering servers.',
    internals: 'Capped exponential backoff with jitter computes `min(maxMs, baseMs * 2 ** attempt) * (0.5 + rand * 0.5)` and honors server `Retry-After` headers whenever HTTP `429 Too Many Requests` or `503` returns one.',
    examples: [
      {
        id: 'EX-L10-04-A',
        label: 'Retry Policy Classifier & Jittered Backoff',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function isRetryableStatus(status) {
  return status === 429 || status === 502 || status === 503 || status === 504;
}
function backoffMs(attempt, baseMs = 200, maxMs = 10_000, rand = Math.random()) {
  const exp = Math.min(maxMs, baseMs * 2 ** attempt);
  return Math.round(exp * (0.5 + rand * 0.5));
}
console.log(isRetryableStatus(400), isRetryableStatus(503), backoffMs(2, 200, 10_000, 1));`,
        expectedOutput: 'false true 800',
        caption: 'Deterministic `rand` injection lets tests verify retry math cleanly without flaky sleeps.',
        annotations: [
          { line: 2, note: '4xx client errors (400/401/403/404/422) will fail identically forever — fail fast instead!' },
          { line: 6, note: 'Random jitter prevents 50,000 failed clients from retrying in lockstep every second.' },
        ],
      },
      {
        id: 'EX-L10-04-B',
        label: 'Fixed Idempotency-Key Per Checkout Attempt',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const attemptKey = crypto.randomUUID();
const headers = { 'Content-Type': 'application/json', 'Idempotency-Key': attemptKey };
console.log(typeof headers['Idempotency-Key'], headers['Idempotency-Key'].length);`,
        expectedOutput: 'string 36',
        caption: 'Generate `attemptKey` ONCE when the user starts submitting — reuse that exact UUID across every retry of the same order!',
        annotations: [
          { line: 1, note: 'Generating a *new* UUID inside the retry loop defeats idempotency completely!' },
        ],
      },
    ],
    whenToUse: ['Payments (ST-03/ST-13), offline mail/chat outboxes (ST-05/ST-09), flash-sale holds (ST-12), and flaky mobile clients.'],
    whenNotToUse: ['Never retry HTTP `400`, `401`, `403`, `404`, or `422` validation errors automatically.'],
    alternatives: [{ name: 'HTTP `PUT` with client-generated resource UUID', tradeoffs: 'Makes resource creation naturally idempotent at the HTTP method level.' }],
    commonMistakes: ['Generating a fresh `Idempotency-Key` on each retry attempt.', 'Retrying non-idempotent `POST /increment` endpoints on timeout.'],
    edgeCases: ['Always set a hard max attempt count (e.g., 3 retries) and respect `Retry-After` seconds or HTTP-date format.'],
    realWorldUse: 'Checkout double-charge protection (ST-03), PCI payment gateways (ST-13), and WhatsApp message deduplication (ST-05).',
    revisionSummary: ['Retry only transient statuses (`429`, `502–504`, net drop) on idempotent calls.', 'Generate `Idempotency-Key` ONCE per user intent, not per retry.', 'Always add random jitter to exponential backoff.'],
    linkedQuestionIds: [],
    sources: ['SRC-WHATWG-FETCH', 'SRC-MDN'],
  },
  {
    id: 'LES-10-05',
    chapterId: 'CH10',
    order: 5,
    title: 'Real-Time Transports: WebSockets vs Server-Sent Events (SSE) vs Polling',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-10-01'],
    openingProblem: {
      scenario: 'A team deploys a heavy WebSocket cluster just to push one-way live food-delivery status updates (`preparing → picked_up`), spending weeks re-implementing reconnect logic and proxy workarounds.',
      question: 'Which lighter browser-native HTTP standard handles one-way live server updates with automatic reconnect built in?',
      reveal: '**Server-Sent Events (`EventSource`)** runs over plain HTTP/2 with automatic reconnection and `Last-Event-ID` resume built right into the browser!',
    },
    whatItIs: 'Real-time web transport boils down to directionality and latency: **Short Polling** (periodic GET every 5–30s — simplest!), **SSE / `EventSource`** (server→client streaming over HTTP with auto-reconnect), **POST Fetch Streams** (`ReadableStream` for AI token streams), and **WebSockets (`wss://`)** (true full-duplex bidirectional binary/text frames).',
    whyItExists: 'Picking the simplest transport matching your actual traffic direction saves massive operational cost, proxy friction, and reconnection bugs.',
    internals: '`EventSource` only supports `GET` requests (no custom headers like `Authorization` directly) and UTF-8 text frames. When sending POST bodies or custom headers (AI chat ST-17), use `fetch()` streaming with `TextDecoderStream()`.',
    examples: [
      {
        id: 'EX-L10-05-A',
        label: 'Minimal Line-Buffered SSE Parser (Pure Logic)',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function parseSseChunk(buffer, chunk) {
  const combined = buffer + chunk;
  const lines = combined.split('\\n');
  const remainder = lines.pop() ?? '';
  const events = lines.filter((l) => l.startsWith('data: ')).map((l) => l.slice(6));
  return { events, remainder };
}
const step1 = parseSseChunk('', 'data: Hel');
const step2 = parseSseChunk(step1.remainder, 'lo\\ndata: World\\n');
console.log(step1.events, step2.events);`,
        expectedOutput: "[] [ 'Hello', 'World' ]",
        caption: 'TCP packets split arbitrarily mid-word — holding `remainder` until `\\n` arrives keeps streamed frames intact!',
        annotations: [
          { line: 4, note: 'Pops the incomplete trailing line so it waits safely for the next network packet.' },
          { line: 8, note: 'Chunk 1 emits zero incomplete events; chunk 2 completes `"Hello"` AND `"World"` cleanly.' },
        ],
      },
      {
        id: 'EX-L10-05-B',
        label: 'Always Close Streams on Terminal State',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Browser EventSource (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `const es = new EventSource('/api/orders/42/stream');
es.addEventListener('message', (e) => {
  const state = JSON.parse(e.data);
  if (state.stage === 'delivered') es.close(); // Frees socket & battery!
});`,
        caption: 'Forgetting `es.close()` leaves permanent reconnect sockets dangling on completed orders or unmounted views.',
        annotations: [
          { line: 4, note: 'Close explicitly on terminal business states and SPA route teardown.' },
        ],
      },
    ],
    whenToUse: ['Polling for low-frequency status (<1/10s); SSE for live dashboards/order trackers/notifications; WebSocket for chat/multiplayer/collab cursors.'],
    whenNotToUse: ['Do not reach for WebSockets when data flows strictly server → client and plain HTTP/2 SSE suffices!'],
    alternatives: [{ name: 'HTTP/2 POST `ReadableStream`', tradeoffs: 'Needed when sending JSON request bodies or custom Authorization headers while streaming responses.' }],
    commonMistakes: ['Parsing SSE/JSON chunk-by-chunk without buffering partial lines across TCP packet boundaries.'],
    edgeCases: ['WebSockets do NOT auto-reconnect on close — always implement jittered backoff + heartbeat ping/pong.'],
    realWorldUse: 'WhatsApp Web WebSocket (ST-05), Food Delivery SSE (ST-14), AI Chat POST stream (ST-17), Observability telemetry (ST-18).',
    revisionSummary: ['Match transport to direction: Poll (simple) < SSE (1-way) < WS (2-way).', 'Buffer partial trailing lines when parsing raw streams manually.', 'Always close sockets/streams on unmount or terminal state.'],
    linkedQuestionIds: [],
    sources: ['SRC-WHATWG-HTML', 'SRC-WHATWG-FETCH', 'SRC-MDN'],
  },
];
