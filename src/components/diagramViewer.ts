import type { DiagramId, DiagramSpec } from '../types/schema';
import { h, svgEl } from '../utils/dom';
import { inlineProse, plainProse } from '../utils/prose';
import { closeAllDialogs } from '../utils/learningNav';
import { createCodeBlock } from './codeBlock';
import { iconClose, iconZoom } from './icons';

export const DIAGRAM_SPECS: Record<DiagramId, DiagramSpec> = {
  'script-loading': {
    id: 'script-loading',
    chapterId: 'CH01',
    title: 'HTML Parsing vs Script Loading Modes',
    objective: 'Compare how classic, async, defer, and type="module" scripts interact with HTML parsing.',
    textFallback: 'Classic <script> blocks HTML parsing during both fetch and execution. async fetches in parallel then interrupts parsing to execute immediately in arbitrary order. defer and type="module" fetch in parallel and execute in order only after HTML parsing finishes.',
    mermaidSource: `gantt\n  title HTML Parsing vs Script Loading\n  Classic Parse & Block : 0, 5\n  Async Parallel Fetch : 1, 3\n  Defer / Module Parse Uninterrupted : 0, 5`,
    sourceRef: 'SRC-WHATWG-HTML',
  },
  'equality-tree': {
    id: 'equality-tree',
    chapterId: 'CH02',
    title: '=== vs == vs Object.is Decision Tree',
    objective: 'Trace exactly how JavaScript compares two values across types, NaN, and signed zeros.',
    textFallback: 'If types differ, === and Object.is return false while == coerces (null == undefined is true; booleans become numbers; objects invoke ToPrimitive). If types match, primitives compare by value and objects by reference, with Object.is distinguishing +0/-0 and treating NaN as equal to NaN.',
    mermaidSource: `flowchart TD\n  A[Compare a and b] --> B{Same Type?}\n  B -- No --> C[=== / Object.is -> false]\n  B -- No --> D[== coerces operands]\n  B -- Yes --> E[Compare value / ref / NaN / +-0]`,
    sourceRef: 'SRC-ECMA262',
  },
  'composition-pipeline': {
    id: 'composition-pipeline',
    chapterId: 'CH03',
    title: 'Pure Function Composition Pipeline',
    objective: 'Visualize left-to-right data flow through pure functions without mutating source values.',
    textFallback: 'Input "  Hello World  " flows sequentially through trim(), toLowerCase(), and replace(/\\s+/g, "-") producing "hello-world" with zero external mutation.',
    mermaidSource: `flowchart LR\n  In["  Hello World  "] --> F1[trim] --> F2[toLowerCase] --> F3[slugify] --> Out[hello-world]`,
  },
  'closure-memory': {
    id: 'closure-memory',
    chapterId: 'CH04',
    title: 'Call Stack & Live Closure Heap Environment',
    objective: 'Show why closed-over variables survive after their outer function pops off the Call Stack.',
    textFallback: 'After makeCounter(10) returns and pops off the Call Stack, its Lexical Environment (count: 10 -> 11) stays alive on the Heap because c1.inc and c1.get retain hidden [[Environment]] references.',
    mermaidSource: `flowchart LR\n  Stack[Call Stack: c1.inc] --> Env[Heap Env: count 10->11]\n  Obj[Obj c1: inc/get] --> Env`,
    sourceRef: 'SRC-ECMA262',
  },
  'data-structures': {
    id: 'data-structures',
    chapterId: 'CH05',
    title: 'Choosing the Right JavaScript Collection',
    objective: 'Map common engineering needs directly to Plain Object, Map, Set, WeakMap, or TypedArray.',
    textFallback: 'Fixed JSON records use Plain Object; dynamic/non-string keys use Map; unique membership and set algebra use Set; GC-safe metadata on objects uses WeakMap; raw binary buffers use TypedArrays.',
    mermaidSource: `flowchart TD\n  Need[Data Need] --> KV[Key-Value -> Map / Object]\n  Need --> U[Unique -> Set]\n  Need --> Bin[Binary -> TypedArray]`,
  },
  'prototype-chain': {
    id: 'prototype-chain',
    chapterId: 'CH06',
    title: '[[Prototype]] Delegation Chain',
    objective: 'Trace property fallback from an instance up to Account.prototype, Object.prototype, and null.',
    textFallback: 'acct holds own #balance -> delegates via [[Prototype]] to Account.prototype (deposit, get balance) -> delegates to Object.prototype (toString, valueOf) -> terminates at null.',
    mermaidSource: `flowchart BT\n  acct --> Account.prototype --> Object.prototype --> null`,
    sourceRef: 'SRC-ECMA262',
  },
  'iterator-flow': {
    id: 'iterator-flow',
    chapterId: 'CH07',
    title: 'Lazy Pull-Based Iteration vs Eager Arrays',
    objective: 'Contrast allocating intermediate arrays against pull-on-demand Iterator Helpers.',
    textFallback: 'Eager array chains scan and allocate every element at each step. Lazy Iterator pipelines pull one record at a time and halt immediately when .take(3) is satisfied.',
    mermaidSource: `flowchart LR\n  Source --> Filter --> Map --> Take3 --> Output`,
    sourceRef: 'SRC-ECMA262',
  },
  'event-loop': {
    id: 'event-loop',
    chapterId: 'CH08',
    title: 'Browser Event Loop Turn & Microtask Checkpoint',
    objective: 'Sequence synchronous execution, complete Microtask Queue draining, frame rendering, and Task selection.',
    textFallback: 'Each turn runs one task to completion on the Call Stack, drains the ENTIRE Microtask Queue (including newly queued microtasks), optionally runs rAF -> Style -> Layout -> Paint if a frame is due, then dequeues the next task.',
    mermaidSource: `flowchart TD\n  Stack[1. Run Task] --> Micro[2. Drain ALL Microtasks]\n  Micro --> Paint{3. Paint Due?}\n  Paint --> Next[4. Pick Next Task] --> Stack`,
    sourceRef: 'SRC-WHATWG-HTML',
  },
  'dom-propagation': {
    id: 'dom-propagation',
    chapterId: 'CH09',
    title: '3-Phase DOM Event Propagation & Delegation',
    objective: 'Show Capture (down), Target, and Bubble (up) phases ending at a single delegated listener.',
    textFallback: 'Click on svg icon inside button descends window -> document -> ul#task-list -> button -> svg (capture/target), then bubbles back up through button to ul#task-list where closest("button") matches reliably.',
    mermaidSource: `flowchart TB\n  window --> document --> ul --> button --> svg`,
    sourceRef: 'SRC-WHATWG-DOM',
  },
  'fetch-lifecycle': {
    id: 'fetch-lifecycle',
    chapterId: 'CH10',
    title: 'fetch() Resolution vs Rejection & 4-State UI',
    objective: 'Clarify why HTTP 404/500 resolve fetch() while network/CORS/abort reject it.',
    textFallback: 'fetch() leads to either Network/CORS/Abort rejection (-> Error UI) or an HTTP Response. Always branch on res.ok: false handles 404/500 HTTP errors, true parses JSON into Success or Empty UI state.',
    mermaidSource: `flowchart LR\n  Fetch --> Reject[Network/Abort/CORS]\n  Fetch --> Res{res.ok?}\n  Res -- false --> HttpErr[4xx / 5xx]\n  Res -- true --> JSON[Success / Empty]`,
    sourceRef: 'SRC-WHATWG-FETCH',
  },
  'storage-map': {
    id: 'storage-map',
    chapterId: 'CH11',
    title: 'Browser Storage & Thread Isolation Map',
    objective: 'Visualize which storage APIs block the main thread or work inside Workers and Service Workers.',
    textFallback: 'Main Thread accesses synchronous localStorage/sessionStorage (small prefs only) plus async IndexedDB and Cache API. Web Workers and Service Workers cannot access localStorage and rely on IndexedDB and Cache API.',
    mermaidSource: `flowchart LR\n  Main[Main Thread] --> LS[localStorage sync]\n  Main --> IDB[IndexedDB async]\n  SW[Worker / SW] --> IDB\n  SW --> Cache[Cache API]`,
  },
  'testing-pyramid': {
    id: 'testing-pyramid',
    chapterId: 'CH12',
    title: 'Frontend Testing Pyramid',
    objective: 'Balance speed and realism across Unit, Integration, and End-to-End tests.',
    textFallback: 'Wide base of fast Unit tests (pure logic/validators), middle layer of Integration tests (DOM + mocked fetch), narrow top of End-to-End tests (real browser critical flows).',
    mermaidSource: `flowchart TB\n  E2E[Few E2E Browser Tests] --> INT[Targeted Integration Tests] --> UNIT[Many Fast Unit Tests]`,
  },
  'render-pipeline': {
    id: 'render-pipeline',
    chapterId: 'CH13',
    title: 'Browser Rendering Pipeline (Critical Path)',
    objective: 'Identify which CSS properties trigger full Layout vs GPU Compositor-only updates.',
    textFallback: 'JS -> Style -> Layout (width, top, offsetHeight) -> Paint (color, shadow) -> Composite (transform, opacity). Animating transform or opacity skips Layout and Paint.',
    mermaidSource: `flowchart LR\n  JS --> Style --> Layout --> Paint --> Composite`,
    sourceRef: 'SRC-WEBDEV',
  },
  'security-boundaries': {
    id: 'security-boundaries',
    chapterId: 'CH14',
    title: 'Defense-in-Depth Browser Security Layers',
    objective: 'Stack untrusted-data handling: safe DOM sinks, URL allowlisting, CSP/Trusted Types, and server AuthZ.',
    textFallback: 'Untrusted input passes through (1) Safe DOM textContent/URL validation, (2) CSP + Trusted Types browser guardrails, and (3) Server-side Authentication & Authorization before modifying protected state.',
    mermaidSource: `flowchart LR\n  Input --> Sink[textContent + URL Check] --> CSP[CSP / Trusted Types] --> Server[Server AuthZ]`,
    sourceRef: 'SRC-OWASP-DOMXSS',
  },
  'unidirectional-store': {
    id: 'unidirectional-store',
    chapterId: 'CH15',
    title: 'Unidirectional Data Flow Loop',
    objective: 'Eliminate state drift by routing every event through one pure reducer into derived views.',
    textFallback: 'User Event dispatches Action -> Pure Reducer computes next immutable State -> Store notifies subscribers -> UI renders deterministically -> ready for next Event.',
    mermaidSource: `flowchart LR\n  Event --> Action --> Reducer --> State --> UI --> Event`,
  },
  'ecosystem-layers': {
    id: 'ecosystem-layers',
    chapterId: 'CH16',
    title: 'Layered Web Platform Architecture',
    objective: 'Separate ECMAScript Core from Host APIs, Compile-Time TypeScript, UI Frameworks, and Server/WASM layers.',
    textFallback: 'Bottom layer: ECMAScript 2026 Core. Middle layer: Browser Web APIs or Node.js v26 Host APIs. Upper optional layers: TypeScript (erased at build), UI frameworks, and WASM compute kernels.',
    mermaidSource: `flowchart BT\n  Core[ECMAScript Core] --> Host[Browser / Node APIs] --> Opt[TS / Frameworks / WASM]`,
  },
  'v8-pipeline': {
    id: 'v8-pipeline',
    chapterId: 'CH17',
    title: 'V8 4-Tier Execution Pipeline (Engine-Specific)',
    objective: 'Illustrate Ignition -> Sparkplug -> Maglev -> TurboFan progression while marking it as V8-specific.',
    textFallback: 'Source JS parses to AST -> Ignition bytecode interpreter -> Sparkplug baseline compiler -> Maglev fast optimizing JIT -> TurboFan peak optimizing JIT (with deoptimization back to Ignition if type assumptions change).',
    mermaidSource: `flowchart LR\n  Ign[Ignition] --> Spk[Sparkplug] --> Mag[Maglev] --> TF[TurboFan]`,
    sourceRef: 'SRC-V8-MAGLEV',
  },
  'search-sequence': {
    id: 'search-sequence',
    chapterId: 'CH10',
    title: 'Autocomplete Search Sequence with AbortController',
    objective: 'Trace how typing "javascript" cancels the slower in-flight "ja" request cleanly.',
    textFallback: 'User types "ja" -> debounce fires fetch signal1. User types "javascript" -> JS calls signal1.abort(), starts fetch signal2 -> 200 OK updates listbox safely via textContent.',
    mermaidSource: `sequenceDiagram\n  User->>JS: types "ja"\n  JS->>API: fetch signal1\n  User->>JS: types "javascript"\n  JS->>API: abort signal1, fetch signal2\n  API-->>JS: 200 OK`,
  },
  'capstone-architecture': {
    id: 'capstone-architecture',
    chapterId: 'CH18',
    title: 'Integrated Local-First Capstone Architecture (P09)',
    objective: 'Connect UI views, unidirectional store, Web Worker search, IndexedDB, and Service Worker offline cache.',
    textFallback: 'UI renders safely via textContent, dispatches Actions to Pure Store, delegates indexing to Web Worker, persists records in IndexedDB, and serves static shell offline via Service Worker under strict CSP.',
    mermaidSource: `flowchart LR\n  UI --> Store --> IDB[IndexedDB]\n  UI --> Worker[Search Worker]\n  SW[Service Worker] --> UI`,
  },
};

