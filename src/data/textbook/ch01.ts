import type { ConceptLesson } from '../../types/schema';

export const CH01_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-01-01',
    chapterId: 'CH01',
    order: 1,
    title: 'How the Internet Works: URL, DNS, TCP/TLS & HTTP/HTTPS',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 7,
    standardsTags: ['WHATWG', 'Illustrative'],
    prerequisites: [],
    openingProblem: {
      scenario: 'You open https://example.com/articles/closures?ref=nav#top in a fresh browser tab. A styled article appears, but you never typed an IP address or manually requested the fonts, images, and JavaScript it uses. What happened between the URL and the pixels?',
      question: 'Which parts of this load are naming, connection setup, transport security, and document delivery—and which part stays inside the browser?',
      reveal: 'A resolver can translate example.com into an IP address such as the documentation-only 192.0.2.10. The browser then establishes a transport connection: TCP for HTTP/1.1 or HTTP/2, or QUIC over UDP for HTTP/3. HTTPS uses TLS (integrated into QUIC handshakes for HTTP/3). Only then does HTTP request /articles/closures?ref=nav; #top remains a local fragment. Cached DNS answers and existing connections can skip some of these steps.',
    },
    whatItIs: 'A page load is a conversation across several layers, not one mysterious network call. The URL Standard defines the address: scheme, host, optional port, path, query, and fragment. DNS supplies an address for the host when no cached answer is available. TCP or QUIC carries the connection, TLS protects it, and HTTP names the method, target, status, headers, and body. The fragment is a browser-side navigation aid, not part of the HTTP request target.',
    formalDefinition: 'For an HTTP(S) URL, the URL Standard defines parsing and serialization of scheme, host, port, path, query, and fragment. RFC 9110 defines HTTP request and response semantics. For a normal HTTP(S) page-load request, the origin-form request target contains the path and query, but not the fragment; the origin used by the Same-Origin Policy is derived from scheme, host, and effective port.',
    whyItExists: 'Separating naming, transport, security, and document semantics lets each layer evolve without forcing every website to rewrite its URLs. DNS keeps addresses independent of a particular server; TLS protects data in transit; HTTP caching and status codes let browsers and intermediaries make delivery decisions. The layers also have limits: encryption does not make a malicious endpoint trustworthy, and a cached response can avoid a new connection entirely.',
    historicalMotivation: 'HTTP/0.9 had a very small request/response format without the modern header model. HTTP/1.0 and HTTP/1.1 developed connection and header/caching models, with HTTP/1.1 formalizing persistent connections and cache semantics; HTTP/2 introduced multiplexing over TCP, and HTTP/3 standardized QUIC over UDP to provide stream-level loss isolation and a different connection setup. These are protocol changes, not guarantees that every site or connection uses the newest version.',
    internals: 'A DNS answer may come from a browser, operating system, or recursive resolver cache; only a miss requires a longer lookup through root and top-level-domain infrastructure toward an authoritative server. Cached records expire according to their TTL. With HTTP/1.1 or HTTP/2, the browser opens or reuses TCP and negotiates TLS; with HTTP/3, QUIC carries streams over UDP and integrates the TLS handshake. After the secure connection is ready, the request target is /articles/closures?ref=nav, while #top stays local for later scrolling or focus navigation. The response can contain a status such as 200 or 404, headers such as Content-Type and Cache-Control, and a body stream. LES-01-02 examines the renderer that receives those bytes; LES-01-06 revisits when scripts may run.',
    syntax: {
      pattern: 'https://developer.mozilla.org:443/en-US/docs/Web/JavaScript?sort=asc#guides',
      summary: 'A URL splits into scheme, authority, path, and query, plus a local browser fragment.',
      parametersOrParts: [
        { name: 'https://', detail: 'Scheme — selects HTTPS semantics, including TLS for the connection.' },
        { name: 'developer.mozilla.org:443', detail: 'Authority (host + optional port). Scheme, host, and effective port determine origin; a default port may be omitted when serializing origin.' },
        { name: '/en-US/docs/Web/JavaScript', detail: 'Path — sent to the server to select a route or file.' },
        { name: '?sort=asc', detail: 'Query string — key-value filters sent to the server and readable via URLSearchParams.' },
        { name: '#guides', detail: 'Fragment — never sent to the server; used locally to scroll or jump to an element ID.' },
      ],
      returns: 'In JavaScript, new URL(input) parses these fields safely without brittle regular expressions.',
    },
    analogy: {
      title: 'Mailing a Tracked Letter to a Named Business',
      mapping: [
        { part: 'Business directory lookup', concept: 'DNS resolving example.com to an IP address' },
        { part: 'Sealed, tamper-evident envelope', concept: 'TLS encryption protecting HTTPS traffic' },
        { part: 'Postal carrier & route confirmation', concept: 'TCP or QUIC transport layer' },
        { part: 'Request slip inside the envelope', concept: 'HTTP GET request + headers' },
        { part: 'Sticky note: "turn to page 4"', concept: 'URL #fragment (handled by you, not the mailroom)' },
      ],
      whereItBreaks: 'Unlike physical mail, DNS answers are aggressively cached across several layers, HTTP/2 and HTTP/3 multiplex dozens of files over a single open connection, and the server may stream response bytes incrementally before the entire file finishes generating.',
    },
    doodle: {
      speaker: 'courier',
      mood: 'calm',
      speech: 'The HTTP request leaves #fragment behind — your browser keeps it for local navigation!',
      caption: 'Courier separates the network trip (DNS → TLS → HTTP) from local browser navigation.',
    },
    examples: [
      {
        id: 'EX-L01-01-A',
        label: 'HTTP Request & Response Wire Exchange',
        role: 'minimal',
        language: 'http',
        runtimeLabel: 'HTTP/1.1 Wire Format',
        verification: 'illustrative_pattern',
        code: `GET /articles/closures?ref=nav HTTP/1.1
Host: example.com
Accept: text/html

HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Cache-Control: public, max-age=0, must-revalidate
Content-Security-Policy: default-src 'self'; script-src 'self'`,
        caption: 'A conceptual HTTP/1.1 exchange: headers describe the representation, caching, and security policy; the body follows separately.',
        annotations: [
          { line: 1, note: 'Request line: HTTP method (GET), path + query (note #top is absent), and protocol version.' },
          { line: 2, note: 'Host header identifies which domain the request targets when one IP hosts many sites.' },
          { line: 3, note: 'Accept tells the server the browser expects an HTML document.' },
          { line: 5, note: 'Status line: 200 OK indicates a successful HTTP response; headers and any body bytes follow according to the message framing.' },
          { line: 6, note: 'Content-Type with charset=utf-8 signals a UTF-8 representation; the parser still applies the applicable encoding and byte-order-mark rules.' },
          { line: 7, note: 'Cache-Control instructs browsers and CDNs whether to reuse or revalidate this HTML shell.' },
          { line: 8, note: 'CSP declares restrictions for resources loaded by this document; delivery and parsing determine when the policy applies.' },
        ],
      },
      {
        id: 'EX-L01-01-B',
        label: 'Safely Inspecting URL Parts with new URL()',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22 / Browser',
        verification: 'verified_node_v22',
        code: `const url = new URL('https://example.com/articles/closures?ref=nav#top');
console.log(url.origin);
console.log(url.pathname);
console.log(url.searchParams.get('ref'));
console.log(url.hash);`,
        expectedOutput: 'https://example.com | /articles/closures | nav | #top',
        caption: 'Always parse URLs with the standard URL class instead of hand-written string splits or regular expressions.',
        annotations: [
          { line: 1, note: 'Constructs a validated URL object; throws TypeError if the input is malformed.', stateDelta: 'url = URL { origin, pathname, searchParams, hash }' },
          { line: 2, note: 'origin combines scheme + host + non-default port — the exact unit used by Same-Origin Policy.' },
          { line: 3, note: 'pathname extracts strictly /articles/closures without query or fragment noise.' },
          { line: 4, note: 'searchParams safely decodes percent-encoded query parameters via .get().' },
          { line: 5, note: 'hash retains the client-side fragment including the leading #.' },
        ],
      },
    ],
    manualTrace: {
      title: 'Trace one cold documentation-page request',
      runtimeNote: 'Predefined investigation; no network request is executed by this lesson.',
      steps: [
        { step: 1, label: 'Parse the address', detail: 'Separate https, example.com, the path, the query, and #top. Predict which fields belong in the HTTP request target.', stateSnapshot: 'target = /articles/closures?ref=nav; fragment = #top' },
        { step: 2, label: 'Resolve or reuse a name answer', detail: 'Check whether DNS is needed. If not cached, a resolver may query root, TLD, and authoritative infrastructure.', stateSnapshot: 'host → IP (only if resolution is required)' },
        { step: 3, label: 'Choose a connection', detail: 'HTTP/1.1 and HTTP/2 use TCP; HTTP/3 uses QUIC over UDP. HTTPS protects the exchange with TLS.', stateSnapshot: 'connection = existing or new' },
        { step: 4, label: 'Send and receive HTTP', detail: 'The browser sends GET with the path and query. The server returns a status, headers, and body bytes.', stateSnapshot: '200 OK ≠ guaranteed content success; inspect status and body' },
        { step: 5, label: 'Continue into the renderer', detail: 'The HTML parser discovers more resources. LES-01-04 follows DOM/CSSOM construction and LES-01-06 controls script timing.', stateSnapshot: 'network bytes → DOM/CSSOM → rendering' },
      ],
    },
    whenToUse: [
      'Use HTTPS to protect traffic and to enable secure-context APIs such as Service Workers; Secure cookie behavior has additional browser rules.',
      'Use new URL() and URLSearchParams whenever parsing or constructing URLs in JavaScript.',
    ],
    whenNotToUse: [
      'Never send passwords, tokens, or personal data in URL query strings — URLs leak into browser history, logs, and Referer headers.',
      'Never rely on #hash fragments for server-side routing or authorization, and never put secrets in URLs.',
    ],
    alternatives: [
      { name: 'HTTP/2 & HTTP/3', tradeoffs: 'Use binary framing and multiplexing rather than HTTP/1.1 text framing. They can reduce connection and loss-related delays, but actual latency depends on the network, server, and connection reuse.' },
      { name: 'Relative URLs (/assets/app.js)', tradeoffs: 'Portable across preview, staging, and production hosts; resolve against the current document origin.' },
    ],
    commonMistakes: [
      'Assuming #fragments are sent to the server (they are not — server routes never see them).',
      'Parsing URLs with .split("?") or regex, which breaks on encoded characters, multiple ? marks, or missing trailing slashes.',
      'Forgetting that HTTP 404 or 500 is a completed HTTP exchange; fetch() resolves for those responses unless the network or another failure rejects it.',
      'Assuming every page load performs a fresh DNS lookup and handshake; caches and connection reuse can avoid them.',
    ],
    edgeCases: [
      'Non-ASCII internationalized domain names are converted to their ASCII/Punycode form during URL parsing before DNS resolution.',
      'Default ports (:80 for http, :443 for https) are omitted from url.origin.',
      'Malformed relative URLs require a base: new URL("/docs", "https://example.com").',
      'Username/password URL components and query parameters can expose credentials; use authorization headers or server-side session mechanisms instead.',
    ],
    realWorldUse: 'A cold visit to a documentation site may perform DNS resolution, connection setup, TLS, and an HTTP request before discovering CSS, font, and script URLs. A warm visit can reuse cached answers and connections, so the sequence is a model of possible work rather than a fixed timetable.',
    debugging: {
      symptom: 'Browser shows ERR_NAME_NOT_RESOLVED or hangs waiting on TLS.',
      rootCause: 'A DNS record may be missing, expired, or unreachable, or the server certificate may not match the host. A completed HTTP error response is a different symptom from a network failure.',
      fix: 'Open DevTools → Network → Timing tab to isolate DNS Lookup, Initial Connection, SSL, and Waiting (TTFB) phases separately.',
      prevention: 'Verify DNS TTL propagation, automate TLS certificate renewal, and test cold-cache requests on throttled profiles.',
    },
    crossCutting: {
      performance: 'A new origin can add DNS and connection-setup work, but caches, persistent connections, and HTTP/3 change that cost. Same-origin assets can avoid some setup work; they do not guarantee faster delivery.',
      security: 'HTTPS provides transport confidentiality, integrity, and server authentication. HSTS can reduce plain-HTTP downgrade risk after a browser has received the policy; it is not a substitute for certificate validation.',
      accessibility: 'Descriptive URLs support bookmarks and sharing. Fragment links can deep-link to content, but keyboard and screen-reader navigation still depends on appropriate target semantics and focus behavior.',
      compatibility: 'URL and URLSearchParams are widely supported in modern browsers and Node.js; still check the runtimes in your support matrix.',
    },
    linkedQuestionIds: ['QB-01-C05', 'CONCEPT-01-03', 'QB-01-I02'],
    revisionSummary: [
      'URL → DNS (name → IP) → TCP/QUIC + TLS (encrypted pipe) → HTTP request/response.',
      'Fragments (#top) stay strictly in the browser and never travel to the server.',
      'Origin = scheme + host + effective port; parse URLs with the standard URL API.',
      'DNS, transport, TLS, and HTTP are separate layers; cached answers and existing connections can skip work.',
      'Next investigation: LES-01-02 follows the bytes into the renderer, and LES-01-06 examines script timing.',
    ],
    sources: ['SRC-WHATWG-URL', 'SRC-WHATWG-HTML', 'SRC-MDN', 'SRC-MDN-HTTP3', 'SRC-RFC-9110', 'SRC-RFC-9114'],
  },
  {
    id: 'LES-01-02',
    chapterId: 'CH01',
    order: 2,
    title: 'Browser Architecture, Processes & Rendering Isolation',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['WHATWG', 'Illustrative'],
    prerequisites: ['LES-01-01'],
    openingProblem: {
      scenario: 'A tab runs a synchronous infinite loop. Its buttons stop responding, but in a browser using process isolation you can still use the address bar or close that tab. Why can one script freeze a page without freezing the whole application?',
      question: 'Compare an OS process boundary with a JavaScript thread: which one can contain a crash, and which one can contain a long-running task?',
      reveal: 'Chromium-style browsers coordinate browser, network, GPU, and renderer processes, and site isolation can place cross-site content in separate sandboxed renderers. A blocked renderer main thread can therefore leave other processes usable. This is an implementation strategy, not a guarantee that every tab has its own process or that every browser works this way.',
    },
    whatItIs: 'Browser architecture is implementation-specific and may be distributed across processes. Chromium-style architectures coordinate a browser process for UI and privileged work, network and GPU services, and sandboxed renderer processes for documents and JavaScript. Site isolation can separate cross-site content into different renderer processes. A tab is not guaranteed to own a process: process assignment also depends on the browser, device, memory policy, and frame relationships.',
    whyItExists: 'Multiprocess designs address reliability and security goals: a renderer crash can be contained, and OS sandboxes can limit what untrusted page code can access. They do not make page code safe by themselves; same-origin policy, sandbox configuration, and defense-in-depth still matter.',
    historicalMotivation: 'Browser vendors have moved from simpler single-process designs toward multiprocess, sandboxed architectures as tabs, iframes, and untrusted content became more important. The exact architecture remains an implementation choice.',
    internals: 'Within a renderer, a main thread commonly handles HTML parsing, style and layout work, event dispatch, and JavaScript. A long synchronous task runs to completion before that thread can dispatch more events or update the page; the Long Tasks API uses 50 ms as a duration threshold, not as a universal frame budget. Compositor, raster, and explicitly created Web Worker threads can do work independently. LES-01-04 follows the rendering stages, while LES-01-06 explains how script loading changes when main-thread work begins.',
    analogy: {
      title: 'A Multi-Building University Campus',
      mapping: [
        { part: 'Campus admin building', concept: 'Browser Process (tabs, URL bar, permissions)' },
        { part: 'Mail & delivery hub', concept: 'Network Process (HTTP, caches, TLS)' },
        { part: 'Secure locked classrooms', concept: 'Sandboxed Renderer Processes (process assignment varies by browser and frame relationship)' },
        { part: 'Single chalkboard inside a room', concept: 'Main Thread executing JS and rendering sequentially' },
      ],
      whereItBreaks: 'Same-site frames can share a renderer, and process assignment varies with memory and browser policy. Site isolation is not a promise of one process per origin; background processes may also be discarded when resources are constrained.',
    },
    doodle: {
      speaker: 'browsera',
      mood: 'busy',
      speech: 'Process boundaries can contain a runaway page, but they are an implementation choice—not a promise of one room per site.',
      caption: 'Browsera illustrates separate browser, network, GPU, and renderer responsibilities; exact boundaries vary.',
    },
    examples: [
      {
        id: 'EX-L01-02-A',
        label: 'Blocking vs Non-Blocking Main Thread Work',
        role: 'failure',
        language: 'js',
        runtimeLabel: 'Browser Main Thread',
        verification: 'spec_reasoned_browser',
        code: `// BAD: starves rendering, clicks, and animations on the Main Thread
const start = performance.now();
while (performance.now() - start < 2000) {
  // Busy-waiting blocks the entire tab for 2 seconds!
}
console.log('UI finally responds now');`,
        caption: 'Because JS shares the Renderer Main Thread with layout and input events, busy-waiting freezes the tab until the loop finishes.',
        annotations: [
          { line: 2, note: 'Reads a monotonic high-resolution clock unaffected by wall-clock jumps.' },
          { line: 3, note: 'Tight synchronous loop monopolizes the single Main Thread call stack.' },
          { line: 4, note: 'Main-thread event handling and rendering cannot interrupt the running script; other processes may remain responsive.' },
          { line: 6, note: 'Only after this script yields does the browser drain pending events and paint.' },
        ],
      },
    ],
    manualTrace: {
      title: 'Contain a runaway script without preempting it',
      runtimeNote: 'Predefined Chromium-style investigation; process behavior varies by browser.',
      steps: [
        { step: 1, label: 'Start the synchronous task', detail: 'The renderer main thread begins the loop and runs until it yields or finishes.', stateSnapshot: 'mainThread = busy' },
        { step: 2, label: 'Predict the page response', detail: 'Main-thread event dispatch and rendering cannot interrupt the running script.', stateSnapshot: 'button events = waiting' },
        { step: 3, label: 'Inspect another process', detail: 'A browser process or another isolated renderer may still handle UI work, depending on architecture.', stateSnapshot: 'otherProcesses = possibly responsive' },
        { step: 4, label: 'Yield the main thread', detail: 'After the script yields, pending events and rendering can be dispatched.', stateSnapshot: 'mainThread = available' },
        { step: 5, label: 'Choose the right containment tool', detail: 'Use yielding for responsive UI and a Web Worker for suitable CPU-heavy work; do not confuse threads with processes.', stateSnapshot: 'process boundary ≠ thread boundary' },
      ],
    },
    whenToUse: [
      'Use this model when diagnosing frozen tabs, investigating Interaction to Next Paint (INP), or deciding whether heavy CPU work belongs in a Web Worker.',
    ],
    whenNotToUse: [
      'Do not infer a process boundary from a tab count; browser process assignment is an implementation detail, not an ECMAScript guarantee.',
    ],
    alternatives: [
      { name: 'Web Workers', tradeoffs: 'Can move heavy computation off the document main thread, but workers cannot access the DOM directly and exchange data with structured-clone messaging.' },
    ],
    commonMistakes: [
      'Believing async/await automatically moves JavaScript onto a background CPU thread; Promise continuations still run in the JavaScript realm that created them.',
      'Assuming a script can freely read memory belonging to a cross-origin iframe.',
    ],
    edgeCases: [
      'In Chromium, Task Manager can expose browser, renderer, GPU, and utility processes; the labels and grouping are implementation-specific.',
      'Backgrounded tabs can be timer-throttled by browsers to save battery; the policy varies by browser and device.',
    ],
    realWorldUse: 'A map or spreadsheet can move selected calculations into a Web Worker while the document main thread handles a thin UI update. The benefit depends on the workload and messaging cost; it is not automatic for every animation. LES-01-04 explains why rendering work matters too.',
    debugging: {
      symptom: 'A button stops responding while a synchronous loop runs in the tab.',
      rootCause: 'The main thread is occupied until the loop yields; process isolation may keep the browser frame alive but cannot preempt the script.',
      fix: 'Profile the task, split or yield the work, or move suitable CPU-heavy computation to a Web Worker.',
      prevention: 'Measure interaction latency and avoid unbounded synchronous work on the document main thread.',
    },
    crossCutting: {
      performance: 'The Long Tasks API uses a 50 ms duration threshold. Its effect on INP depends on interaction timing and field measurement, not on a universal frame-rate promise.',
      security: 'Site isolation can add a process and sandbox boundary for cross-site content, but it is one layer of defense rather than a complete security model.',
      accessibility: 'Process isolation does not provide keyboard or screen-reader support; semantic HTML and focus behavior remain necessary (see LES-01-03).',
      compatibility: 'Process names, isolation policy, and thread architecture differ across browsers and devices.',
    },
    linkedQuestionIds: ['CONCEPT-01-04', 'CONCEPT-01-01', 'QB-01-M04'],
    revisionSummary: [
      'Chromium-style browsers use multiple processes; exact process assignment is implementation-specific.',
      'A blocked main thread can delay page events without necessarily freezing every browser process.',
      'JavaScript runs on the Renderer Main Thread alongside layout, paint, and input handling.',
      'Site isolation is browser security architecture, not an ECMA-262 feature; LES-01-04 and LES-01-06 connect it to rendering and script timing.',
    ],
    sources: ['SRC-CHROMIUM-ARCH', 'SRC-WHATWG-HTML', 'SRC-WEB-PERF'],
  },
  {
    id: 'LES-01-03',
    chapterId: 'CH01',
    order: 3,
    title: 'HTML, CSS & JavaScript Roles + Progressive Enhancement',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 7,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-01-02'],
    openingProblem: {
      scenario: 'A documentation page uses a clickable <div> for navigation and a search form whose only submit path is JavaScript. It looks fine with a mouse, but keyboard users cannot reach the div and a failed script download disables search.',
      question: 'What do native elements provide by themselves, and which behaviors still require JavaScript or a server round trip?',
      reveal: 'HTML supplies structure, link/form semantics, native focus behavior, and accessibility roles; CSS supplies presentation. A native button or link gives keyboard and assistive-technology semantics, but a button’s custom action still needs JavaScript or a form submission. Progressive enhancement keeps reading, navigation, and simple forms usable when JavaScript is absent.',
    },
    whatItIs: 'HTML defines document structure and meaning with elements such as <main>, <nav>, <button>, <form>, <label>, and <a href>. CSS defines presentation, responsive layout, themes, and visual state. JavaScript adds behavior, client state, and asynchronous coordination. Progressive enhancement starts with a useful HTML baseline and layers CSS and JavaScript on top, so core reading, links, and forms can survive slow or failed script downloads.',
    whyItExists: 'HTML and CSS provide fault-tolerant baseline rendering: browsers can ignore unsupported syntax and continue. An uncaught JavaScript exception aborts the remaining execution of the current script or callback, but it does not erase native links or other independent handlers. Keeping essential content and workflows in semantic HTML improves resilience and gives assistive technologies meaningful structure; it does not guarantee accessibility or performance by itself.',
    historicalMotivation: 'Early static documents could be read and submitted as forms without client-side programming. JavaScript later added dynamic interfaces, and progressive enhancement developed as a way to retain those baselines while adding richer behavior.',
    internals: 'Browsers expose the DOM to scripts and derive accessibility information such as roles, names, states, and focus behavior for assistive technologies. A native <button type="button"> has an implicit button role, is focusable, and activates with Enter or Space; a plain <div> has none of those implicit behaviors. Native semantics do not implement a custom save action for you: wire that action in JavaScript, or use a form that submits to a server. LES-01-04 explains how CSS visibility changes rendering and accessibility.',
    syntax: {
      pattern: '<form action="/search" method="GET"><label for="q">Query</label><input id="q" name="q" required /><button type="submit">Search</button></form>',
      summary: 'A working baseline search form requires zero JavaScript.',
      parametersOrParts: [
        { name: 'action / method', detail: 'Tells the browser where and how to submit if JS is unavailable.' },
        { name: '<label for="q">', detail: 'Associates visible label text with the input for click targets and screen readers.' },
        { name: 'required', detail: 'Enforces built-in browser validation before submission.' },
        { name: 'type="submit"', detail: 'Activates on click or pressing Enter inside the form.' },
      ],
    },
    analogy: {
      title: 'A Printed Textbook Enhanced With Digital Bookmarks',
      mapping: [
        { part: 'Chapters, headings, paragraphs', concept: 'Semantic HTML' },
        { part: 'Typography, margins, color ink', concept: 'CSS' },
        { part: 'Interactive quizzes & instant search', concept: 'JavaScript' },
      ],
      whereItBreaks: 'Rich collaborative editing, drawing, or real-time video generally needs JavaScript. Progressive enhancement can preserve reading, navigation, and simple forms without JS; it does not promise feature parity or automatic error handling.',
    },
    examples: [
      {
        id: 'EX-L01-03-A',
        label: 'Div Click Hack vs Native Button',
        role: 'alternative',
        language: 'html',
        runtimeLabel: 'WHATWG HTML + WAI-ARIA',
        verification: 'spec_reasoned_browser',
        code: `<!-- ❌ Anti-pattern: invisible to Tab key, Enter/Space, and screen readers -->
<div class="btn" onclick="saveNote()">Save</div>

<!-- ✅ Semantic baseline: focusable, keyboard-active, CSP-safe when wired in JS -->
<button id="save-btn" class="btn" type="button">Save</button>`,
        caption: 'Native elements provide semantics and keyboard behavior; custom actions still need JavaScript or a form, and external handlers can work with a restrictive CSP.',
        annotations: [
          { line: 2, note: 'A plain <div> has no implicit interactive role or Tab focus; an inline handler also needs CSP permission.' },
          { line: 5, note: 'Native <button type="button"> exposes button role, activates on Enter/Space, and prevents accidental form submit.' },
        ],
      },
      {
        id: 'EX-L01-03-B',
        label: 'HTML-Only Accordion with Zero JavaScript',
        role: 'minimal',
        language: 'html',
        runtimeLabel: 'WHATWG HTML',
        verification: 'spec_reasoned_browser',
        code: `<details>
  <summary>Why keep JavaScript optional for simple FAQs?</summary>
  <p>Native details/summary handles keyboard toggles and ARIA state with zero JS bytes.</p>
</details>`,
        caption: 'Before writing toggle JavaScript, check whether native HTML or CSS already solves the interaction; not every custom pattern has a native equivalent.',
        annotations: [
          { line: 1, note: '<details> creates a native disclosure widget with open/closed state managed by the browser.' },
          { line: 2, note: '<summary> becomes the keyboard-focusable toggle button automatically.' },
          { line: 3, note: 'Content stays hidden from layout/focus until toggled open — zero event listeners needed.' },
        ],
      },
    ],
    manualTrace: {
      title: 'Enhance a search form without breaking its baseline',
      runtimeNote: 'Predefined HTML investigation; no JavaScript is executed by this lesson.',
      steps: [
        { step: 1, label: 'Read without JavaScript', detail: 'Predict whether the form has a label, a named input, a submit button, and a server destination.', stateSnapshot: 'baseline = semantic HTML' },
        { step: 2, label: 'Expose native behavior', detail: 'The browser provides form submission, keyboard focus, and accessibility semantics for native controls.', stateSnapshot: 'native controls = built-in behavior' },
        { step: 3, label: 'Add an enhancement', detail: 'JavaScript can add live suggestions or validation previews without replacing the form’s action.', stateSnapshot: 'enhancement = optional layer' },
        { step: 4, label: 'Test the failure path', detail: 'Block the script and verify that reading, navigation, and basic submission still have a deliberate fallback.', stateSnapshot: 'failed JS ≠ lost document' },
      ],
    },
    whenToUse: [
      'Use semantic HTML for all links (<a href>), actions (<button>), forms, headings, and disclosures (<details>).',
      'Use CSS for layout, theming, focus rings, and simple hover/open transitions.',
      'Use JavaScript for state transitions, live filtering, async fetching, validation previews, and rich interactions, while preserving a meaningful HTML fallback.',
    ],
    whenNotToUse: [
      'Do not attach click handlers to <div> or <span> when a <button> or <a> expresses the real meaning.',
      'Do not add JavaScript for a disclosure when native <details> already provides the required behavior.',
    ],
    alternatives: [
      { name: 'Server-rendered HTML forms', tradeoffs: 'Zero client bundle and maximal resilience; incurs a full network round trip per interaction.' },
      { name: 'Enhanced SPA (Trace itself)', tradeoffs: 'Can provide client-side transitions and offline support when paired with static HTML shells and a <noscript> fallback; deep-link and no-JS behavior still need testing.' },
    ],
    commonMistakes: [
      'Using <a href="#"> for an action button (weakens semantics and can jump the page to the top).',
      'Omitting type="button" inside a <form>, causing unintended form submission on click.',
      'Removing focus outlines without providing a visible, high-contrast :focus-visible replacement.',
    ],
    edgeCases: [
      'Right-click → "Open in new tab" works only on real <a href="..."> links, never on JS click-navigated <div>s.',
      'A static site can include a <noscript> message while keeping its readable HTML and metadata intact; test the actual fallback rather than assuming it exists.',
    ],
    realWorldUse: 'Documentation articles and service forms can remain readable and navigable while JavaScript is slow or unavailable because their core workflows rest on HTML. LES-01-06 shows how loading strategy affects that baseline.',
    crossCutting: {
      accessibility: 'Native semantics supply built-in roles, names, and keyboard behavior, but WCAG conformance requires testing the whole experience; there is no fixed percentage of compliance supplied automatically.',
      performance: 'Avoiding unnecessary JavaScript can reduce downloaded bytes and main-thread work; actual cost depends on the implementation and workload.',
      security: 'Replacing inline onclick handlers with external JavaScript and addEventListener() can support a CSP without unsafe-inline; the external script and all other directives still need review.',
      compatibility: 'Native elements are widely supported, but individual features and fallback behavior should be checked against your browser support matrix.',
    },
    linkedQuestionIds: ['DEBUG-01-01', 'QB-01-M05', 'QB-01-M09', 'QB-01-S01'],
    revisionSummary: [
      'HTML = structure/semantics/a11y baseline; CSS = presentation; JS = behavior/state.',
      'Check native HTML (<button>, <a>, <details>, <dialog>, <form>) before reaching for JavaScript.',
      'Progressive enhancement can protect core workflows on slow networks and when JavaScript fails.',
      'Native semantics help accessibility, but testing with keyboards and assistive technology is still required; LES-01-04 covers visibility.',
    ],
    sources: ['SRC-WHATWG-HTML', 'SRC-W3C', 'SRC-W3C-KEYBOARD', 'SRC-MDN'],
  },
  {
    id: 'LES-01-04',
    chapterId: 'CH01',
    order: 4,
    title: 'The Critical Rendering Path (DOM, CSSOM, Render Tree, Layout, Paint, Composite)',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 7,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-01-02'],
    openingProblem: {
      scenario: 'A page has a small HTML document but a large stylesheet and an inline classic script. DevTools shows a delayed first paint and a script that cannot inspect styles until the stylesheet is ready.',
      question: 'Which resource can delay which rendering or script stage, and which script-loading modes change that relationship?',
      reveal: 'Classic scripts can wait for style sheets discovered before them because they may inspect computed styles or layout. Deferred scripts can also be delayed by stylesheet dependencies, and async only overlaps fetching—it does not make a long script execution non-blocking. LES-01-06 connects these rules to script attributes.',
    },
    whatItIs: 'The critical rendering path is a useful model for the work needed to turn HTML, CSS, and JavaScript into visible pixels: HTML becomes a DOM, CSS becomes a CSSOM, their styles are combined for rendering, layout computes geometry, paint produces drawing operations, and compositing presents layers. Browsers can overlap or skip stages as content changes. This is an engineering model, not a guarantee of one fixed sequence on every browser.',
    whyItExists: 'Understanding the pipeline turns slow page loads into measurable work. Render-blocking resources can delay First Contentful Paint (FCP), display: none removes boxes from layout, and transform or opacity changes can sometimes avoid layout and paint when the browser composites them. Actual smoothness still depends on layer choices, device capabilities, and main-thread work.',
    historicalMotivation: 'Early pages often waited for more resources before painting. Incremental parsing, render blocking, and compositor optimizations evolved as documents grew larger and animation became central to the interface.',
    internals: 'HTML parsing can build the DOM incrementally as bytes arrive. CSSOM is needed to calculate styles, and render-blocking CSS can delay the first paint. The DOM and CSSOM feed a conceptual render tree: display: none produces no box, while visibility: hidden retains layout geometry but is not painted. Layout computes geometry, paint creates drawing operations, and compositing presents layers; later updates can repeat only the necessary stages. LES-01-02 places much of this work on the renderer main thread, and LES-01-06 explains script timing.',
    analogy: {
      title: 'Blueprints, Paint Spec & Staging a Theater Scene',
      mapping: [
        { part: 'Script & prop list', concept: 'DOM (every node and text element)' },
        { part: 'Lighting & costume spec', concept: 'CSSOM (computed visual rules)' },
        { part: 'On-stage actors only', concept: 'Render Tree (omits display: none boxes; visibility: hidden keeps geometry)' },
        { part: 'Measuring floor marks', concept: 'Layout / Reflow' },
        { part: 'Painting backdrops', concept: 'Paint' },
        { part: 'Sliding painted flats on tracks', concept: 'Compositing (can avoid layout/paint for suitable transform/opacity updates)' },
      ],
      whereItBreaks: 'Browsers can repeat only affected stages after interaction. Transform and opacity are not automatically compositor-only in every case; layer promotion, browser implementation, and other work affect the result.',
    },
    diagramId: 'render-pipeline',
    examples: [
      {
        id: 'EX-L01-04-A',
        label: 'DOM vs Render Tree Visibility Distinction',
        role: 'minimal',
        language: 'html',
        runtimeLabel: 'Browser Rendering Pipeline',
        verification: 'spec_reasoned_browser',
        code: `<p class="gone">Hidden with display: none</p>
<p class="invisible">Hidden with visibility: hidden</p>
<p class="shown">Visible paragraph</p>`,
        caption: 'All three nodes remain in the DOM. display: none omits a box; visibility: hidden retains geometry without painting; the visible paragraph participates in rendering.',
        annotations: [
          { line: 1, note: 'Present in the DOM, but display: none produces no layout box and removes the content from the accessibility tree.' },
          { line: 2, note: 'Retains layout geometry but is not painted and is hidden from the accessibility tree.' },
          { line: 3, note: 'Participates in DOM, rendering, layout, and paint; compositing depends on the browser’s layer decisions.' },
        ],
      },
    ],
    manualTrace: {
      title: 'Follow one style change through the pixel pipeline',
      runtimeNote: 'Predefined rendering investigation; actual browser optimization varies.',
      steps: [
        { step: 1, label: 'Build or update the DOM', detail: 'HTML and script changes create or modify nodes; display: none does not delete the DOM node.', stateSnapshot: 'DOM = content and structure' },
        { step: 2, label: 'Compute styles', detail: 'CSSOM and matching rules determine computed styles for rendering.', stateSnapshot: 'CSSOM + DOM → style information' },
        { step: 3, label: 'Predict layout work', detail: 'Geometry-changing properties may require layout; display: none has no box, while visibility: hidden retains one.', stateSnapshot: 'layout = affected boxes' },
        { step: 4, label: 'Paint and composite', detail: 'Paint creates drawing operations; compositing presents layers and may be skipped or partial when nothing visual changes.', stateSnapshot: 'paint/composite = only necessary work' },
        { step: 5, label: 'Revisit script timing', detail: 'LES-01-06 shows why fetching and executing a script are separate decisions.', stateSnapshot: 'download ≠ execution' },
      ],
    },
    whenToUse: [
      'Trace the CRP whenever optimizing LCP/FCP, choosing CSS properties to animate, or deciding which stylesheets to keep lean.',
    ],
    whenNotToUse: [
      'Do not assume inlining CSS is always better: it can reduce requests but increase HTML size and reduce cross-page cache reuse.',
    ],
    alternatives: [
      { name: 'CSS transform / opacity', tradeoffs: 'Can avoid layout and paint when the browser composites the update. Frame rate still depends on layers, device, and main-thread work; measure with DevTools.' },
    ],
    commonMistakes: [
      'Thinking display: none removes an element from the DOM (it stays in the DOM and can still be queried by JS).',
      'Assuming defer makes a script independent of stylesheets; classic and deferred scripts can still wait for style-sheet dependencies, and async execution can still block the main thread.',
    ],
    edgeCases: [
      'A stylesheet with a non-matching media query can remain non-render-blocking while still being downloaded; blocking behavior depends on the resource and browser.',
      'Reading layout geometry (offsetHeight) right after changing styles forces a synchronous mid-frame Layout ("layout thrashing").',
    ],
    realWorldUse: 'News sites and storefronts can prioritize above-the-fold CSS and defer non-critical scripts to reduce avoidable work before interactive widgets initialize. Measure the result rather than assuming a particular paint order.',
    crossCutting: {
      performance: 'Reduce unnecessary render-blocking CSS and excessive layout work where measurements show a benefit; DOM node-count targets are not universal performance guarantees.',
      accessibility: 'display: none and visibility: hidden can remove content from the accessibility tree; descendants that explicitly become visible may be exposed again. Use an appropriate visually-hidden technique when text must remain available to assistive technology, and test focus behavior.',
      compatibility: 'Pipeline optimizations and compositor-layer decisions are browser- and device-specific.',
    },
    linkedQuestionIds: ['CONCEPT-01-04', 'QB-01-M10', 'QB-01-P01'],
    revisionSummary: [
      'CRP: DOM + CSSOM → Render Tree → Layout → Paint → Composite.',
      'Render-blocking CSS can delay painting and scripts with style dependencies; defer does not remove every stylesheet dependency.',
      'Next investigation: LES-01-06 compares classic, async, defer, and module loading; LES-01-03 covers accessibility semantics.',
      'display: none omits Render Tree nodes; visibility: hidden reserves layout space.',
    ],
    sources: ['SRC-WEB-PERF', 'SRC-WHATWG-HTML', 'SRC-MDN'],
  },
  {
    id: 'LES-01-05',
    chapterId: 'CH01',
    order: 5,
    title: 'JavaScript History, ECMAScript vs Host APIs & Standards Bodies',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 7,
    standardsTags: ['ECMA-262', 'WHATWG', 'W3C', 'Node.js'],
    prerequisites: ['LES-01-03'],
    openingProblem: {
      scenario: 'A beginner runs document.querySelector("h1") inside Node.js and gets ReferenceError. In a browser they try fs.readFile(), but fs is not defined there either. In Node, fs must be imported from node:fs rather than assumed to be a global.',
      question: 'Which capabilities come from the ECMAScript language, which come from a host runtime, and which require an explicit import?',
      reveal: 'ECMA-262 defines the core language—syntax, objects, functions, Promises, Map, and Set. Hosts supply environment APIs: browsers provide the DOM and Web APIs, while Node provides process, filesystem, and OS facilities through globals or imports such as node:fs. Shared Web APIs can exist in multiple hosts, but support still depends on the runtime and edition.',
    },
    whatItIs: 'JavaScript was created at Netscape in 1995 and was standardized as ECMAScript (ECMA-262) so implementations could agree on core language behavior. TC39 maintains ECMA-262 in annual editions; the 17th edition, ECMAScript 2026, was approved on 30 June 2026. WHATWG maintains living web standards such as HTML, DOM, Fetch, and URL, while W3C publishes other web standards. Node.js, Deno, Bun, browsers, and edge runtimes are hosts with different APIs and support matrices.',
    whyItExists: 'Keeping the core language separate from host APIs makes the language portable across browsers, servers, workers, and build tools. Core semantics are specified, although runtime support for newer features varies. Each host exposes capabilities appropriate to its security and operating-system boundary, so portable libraries need explicit host boundaries.',
    historicalMotivation: 'ES3 (1999) preceded later improvements such as ES5 strict mode and the standardized JSON object. ES2015 introduced let/const, classes, arrow functions, Promises, and modules. Since then, TC39 has published smaller annual editions; ECMAScript 2026 is the 17th edition, approved on 30 June 2026. Publication does not mean every runtime supports every feature immediately.',
    internals: 'Engines such as V8, SpiderMonkey, and JavaScriptCore implement ECMA-262; Test262 is an official conformance suite engines can use. A host embeds an engine and supplies additional globals or modules: browsers provide window/document and Web APIs, while Node provides process, Buffer, and imports such as node:fs. Several APIs—fetch, URL, AbortController, TextEncoder, and structuredClone—are standardized by WHATWG and available in many modern browsers and Node versions, but their presence and behavior still need runtime checks. LES-01-07 uses realms to show why host boundaries matter.',
    examples: [
      {
        id: 'EX-L01-05-A',
        label: 'Checking Portable vs Host-Specific Globals',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Browser & Node v22',
        verification: 'spec_reasoned_browser',
        code: `// Core ECMAScript primitives (support still depends on the runtime edition)
console.log(typeof Map, typeof Promise, typeof globalThis);

// Host-specific APIs: always feature-detect when sharing code across runtimes
const hasDOM = typeof document !== 'undefined';
const isNode = typeof process !== 'undefined' && Boolean(process.versions?.node);
console.log({ hasDOM, isNode });`,
        expectedOutput: 'Browser: function function object | { hasDOM: true, isNode: false }\nNode v22: function function object | { hasDOM: false, isNode: true }',
        caption: 'Separate portable ECMA-262 primitives from host globals. The same snippet reports different host flags in a browser and Node v22; inspect the actual runtime rather than assuming one output.',
        annotations: [
          { line: 2, note: 'Map, Promise, and globalThis are core features in the ECMAScript editions that include them; runtime support still varies.' },
          { line: 5, note: 'typeof document safely evaluates to "undefined" in Node.js without throwing ReferenceError.' },
          { line: 6, note: 'Checks a Node-specific version shape rather than assuming every process global proves Node; capability detection remains a heuristic.' },
        ],
      },
    ],
    analogy: {
      title: 'Two workshops using the same language',
      mapping: [
        { part: 'Shared grammar and built-in objects', concept: 'ECMAScript core language' },
        { part: 'Browser workbench with DOM tools', concept: 'Browser host APIs' },
        { part: 'Server workbench with file and process tools', concept: 'Node.js host APIs and imports' },
        { part: 'Tools both workshops have adopted', concept: 'Shared Web APIs such as URL or fetch' },
      ],
      whereItBreaks: 'A tool being present in one workshop does not prove it exists in another, and a shared API can still have version-specific behavior. Check the actual host.',
    },
    manualTrace: {
      title: 'Classify a capability before calling it JavaScript',
      runtimeNote: 'Predefined runtime investigation; no host API is executed by this lesson.',
      steps: [
        { step: 1, label: 'Find the language primitive', detail: 'Map, Promise, syntax, and core object behavior belong to ECMA-262.', stateSnapshot: 'language = specified by ECMA-262' },
        { step: 2, label: 'Locate the host provider', detail: 'document points to a browser-like host; node:fs points to a Node module import.', stateSnapshot: 'host API ≠ core syntax' },
        { step: 3, label: 'Check shared Web APIs', detail: 'URL and fetch may be available in several hosts, but availability and behavior still depend on version.', stateSnapshot: 'support = runtime-specific' },
        { step: 4, label: 'Carry the boundary forward', detail: 'LES-01-07 examines realms, where each execution world has distinct built-in object identities.', stateSnapshot: 'next = LES-01-07 realms' },
      ],
    },
    whenToUse: [
      'Consult ECMA-262 / MDN JS Reference for core syntax & built-in types.',
      'Consult WHATWG / MDN Web APIs for DOM, fetch, timers, storage, and events.',
      'Consult Node.js docs for fs, http, streams, and process lifecycle.',
    ],
    whenNotToUse: [
      'Do not blame "JavaScript" for browser-only quirks (like CORS or DOM reflow) or Node-only APIs (like fs).',
    ],
    alternatives: [
      { name: 'Runtime-agnostic libraries', tradeoffs: 'Writing pure core business logic without touching document or fs lets you reuse and unit-test code cleanly in both browser and Node.' },
    ],
    commonMistakes: [
      'Calling setTimeout() or fetch() an "ECMAScript feature" (they are host APIs defined by WHATWG, not ECMA-262).',
      'Assuming a Stage 3 or Stage 4 proposal works immediately in every user browser without checking compatibility.',
    ],
    edgeCases: [
      'globalThis (ES2020) gives one standard reference to the global object across window (browser), self (Workers), and global (Node).',
      'Test262 validates core spec conformance; Web Platform Tests (WPT) validates browser APIs.',
    ],
    realWorldUse: 'Server rendering and browser hydration are common architecture patterns: the same core language can run on both sides while filesystem, DOM, and network capabilities remain behind explicit host boundaries. Use the classification exercise in this lesson to audit shared libraries.',
    crossCutting: {
      compatibility: 'ECMAScript editions define language semantics, while runtime documentation and compatibility tables show actual support. A published feature is not automatically available everywhere.',
    },
    linkedQuestionIds: ['QB-01-M02', 'CONCEPT-01-03', 'QB-01-S03'],
    revisionSummary: [
      'ECMA-262 (TC39) specifies core language semantics; WHATWG/W3C specify web platform standards; Node.js supplies host APIs and modules.',
      'Since ES2015, ECMAScript has annual editions; ECMAScript 2026 was approved on 30 June 2026.',
      'Core language semantics and host APIs are related but distinct; check runtime support rather than assuming universality.',
      'Use globalThis and typeof feature checks when code spans runtimes.',
    ],
    sources: ['SRC-ECMA262', 'SRC-ECMA-2026', 'SRC-TC39', 'SRC-WHATWG-HTML', 'SRC-NODE-REL', 'SRC-TEST262', 'SRC-WPT'],
  },
  {
    id: 'LES-01-06',
    chapterId: 'CH01',
    order: 6,
    title: 'Script Loading: Classic vs async vs defer vs type="module" & Preload Scanner',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 8,
    standardsTags: ['WHATWG'],
    prerequisites: ['LES-01-04'],
    openingProblem: {
      scenario: 'A team adds <script src="config.js" async></script> and <script src="app.js" async></script> to <head>. It works on the developer laptop, then fails intermittently on mobile networks with "Cannot read properties of undefined".',
      question: 'Why can the same HTML work locally yet fail unpredictably on a slower network?',
      reveal: 'For classic scripts, async executes when each download finishes, regardless of HTML source order. A warm cache can make config.js arrive first; a slower network can let app.js run first. Use explicit ES module imports or ordered defer tags when execution order matters.',
    },
    whatItIs: 'The HTML <script> element separates downloading from execution. A parser-inserted classic external script without async or defer blocks parsing during fetch and execution. Classic async scripts fetch in parallel and can interrupt parsing to execute when ready, without source-order guarantees. Parser-inserted classic defer scripts fetch in parallel, execute in document order after parsing, and run before DOMContentLoaded. Module scripts are deferred by default, run in strict mode with module scope, and evaluate their static dependency graph before the importing module; defer has no effect on modules.',
    whyItExists: 'Blocking classic scripts preserve behavior expected by older parser-inserted code, including some document.write() patterns. Modern applications instead need a deliberate choice between fast discovery, deterministic ordering, and explicit dependencies. ES module imports make dependencies visible in source instead of relying on download timing or shared globals.',
    internals: 'Browsers may use a speculative preload scanner to discover stylesheets, images, and scripts before the main parser reaches them; the scanner’s threading is an implementation detail. A defer or module script in <head> can begin downloading earlier than a classic script near the end of <body>, but actual performance depends on the document and network. Module scripts require an appropriate JavaScript MIME type and use CORS when fetched cross-origin. Deferred scripts can still wait for style-sheet dependencies, and async execution can still block the main thread.',
    formalDefinition: 'For parser-inserted external classic scripts, async permits parallel fetching and execution when available, defer permits parallel fetching and ordered execution after parsing, and omission of both blocks parsing. Dynamically inserted scripts have different defaults. Module scripts defer by default and evaluate after their static dependencies; async modules wait for the dependency graph before evaluation. DOMContentLoaded waits for deferred classic and default module scripts; it does not await async scripts/modules or images.',
    historicalMotivation: 'Parser-blocking scripts were the original way to execute code in document order. Preload scanning and asynchronous loading later reduced avoidable parser stalls, while modules standardized explicit dependency graphs and strict, module-scoped execution.',
    diagramId: 'script-loading',
    examples: [
      {
        id: 'EX-L01-06-A',
        label: 'Comparing the Four <script> Modes Side-by-Side',
        role: 'reference',
        language: 'html',
        runtimeLabel: 'WHATWG HTML Living Standard',
        verification: 'spec_reasoned_browser',
        code: `<!-- 1. Classic: blocks parse during fetch AND execution -->
<script src="/legacy.js"></script>

<!-- 2. async: parallel fetch, executes immediately on arrival (no order guarantee) -->
<script async src="/analytics.js"></script>

<!-- 3. defer: parallel fetch, executes in document order after parse -->
<script defer src="/vendor.js"></script>
<script defer src="/app.js"></script>

<!-- 4. module: default modern choice (deferred, strict, scoped, dependency graph) -->
<script type="module" src="/src/main.js"></script>`,
        caption: 'Compare these as alternatives, not as four tags to paste into one page. Prefer module imports for dependencies, defer for ordered classic scripts, and async only for independent scripts.',
        annotations: [
          { line: 2, note: 'In <head>, a classic script blocks parsing during fetch and execution; a body query can run before <body> exists.' },
          { line: 5, note: 'Use async only when no other script depends on it and DOM readiness is not required; execution can still block the main thread.' },
          { line: 8, note: 'These parser-inserted defer tags guarantee vendor.js executes before app.js; stylesheet dependencies can affect timing.' },
          { line: 9, note: 'Runs after HTML parsing and before DOMContentLoaded; other deferred scripts or stylesheet dependencies can affect timing.' },
          { line: 12, note: 'Deferred by default, strict and module-scoped; static dependencies finish evaluation before the importing module.' },
        ],
      },
    ],
    analogy: {
      title: 'A delivery convoy with different dispatch rules',
      mapping: [
        { part: 'One truck must wait at the gate', concept: 'Classic script blocks parsing during fetch and execution' },
        { part: 'Trucks leave when each arrives', concept: 'Classic async executes in arrival order' },
        { part: 'A convoy leaves in a fixed sequence', concept: 'Classic defer executes in document order after parsing' },
        { part: 'A route map naming every dependency', concept: 'Module imports and dependency-graph evaluation' },
      ],
      whereItBreaks: 'A convoy analogy cannot model stylesheet waits, connection reuse, or browser-specific preload scanning. Use the HTML timing rules, not the story, for implementation decisions.',
    },
    manualTrace: {
      title: 'Compare two scripts with a dependency',
      runtimeNote: 'Predefined loading investigation; no scripts are fetched or executed by this lesson.',
      steps: [
        { step: 1, label: 'Choose async for both', detail: 'Predict that config.js and app.js can execute in either arrival order.', stateSnapshot: 'async = arrival order' },
        { step: 2, label: 'Warm the cache', detail: 'A fast local config.js may run first, hiding the ordering bug during development.', stateSnapshot: 'cache can conceal races' },
        { step: 3, label: 'Throttle the network', detail: 'If app.js arrives first, it can run before config.js; source order does not protect async scripts.', stateSnapshot: 'race = possible' },
        { step: 4, label: 'Choose defer or modules', detail: 'Defer preserves classic document order; module imports make the dependency explicit and evaluate dependencies first.', stateSnapshot: 'dependency = declared, not guessed' },
        { step: 5, label: 'Check the remaining delays', detail: 'Stylesheets can delay deferred work, and async execution can still block the main thread.', stateSnapshot: 'fetch order ≠ all rendering delays' },
      ],
    },
    whenToUse: [
      'Prefer <script type="module"> when your architecture uses ES modules; placing it in <head> can start fetching early.',
      'Use <script defer> for classic non-module scripts whose document order matters.',
      'Use <script async> only for standalone scripts with no ordering or DOM-readiness dependencies.',
    ],
    whenNotToUse: [
      'Do not use async for scripts where one depends on another’s globals or execution order.',
      'Avoid document.write() in modern loading modes; it can be ignored or blocked and couples code to parsing.',
    ],
    alternatives: [
      { name: 'Dynamic import() on user action', tradeoffs: 'Can reduce initial work by loading optional features later, but adds loading latency the first time a feature is used.' },
      { name: 'Bottom-of-<body> classic script', tradeoffs: 'Can be simple for a tiny static page; discovery may be later than a defer script in <head>, so compare rather than assume.' },
    ],
    commonMistakes: [
      'Adding defer to a <script type="module"> (redundant — modules are deferred by default).',
      'Forgetting that defer has no effect on an inline classic script without src.',
      'Loading local ES modules over file:// (often blocked by browser CORS; serve them over HTTP instead).',
    ],
    edgeCases: [
      'Adding async to a module script overrides default deferral; evaluation waits for its dependency graph but can occur before parsing completes.',
      'Cross-origin module scripts require CORS permission such as Access-Control-Allow-Origin on the remote server.',
      'For classic scripts, async takes precedence over defer when both attributes are present.',
    ],
    realWorldUse: 'A documentation app can use one module entry point and dynamic import() for optional question packs or search indexes. This keeps dependencies explicit while allowing heavier features to load later.',
    crossCutting: {
      performance: 'Avoiding parser-blocking scripts can reduce delayed parsing and main-thread work, but FCP, LCP, and INP depend on the complete page and measurement conditions.',
      security: 'Subresource Integrity with integrity and crossorigin can protect pinned third-party scripts when CORS is configured correctly; it does not make an untrusted script safe by itself.',
      compatibility: 'Module and dynamic-import support varies by browser and build target; check the runtime matrix before choosing a fallback strategy.',
    },
    linkedQuestionIds: ['MCQ-01-01', 'CONCEPT-01-01', 'QB-01-D03', 'QB-01-I03'],
    revisionSummary: [
      'Classic = blocks fetch + run; async = parallel fetch, unordered run; defer = parallel fetch, ordered post-parse run.',
      'Modules are deferred by default, strict and module-scoped; static dependencies evaluate before the importer.',
      'Express dependencies with ES module imports rather than download timing; async can still block execution.',
      'Next investigation: LES-01-07 applies strict mode and realm boundaries to module code.',
    ],
    sources: ['SRC-WHATWG-SCRIPTING', 'SRC-WHATWG-HTML', 'SRC-MDN', 'SRC-WEB-PERF'],
  },
  {
    id: 'LES-01-07',
    chapterId: 'CH01',
    order: 7,
    title: 'Strict Mode, Browser DevTools Orientation & Realms Overview',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 8,
    standardsTags: ['ECMA-262', 'WHATWG'],
    prerequisites: ['LES-01-05'],
    openingProblem: {
      scenario: 'In an old sloppy-mode classic script, someone misspells totalPrice = 100 as totlPrice = 100 without let or const. If no binding is found, JavaScript can create a global property while totalPrice stays stale at 0.',
      question: 'How does strict mode turn some silent mistakes into immediate errors, and what does it not replace?',
      reveal: 'Strict mode ("use strict" in a directive prologue, automatic in ES modules and class bodies) makes an undeclared assignment throw ReferenceError and changes several other legacy behaviors. It does not replace static type checking, tests, or runtime validation of untrusted input.',
    },
    whatItIs: 'Three orientation tools anchor everything ahead. **Strict Mode** is an ES5+ restricted execution variant that turns certain legacy silent failures into explicit errors; ES modules and class bodies enable it automatically. **Browser DevTools** provide DOM inspection, breakpoints, network headers, performance profiles, and storage views for investigating behavior. A **Realm** is a self-contained ECMAScript execution world with its own built-in object identities; documents, iframes, and Web Workers commonly have separate realms, although a realm is not identical to a tab or OS process.',
    whyItExists: 'Strict mode was introduced as an opt-in compatibility path: older scripts can remain valid while new code opts into clearer failure behavior. DevTools makes otherwise invisible runtime behavior observable. Realm awareness prevents misleading prototype checks when values cross iframe or worker boundaries.',
    historicalMotivation: 'Before strict mode, several problematic behaviors were part of sloppy-mode compatibility. ES5 added an opt-in restricted variant, and later modules and classes made strict execution the default in those contexts without requiring every legacy script to change.',
    internals: 'In sloppy mode, if assignment to an undeclared identifier finds no binding in the scope chain, it can create a property on the global object. In strict mode, the same assignment throws ReferenceError. Each realm has distinct built-in prototype identities, so `instanceof` can fail across realms even for a genuine array or Error. `Array.isArray()` provides a realm-aware array check. ES2026 standardized `Error.isError()` as a branded Error check, but its runtime support is limited; use a deliberate fallback where needed.',
    formalDefinition: 'A realm is an ECMAScript execution environment with its own global object and built-in prototypes. Strict mode is a restricted variant of ECMAScript selected by a directive prologue or automatically by modules and class bodies. Realm identity affects prototype-based checks, not whether a value can be serialized.',
    analogy: {
      title: 'Two passports in one building',
      mapping: [
        { part: 'A strict-mode bouncer', concept: 'Strict mode rejects selected legacy behaviors' },
        { part: 'Two passports with different official seals', concept: 'Realms have distinct built-in prototype identities' },
        { part: 'An inspector with network and breakpoint tools', concept: 'DevTools makes runtime behavior observable' },
      ],
      whereItBreaks: 'A realm is not the same thing as a browser tab or process, and a passport analogy does not make Error.isError() universally available. Check the execution environment and runtime support.',
    },
    manualTrace: {
      title: 'Trace a strict error and a cross-realm check',
      runtimeNote: 'Predefined language investigation; the app does not execute the snippet.',
      steps: [
        { step: 1, label: 'Enter strict mode', detail: 'The directive prologue selects strict execution for this classic script.', stateSnapshot: 'mode = strict' },
        { step: 2, label: 'Predict the typo', detail: 'Assigning totlPrice finds no binding and throws ReferenceError instead of creating a global.', stateSnapshot: 'totalPrice = 0; totlPrice = unbound' },
        { step: 3, label: 'Handle and continue', detail: 'The catch block logs ReferenceError; execution can then call whoAmI().', stateSnapshot: 'output = ReferenceError, undefined' },
        { step: 4, label: 'Cross a realm boundary', detail: 'An array from another realm can fail instanceof Array because prototypes differ; Array.isArray() is the appropriate check.', stateSnapshot: 'prototype identity ≠ array identity' },
        { step: 5, label: 'Check Error support', detail: 'Error.isError() is an ES2026 branded check with limited availability; choose and test a fallback for older targets.', stateSnapshot: 'standardized ≠ universally supported' },
      ],
    },
    examples: [
      {
        id: 'EX-L01-07-A',
        label: 'Sloppy vs Strict Mode Error Catching',
        role: 'failure',
        language: 'js',
        runtimeLabel: 'ECMA-262 Strict Mode',
        verification: 'verified_node_v22',
        code: `'use strict';

let totalPrice = 0;
try {
  totlPrice = 100; // Throws ReferenceError in strict mode
} catch (error) {
  console.log(error.name);
}

function whoAmI() {
  return this; // undefined in strict mode
}
console.log(whoAmI());`,
        expectedOutput: 'ReferenceError\nundefined',
        caption: 'Strict mode catches the typo as a catchable ReferenceError; a standalone strict function receives undefined as this.',
        annotations: [
          { line: 1, note: 'Directive prologue enabling strict mode in a classic script (automatic inside ES modules and classes).' },
          { line: 3, note: 'Correctly declared mutable variable totalPrice.' },
          { line: 5, note: 'The typo throws ReferenceError; the catch block logs error.name instead of creating a global.' },
          { line: 10, note: 'Regular function declaration called standalone without an object receiver.' },
          { line: 11, note: 'Strict mode sets default this to undefined — sloppy mode would return globalThis/window.' },
        ],
      },
    ],
    whenToUse: [
      'Use strict mode for application code; ES modules and class bodies enable it automatically.',
      'Use DevTools Network, Sources, and Elements views as a diagnostic loop when behavior surprises you.',
    ],
    whenNotToUse: [
      'Avoid relying on sloppy-mode behavior in new code; strictness is selected by script, function, module, or class context, so inspect concatenated bundles.',
      'For cross-realm arrays use Array.isArray(); for Errors use Error.isError() where supported or a deliberate fallback, while retaining instanceof for appropriate same-realm checks.',
    ],
    alternatives: [
      { name: 'Static linters & TypeScript', tradeoffs: 'Can catch typos and undeclared names before execution, complementing strict mode; TypeScript’s strict option primarily enables static checks and does not replace runtime semantics.' },
    ],
    commonMistakes: [
      'Forgetting that "use strict" must appear in the directive prologue; comments and whitespace may precede it, and another string-literal directive may precede it.',
      'Using console.log only instead of DevTools conditional breakpoints and Call Stack inspection.',
    ],
    edgeCases: [
      'ES modules cannot opt out of strict mode.',
      'Cross-realm plain objects can often be JSON-serialized, while prototype-based instanceof checks can fail; realm identity is different from JSON data shape.',
      'Error.isError() is standardized in ES2026 but has limited runtime availability; check support before using it as the only Error guard.',
    ],
    realWorldUse: 'Many module-based builds produce strict code, but classic scripts and bundler settings vary; inspect the emitted output. DevTools can help investigate CSP headers, CORS failures, service-worker caches, and performance traces without assuming one universal workflow.',
    crossCutting: {
      security: 'Strict mode catches accidental implicit globals and forbids `with` statements, but it is not a security boundary or a substitute for input validation.',
      compatibility: 'Strict mode has been part of ECMAScript since ES5 and is widely supported; check legacy browser and build targets rather than assuming universality.',
    },
    linkedQuestionIds: ['MCQ-01-02', 'CONCEPT-01-02', 'QB-01-M08'],
    revisionSummary: [
      'Strict mode ("use strict", automatic in ESM/classes) makes selected silent mistakes explicit; it does not replace testing or validation.',
      'DevTools exposes DOM, breakpoints, network headers, performance, memory, and storage for investigation.',
      'Realms have distinct built-in prototypes; use realm-aware checks and verify Error.isError() support.',
      'Next investigation: LES-01-05 separates core language semantics from host APIs.',
    ],
    sources: ['SRC-ECMA262', 'SRC-ECMA-2026', 'SRC-MDN', 'SRC-MDN-ERROR-ISERROR', 'SRC-TYPESCRIPT-STRICT'],
  },
];
