import type { ConceptLesson } from '../../types/schema';

export const CH01_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-01-01',
    chapterId: 'CH01',
    order: 1,
    title: 'How the Internet Works: URL, DNS, TCP/TLS & HTTP/HTTPS',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'Illustrative'],
    prerequisites: [],
    openingProblem: {
      scenario: 'You type https://example.com/articles/closures?ref=nav#top into a fresh browser tab and hit Enter. Half a second later, a styled article appears — even though you never typed an IP address or manually asked a remote computer for fonts, images, or JavaScript.',
      question: 'Before the browser downloads a single byte of HTML, what problem must it solve first?',
      reveal: 'Computers route traffic to numeric IP addresses (like 93.184.216.34), not human-readable names like example.com. The browser must first resolve the domain name through DNS, open a reliable encrypted connection (TCP/UDP + TLS for HTTPS), and only then send an HTTP GET request for /articles/closures.',
    },
    whatItIs: 'A web page load is a staged conversation across several standardized protocols. First, the browser parses the URL into distinct parts: scheme (https:), origin host (example.com), optional port (443 by default for HTTPS), path (/articles/closures), query string (?ref=nav), and fragment (#top). Second, DNS translates the host name into one or more IP addresses. Third, TCP (for HTTP/1.1 and HTTP/2) or QUIC over UDP (for HTTP/3) establishes a connection and TLS negotiates encryption and verifies the server certificate. Fourth, HTTP carries a structured request from browser to server and returns a status code, response headers, and body bytes.',
    formalDefinition: 'Per the WHATWG URL Standard and HTTP semantics (RFC 9110), a URL identifies a resource by scheme, authority (host and port), path, and query, while the #fragment stays strictly client-side and is never transmitted in the HTTP request line.',
    whyItExists: 'No single layer could handle everything cleanly. Separating naming (DNS), transport reliability (TCP/QUIC), encryption (TLS), and document semantics (HTTP) lets websites move servers without changing links, encrypt traffic universally without rewriting HTML, and cache responses safely at intermediate CDNs.',
    historicalMotivation: 'Early HTTP/0.9 (1991) had no headers, no status codes, and returned raw HTML only. HTTP/1.1 (1997) added persistent connections and caching headers. HTTP/2 (2015) multiplexed many parallel requests over one TCP connection, and HTTP/3 (2022) moved onto QUIC to eliminate TCP head-of-line blocking on flaky mobile networks.',
    internals: 'DNS lookups check a hierarchy of caches before hitting the public internet: browser cache, OS resolver cache, router cache, recursive resolver (ISP or 1.1.1.1/8.8.8.8), root nameserver, TLD nameserver (.com), and finally the authoritative nameserver holding the domain record. Each cached answer carries a TTL (Time To Live). Once the browser knows the IP, it completes the TLS handshake so headers, cookies, and bodies cannot be eavesdropped or tampered with in transit. Only after TLS succeeds does the browser transmit GET /articles/closures?ref=nav — stripping #top locally so it can scroll to id="top" once rendering completes. The server replies with a status (such as 200 OK), metadata headers (Content-Type, Cache-Control, Content-Security-Policy), and the HTML byte stream.',
    syntax: {
      pattern: 'https://developer.mozilla.org:443/en-US/docs/Web/JavaScript?sort=asc#guides',
      summary: 'A URL splits into five protocol-relevant parts plus one local browser fragment.',
      parametersOrParts: [
        { name: 'https://', detail: 'Scheme — instructs the browser to use encrypted HTTP over TLS.' },
        { name: 'developer.mozilla.org:443', detail: 'Authority (host + port) — combined with scheme, defines the Same-Origin Policy boundary.' },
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
      speech: 'I never ship the #fragment over the wire — your browser holds onto it until the page arrives!',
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
        caption: 'Conceptual HTTP/1.1 exchange showing how headers declare content type, caching, and security before body bytes arrive.',
        annotations: [
          { line: 1, note: 'Request line: HTTP method (GET), path + query (note #top is absent), and protocol version.' },
          { line: 2, note: 'Host header identifies which domain the request targets when one IP hosts many sites.' },
          { line: 3, note: 'Accept tells the server the browser expects an HTML document.' },
          { line: 5, note: 'Status line: 200 OK confirms the request succeeded and body bytes follow.' },
          { line: 6, note: 'Content-Type with charset=utf-8 ensures the parser decodes HTML bytes correctly as UTF-8.' },
          { line: 7, note: 'Cache-Control instructs browsers and CDNs whether to reuse or revalidate this HTML shell.' },
          { line: 8, note: 'CSP restricts where scripts and resources may load from before any JavaScript executes.' },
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
    whenToUse: [
      'Use HTTPS for every website (required for Service Workers, Clipboard, Geolocation, and secure cookies).',
      'Use new URL() and URLSearchParams whenever parsing or constructing URLs in JavaScript.',
    ],
    whenNotToUse: [
      'Never send passwords, tokens, or personal data in URL query strings — URLs leak into browser history, logs, and Referer headers.',
      'Never rely on #hash fragments for server-side routing or server-enforced authorization.',
    ],
    alternatives: [
      { name: 'HTTP/2 & HTTP/3', tradeoffs: 'Use binary framing and multiplexing over one connection rather than HTTP/1.1 text headers, reducing latency for multi-asset pages while keeping identical JS fetch() semantics.' },
      { name: 'Relative URLs (/assets/app.js)', tradeoffs: 'Portable across preview, staging, and production hosts; resolve against the current document origin.' },
    ],
    commonMistakes: [
      'Assuming #fragments are sent to the server (they are not — server routes never see them).',
      'Parsing URLs with .split("?") or regex, which breaks on encoded characters, multiple ? marks, or missing trailing slashes.',
      'Forgetting that HTTP status 404 or 500 still completes the HTTP exchange (and later makes fetch() resolve rather than reject).',
    ],
    edgeCases: [
      'Non-ASCII internationalized domain names are converted to Punycode (xn--...) during DNS resolution.',
      'Default ports (:80 for http, :443 for https) are omitted from url.origin.',
      'Malformed relative URLs require a second base argument: new URL("/docs", "https://example.com").',
    ],
    realWorldUse: 'Every page load on YouTube, Amazon, or Google starts with this exact sequence: DNS lookup → connection + TLS handshake → HTTP request → HTML response containing links to CSS, fonts, and JS.',
    debugging: {
      symptom: 'Browser shows ERR_NAME_NOT_RESOLVED or hangs waiting on TLS.',
      rootCause: 'DNS record is missing/expired/blocked offline, or the server lacks a valid TLS certificate matching the host name.',
      fix: 'Open DevTools → Network → Timing tab to isolate DNS Lookup, Initial Connection, SSL, and Waiting (TTFB) phases separately.',
      prevention: 'Verify DNS TTL propagation, automate TLS certificate renewal, and test cold-cache requests on throttled profiles.',
    },
    crossCutting: {
      performance: 'Every new third-party origin incurs extra DNS + TCP + TLS round trips. Self-hosting fonts and assets on the same origin eliminates them.',
      security: 'HTTPS protects confidentiality and integrity on the wire; HSTS prevents accidental plain-HTTP downgrade attacks.',
      accessibility: 'Clean semantic URLs and working #fragment anchors let keyboard and screen-reader users bookmark and jump straight to headings.',
      compatibility: 'URL and URLSearchParams are universal across all modern browsers and Node.js.',
    },
    linkedQuestionIds: ['QB-01-M01', 'CONCEPT-01-01', 'QB-01-S01'],
    revisionSummary: [
      'URL → DNS (name → IP) → TCP/QUIC + TLS (encrypted pipe) → HTTP request/response.',
      'Fragments (#top) stay strictly in the browser and never travel to the server.',
      'Origin = scheme + host + port; parse URLs with new URL(), never regex.',
    ],
    sources: ['SRC-WHATWG-HTML', 'SRC-MDN', 'SRC-WEBDEV'],
  },
  {
    id: 'LES-01-02',
    chapterId: 'CH01',
    order: 2,
    title: 'Browser Architecture, Processes & Rendering Isolation',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 4,
    standardsTags: ['WHATWG', 'Illustrative'],
    prerequisites: ['LES-01-01'],
    openingProblem: {
      scenario: 'One browser tab runs an infinite loop that freezes its button clicks completely — yet you can still switch to another tab, type in the address bar, and close the frozen tab without losing your work.',
      question: 'Why did one buggy script not freeze the entire browser application?',
      reveal: 'Modern browsers use a multi-process architecture. The browser UI, network stack, GPU, and individual website origins typically run in separate OS processes, so a blocked JavaScript main thread inside one renderer process cannot halt the browser frame or other isolated sites.',
    },
    whatItIs: 'A modern browser is not a single giant program running one loop. It coordinates specialized processes: a Browser Process managing tabs, history, permissions, and the address bar; a Network Process handling DNS, TLS, cookies, and HTTP caching; a GPU Process compositing pixels to the screen; and sandboxed Renderer Processes (usually one per site origin under Site Isolation) that parse HTML/CSS and execute JavaScript.',
    whyItExists: 'Early single-process browsers suffered two fatal flaws: any crashed or frozen tab killed every open window, and a memory bug in one malicious tab could read passwords belonging to another tab. Process isolation turns crashes into single-tab errors and creates a strong OS-level security boundary between origins.',
    internals: 'Inside a Renderer Process lives the Main Thread, which runs HTML parsing, CSS style calculation, layout, paint recording, event handling, and your JavaScript code sequentially. Because JavaScript shares that single Main Thread with UI updates, any synchronous task taking more than ~50ms delays clicks, scrolling responses, and animations. Separate helper threads inside or alongside the renderer include the compositor thread (for smooth scrolling and CSS transform/opacity animations), raster worker threads, and Web Worker threads created explicitly by your app.',
    analogy: {
      title: 'A Multi-Building University Campus',
      mapping: [
        { part: 'Campus admin building', concept: 'Browser Process (tabs, URL bar, permissions)' },
        { part: 'Mail & delivery hub', concept: 'Network Process (HTTP, caches, TLS)' },
        { part: 'Secure locked classrooms', concept: 'Sandboxed Renderer Processes (one origin per process)' },
        { part: 'Single chalkboard inside a room', concept: 'Main Thread executing JS and rendering sequentially' },
      ],
      whereItBreaks: 'Two iframes from the same origin (or tabs opened via window.open) can share the same renderer process, and mobile OSes aggressively evict background renderer processes when RAM runs low — unlike permanent campus rooms.',
    },
    doodle: {
      speaker: 'browsera',
      mood: 'busy',
      speech: 'Each site gets its own sandboxed room so one runaway loop never locks out your whole browser.',
      caption: 'Browsera keeps tabs, networking, GPU painting, and JavaScript safely separated.',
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
          { line: 4, note: 'Clicks, keyboard input, and CSS layout wait in queues — they cannot interrupt running JS.' },
          { line: 6, note: 'Only after this script yields does the browser drain pending events and paint.' },
        ],
      },
    ],
    whenToUse: [
      'Use this mental model whenever diagnosing frozen tabs, high Interaction to Next Paint (INP), or deciding when to move heavy CPU math into a Web Worker.',
    ],
    whenNotToUse: [
      'Do not assume every tab strictly gets its own process on every device; low-memory phones and same-site tabs may share processes (implementation detail, not a JS spec guarantee).',
    ],
    alternatives: [
      { name: 'Web Workers', tradeoffs: 'Run heavy computation on a separate OS thread so the Main Thread stays responsive, at the cost of zero direct DOM access and postMessage serialization.' },
    ],
    commonMistakes: [
      'Believing async/await moves JavaScript execution onto a background CPU thread (it does not — Promises still execute on the Main Thread).',
      'Assuming a script can freely read memory belonging to a cross-origin iframe.',
    ],
    edgeCases: [
      'In Chromium, Chrome Task Manager shows live Renderer, GPU, and Utility processes per site.',
      'Backgrounded tabs are heavily timer-throttled by browsers to save battery.',
    ],
    realWorldUse: 'Video editors, spreadsheets, and map apps keep drag/pan smooth by running calculations in Web Workers while reserving the Main Thread strictly for thin UI updates.',
    crossCutting: {
      performance: 'Tasks longer than 50ms are flagged as Long Tasks in DevTools Performance panels because they push INP past responsive thresholds.',
      security: 'Site Isolation helps mitigate speculative-execution attacks (like Spectre) by keeping cross-origin data in separate address spaces.',
    },
    linkedQuestionIds: ['MCQ-01-01', 'CONCEPT-01-02', 'QB-01-I01'],
    revisionSummary: [
      'Modern browsers separate Browser, Network, GPU, and sandboxed Renderer processes.',
      'JavaScript runs on the Renderer Main Thread alongside layout, paint, and input handling.',
      'Site Isolation is a browser security architecture, not a language feature of ECMA-262.',
    ],
    sources: ['SRC-WHATWG-HTML', 'SRC-WEBDEV'],
  },
  {
    id: 'LES-01-03',
    chapterId: 'CH01',
    order: 3,
    title: 'HTML, CSS & JavaScript Roles + Progressive Enhancement',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-01-02'],
    openingProblem: {
      scenario: 'A developer builds a clickable navigation menu using <div onclick="openMenu()"> instead of <button>. It looks fine with a mouse, until a keyboard user presses Tab and cannot reach it — and a flaky subway connection drops the JS bundle, leaving the menu completely dead.',
      question: 'Which responsibilities belong to HTML and CSS before writing a single line of JavaScript?',
      reveal: 'HTML gives meaning, structure, keyboard focus, form submission, and screen-reader roles. CSS controls layout, spacing, themes, and lightweight visual transitions. JavaScript should enhance working HTML with dynamic state, validation previews, and rich client interactions — not recreate basic browser buttons from scratch.',
    },
    whatItIs: 'Every web interface rests on three cleanly separated technologies: HTML defines semantic document structure (<main>, <nav>, <button>, <form>, <label>, <a href>), CSS defines presentation and responsive visual state (:hover, :focus-visible, prefers-color-scheme, transitions), and JavaScript adds interactive behavior, client state, and asynchronous network coordination. Progressive enhancement means authoring the HTML baseline so core reading, links, and forms function even before JavaScript downloads or if JS fails.',
    whyItExists: 'HTML and CSS parsers are fault-tolerant and lightweight: if an unrecognized CSS property fails, browsers skip just that line and keep rendering. JavaScript is all-or-nothing inside a call stack — a single uncaught error aborts that execution turn. Keeping critical paths inside semantic HTML makes sites faster, more accessible, SEO-friendly, and resilient to network errors.',
    internals: 'Browsers build two parallel models from HTML: the DOM (Document Object Model) for scripts and the Accessibility Tree (role, name, state, focus order) for screen readers. Using a native <button type="button"> automatically registers role="button", Tab focusability, Enter/Space activation, and disabled semantics in both trees — whereas a <div> registers none of them unless you manually re-implement them in JS.',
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
      whereItBreaks: 'A purely offline spreadsheet, collaborative drawing canvas, or real-time video call cannot deliver its core editing workflow without JavaScript — progressive enhancement guarantees graceful error messaging and login/fallback pages, not 100% parity without JS.',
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
        caption: 'Native interactive elements ship accessibility, keyboard handling, and form semantics for free — and avoid inline onclick handlers that violate strict CSP.',
        annotations: [
          { line: 2, note: 'A <div> has no interactive role, is skipped by Tab, and inline onclick fails script-src \'self\' CSP.' },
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
        caption: 'Before writing toggle JavaScript, verify whether HTML (<details>, <dialog>, <datalist>) or CSS (:has()) already solves the interaction.',
        annotations: [
          { line: 1, note: '<details> creates a native disclosure widget with open/closed state managed by the browser.' },
          { line: 2, note: '<summary> becomes the keyboard-focusable toggle button automatically.' },
          { line: 3, note: 'Content stays hidden from layout/focus until toggled open — zero event listeners needed.' },
        ],
      },
    ],
    whenToUse: [
      'Use semantic HTML for all links (<a href>), actions (<button>), forms, headings, and disclosures (<details>).',
      'Use CSS for layout, theming, focus rings, and simple hover/open transitions.',
      'Use JavaScript for state transitions, live filtering, async fetching, validation previews, and rich interactions.',
    ],
    whenNotToUse: [
      'Do not attach click handlers to <div> or <span> when a <button> or <a> expresses the real meaning.',
      'Do not ship JavaScript to animate or toggle something <details> or CSS transitions already handle.',
    ],
    alternatives: [
      { name: 'Server-rendered HTML forms', tradeoffs: 'Zero client bundle and maximal resilience; incurs a full network round trip per interaction.' },
      { name: 'Enhanced SPA (Trace itself)', tradeoffs: 'Instant transitions and offline support, paired with static prerendered HTML shells so deep links and <noscript> degrade gracefully.' },
    ],
    commonMistakes: [
      'Using <a href="#"> for an action button (breaks semantics and jumps scroll to top).',
      'Omitting type="button" inside a <form>, causing unintended form submission on click.',
      'Removing outline: none on focus rings without providing a high-contrast :focus-visible replacement.',
    ],
    edgeCases: [
      'Right-click → "Open in new tab" works only on real <a href="..."> links, never on JS click-navigated <div>s.',
      'Trace itself displays a <noscript> message explaining why interactive modules need JS while keeping static HTML metadata intact.',
    ],
    realWorldUse: 'Wikipedia articles, GOV.UK service forms, and GitHub issue links remain readable and navigable during slow JS downloads because core workflows rest on HTML.',
    crossCutting: {
      accessibility: 'Semantic HTML gives ~80% of baseline WCAG compliance automatically without fragile manual ARIA patching.',
      performance: 'HTML/CSS bytes parse faster and consume less mobile CPU/battery than equivalent JS render logic.',
      security: 'Replacing inline onclick="..." with external JS addEventListener() lets you enforce strict CSP with zero unsafe-inline.',
    },
    linkedQuestionIds: ['MCQ-01-02', 'CONCEPT-01-03', 'QB-01-M02', 'QB-01-S02'],
    revisionSummary: [
      'HTML = structure/semantics/a11y baseline; CSS = presentation; JS = behavior/state.',
      'Check native HTML (<button>, <a>, <details>, <dialog>, <form>) before reaching for JavaScript.',
      'Progressive enhancement protects users on slow networks, assistive tech, and JS failures.',
    ],
    sources: ['SRC-WHATWG-HTML', 'SRC-W3C', 'SRC-MDN'],
  },
  {
    id: 'LES-01-04',
    chapterId: 'CH01',
    order: 4,
    title: 'The Critical Rendering Path (DOM, CSSOM, Render Tree, Layout, Paint, Composite)',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-01-02'],
    openingProblem: {
      scenario: 'Your HTML is only 4 kB, yet mobile users stare at a blank white screen for 2.2 seconds. DevTools reveals a large render-blocking stylesheet and an inline <script> waiting right behind it.',
      question: 'Why does CSS slow down JavaScript execution even though CSS does not contain JS code?',
      reveal: 'Because JavaScript can query computed styles (like getComputedStyle(el).color or el.offsetHeight), browsers pause executing classic scripts until previously discovered stylesheets finish downloading and building the CSSOM.',
    },
    whatItIs: 'The Critical Rendering Path (CRP) is the sequence of steps a browser follows to convert received HTML, CSS, and JavaScript bytes into painted pixels on screen: Bytes → Characters → Tokens → Nodes → DOM tree (and in parallel CSS → CSSOM tree) → Render Tree (only visible nodes) → Layout (exact box sizes & positions) → Paint (drawing pixels into layers) → Composite (GPU combining layers onto the screen).',
    whyItExists: 'Understanding the CRP turns slow page loads from guesswork into concrete engineering. You learn why render-blocking resources delay First Contentful Paint (FCP), why display: none disappears from the Render Tree, and why animating transform/opacity stays silky smooth compared to animating width or top.',
    internals: 'HTML parsing builds the DOM incrementally — you can watch nodes appear as bytes stream in. CSS cannot safely render half-parsed rules without causing jarring flashes of unstyled content (FOUC), so CSS is render-blocking until the CSSOM finishes. Combining DOM + CSSOM yields the Render Tree, omitting non-visible elements (<head>, <script>, display: none) while keeping visibility: hidden (which still reserves layout space). Layout calculates exact pixel geometry relative to the viewport. Paint converts boxes, text, borders, and shadows into display lists on layers. Finally, the GPU compositor stacks those layers (honoring z-index, opacity, and transform) for display.',
    analogy: {
      title: 'Blueprints, Paint Spec & Staging a Theater Scene',
      mapping: [
        { part: 'Script & prop list', concept: 'DOM (every node and text element)' },
        { part: 'Lighting & costume spec', concept: 'CSSOM (computed visual rules)' },
        { part: 'On-stage actors only', concept: 'Render Tree (excludes display: none)' },
        { part: 'Measuring floor marks', concept: 'Layout / Reflow' },
        { part: 'Painting backdrops', concept: 'Paint' },
        { part: 'Sliding painted flats on tracks', concept: 'GPU Compositing (transform / opacity)' },
      ],
      whereItBreaks: 'Browsers run the pipeline repeatedly on user interaction, not just once at load — and incremental optimizations skip Layout and Paint whenever only compositor properties change.',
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
        caption: 'All three nodes exist in the DOM; only the last two enter the Render Tree and occupy Layout geometry.',
        annotations: [
          { line: 1, note: 'Present in DOM, excluded completely from Render Tree and Accessibility Tree (zero space reserved).' },
          { line: 2, note: 'Present in DOM AND Render Tree — reserves full blank box during Layout, skipped during Paint.' },
          { line: 3, note: 'Present in DOM, Render Tree, Layout, Paint, and Compositing.' },
        ],
      },
    ],
    whenToUse: [
      'Trace the CRP whenever optimizing LCP/FCP, choosing CSS properties to animate, or deciding which stylesheets to keep lean.',
    ],
    whenNotToUse: [
      'Do not prematurely inline huge stylesheets into HTML — that breaks cross-page browser caching.',
    ],
    alternatives: [
      { name: 'CSS transform / opacity', tradeoffs: 'Runs straight on the compositor without re-running Layout or Paint, keeping animations near 60fps even under light main-thread load.' },
    ],
    commonMistakes: [
      'Thinking display: none removes an element from the DOM (it stays in the DOM and can still be queried by JS).',
      'Putting <script> directly after a slow <link rel="stylesheet"> without defer, forcing script execution to wait on CSSOM.',
    ],
    edgeCases: [
      'CSS with media="(min-width: 1200px)" or media="print" still downloads but does NOT block rendering when the media query does not match.',
      'Reading layout geometry (offsetHeight) right after changing styles forces a synchronous mid-frame Layout ("layout thrashing").',
    ],
    realWorldUse: 'News sites and storefronts prioritize above-the-fold CSS and defer non-critical scripts so headlines paint immediately before interactive widgets hydrate.',
    crossCutting: {
      performance: 'Minimize render-blocking CSS byte size and keep DOM depth reasonable (<1,500 nodes where possible) to lower Layout cost.',
      accessibility: 'display: none removes content from screen readers too; use a visually-hidden (.sr-only) clip class when text must stay announced.',
    },
    linkedQuestionIds: ['QB-01-M03', 'QB-01-P01', 'CONCEPT-01-04'],
    revisionSummary: [
      'CRP: DOM + CSSOM → Render Tree → Layout → Paint → Composite.',
      'CSS blocks rendering (and delays classic scripts waiting on styles).',
      'display: none omits Render Tree nodes; visibility: hidden reserves layout space.',
    ],
    sources: ['SRC-WEBDEV', 'SRC-WHATWG-HTML', 'SRC-MDN'],
  },
  {
    id: 'LES-01-05',
    chapterId: 'CH01',
    order: 5,
    title: 'JavaScript History, ECMAScript vs Host APIs & Standards Bodies',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 4,
    standardsTags: ['ECMA-262', 'WHATWG', 'W3C', 'Node.js'],
    prerequisites: ['LES-01-03'],
    openingProblem: {
      scenario: 'A beginner runs document.querySelector("h1") inside Node.js and hits ReferenceError: document is not defined. The next day, they run fs.readFile() in the browser console and hit ReferenceError: fs is not defined.',
      question: 'If both runtimes execute "JavaScript", why do document and fs only exist in one of them?',
      reveal: 'Because neither document nor fs belongs to JavaScript itself! ECMA-262 defines the core language (variables, functions, objects, Promises, Map/Set). The surrounding host runtime injects environment-specific APIs: browsers inject DOM/localStorage/Clipboard, while Node.js injects filesystem/OS/process APIs.',
    },
    whatItIs: 'JavaScript began at Netscape in 1995 and was standardized under the name ECMAScript (ECMA-262) so competing browsers could agree on exact language behavior. Today, TC39 (Ecma Technical Committee 39) maintains ECMA-262 with annual editions (ES2015 through ES2026 ratified June 30, 2026). Separately, WHATWG maintains browser living standards (HTML, DOM, Fetch, URL), W3C publishes web standards including WAI-ARIA accessibility and CSP, and server runtimes (Node.js, Deno, Bun) implement Web-aligned APIs plus OS-level modules.',
    whyItExists: 'Keeping the core language separate from browser APIs makes JavaScript portable. The same closures, Promises, arrays, and classes work identically in Chrome, Firefox, Safari, Node.js servers, edge workers, and build tools — while each host exposes only the capabilities appropriate for its security boundary.',
    historicalMotivation: 'ES3 (1999) served the web for a decade until ES5 (2009) introduced strict mode and JSON. ES2015 (ES6) was a landmark overhaul (let/const, classes, arrow functions, Promises, modules). Since 2015, TC39 ships smaller, predictable yearly editions so specifications never stall again.',
    internals: 'Every JavaScript engine (V8 in Chrome/Node, SpiderMonkey in Firefox, JavaScriptCore in Safari) implements ECMA-262 and verifies conformance against Test262 — the official cross-engine test suite. The host embeds that engine and registers extra globals onto globalThis (for instance, window, document, and navigator in browsers; process and Buffer in Node.js). Shared modern APIs such as fetch, URL, AbortController, TextEncoder, and structuredClone are standardized by WHATWG and intentionally implemented in both browsers and Node.js.',
    examples: [
      {
        id: 'EX-L01-05-A',
        label: 'Checking Portable vs Host-Specific Globals',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Browser & Node v22',
        verification: 'spec_reasoned_browser',
        code: `// Core ECMAScript (works everywhere: browser, Node, Deno, Bun)
console.log(typeof Map, typeof Promise, typeof globalThis);

// Host-specific APIs: always feature-detect when sharing code across runtimes
const hasDOM = typeof document !== 'undefined';
const isNode = typeof process !== 'undefined' && Boolean(process.versions?.node);
console.log({ hasDOM, isNode });`,
        expectedOutput: 'Browser: function function object | { hasDOM: true, isNode: false }',
        caption: 'Separate portable ECMA-262 primitives from host globals so libraries and mental models transfer cleanly between browser and server.',
        annotations: [
          { line: 2, note: 'Map, Promise, and globalThis are guaranteed by ECMA-262 in every compliant JS environment.' },
          { line: 5, note: 'typeof document safely evaluates to "undefined" in Node.js without throwing ReferenceError.' },
          { line: 6, note: 'Checks process.versions.node carefully so browser polyfills named process do not fool the check.' },
        ],
      },
    ],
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
    realWorldUse: 'Full-stack frameworks (Next.js, SvelteKit, Astro) run the same JavaScript language in Node.js for rendering and in browsers for interactivity — forcing engineers to draw crisp boundaries between server APIs and browser APIs.',
    crossCutting: {
      compatibility: 'TC39 yearly editions define language stability; Can I Use and MDN Baseline track real browser rollout.',
    },
    linkedQuestionIds: ['QB-01-M04', 'CONCEPT-01-05', 'QB-01-I02'],
    revisionSummary: [
      'ECMA-262 (TC39) = core language; WHATWG/W3C = browser APIs; Node.js = server APIs.',
      'Since ES2015, ECMAScript releases annually (ES2026 ratified June 30, 2026).',
      'Use globalThis and typeof feature checks when code spans runtimes.',
    ],
    sources: ['SRC-ECMA262', 'SRC-TC39', 'SRC-WHATWG-HTML', 'SRC-NODE-REL', 'SRC-TEST262'],
  },
  {
    id: 'LES-01-06',
    chapterId: 'CH01',
    order: 6,
    title: 'Script Loading: Classic vs async vs defer vs type="module" & Preload Scanner',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG'],
    prerequisites: ['LES-01-04'],
    openingProblem: {
      scenario: 'A team adds two independent-looking tags in <head>: <script src="config.js" async></script> and <script src="app.js" async></script>. It works on the developer laptop, then breaks randomly for 15% of mobile users with "Cannot read properties of undefined".',
      question: 'Why does it work locally yet fail unpredictably on mobile networks?',
      reveal: 'async scripts run the instant their download finishes — regardless of HTML source order. When cached locally, config.js wins; on a flaky mobile network, smaller app.js sometimes arrives first and runs before config.js exists.',
    },
    whatItIs: 'The HTML <script> tag offers four loading modes that govern two separate choices: whether downloading blocks HTML parsing, and when/in what order the script executes. Classic <script> blocks parsing during both fetch and execution. <script async> fetches in parallel, pauses parsing to run immediately upon arrival, and drops order guarantees. <script defer> fetches in parallel and executes in exact document order after parsing completes (before DOMContentLoaded). <script type="module"> is implicitly deferred, runs in strict mode, isolates top-level variables to the module scope, and resolves import dependencies in graph order.',
    whyItExists: 'Classic blocking scripts exist solely for backward compatibility with 1990s scripts that called document.write() inline. Modern sites need fast initial painting without breaking script dependency order or leaking globals into window.',
    internals: 'Modern browsers also run a speculative HTML Preload Scanner on a helper thread. Even while the main parser is blocked, the preload scanner peeks ahead to discover stylesheets, images, and scripts so downloads start immediately. Placing <script defer> or <script type="module"> in <head> gives the scanner maximum lead time — outperforming the older habit of burying classic scripts at the bottom of <body>. Note that module scripts also require valid JavaScript MIME types and CORS headers when fetched cross-origin.',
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
        caption: 'Use type="module" for application code, defer for classic ordered scripts, and async only for fully self-contained scripts like analytics.',
        annotations: [
          { line: 2, note: 'Avoid in <head>: stalls HTML rendering and sees an incomplete DOM if querying <body>.' },
          { line: 5, note: 'Safe ONLY when zero other scripts depend on it and it does not depend on DOM readiness.' },
          { line: 8, note: 'Downloads alongside vendor.js/app.js; browser guarantees vendor.js executes before app.js.' },
          { line: 9, note: 'Runs after full HTML parse, right before the DOMContentLoaded event fires.' },
          { line: 12, note: 'Automatically deferred, strict mode, module-scoped (no global pollution), supports import/export.' },
        ],
      },
    ],
    whenToUse: [
      'Default to <script type="module"> in <head> for first-party apps (Vite, Trace, modern SPAs).',
      'Use <script defer> when integrating classic non-module scripts whose order matters.',
      'Use <script async> exclusively for standalone telemetry/widgets with zero ordering dependencies.',
    ],
    whenNotToUse: [
      'Do not use async for any pair of scripts where Script B depends on Script A.',
      'Do not call document.write() — browsers ignore/block it in async/defer/module scripts and on slow 2G connections.',
    ],
    alternatives: [
      { name: 'Dynamic import() on user action', tradeoffs: 'Delays downloading heavy features (like Trace question packs or search indexes) until actually needed, slashing mobile startup cost.' },
      { name: 'Bottom-of-<body> classic script', tradeoffs: 'Works for tiny static pages, though the parser discovers it later than <script defer> in <head>.' },
    ],
    commonMistakes: [
      'Adding defer to a <script type="module"> (redundant — modules are deferred by default).',
      'Forgetting that inline <script defer> without a src attribute ignores defer entirely.',
      'Loading local ES modules over file:// (blocked by browser CORS; serve over localhost instead).',
    ],
    edgeCases: [
      'Adding async to <script type="module"> overrides default deferral and executes the module as soon as its dependency graph finishes fetching.',
      'Cross-origin module scripts require Access-Control-Allow-Origin headers on the remote server.',
    ],
    realWorldUse: 'Trace loads dist/assets/index-*.js with <script type="module"> in <head> and lazy-loads chapter question packs (pack1/pack2/pack3) and textbook chapters only when navigated.',
    crossCutting: {
      performance: 'Eliminating parser-blocking head scripts directly improves FCP and LCP on mobile CPUs.',
      security: 'Add integrity="sha384-..." and crossorigin="anonymous" (SRI) when loading pinned third-party CDN scripts.',
    },
    linkedQuestionIds: ['QB-01-M05', 'QB-01-P02', 'DEBUG-01-01', 'QB-01-D01'],
    revisionSummary: [
      'Classic = blocks fetch + run; async = parallel fetch, unordered run; defer = parallel fetch, ordered post-parse run.',
      'type="module" = implicitly deferred + strict mode + isolated scope + CORS required cross-origin.',
      'Express dependencies via ES module imports, never async download luck.',
    ],
    sources: ['SRC-WHATWG-HTML', 'SRC-MDN', 'SRC-WEBDEV'],
  },
  {
    id: 'LES-01-07',
    chapterId: 'CH01',
    order: 7,
    title: 'Strict Mode, Browser DevTools Orientation & Realms Overview',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 4,
    standardsTags: ['ECMA-262', 'WHATWG'],
    prerequisites: ['LES-01-05'],
    openingProblem: {
      scenario: 'In an old classic script, someone misspells totalPrice = 100 as totlPrice = 100 without let or const. No error appears — JavaScript quietly invents a brand-new global variable and leaves totalPrice stale at 0.',
      question: 'How does modern JavaScript turn silent mistakes like accidental globals into immediate, catchable errors?',
      reveal: 'Strict mode ("use strict", enabled automatically inside every ES module and class body) forbids accidental undeclared globals, throws on writes to read-only properties, sets default plain-function `this` to undefined instead of globalThis, and disallows duplicate parameter names.',
    },
    whatItIs: 'Three orientation tools anchor everything ahead. First, **Strict Mode** is a restricted ES5+ execution variant turning legacy silent failures into loud errors; you get it automatically in ES modules and classes. Second, **Browser DevTools** (Elements, Console, Sources, Network, Performance, Memory, Application, Lighthouse) let you inspect real DOM trees, pause execution on breakpoints, inspect HTTP headers, and profile frames without guessing. Third, a **Realm** is a self-contained ECMAScript execution world — each browser tab, `<iframe>`, or Web Worker owns its own realm with separate built-in prototypes (`Array`, `Error`, `Object`).',
    whyItExists: 'Strict mode fixed early design hazards without breaking millions of older web pages. DevTools turns invisible runtime behavior (headers, call stacks, layout shifts, caches) observable. Understanding realms early prevents baffling bugs later when `iframeArray instanceof Array` unexpectedly evaluates to `false`.',
    internals: 'In sloppy (non-strict) classic scripts, assigning to an undeclared identifier walks the scope chain, misses, and silently creates a property on `globalThis`. In strict mode, the same assignment throws `ReferenceError`. Inside an iframe, the parent realm and child realm both contain their own `Array.prototype` object identities, so `instanceof` compares pointers across mismatched prototypes — which is why `Array.isArray(x)` and ES2026 `Error.isError(x)` inspect internal object slots instead of prototype pointers.',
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
totlPrice = 100; // Throws ReferenceError immediately!

function whoAmI() {
  return this; // undefined in strict mode (never leaks window/globalThis)
}`,
        expectedOutput: 'ReferenceError: totlPrice is not defined',
        caption: 'Strict mode catches typos immediately and stops detached functions from accidentally reading or mutating globalThis.',
        annotations: [
          { line: 1, note: 'Directive prologue enabling strict mode in a classic script (automatic inside ES modules and classes).' },
          { line: 3, note: 'Correctly declared mutable variable totalPrice.' },
          { line: 4, note: 'Typo throws ReferenceError in strict mode instead of silently creating globalThis.totlPrice.' },
          { line: 6, note: 'Regular function declaration called standalone without an object receiver.' },
          { line: 7, note: 'Strict mode sets default this to undefined — sloppy mode would return globalThis/window.' },
        ],
      },
    ],
    whenToUse: [
      'Always run application code in strict mode (automatic with ES modules and TypeScript).',
      'Use DevTools Network + Sources + Elements tabs as your primary diagnostic loop whenever behavior surprises you.',
    ],
    whenNotToUse: [
      'Never rely on sloppy mode behavior in new code; avoid mixing strict and non-strict concatenated bundles.',
      'Never use instanceof Array or instanceof Error on data arriving from iframes or cross-realm tests (prefer Array.isArray / Error.isError).',
    ],
    alternatives: [
      { name: 'Static linters & TypeScript', tradeoffs: 'Catch typos and undeclared names before code even runs in the browser, complementing strict mode.' },
    ],
    commonMistakes: [
      'Forgetting that "use strict" must be the very first statement in a script or function body (comments/whitespace allowed before it; code is not).',
      'Using console.log only instead of DevTools conditional breakpoints and Call Stack inspection.',
    ],
    edgeCases: [
      'ES modules cannot opt out of strict mode.',
      'Cross-realm plain objects work fine with JSON serialization, while `instanceof` fails across realms (covered deeply in LES-17-03).',
    ],
    realWorldUse: 'Every modern production bundle runs in strict mode, and engineers routinely inspect CSP headers, CORS failures, SW caches, and Core Web Vitals directly inside DevTools.',
    crossCutting: {
      security: 'Strict mode prevents accidental global tampering and forbids `with` statements, making code safer and easier for engines to analyze.',
      compatibility: 'Strict mode has been supported universally since ES5 (every modern browser and Node.js version).',
    },
    linkedQuestionIds: ['QB-01-M06', 'QB-01-C01', 'QB-01-I03'],
    revisionSummary: [
      'Strict mode ("use strict", automatic in ESM/classes) converts silent bugs into loud errors.',
      'DevTools tabs expose DOM, Console, Breakpoints, Network headers, Performance, Memory, and Storage.',
      'Each tab/iframe/Worker is its own Realm with distinct built-in prototypes.',
    ],
    sources: ['SRC-ECMA262', 'SRC-MDN', 'SRC-JSINFO'],
  },
];
