import type { ConceptLesson } from '../../types/schema';

export const CH10_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-10-01',
    chapterId: 'CH10',
    order: 1,
    title: 'HTTP Statuses, Caching (ETag / Cache-Control), Fetch Retries & CORS Preflight',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-01-01', 'LES-08-02'],
    openingProblem: {
      scenario: 'Your frontend sends `fetch("https://api.example.com/orders", { method: "DELETE", headers: { Authorization: "Bearer ..." } })`. DevTools shows an unexpected `OPTIONS` request failing with 403 — and your `DELETE` never even leaves the browser!',
      question: 'Why did the browser send an OPTIONS request first, and why does curl succeed when the browser blocks it?',
      reveal: 'Because of **CORS (Cross-Origin Resource Sharing)**! `DELETE` with custom `Authorization` headers is NOT a "simple request", so the browser automatically sends an **`OPTIONS` preflight** asking the API server for permission headers (`Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, `Access-Control-Allow-Headers`) before risking a state-changing request!',
    },
    whatItIs: 'Mastering browser networking means mastering four contracts:\n1. **HTTP Status Families:** `2xx` success (`200 OK`, `201 Created`, `204 No Content`), `3xx` redirects/cache (`304 Not Modified`), `4xx` client errors (`400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `429 Too Many Requests`), `5xx` server errors (`500`, `502`, `503`).\n2. **Caching:** `Cache-Control: public, max-age=31536000, immutable` for hashed assets; `max-age=0, must-revalidate` + **`ETag` / `If-None-Match`** for HTML/JSON (`304` skips re-downloading unchanged bodies!).\n3. **Resilient `fetch()`:** Check `res.ok`, use `AbortSignal.timeout(ms)` for timeouts, retry *idempotent* `GET`s on `429`/`503` with exponential backoff + jitter (never blindly retry non-idempotent `POST /charge` without an `Idempotency-Key`!).\n4. **CORS:** A *browser-enforced* Same-Origin Policy relaxation — servers opt in via `Access-Control-Allow-*` response headers; `OPTIONS` preflight triggers for non-simple methods (`PUT`/`PATCH`/`DELETE`), `application/json`, or custom headers (`Authorization`).',
    whyItExists: 'CORS stops malicious site `evil.example` from silently reading your logged-in bank balance or firing `DELETE` mutations using your cookies. Caching (`ETag` + immutable hashes) makes repeat page loads near-instant.',
    internals: '`fetch()` **rejects ONLY on network failures, DNS errors, CORS blocks, or abort signals** — HTTP `404` and `500` **resolve cleanly** with `res.ok === false`! Note also `Access-Control-Allow-Origin: *` is **forbidden** whenever `credentials: "include"` sends cookies (the server must echo the exact requesting origin + `Access-Control-Allow-Credentials: true`).',
    examples: [
      {
        id: 'EX-L10-01-A',
        label: 'Resilient JSON Fetch With Timeout, r.ok Check & Backoff',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Browser & Node v22',
        verification: 'spec_reasoned_browser',
        code: `async function getJsonWithRetry(url, { retries = 2, timeoutMs = 4000 } = {}) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
      if (!res.ok) {
        if ((res.status === 429 || res.status >= 500) && attempt < retries) {
          const delay = 200 * 2 ** attempt + Math.random() * 100; // backoff + jitter
          await new Promise((r) => setTimeout(r, delay));
          continue;
        }
        throw new Error(\`HTTP \${res.status}\`);
      }
      return await res.json();
    } catch (err) {
      if (attempt === retries || err.name === 'AbortError') throw err;
    }
  }
}`,
        caption: 'Only retry idempotent reads (GET) on transient 429/5xx/network errors; add random jitter so clients do not stampede servers simultaneously.',
        annotations: [
          { line: 4, note: 'AbortSignal.timeout() cancels stalled requests cleanly without manual setTimeout boilerplate.' },
          { line: 5, note: 'Always check res.ok — fetch() considers 404 and 500 fulfilled Promises!' },
          { line: 7, note: 'Exponential backoff (200ms, 400ms...) + jitter prevents synchronized thundering-herd retries.' },
          { line: 15, note: 'Stops retrying immediately on explicit cancellation or final attempt exhaustion.' },
        ],
      },
    ],
    whenToUse: [
      'Configure immutable `max-age=31536000` ONLY on fingerprinted filenames (`index-abc123.js`).',
      'Pass `Idempotency-Key` headers on retried financial/order `POST` mutations.',
    ],
    whenNotToUse: [
      'Never try to "fix" CORS errors by adding `mode: "no-cors"` (returns an unreadable opaque response you cannot inspect in JS!).',
      'Never blindly retry `400`, `401`, `403`, or `404` responses.',
    ],
    alternatives: [
      { name: 'Same-origin reverse proxy / BFF', tradeoffs: 'Eliminates CORS preflights completely and keeps API keys hidden on the server.' },
    ],
    commonMistakes: [
      'Thinking CORS is a "server security firewall against curl/bots" (it is strictly a browser same-origin guard — servers still need real auth!).',
      'Caching `index.html` or `sw.js` with `max-age=31536000` (traps users on broken stale apps forever!).',
    ],
    edgeCases: [
      '`401 Unauthorized` means unauthenticated ("who are you?"); `403 Forbidden` means authenticated yet unauthorized ("you cannot access this").',
      '`Access-Control-Max-Age` caches successful `OPTIONS` preflights to cut round trips.',
    ],
    realWorldUse: 'Every SPA, Trace’s own `_headers` / `vercel.json` cache rules, Stripe `Idempotency-Key` checkouts, and CDN edge caching.',
    crossCutting: {
      security: 'Never reflect arbitrary `Origin` headers blindly into `Access-Control-Allow-Origin` when `Allow-Credentials: true`.',
      performance: 'Same-origin requests skip CORS preflights AND extra DNS/TLS handshakes.',
    },
    linkedQuestionIds: ['MCQ-10-01', 'DEBUG-10-01', 'CONCEPT-10-01', 'QB-10-M01'],
    revisionSummary: [
      '`fetch()` resolves on HTTP `404`/`500` — always check `res.ok`.',
      'Non-simple cross-origin requests trigger `OPTIONS` CORS preflights (`Access-Control-Allow-*` on server).',
      'Use `AbortSignal.timeout`, exponential backoff + jitter, and immutable caching ONLY for hashed assets.',
    ],
    sources: ['SRC-WHATWG-FETCH', 'SRC-MDN', 'SRC-WEBDEV'],
  },
  {
    id: 'LES-10-02',
    chapterId: 'CH10',
    order: 2,
    title: 'Real-Time (WebSockets/SSE), BroadcastChannel & File / Blob / Media APIs',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-10-01'],
    openingProblem: {
      scenario: 'A user logs out in Tab A, yet Tab B keeps displaying their private inbox — AND a photo uploader previews a 12 MB image using `FileReader.readAsDataURL()`, spiking memory and leaving old object URLs leaking forever!',
      question: 'Which browser-native APIs sync tabs instantly AND preview binary files with near-zero memory overhead?',
      reveal: 'Use **`BroadcastChannel("auth")`** to notify sibling tabs of login/logout/theme changes instantly — and **`URL.createObjectURL(file)`** (paired with **`URL.revokeObjectURL(url)`**) to preview binary `File`/`Blob` objects directly from disk/RAM without base64 bloat!',
    },
    whatItIs: 'Beyond `fetch()`, modern browsers expose four practical I/O APIs:\n- **Server-Sent Events (`EventSource` / SSE):** One-way server→browser text stream over plain HTTP with automatic reconnect (ideal for AI token streaming, live scores, notifications).\n- **WebSockets (`new WebSocket`):** Full-duplex bidirectional persistent channel (ideal for chat, multiplayer games, collaborative cursors).\n- **`BroadcastChannel`:** Instant pub/sub across all same-origin tabs, windows, and workers (sync logout, cart, theme).\n- **`File` / `Blob` / `URL.createObjectURL` & Media (`<video>`/`<audio>`/`HTMLMediaElement`):** Inspect binary uploads, slice large files for chunked upload (`file.slice(start, end)`), preview locally without uploading first, and release memory via `URL.revokeObjectURL()`.',
    whyItExists: 'Polling every 2 seconds wastes battery and server capacity. Base64-encoding a 10 MB image bloats it to 13.3 MB of JavaScript string heap memory — whereas `createObjectURL` hands `<img src>` a tiny pointer string!',
    internals: 'Every `URL.createObjectURL(blob)` pins the underlying `Blob`/`File` in browser memory until either the document unloads OR you call **`URL.revokeObjectURL(url)`**. Note that for AI chat streaming (`POST` with headers like `Authorization`), native `EventSource` only supports `GET` without custom headers — so production apps commonly parse SSE frames from `fetch().body.getReader()` + `TextDecoderStream()`!',
    examples: [
      {
        id: 'EX-L10-02-A',
        label: 'Cross-Tab Logout Sync + Safe Blob Preview Cleanup',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Browser APIs (WHATWG)',
        verification: 'spec_reasoned_browser',
        code: `// 1. Instant same-origin multi-tab sync
const authChannel = new BroadcastChannel('trace-auth');
authChannel.addEventListener('message', (e) => {
  if (e.data === 'logout') window.location.assign('/');
});
// In logout handler: authChannel.postMessage('logout');

// 2. Zero-bloat local image preview with guaranteed URL cleanup
function previewSelectedImage(file, imgEl) {
  if (!file.type.startsWith('image/')) return;
  const url = URL.createObjectURL(file);
  imgEl.addEventListener('load', () => URL.revokeObjectURL(url), { once: true });
  imgEl.src = url;
}`,
        caption: 'Always revoke object URLs once loaded (or on unmount) so selected photos do not leak megabytes across uploads.',
        annotations: [
          { line: 2, note: 'Opens a named channel shared by every tab/worker on the exact same origin.' },
          { line: 4, note: 'Logs out every open tab immediately when one tab posts "logout".' },
          { line: 11, note: 'Creates a tiny blob:... pointer without copying bytes into a base64 JS string.' },
          { line: 12, note: 'Releases the pinned memory reference as soon as the <img> finishes decoding.' },
        ],
      },
    ],
    whenToUse: [
      'Use **SSE** (or `fetch` streaming reader) for one-way live updates / AI token streams; **WebSockets** for true bidirectional low-latency chat/collab.',
      'Use **`BroadcastChannel`** for same-origin tab coordination; **`URL.createObjectURL`** for local media/file previews.',
    ],
    whenNotToUse: [
      'Do not use WebSockets when simple HTTP caching or one-way SSE solves the job (WebSockets need manual reconnect, heartbeat, and auth refresh).',
      'Do not trust `file.type` or filename extensions alone on the server — validate magic bytes server-side!',
    ],
    alternatives: [
      { name: 'FileReader.readAsText() / blob.text() / blob.arrayBuffer()', tradeoffs: 'Modern `await file.text()` and `await file.arrayBuffer()` are Promise-based and replace verbose `FileReader` callbacks.' },
    ],
    commonMistakes: [
      'Forgetting `URL.revokeObjectURL(url)`, leaking every selected file until tab reload.',
      'Assuming `BroadcastChannel` receives messages sent by *itself* (it delivers to all **other** same-origin contexts, not the sender instance!).',
    ],
    edgeCases: [
      'Chunked uploads slice huge videos via `file.slice(offset, offset + 5 * 1024 * 1024)` so flaky uploads resume from the last chunk.',
      'Always handle `img.addEventListener("error", ...)` to revoke URLs even if decoding fails.',
    ],
    realWorldUse: 'Chat apps (WhatsApp Web, Slack), AI streaming chats, YouTube resumable chunked uploads, and multi-tab Gmail sign-out sync.',
    crossCutting: {
      security: 'Never render uploaded SVG/HTML blobs via inline `blob:` iframes/navigation on your origin — serve user uploads from an isolated sandbox domain with `Content-Disposition: attachment`.',
    },
    linkedQuestionIds: ['DESIGN-10-01', 'CONCEPT-10-02', 'QB-10-M02', 'QB-10-M03'],
    revisionSummary: [
      'SSE = one-way HTTP stream; WebSocket = full-duplex bidirectional socket; `BroadcastChannel` = same-origin tab sync.',
      'Use `URL.createObjectURL(blob)` + `URL.revokeObjectURL(url)` and `await file.arrayBuffer()`/`file.text()`.',
      'Always validate uploaded file contents server-side.',
    ],
    sources: ['SRC-WHATWG-HTML', 'SRC-MDN', 'SRC-WEBDEV'],
  },
];