function labelText(x: number, y: number, text: string, cls = 'svg-text-ink', size = 12, anchor = 'middle', weight = 600): SVGTextElement {
  return svgEl(
    'text',
    {
      x,
      y,
      'text-anchor': anchor,
      'font-size': size,
      'font-weight': weight,
      'font-family': 'Inter Variable, Inter, sans-serif',
      className: cls,
    },
    plainProse(text)
  );
}

function monoText(x: number, y: number, text: string, cls = 'svg-text-muted', size = 11, anchor = 'middle'): SVGTextElement {
  return svgEl(
    'text',
    {
      x,
      y,
      'text-anchor': anchor,
      'font-size': size,
      'font-family': 'JetBrains Mono Variable, monospace',
      className: cls,
    },
    plainProse(text)
  );
}

function arrowDefs(): SVGDefsElement {
  return svgEl(
    'defs',
    null,
    svgEl(
      'marker',
      { id: 'arrow-head', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' },
      svgEl('path', { d: 'M0 1L10 5L0 9z', fill: 'currentColor' })
    )
  );
}

function boxNode(x: number, y: number, w: number, hVal: number, title: string, sub?: string, cls = 'svg-box'): SVGGElement {
  const g = svgEl('g', null, svgEl('rect', { x, y, width: w, height: hVal, rx: 8, className: cls }));
  if (sub) {
    g.appendChild(labelText(x + w / 2, y + hVal / 2 - 4, title, 'svg-text-ink', 12));
    g.appendChild(monoText(x + w / 2, y + hVal / 2 + 13, sub, 'svg-text-muted', 10));
  } else {
    g.appendChild(labelText(x + w / 2, y + hVal / 2 + 4, title, 'svg-text-ink', 12));
  }
  return g;
}

export function buildDiagramSvg(id: DiagramId): SVGSVGElement {
  const spec = DIAGRAM_SPECS[id];
  const svg = svgEl('svg', {
    viewBox: '0 0 760 220',
    role: 'img',
    'aria-labelledby': `diag-t-${id} diag-d-${id}`,
  });
  svg.appendChild(svgEl('title', { id: `diag-t-${id}` }, plainProse(spec.title)));
  svg.appendChild(svgEl('desc', { id: `diag-d-${id}` }, plainProse(spec.textFallback)));
  svg.appendChild(arrowDefs());

  switch (id) {
    case 'script-loading': {
      svg.setAttribute('viewBox', '0 0 760 230');
      const labels = ['Classic <script>', '<script async>', '<script defer> / module'];
      labels.forEach((lbl, idx) => {
        const y = 38 + idx * 66;
        svg.appendChild(monoText(16, y + 20, lbl, 'svg-text-ink', 11.5, 'start'));
      });
      // Classic
      svg.appendChild(svgEl('rect', { x: 215, y: 38, width: 120, height: 28, rx: 5, className: 'svg-box-teal' }));
      svg.appendChild(labelText(275, 56, 'HTML Parse', 'svg-text-teal', 11));
      svg.appendChild(svgEl('rect', { x: 339, y: 38, width: 180, height: 28, rx: 5, className: 'svg-box-crimson' }));
      svg.appendChild(labelText(429, 56, 'Fetch + Run (Blocked)', 'svg-text-crimson', 11));
      svg.appendChild(svgEl('rect', { x: 523, y: 38, width: 170, height: 28, rx: 5, className: 'svg-box-teal' }));
      svg.appendChild(labelText(608, 56, 'Resume Parse', 'svg-text-teal', 11));
      // Async
      svg.appendChild(svgEl('rect', { x: 215, y: 104, width: 165, height: 28, rx: 5, className: 'svg-box-teal' }));
      svg.appendChild(labelText(297, 122, 'HTML Parse', 'svg-text-teal', 11));
      svg.appendChild(svgEl('rect', { x: 265, y: 80, width: 115, height: 20, rx: 4, className: 'svg-box-accent' }));
      svg.appendChild(monoText(322, 94, 'parallel fetch', 'svg-text-accent', 9.5));
      svg.appendChild(svgEl('rect', { x: 384, y: 104, width: 95, height: 28, rx: 5, className: 'svg-box-amber' }));
      svg.appendChild(labelText(431, 122, 'Run (Pauses)', 'svg-text-amber', 10.5));
      svg.appendChild(svgEl('rect', { x: 483, y: 104, width: 210, height: 28, rx: 5, className: 'svg-box-teal' }));
      svg.appendChild(labelText(588, 122, 'Resume Parse', 'svg-text-teal', 11));
      // Defer / Module
      svg.appendChild(svgEl('rect', { x: 215, y: 170, width: 325, height: 28, rx: 5, className: 'svg-box-teal' }));
      svg.appendChild(labelText(377, 188, 'HTML Parse (Uninterrupted)', 'svg-text-teal', 11));
      svg.appendChild(svgEl('rect', { x: 255, y: 146, width: 145, height: 20, rx: 4, className: 'svg-box-accent' }));
      svg.appendChild(monoText(327, 160, 'parallel fetch', 'svg-text-accent', 9.5));
      svg.appendChild(svgEl('rect', { x: 544, y: 170, width: 149, height: 28, rx: 5, className: 'svg-box-accent' }));
      svg.appendChild(labelText(618, 188, 'Run In Order', 'svg-text-accent', 11));
      break;
    }
    case 'equality-tree': {
      svg.setAttribute('viewBox', '0 0 760 245');
      svg.appendChild(boxNode(285, 16, 190, 44, 'Compare a and b', 'Same ECMAScript type?', 'svg-box-accent'));
      svg.appendChild(svgEl('path', { d: 'M320 60 L190 100', className: 'svg-line-amber', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(svgEl('path', { d: 'M440 60 L565 100', className: 'svg-line-teal', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(monoText(225, 76, 'No', 'svg-text-amber', 11));
      svg.appendChild(monoText(525, 76, 'Yes', 'svg-text-teal', 11));
      svg.appendChild(boxNode(40, 102, 300, 62, '=== / Object.is -> false', '== coerces: null==undefined, ToNumber, ToPrimitive', 'svg-box-amber'));
      svg.appendChild(boxNode(420, 102, 300, 62, 'Primitives: value · Objects: ref', 'Number edge cases below', 'svg-box-teal'));
      svg.appendChild(boxNode(40, 182, 300, 46, 'Example: [] == ![] -> true', 'null == 0 is false · null >= 0 is true', 'svg-box-subtle'));
      svg.appendChild(boxNode(420, 182, 145, 46, 'NaN vs NaN', '=== false · is true', 'svg-box-subtle'));
      svg.appendChild(boxNode(575, 182, 145, 46, '+0 vs -0', '=== true · is false', 'svg-box-subtle'));
      break;
    }
    case 'composition-pipeline': {
      svg.setAttribute('viewBox', '0 0 760 140');
      svg.appendChild(boxNode(18, 44, 140, 52, '"  Hello World  "', 'original input', 'svg-box-subtle'));
      svg.appendChild(svgEl('path', { d: 'M158 70 L194 70', className: 'svg-line-accent', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(196, 44, 112, 52, 'trim()', 'pure fn 1', 'svg-box-accent'));
      svg.appendChild(svgEl('path', { d: 'M308 70 L344 70', className: 'svg-line-accent', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(346, 44, 128, 52, 'toLowerCase()', 'pure fn 2', 'svg-box-accent'));
      svg.appendChild(svgEl('path', { d: 'M474 70 L510 70', className: 'svg-line-accent', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(512, 44, 110, 52, 'slugify()', 'pure fn 3', 'svg-box-accent'));
      svg.appendChild(svgEl('path', { d: 'M622 70 L652 70', className: 'svg-line-teal', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(654, 44, 92, 52, 'hello-world', 'output', 'svg-box-teal'));
      break;
    }
    case 'closure-memory': {
      svg.setAttribute('viewBox', '0 0 760 220');
      svg.appendChild(svgEl('rect', { x: 24, y: 20, width: 270, height: 180, rx: 10, className: 'svg-box-subtle' }));
      svg.appendChild(monoText(42, 42, 'CALL STACK (LIFO)', 'svg-text-muted', 10.5, 'start'));
      svg.appendChild(boxNode(46, 62, 226, 48, 'c1.inc() Frame', 'Active execution', 'svg-box-accent'));
      svg.appendChild(boxNode(46, 122, 226, 48, 'Global Frame', 'c1 -> Obj#A', 'svg-box'));
      svg.appendChild(svgEl('rect', { x: 360, y: 20, width: 376, height: 180, rx: 10, className: 'svg-box-subtle' }));
      svg.appendChild(monoText(378, 42, 'HEAP MEMORY (SURVIVES RETURN)', 'svg-text-muted', 10.5, 'start'));
      svg.appendChild(boxNode(384, 62, 328, 52, 'makeCounter Lexical Env#1', 'count: 10 -> 11 (live mutable binding!)', 'svg-box-amber'));
      svg.appendChild(boxNode(384, 128, 328, 52, 'Obj#A { inc, get }', 'Both retain [[Environment]] -> Env#1', 'svg-box-teal'));
      svg.appendChild(svgEl('path', { d: 'M272 86 L380 86', className: 'svg-line-amber', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(svgEl('path', { d: 'M272 146 L380 152', className: 'svg-line-teal', 'marker-end': 'url(#arrow-head)' }));
      break;
    }
    case 'prototype-chain': {
      svg.setAttribute('viewBox', '0 0 760 190');
      svg.appendChild(boxNode(20, 62, 165, 68, 'acct (instance)', 'owner · #balance', 'svg-box-accent'));
      svg.appendChild(svgEl('path', { d: 'M185 96 L225 96', className: 'svg-line-accent', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(227, 62, 190, 68, 'BankAccount.prototype', 'deposit() · get balance', 'svg-box-teal'));
      svg.appendChild(svgEl('path', { d: 'M417 96 L457 96', className: 'svg-line-teal', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(459, 62, 175, 68, 'Object.prototype', 'toString() · valueOf()', 'svg-box'));
      svg.appendChild(svgEl('path', { d: 'M634 96 L666 96', className: 'svg-line', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(668, 70, 74, 52, 'null', 'end', 'svg-box-subtle'));
      svg.appendChild(monoText(380, 162, 'Arrows represent hidden [[Prototype]] delegation links (own props checked first)', 'svg-text-muted', 10.5));
      break;
    }
    case 'event-loop': {
      svg.setAttribute('viewBox', '0 0 760 220');
      svg.appendChild(boxNode(24, 62, 162, 84, '1. Call Stack', 'Run 1 task to completion', 'svg-box-accent'));
      svg.appendChild(svgEl('path', { d: 'M186 104 L216 104', className: 'svg-line-amber', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(218, 62, 176, 84, '2. Microtask Queue', 'Drain ALL (Promises/await)', 'svg-box-amber'));
      svg.appendChild(svgEl('path', { d: 'M394 104 L424 104', className: 'svg-line-teal', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(426, 62, 148, 84, '3. Render (if due)', 'rAF · Style · Layout · Paint', 'svg-box-teal'));
      svg.appendChild(svgEl('path', { d: 'M574 104 L604 104', className: 'svg-line', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(606, 62, 130, 84, '4. Task Queue', 'Pick ONE next task', 'svg-box'));
      svg.appendChild(svgEl('path', { d: 'M671 146 C671 198, 105 198, 105 150', className: 'svg-line-accent', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(monoText(380, 198, 'Loop repeats continuously · Nested microtasks drain BEFORE step 3', 'svg-text-muted', 10.5));
      break;
    }
    case 'dom-propagation': {
      svg.setAttribute('viewBox', '0 0 760 220');
      const nodes = ['window', 'document', 'ul#task-list', 'button.delete', 'svg (target)'];
      nodes.forEach((n, i) => {
        const x = 18 + i * 148;
        const cls = i === 2 ? 'svg-box-teal' : i === 4 ? 'svg-box-amber' : 'svg-box';
        svg.appendChild(boxNode(x, 78, 128, 56, n, i === 2 ? 'delegated' : i === 4 ? 'event.target' : undefined, cls));
        if (i < 4) {
          svg.appendChild(svgEl('path', { d: `M${x + 128} 94 L${x + 148} 94`, className: 'svg-line-accent', 'marker-end': 'url(#arrow-head)' }));
          svg.appendChild(svgEl('path', { d: `M${x + 148} 118 L${x + 128} 118`, className: 'svg-line-amber', 'marker-end': 'url(#arrow-head)' }));
        }
      });
      svg.appendChild(monoText(380, 50, '1. Capture phase (down)  ──────────────────────────────>', 'svg-text-accent', 11));
      svg.appendChild(monoText(380, 174, '<──────────────────────────────  3. Bubble phase (up) · closest() runs at ul', 'svg-text-amber', 11));
      break;
    }
    case 'render-pipeline': {
      svg.setAttribute('viewBox', '0 0 760 165');
      svg.appendChild(boxNode(18, 42, 126, 62, 'JavaScript', 'State & DOM', 'svg-box-accent'));
      svg.appendChild(svgEl('path', { d: 'M144 73 L170 73', className: 'svg-line', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(172, 42, 122, 62, 'Style Calc', 'CSS matching', 'svg-box'));
      svg.appendChild(svgEl('path', { d: 'M294 73 L320 73', className: 'svg-line-crimson', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(322, 42, 134, 62, 'Layout / Reflow', 'width, top, height', 'svg-box-crimson'));
      svg.appendChild(svgEl('path', { d: 'M456 73 L482 73', className: 'svg-line-amber', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(484, 42, 118, 62, 'Paint', 'color, shadow', 'svg-box-amber'));
      svg.appendChild(svgEl('path', { d: 'M602 73 L626 73', className: 'svg-line-teal', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(628, 42, 114, 62, 'Composite', 'transform/opacity', 'svg-box-teal'));
      svg.appendChild(monoText(380, 136, 'Tip: Animating transform & opacity jumps straight to GPU Composite (60fps)', 'svg-text-teal', 10.5));
      break;
    }
    case 'search-sequence': {
      svg.setAttribute('viewBox', '0 0 760 250');
      const lanes = [
        { x: 95, label: 'User' },
        { x: 295, label: 'Input (DOM)' },
        { x: 495, label: 'Debounce + Abort' },
        { x: 675, label: 'Suggest API' },
      ];
      lanes.forEach((l) => {
        svg.appendChild(boxNode(l.x - 66, 12, 132, 34, l.label, undefined, 'svg-box-subtle'));
        svg.appendChild(svgEl('line', { x1: l.x, y1: 46, x2: l.x, y2: 234, className: 'svg-line', 'stroke-dasharray': '4 4' }));
      });
      const step = (y: number, x1: number, x2: number, text: string, cls = 'svg-line-accent', tCls = 'svg-text-ink') => {
        svg.appendChild(svgEl('path', { d: `M${x1} ${y} L${x2} ${y}`, className: cls, 'marker-end': 'url(#arrow-head)' }));
        svg.appendChild(monoText((x1 + x2) / 2, y - 6, text, tCls, 10));
      };
      step(82, 95, 295, 'types "ja"');
      step(106, 295, 495, 'input (200ms)');
      step(128, 495, 675, 'GET ?q=ja (sig1)', 'svg-line-amber', 'svg-text-amber');
      step(158, 95, 295, 'types "javascript"');
      step(182, 495, 675, 'sig1.abort() + GET sig2', 'svg-line-crimson', 'svg-text-crimson');
      step(214, 675, 495, '200 OK ["javascript"]', 'svg-line-teal', 'svg-text-teal');
      step(228, 495, 295, 'render textContent', 'svg-line-teal', 'svg-text-teal');
      break;
    }
    case 'unidirectional-store': {
      svg.setAttribute('viewBox', '0 0 760 185');
      const items = [
        { title: 'User Event', sub: 'click / input', cls: 'svg-box-subtle' },
        { title: 'Action', sub: '{ type, payload }', cls: 'svg-box-accent' },
        { title: 'Pure Reducer', sub: 'next = f(state, act)', cls: 'svg-box-amber' },
        { title: 'State Store', sub: 'Single source', cls: 'svg-box-teal' },
        { title: 'UI Render', sub: 'textContent DOM', cls: 'svg-box' },
      ];
      items.forEach((it, i) => {
        const x = 18 + i * 149;
        svg.appendChild(boxNode(x, 52, 128, 60, it.title, it.sub, it.cls));
        if (i < 4) svg.appendChild(svgEl('path', { d: `M${x + 128} 82 L${x + 149} 82`, className: 'svg-line-accent', 'marker-end': 'url(#arrow-head)' }));
      });
      svg.appendChild(svgEl('path', { d: 'M678 112 C678 158, 82 158, 82 116', className: 'svg-line-teal', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(monoText(380, 158, 'Derived counts computed at render — never stored redundantly', 'svg-text-muted', 10.5));
      break;
    }
    case 'v8-pipeline': {
      svg.setAttribute('viewBox', '0 0 760 160');
      svg.appendChild(boxNode(16, 40, 124, 58, 'JS AST', 'Parser', 'svg-box-subtle'));
      svg.appendChild(svgEl('path', { d: 'M140 69 L164 69', className: 'svg-line', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(166, 40, 126, 58, 'Ignition', 'Bytecode interp.', 'svg-box'));
      svg.appendChild(svgEl('path', { d: 'M292 69 L316 69', className: 'svg-line-accent', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(318, 40, 126, 58, 'Sparkplug', 'Baseline JIT', 'svg-box-accent'));
      svg.appendChild(svgEl('path', { d: 'M444 69 L468 69', className: 'svg-line-amber', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(470, 40, 126, 58, 'Maglev', 'Mid-tier JIT', 'svg-box-amber'));
      svg.appendChild(svgEl('path', { d: 'M596 69 L620 69', className: 'svg-line-teal', 'marker-end': 'url(#arrow-head)' }));
      svg.appendChild(boxNode(622, 40, 124, 58, 'TurboFan', 'Peak opt. JIT', 'svg-box-teal'));
      svg.appendChild(monoText(380, 128, 'V8-specific implementation detail (NOT universal ECMAScript spec guarantee)', 'svg-text-muted', 10.5));
      break;
    }
    case 'data-structures':
    case 'iterator-flow':
    case 'fetch-lifecycle':
    case 'storage-map':
    case 'testing-pyramid':
    case 'security-boundaries':
    case 'ecosystem-layers':
    case 'capstone-architecture': {
      // Clean bespoke 4-stage / layered semantic diagrams per id
      const presets: Record<string, Array<{ t: string; s: string; c: string }>> = {
        'data-structures': [
          { t: 'Plain Object {}', s: 'Fixed JSON keys', c: 'svg-box' },
          { t: 'Map', s: 'Dynamic / any key', c: 'svg-box-accent' },
          { t: 'Set (ES2025)', s: 'Unique / algebra', c: 'svg-box-teal' },
          { t: 'WeakMap / Buffer', s: 'GC meta / binary', c: 'svg-box-amber' },
        ],
        'iterator-flow': [
          { t: 'Source Stream', s: '2,000,000 items', c: 'svg-box-subtle' },
          { t: '.filter(pred)', s: 'Pulls 1 item', c: 'svg-box-accent' },
          { t: '.map(format)', s: 'Zero temp array', c: 'svg-box-amber' },
          { t: '.take(5).toArray()', s: 'Stops instantly!', c: 'svg-box-teal' },
        ],
        'fetch-lifecycle': [
          { t: 'fetch(url)', s: 'Request sent', c: 'svg-box-accent' },
          { t: 'Reject', s: 'Offline / CORS / Abort', c: 'svg-box-crimson' },
          { t: 'res.ok === false', s: 'HTTP 404 / 500', c: 'svg-box-amber' },
          { t: 'res.ok === true', s: 'Parse JSON -> UI', c: 'svg-box-teal' },
        ],
        'storage-map': [
          { t: 'localStorage', s: 'Sync ~5MB (no SW)', c: 'svg-box-amber' },
          { t: 'sessionStorage', s: 'Single-tab draft', c: 'svg-box' },
          { t: 'IndexedDB', s: 'Async GB + SW', c: 'svg-box-teal' },
          { t: 'HttpOnly Cookie', s: 'Auth (JS-blocked)', c: 'svg-box-accent' },
        ],
        'testing-pyramid': [
          { t: 'Unit Tests', s: 'Pure fn · ms', c: 'svg-box-teal' },
          { t: 'Integration', s: 'DOM + mocked fetch', c: 'svg-box-accent' },
          { t: 'E2E Journeys', s: 'Real browser flows', c: 'svg-box-amber' },
          { t: 'CI Validators', s: 'Types + DAG + CSP', c: 'svg-box' },
        ],
        'security-boundaries': [
          { t: 'Untrusted Input', s: 'URL / Form / API', c: 'svg-box-crimson' },
          { t: 'Safe DOM Sinks', s: 'textContent + URL()', c: 'svg-box-teal' },
          { t: 'CSP / Trusted Types', s: 'No unsafe-eval', c: 'svg-box-accent' },
          { t: 'Server AuthZ', s: 'Real security wall', c: 'svg-box' },
        ],
        'ecosystem-layers': [
          { t: 'ECMAScript 2026', s: 'Core language', c: 'svg-box-accent' },
          { t: 'Browser / Node APIs', s: 'Host runtime', c: 'svg-box-teal' },
          { t: 'TypeScript', s: 'Erased static types', c: 'svg-box-amber' },
          { t: 'Frameworks / WASM', s: 'Optional extensions', c: 'svg-box' },
        ],
        'capstone-architecture': [
          { t: 'Accessible UI', s: 'textContent · ARIA', c: 'svg-box-accent' },
          { t: 'Pure Store', s: 'Undo/Redo + URL', c: 'svg-box-teal' },
          { t: 'Search Worker', s: 'Off main thread', c: 'svg-box-amber' },
          { t: 'IndexedDB + SW', s: 'Offline + CSP', c: 'svg-box' },
        ],
      };
      const row = presets[id]!;
      svg.setAttribute('viewBox', '0 0 760 155');
      row.forEach((cell, i) => {
        const x = 18 + i * 186;
        svg.appendChild(boxNode(x, 42, 166, 68, cell.t, cell.s, cell.c));
        if (i < 3) svg.appendChild(svgEl('path', { d: `M${x + 166} 76 L${x + 186} 76`, className: 'svg-line-accent', 'marker-end': 'url(#arrow-head)' }));
      });
      break;
    }
  }

  return svg;
}

export function createDiagramViewer(id: DiagramId): HTMLElement {
  const spec = DIAGRAM_SPECS[id];

  const zoomDialog = h(
    'dialog',
    { className: 'zoom-dialog', 'aria-label': `Expanded diagram: ${spec.title}` },
    h(
      'div',
      { className: 'zoom-dialog-inner' },
      h(
        'div',
        { className: 'row-between' },
        h('div', { className: 'stack-sm' }, h('h3', null, inlineProse(spec.title)), h('p', null, inlineProse(spec.objective))),
        h(
          'button',
          {
            type: 'button',
            className: 'icon-btn',
            'aria-label': 'Close zoomed diagram',
            onClick: () => zoomDialog.close(),
          },
          iconClose(18)
        )
      ),
      buildDiagramSvg(id),
      h('p', null, h('strong', null, 'Text alternative: '), inlineProse(spec.textFallback))
    )
  ) as HTMLDialogElement;

  zoomDialog.addEventListener('click', (ev) => {
    if (ev.target === zoomDialog) zoomDialog.close();
  });

  return h(
    'figure',
    { className: 'diagram-figure', id: `diagram-${id}` },
    h(
      'div',
      { className: 'diagram-head' },
      h(
        'div',
        { className: 'stack-sm' },
        h('h4', null, inlineProse(spec.title)),
        h('p', null, inlineProse(spec.objective))
      ),
      h(
        'button',
        {
          type: 'button',
          className: 'btn btn-sm',
          onClick: () => {
            closeAllDialogs(zoomDialog);
            if (!zoomDialog.open) zoomDialog.showModal();
          },
        },
        iconZoom(14),
        'Zoom'
      )
    ),
    h('div', { className: 'diagram-canvas' }, buildDiagramSvg(id)),
    h(
      'figcaption',
      { className: 'diagram-caption' },
      h('span', null, h('strong', null, 'Text alternative: '), inlineProse(spec.textFallback)),
      h(
        'details',
        { className: 'disclosure' },
        h('summary', null, 'View Mermaid source'),
        h('div', { className: 'disclosure-body' }, createCodeBlock({ code: spec.mermaidSource, language: 'text', label: 'Mermaid' }))
      )
    ),
    zoomDialog
  );
}
