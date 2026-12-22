import type { ConceptDiagramSpec } from '../types/schema';

export const CURIOSITY_REMAINING_DIAGRAMS: ConceptDiagramSpec[] = [
  {
    id: 'DIAG-ITERATOR-LAZY',
    chapterId: 'CH07',
    title: 'Pull Only What the Next Stage Needs',
    layout: 'flow',
    objective: 'Compare eager array pipelines with demand-driven generator iteration and early cleanup.',
    nodes: [
      { id: 'source', label: 'Large source', sub: 'Do not materialize the whole sequence', tone: 'core' },
      { id: 'next', label: 'next()', sub: 'Produce one { value, done } result', tone: 'browser' },
      { id: 'take', label: 'take(3)', sub: 'Stop requesting after three matches', tone: 'teal' },
      { id: 'close', label: 'return / finally', sub: 'Close resources on early exit', tone: 'warn' },
    ],
    edges: [
      { from: 'source', to: 'next', label: 'pull on demand' },
      { from: 'next', to: 'take', label: 'yield values' },
      { from: 'take', to: 'close', label: 'early exit' },
    ],
    textFallback: 'A generator produces values on demand. A consumer can stop after the required number of items and close the iterator so finally blocks run.',
    mermaidSource: `flowchart LR
      Source[Large source] --> Next[next: one result]
      Next --> Take[take 3 matches]
      Take --> Close[return and finally cleanup]`,
  },
  {
    id: 'DIAG-EVENT-LOOP',
    chapterId: 'CH08',
    title: 'The Checkpoint Between Tasks',
    layout: 'sequence',
    objective: 'Show why microtasks can run before a timer or rendering opportunity and how starvation occurs.',
    nodes: [
      { id: 'stack', label: 'Synchronous job', sub: 'Finish the current call stack', tone: 'core' },
      { id: 'micro', label: 'Microtask checkpoint', sub: 'Drain promise jobs and queued microtasks', tone: 'teal' },
      { id: 'task', label: 'Next task', sub: 'Timer, event, or I/O callback', tone: 'browser' },
      { id: 'render', label: 'Rendering opportunity', sub: 'Paint when the host chooses', tone: 'warn' },
    ],
    edges: [
      { from: 'stack', to: 'micro', label: 'stack clears' },
      { from: 'micro', to: 'task', label: 'queue empty' },
      { from: 'task', to: 'render', label: 'host opportunity' },
      { from: 'micro', to: 'micro', label: 'new microtask joins drain' },
    ],
    textFallback: 'After the current job, the host drains microtasks before the next task and rendering opportunity. A continuously nonempty microtask queue can starve both.',
    mermaidSource: `sequenceDiagram
      participant S as Synchronous job
      participant M as Microtask checkpoint
      participant T as Next task
      participant R as Rendering opportunity
      S->>M: stack clears
      M->>T: queue empty
      T->>R: host opportunity
      Note over M: New microtasks join the drain`,
  },
  {
    id: 'DIAG-REGEX-STATE',
    chapterId: 'CH05',
    title: 'A Regex With a Cursor',
    layout: 'flow',
    objective: 'Explain global and sticky lastIndex state and the risk of expensive backtracking.',
    nodes: [
      { id: 'pattern', label: 'Pattern + flags', sub: 'Describe the intended match', tone: 'core' },
      { id: 'cursor', label: 'lastIndex', sub: 'Global / sticky searches resume here', tone: 'warn' },
      { id: 'test', label: 'test()', sub: 'Updates cursor after a match', tone: 'browser' },
      { id: 'backtrack', label: 'Backtracking', sub: 'Nested quantifiers can explode on failure', tone: 'teal' },
    ],
    edges: [
      { from: 'pattern', to: 'cursor', label: 'g or y adds state' },
      { from: 'cursor', to: 'test', label: 'start search' },
      { from: 'test', to: 'backtrack', label: 'complex failure' },
    ],
    textFallback: 'Global and sticky regular expressions carry lastIndex between operations. Complex nested quantifiers can also require excessive backtracking on adversarial input.',
    mermaidSource: `flowchart LR
      Pattern[Pattern and flags] --> Cursor[lastIndex cursor]
      Cursor --> Test[test updates cursor]
      Test --> Backtrack[Potential expensive backtracking]`,
  },
  {
    id: 'DIAG-DOM-DELEGATION',
    chapterId: 'CH09',
    title: 'One Listener on the Stable Parent',
    layout: 'flow',
    objective: 'Trace event propagation and delegation for current and future dynamic controls.',
    nodes: [
      { id: 'target', label: 'Clicked button', sub: 'Current or newly added item', tone: 'core' },
      { id: 'bubble', label: 'Bubble to parent', sub: 'Capture and bubble phases are distinct', tone: 'browser' },
      { id: 'parent', label: 'Stable list listener', sub: 'Inspect target and closest control', tone: 'teal' },
      { id: 'action', label: 'Delete or ignore', sub: 'Filter by an explicit data attribute', tone: 'warn' },
    ],
    edges: [
      { from: 'target', to: 'bubble', label: 'event travels' },
      { from: 'bubble', to: 'parent', label: 'delegated listener' },
      { from: 'parent', to: 'action', label: 'match / ignore' },
    ],
    textFallback: 'A delegated listener on a stable ancestor receives bubbled events from current and future descendants. The handler must identify the intended control and avoid unnecessary propagation changes.',
    mermaidSource: `flowchart LR
      Target[Clicked button] --> Bubble[Bubble to stable parent]
      Bubble --> Parent[One delegated listener]
      Parent --> Action[Delete or ignore]`,
  },
  {
    id: 'DIAG-DOM-SAFE',
    chapterId: 'CH09',
    title: 'Text Nodes, Not HTML Strings',
    layout: 'layers',
    objective: 'Contrast unsafe HTML parsing with safe node construction and batched fragment insertion.',
    nodes: [
      { id: 'input', label: 'Untrusted username', sub: 'Treat as data, not markup', tone: 'warn' },
      { id: 'text', label: 'textContent', sub: 'Creates a text node', tone: 'teal' },
      { id: 'fragment', label: 'DocumentFragment', sub: 'Collect nodes off-document', tone: 'browser' },
      { id: 'append', label: 'append(fragment)', sub: 'Move children in one insertion', tone: 'core' },
    ],
    edges: [
      { from: 'input', to: 'text', label: 'safe text' },
      { from: 'text', to: 'fragment', label: 'build nodes' },
      { from: 'fragment', to: 'append', label: 'insert once' },
    ],
    textFallback: 'Use createElement and textContent for untrusted text. Collect nodes in a DocumentFragment and append the fragment to avoid repeated HTML parsing and document insertions.',
    mermaidSource: `flowchart LR
      Input[Untrusted username] --> Text[textContent: text node]
      Text --> Fragment[DocumentFragment]
      Fragment --> Append[append fragment once]`,
  },
  {
    id: 'DIAG-DIALOG-FOCUS',
    chapterId: 'CH09',
    title: 'The Modal Keyboard Path',
    layout: 'sequence',
    objective: 'Show native modal top-layer behavior alongside deliberate focus and cleanup responsibilities.',
    nodes: [
      { id: 'open', label: 'showModal()', sub: 'Top layer and inert background', tone: 'core' },
      { id: 'focus', label: 'Initial focus', sub: 'Label controls and define tab order', tone: 'browser' },
      { id: 'escape', label: 'Escape / cancel', sub: 'Cancellable close request', tone: 'warn' },
      { id: 'close', label: 'close and restore', sub: 'Return focus and clean up', tone: 'teal' },
    ],
    edges: [
      { from: 'open', to: 'focus', label: 'enter dialog' },
      { from: 'focus', to: 'escape', label: 'keyboard interaction' },
      { from: 'escape', to: 'close', label: 'dismiss deliberately' },
    ],
    textFallback: 'showModal provides top-layer and inert-background behavior. Authors still need to design initial focus, keyboard order, Escape handling, focus restoration, and cleanup.',
    mermaidSource: `sequenceDiagram
      participant O as showModal
      participant F as Initial focus
      participant E as Escape or cancel
      participant C as Close and restore
      O->>F: enter dialog
      F->>E: keyboard interaction
      E->>C: dismiss deliberately`,
  },
  {
    id: 'DIAG-WORKER-TRANSFER',
    chapterId: 'CH11',
    title: 'Copy, Transfer, or Share a Buffer',
    layout: 'flow',
    objective: 'Distinguish structured-clone copying, ownership transfer, and cross-origin-isolated shared memory.',
    nodes: [
      { id: 'clone', label: 'Structured clone', sub: 'Copies data between agents', tone: 'core' },
      { id: 'transfer', label: 'Transfer list', sub: 'Moves ownership; sender detaches', tone: 'teal' },
      { id: 'shared', label: 'SharedArrayBuffer', sub: 'Shared memory with isolation and Atomics', tone: 'warn' },
      { id: 'owner', label: 'Clear ownership', sub: 'Do not read a detached sender buffer', tone: 'browser' },
    ],
    edges: [
      { from: 'clone', to: 'owner', label: 'copy cost' },
      { from: 'transfer', to: 'owner', label: 'single owner' },
      { from: 'shared', to: 'owner', label: 'synchronize access' },
    ],
    textFallback: 'Structured clone copies a buffer, transfer moves ownership and detaches the sender, and SharedArrayBuffer requires cross-origin isolation plus synchronization.',
    mermaidSource: `flowchart LR
      Clone[Structured clone: copy] --> Owner[Clear ownership]
      Transfer[Transfer list: detach sender] --> Owner
      Shared[SharedArrayBuffer: isolate and synchronize] --> Owner`,
  },
  {
    id: 'DIAG-HIDPI-CANVAS',
    chapterId: 'CH11',
    title: 'CSS Pixels and Bitmap Pixels',
    layout: 'layers',
    objective: 'Separate canvas CSS dimensions from backing-store resolution and drawing transforms.',
    nodes: [
      { id: 'css', label: 'CSS display size', sub: 'Controls layout, not bitmap resolution', tone: 'core' },
      { id: 'ratio', label: 'devicePixelRatio', sub: 'Scale backing store for sharpness', tone: 'browser' },
      { id: 'bitmap', label: 'canvas width / height', sub: 'Set backing bitmap dimensions', tone: 'teal' },
      { id: 'transform', label: 'ctx.setTransform', sub: 'Scale drawing coordinates after resize', tone: 'warn' },
    ],
    edges: [
      { from: 'css', to: 'ratio', label: 'choose display size' },
      { from: 'ratio', to: 'bitmap', label: 'scale resolution' },
      { from: 'bitmap', to: 'transform', label: 'set drawing transform' },
    ],
    textFallback: 'Canvas CSS size and backing bitmap size are different. Scale the bitmap for device pixel ratio and set the drawing transform after resizing the canvas.',
    mermaidSource: `flowchart LR
      CSS[CSS display size] --> Ratio[devicePixelRatio]
      Ratio --> Bitmap[canvas backing bitmap]
      Bitmap --> Transform[setTransform drawing scale]`,
  },
  {
    id: 'DIAG-STATE-MACHINE',
    chapterId: 'CH16',
    title: 'One Status, Explicit Transitions',
    layout: 'state',
    objective: 'Replace contradictory boolean flags with a discriminated request state and legal events.',
    nodes: [
      { id: 'idle', label: 'idle', sub: 'No request in flight', tone: 'core' },
      { id: 'loading', label: 'loading', sub: 'Request in flight', tone: 'browser' },
      { id: 'success', label: 'success', sub: 'Result data available', tone: 'teal' },
      { id: 'error', label: 'error', sub: 'Failure payload available', tone: 'warn' },
    ],
    edges: [
      { from: 'idle', to: 'loading', label: 'requestStarted' },
      { from: 'loading', to: 'success', label: 'requestSucceeded' },
      { from: 'loading', to: 'error', label: 'requestFailed' },
      { from: 'success', to: 'loading', label: 'retry' },
      { from: 'error', to: 'loading', label: 'retry' },
    ],
    textFallback: 'A request has one explicit status at a time. Events move it between idle, loading, success, and error states, making contradictory loading and error badges unrepresentable.',
    mermaidSource: `stateDiagram-v2
      [*] --> Idle
      Idle --> Loading: requestStarted
      Loading --> Success: requestSucceeded
      Loading --> Error: requestFailed
      Success --> Loading: retry
      Error --> Loading: retry`,
  },
  {
    id: 'DIAG-TEST-REGRESSION',
    chapterId: 'CH13',
    title: 'Controlled Time and Observable State',
    layout: 'sequence',
    objective: 'Replace scheduler-dependent sleeps with controlled time and assertions about public behavior.',
    nodes: [
      { id: 'arrange', label: 'Arrange', sub: 'Reset state and inject clock or RNG', tone: 'core' },
      { id: 'act', label: 'Act', sub: 'Advance fake time or trigger the controlled clock', tone: 'browser' },
      { id: 'assert', label: 'Assert', sub: 'Check rendered text or aria state', tone: 'teal' },
      { id: 'cleanup', label: 'Clean up', sub: 'Reset timers, mocks, and DOM roots', tone: 'warn' },
    ],
    edges: [
      { from: 'arrange', to: 'act', label: 'controlled input' },
      { from: 'act', to: 'assert', label: 'observable result' },
      { from: 'assert', to: 'cleanup', label: 'repeatable order' },
    ],
    textFallback: 'Deterministic tests control time and random inputs, reset shared state, and assert observable behavior rather than sleeping for an assumed scheduler delay.',
    mermaidSource: `sequenceDiagram
      participant A as Arrange and inject inputs
      participant X as Act with controlled time
      participant S as Assert observable state
      participant C as Clean up
      A->>X: controlled input
      X->>S: observable result
      S->>C: repeatable order`,
  },
];
