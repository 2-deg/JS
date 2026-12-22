import type { ConceptDiagramSpec } from '../types/schema';

export const CURIOSITY_DIAGRAMS: ConceptDiagramSpec[] = [
  {
    id: 'DIAG-CURIOSITY-PHONE-TO-PIXELS',
    chapterId: 'CH01',
    title: 'From a Phone Tap to Visible Pixels',
    layout: 'sequence',
    objective: 'Follow one user intention through URL parsing, naming, transport security, HTTP, parsing, and rendering.',
    nodes: [
      { id: 'phone', label: 'Phone / User', tone: 'core' },
      { id: 'browser', label: 'Browser UI', tone: 'browser' },
      { id: 'network', label: 'DNS + TLS', tone: 'warn' },
      { id: 'server', label: 'Web Server', tone: 'teal' },
      { id: 'renderer', label: 'Renderer / Pixels', tone: 'core' },
    ],
    edges: [
      { from: 'phone', to: 'browser', label: 'Tap a link' },
      { from: 'browser', to: 'network', label: 'Parse URL; resolve if needed' },
      { from: 'network', to: 'server', label: 'Secure connection + GET' },
      { from: 'server', to: 'browser', label: 'Status, headers, HTML stream' },
      { from: 'browser', to: 'renderer', label: 'DOM + CSSOM + scripts' },
      { from: 'renderer', to: 'phone', label: 'Layout, paint, composite' },
    ],
    textFallback: 'A tap starts URL parsing and possible DNS/TLS work. The server returns HTTP bytes; the renderer builds DOM and styles, then layout, paint, and compositing produce visible pixels.',
    mermaidSource: `sequenceDiagram
      participant P as Phone / User
      participant B as Browser UI
      participant N as DNS + TLS
      participant S as Web Server
      participant R as Renderer / Pixels
      P->>B: Tap a link
      B->>N: Parse URL; resolve if needed
      N->>S: Secure connection + GET
      S-->>B: Status, headers, HTML stream
      B->>R: DOM + CSSOM + scripts
      R-->>P: Layout, paint, composite`,
  },
  {
    id: 'DIAG-CURIOSITY-CACHE-FORK',
    chapterId: 'CH01',
    title: 'The Cache Fork in a Page Load',
    layout: 'flow',
    objective: 'Compare the work that can disappear when DNS, connections, or resources are already cached.',
    nodes: [
      { id: 'url', label: 'Same URL', sub: 'Different visit history', tone: 'core' },
      { id: 'cache', label: 'Cached answer?', sub: 'DNS, connection, resource', tone: 'browser' },
      { id: 'warm', label: 'Warm path', sub: 'Reuse what is valid', tone: 'teal' },
      { id: 'cold', label: 'Cold path', sub: 'Resolve, connect, fetch', tone: 'warn' },
      { id: 'html', label: 'Document arrives', sub: 'Then discover more resources', tone: 'core' },
    ],
    edges: [
      { from: 'url', to: 'cache', label: 'Inspect' },
      { from: 'cache', to: 'warm', label: 'Valid reuse' },
      { from: 'cache', to: 'cold', label: 'Miss or stale' },
      { from: 'warm', to: 'html', label: 'Continue' },
      { from: 'cold', to: 'html', label: 'After setup' },
    ],
    textFallback: 'The same URL can take a warm path with cached answers or a cold path with DNS, connection, TLS, and resource fetches before the document arrives.',
    mermaidSource: `flowchart LR
      URL[Same URL] --> Cache{Cached answer?}
      Cache -- Valid reuse --> Warm[Warm path]
      Cache -- Miss or stale --> Cold[Cold path]
      Warm --> HTML[Document arrives]
      Cold --> HTML`,
  },
  {
    id: 'DIAG-CURIOSITY-PROCESS-MAZE',
    chapterId: 'CH01',
    title: 'Process Boundaries Are Not Thread Boundaries',
    layout: 'layers',
    objective: 'Separate browser implementation processes from execution threads and asynchronous JavaScript tasks.',
    nodes: [
      { id: 'ui', label: 'Browser UI process', sub: 'Chrome, tabs, permissions; implementation-specific', tone: 'core' },
      { id: 'renderer', label: 'Renderer main thread', sub: 'Parsing, layout, events, synchronous JavaScript', tone: 'warn' },
      { id: 'worker', label: 'Web Worker thread', sub: 'Suitable CPU work; no direct DOM access', tone: 'teal' },
      { id: 'gpu', label: 'GPU / compositor work', sub: 'Presentation and layer decisions vary', tone: 'browser' },
      { id: 'async', label: 'Async / await', sub: 'A task can yield; it does not create a process', tone: 'ink' },
    ],
    textFallback: 'A renderer main thread can be blocked by synchronous JavaScript. Separate processes may remain usable, while workers and async execution provide different kinds of concurrency rather than equivalent isolation.',
    mermaidSource: `flowchart TD
      UI[Browser UI process] --- R[Renderer main thread]
      R --- W[Web Worker thread]
      R --- G[GPU / compositor]
      A[Async / await] -. yields at await .-> R`,
  },
  {
    id: 'DIAG-CURIOSITY-SEMANTIC-BASELINE',
    chapterId: 'CH01',
    title: 'The Semantic Baseline Beneath the Interface',
    layout: 'layers',
    objective: 'Show how native HTML supplies meaning and interaction before JavaScript enhances it.',
    nodes: [
      { id: 'html', label: 'Semantic HTML', sub: 'Links, buttons, labels, forms, headings', tone: 'core' },
      { id: 'native', label: 'Native behavior', sub: 'Focus, roles, keyboard activation, submission', tone: 'browser' },
      { id: 'css', label: 'CSS presentation', sub: 'Layout, themes, visible focus, responsive states', tone: 'teal' },
      { id: 'js', label: 'JavaScript enhancement', sub: 'State, suggestions, async coordination', tone: 'warn' },
      { id: 'fallback', label: 'Useful baseline', sub: 'Reading, navigation, and simple forms without JS', tone: 'ink' },
    ],
    textFallback: 'Semantic HTML and native controls provide a baseline. CSS presents it and JavaScript enhances it; the baseline can remain useful when JavaScript is unavailable.',
    mermaidSource: `flowchart TD
      HTML[Semantic HTML] --> Native[Native behavior]
      HTML --> CSS[CSS presentation]
      Native --> JS[JavaScript enhancement]
      HTML --> Fallback[Useful baseline without JS]`,
  },
  {
    id: 'DIAG-CURIOSITY-ENHANCEMENT-FALLBACK',
    chapterId: 'CH01',
    title: 'Enhancement Should Have a Failure Path',
    layout: 'sequence',
    objective: 'Compare a native form submission with a JavaScript-enhanced interaction and its fallback.',
    nodes: [
      { id: 'user', label: 'User', tone: 'core' },
      { id: 'html', label: 'HTML form', tone: 'browser' },
      { id: 'server', label: 'Server', tone: 'teal' },
      { id: 'script', label: 'Optional script', tone: 'warn' },
    ],
    edges: [
      { from: 'user', to: 'html', label: 'Submit or enhance' },
      { from: 'html', to: 'server', label: 'Native GET / POST fallback' },
      { from: 'html', to: 'script', label: 'Optional enhancement' },
      { from: 'script', to: 'html', label: 'Preview or state update' },
    ],
    textFallback: 'A native form can submit to a server without JavaScript. An optional script can add previews or state updates, but the baseline should remain deliberate when that script fails.',
    mermaidSource: `sequenceDiagram
      participant U as User
      participant H as HTML form
      participant S as Server
      participant J as Optional script
      U->>H: Submit or enhance
      H->>S: Native GET / POST fallback
      H->>J: Optional enhancement
      J-->>H: Preview or state update`,
  },
  {
    id: 'DIAG-CURIOSITY-PIXEL-PIPELINE',
    chapterId: 'CH01',
    title: 'The Rendering Pipeline as a Sequence of Questions',
    layout: 'layers',
    objective: 'Connect DOM, CSSOM, layout, paint, and compositing to observable browser work.',
    nodes: [
      { id: 'dom', label: 'DOM + CSSOM', sub: 'What exists and which styles apply?', tone: 'core' },
      { id: 'style', label: 'Computed style', sub: 'Which rules win?', tone: 'browser' },
      { id: 'layout', label: 'Layout', sub: 'Where and how large are boxes?', tone: 'warn' },
      { id: 'paint', label: 'Paint', sub: 'What drawing operations are needed?', tone: 'teal' },
      { id: 'composite', label: 'Composite', sub: 'How are layers presented?', tone: 'ink' },
      { id: 'pixels', label: 'Visible result', sub: 'Then respond to new input and state', tone: 'core' },
    ],
    textFallback: 'DOM and CSSOM feed style calculation, layout computes geometry, paint creates drawing operations, and compositing presents layers. Browsers can overlap or skip work as conditions change.',
    mermaidSource: `flowchart LR
      DOM[DOM + CSSOM] --> Style[Computed style]
      Style --> Layout[Layout]
      Layout --> Paint[Paint]
      Paint --> Composite[Composite]
      Composite --> Pixels[Visible result]`,
  },
  {
    id: 'DIAG-CURIOSITY-VISIBILITY',
    chapterId: 'CH01',
    title: 'Two Kinds of Hidden',
    layout: 'flow',
    objective: 'Distinguish removing a layout box from retaining geometry while hiding paint.',
    nodes: [
      { id: 'node', label: 'DOM node', sub: 'Still present and queryable', tone: 'core' },
      { id: 'display', label: 'display: none', sub: 'No layout box', tone: 'warn' },
      { id: 'visibility', label: 'visibility: hidden', sub: 'Geometry retained; not painted', tone: 'browser' },
      { id: 'a11y', label: 'Accessibility and focus', sub: 'Test the actual technique and descendants', tone: 'teal' },
    ],
    edges: [
      { from: 'node', to: 'display', label: 'Choose' },
      { from: 'node', to: 'visibility', label: 'Or choose' },
      { from: 'display', to: 'a11y', label: 'Inspect' },
      { from: 'visibility', to: 'a11y', label: 'Inspect' },
    ],
    textFallback: 'Both techniques leave the DOM node present. display: none removes the layout box; visibility: hidden retains geometry without painting. Accessibility and focus need separate testing.',
    mermaidSource: `flowchart LR
      Node[DOM node] --> Display[display: none: no layout box]
      Node --> Visibility[visibility: hidden: geometry retained]
      Display --> A11y[Test accessibility and focus]
      Visibility --> A11y`,
  },
  {
    id: 'DIAG-CURIOSITY-HOST-WORKSHOPS',
    chapterId: 'CH01',
    title: 'One Language, Different Workbenches',
    layout: 'layers',
    objective: 'Separate ECMAScript core semantics from browser, Node, worker, and edge host capabilities.',
    nodes: [
      { id: 'core', label: 'ECMA-262 core', sub: 'Syntax, objects, functions, Promise, Map, Set', tone: 'core' },
      { id: 'browser', label: 'Browser host', sub: 'DOM, Web APIs, window, document', tone: 'browser' },
      { id: 'node', label: 'Node.js host', sub: 'process, Buffer, node:fs and modules', tone: 'teal' },
      { id: 'worker', label: 'Worker / edge host', sub: 'A different subset of capabilities', tone: 'warn' },
      { id: 'shared', label: 'Shared Web APIs', sub: 'URL, fetch, and others may appear in multiple hosts', tone: 'ink' },
    ],
    textFallback: 'The same ECMAScript engine can run in different hosts. Core language semantics stay distinct from host-provided DOM, filesystem, process, worker, and shared Web APIs.',
    mermaidSource: `flowchart TD
      Core[ECMA-262 core] --> Browser[Browser host]
      Core --> Node[Node.js host]
      Core --> Worker[Worker / edge host]
      Browser --- Shared[Shared Web APIs]
      Node --- Shared`,
  },
  {
    id: 'DIAG-CURIOSITY-STANDARDS-MAP',
    chapterId: 'CH01',
    title: 'Who Specifies What?',
    layout: 'layers',
    objective: 'Map language, web platform, and runtime documentation to the questions they can answer.',
    nodes: [
      { id: 'ecma', label: 'ECMA-262 / TC39', sub: 'Core language semantics and editions', tone: 'core' },
      { id: 'whatwg', label: 'WHATWG', sub: 'HTML, DOM, Fetch, URL and other living web standards', tone: 'browser' },
      { id: 'w3c', label: 'W3C', sub: 'Accessibility, ARIA, CSP and other web specifications', tone: 'teal' },
      { id: 'runtime', label: 'Runtime documentation', sub: 'Actual Node, browser, worker, and engine support', tone: 'warn' },
      { id: 'tests', label: 'Test262 and Web Platform Tests', sub: 'Conformance evidence for different layers', tone: 'ink' },
    ],
    textFallback: 'Use ECMA-262 for core language rules, web standards for platform behavior, runtime documentation for support, and conformance suites for evidence at the appropriate layer.',
    mermaidSource: `flowchart TD
      ECMA[ECMA-262 / TC39] --> Lang[Core language]
      WHATWG[WHATWG] --> Web[Web platform]
      W3C[W3C] --> Web
      Runtime[Runtime docs] --> Support[Actual support]
      Tests[Conformance suites] --> Lang & Web`,
  },
  {
    id: 'DIAG-CURIOSITY-SCRIPT-RELAY',
    chapterId: 'CH01',
    title: 'Three Ways to Run the Script Relay',
    layout: 'sequence',
    objective: 'Compare parser blocking, async availability, ordered defer, and module dependency evaluation.',
    nodes: [
      { id: 'parser', label: 'HTML parser', tone: 'core' },
      { id: 'async', label: 'Async classic', tone: 'warn' },
      { id: 'defer', label: 'Defer classic', tone: 'browser' },
      { id: 'module', label: 'Module graph', tone: 'teal' },
    ],
    edges: [
      { from: 'parser', to: 'async', label: 'Fetch in parallel; run when available' },
      { from: 'parser', to: 'defer', label: 'Fetch in parallel; wait for parse' },
      { from: 'defer', to: 'parser', label: 'Ordered execution before DOMContentLoaded' },
      { from: 'module', to: 'parser', label: 'Dependencies evaluate before importer' },
    ],
    textFallback: 'A parser-inserted classic script can block parsing. Async classic scripts have no source-order guarantee; defer preserves classic order after parsing; modules evaluate static dependencies before importers.',
    mermaidSource: `sequenceDiagram
      participant P as HTML parser
      participant A as Async classic
      participant D as Defer classic
      participant M as Module graph
      P->>A: Fetch in parallel; run when available
      P->>D: Fetch in parallel; wait for parse
      D-->>P: Ordered execution before DOMContentLoaded
      M-->>P: Dependencies evaluate before importer`,
  },
  {
    id: 'DIAG-CURIOSITY-REALM-PASSPORTS',
    chapterId: 'CH01',
    title: 'Same Data, Different Realm Passports',
    layout: 'layers',
    objective: 'Explain why prototype identity can differ across realms and which checks are realm-aware.',
    nodes: [
      { id: 'a', label: 'Realm A', sub: 'Array.prototype and Error.prototype identities', tone: 'core' },
      { id: 'b', label: 'Realm B', sub: 'Distinct built-in object identities', tone: 'browser' },
      { id: 'value', label: 'Array or Error value', sub: 'Can cross the boundary as a reference', tone: 'teal' },
      { id: 'instanceof', label: 'instanceof may fail', sub: 'Prototype identity is realm-specific', tone: 'warn' },
      { id: 'checks', label: 'Array.isArray / Error.isError', sub: 'Use the appropriate check and verify support', tone: 'ink' },
    ],
    textFallback: 'Values can cross realm boundaries while their built-in prototype identities remain distinct. Array.isArray handles cross-realm arrays; Error.isError is a branded check whose availability must be verified.',
    mermaidSource: `flowchart LR
      A[Realm A intrinsics] --- B[Realm B intrinsics]
      B --> Value[Array or Error value]
      Value --> Instance[instanceof may fail]
      Value --> Checks[Array.isArray / Error.isError]`,
  },
];
