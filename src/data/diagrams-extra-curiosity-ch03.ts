import type { ConceptDiagramSpec } from '../types/schema';

export const CURIOSITY_CH03_DIAGRAMS: ConceptDiagramSpec[] = [
  {
    id: 'DIAG-CURIOSITY-CH03-FUNCTION-ACTORS',
    chapterId: 'CH03',
    title: 'Three Function Actors and Their Hidden Props',
    layout: 'layers',
    objective: 'Compare declarations, expressions, and arrows by hoisting, construction, and this-binding behavior.',
    nodes: [
      { id: 'declaration', label: 'Function declaration', sub: 'Name + body hoisted; dynamic this; constructable', tone: 'core' },
      { id: 'expression', label: 'Function expression', sub: 'Binding initialized at evaluation; dynamic this; constructable', tone: 'browser' },
      { id: 'arrow', label: 'Arrow function', sub: 'Lexical this; no own arguments; not constructable', tone: 'teal' },
      { id: 'call', label: 'Call site', sub: 'A function object can be stored, passed, returned, or invoked', tone: 'warn' },
    ],
    textFallback: 'Declarations and expressions have different initialization behavior but can be constructed and receive a call receiver. Arrow functions capture lexical this and cannot be called with new.',
    mermaidSource: `flowchart TD
      Declaration[Declaration: hoisted body + dynamic this] --> Call[Call site]
      Expression[Expression: initialized binding + dynamic this] --> Call
      Arrow[Arrow: lexical this + no new] --> Call`,
  },
  {
    id: 'DIAG-CURIOSITY-CH03-SCOPE-MAP',
    chapterId: 'CH03',
    title: 'Lexical Address versus Caller Address',
    layout: 'flow',
    objective: 'Show why a function reads variables from where it was written rather than where it was called.',
    nodes: [
      { id: 'author', label: 'Function written here', sub: '[[Environment]] points to outer scope', tone: 'core' },
      { id: 'caller', label: 'Function called here', sub: 'A different local tax binding', tone: 'warn' },
      { id: 'lookup', label: 'Name lookup', sub: 'Walk lexical outer links', tone: 'browser' },
      { id: 'answer', label: 'Author’s tax = 0.05', sub: 'Caller’s tax = 0.20 is not consulted', tone: 'teal' },
    ],
    edges: [
      { from: 'author', to: 'lookup', label: 'hidden environment' },
      { from: 'caller', to: 'lookup', label: 'call does not rewrite it' },
      { from: 'lookup', to: 'answer', label: 'resolve' },
    ],
    textFallback: 'A function’s hidden environment points to its lexical authoring scope. Calling it from a scope with a same-named local variable does not change which binding it reads.',
    mermaidSource: `flowchart LR
      Author[Function written here] --> Lookup[Name lookup]
      Caller[Function called here] -. call does not rewrite environment .-> Lookup
      Lookup --> Answer[Author scope binding]`,
  },
  {
    id: 'DIAG-CURIOSITY-CH03-PURITY-FIREWALL',
    chapterId: 'CH03',
    title: 'A Firewall Between Calculation and Consequences',
    layout: 'layers',
    objective: 'Separate deterministic business rules from I/O and shared-state side effects.',
    nodes: [
      { id: 'inputs', label: 'Explicit inputs', sub: 'cart, coupon, nowMs, random seed', tone: 'core' },
      { id: 'core', label: 'Pure calculation core', sub: 'Same inputs → same output; no external writes', tone: 'teal' },
      { id: 'result', label: 'New result value', sub: 'Easy to inspect, test, and reuse', tone: 'browser' },
      { id: 'shell', label: 'Effectful shell', sub: 'DOM, fetch, storage, timers, logging', tone: 'warn' },
    ],
    edges: [
      { from: 'inputs', to: 'core', label: 'pass explicitly' },
      { from: 'core', to: 'result', label: 'return' },
      { from: 'result', to: 'shell', label: 'render or save deliberately' },
    ],
    textFallback: 'A pure calculation receives explicit inputs and returns a new value. DOM, network, storage, timers, and logging belong in a separate effectful shell.',
    mermaidSource: `flowchart LR
      Inputs[Explicit inputs] --> Core[Pure calculation core]
      Core --> Result[New result value]
      Result --> Shell[Effectful shell: DOM / fetch / storage]`,
  },
  {
    id: 'DIAG-CURIOSITY-CH03-RECURSION-STAIRS',
    chapterId: 'CH03',
    title: 'Two Staircases for a Nested Tree',
    layout: 'flow',
    objective: 'Compare engine call-stack recursion with an explicit heap stack for deep traversal.',
    nodes: [
      { id: 'tree', label: 'Nested tree', sub: 'Children contain smaller subtrees', tone: 'core' },
      { id: 'recursive', label: 'Recursive calls', sub: 'Each nested call adds a call-stack frame', tone: 'warn' },
      { id: 'base', label: 'Leaf / base case', sub: 'Return values unwind LIFO', tone: 'teal' },
      { id: 'heap', label: 'Explicit stack = [root]', sub: 'Heap array can grow without call-stack overflow', tone: 'browser' },
    ],
    edges: [
      { from: 'tree', to: 'recursive', label: 'modest depth' },
      { from: 'recursive', to: 'base', label: 'smaller subtree' },
      { from: 'tree', to: 'heap', label: 'deep or untrusted depth' },
      { from: 'heap', to: 'base', label: 'visit / pop' },
    ],
    textFallback: 'Recursion uses call-stack frames for smaller subproblems. An explicit heap stack can traverse deep trees without relying on call-stack depth or tail-call optimization.',
    mermaidSource: `flowchart LR
      Tree[Nested tree] --> Recursive[Recursive call frames]
      Recursive --> Leaf[Leaf returns]
      Tree --> Heap[Explicit heap stack]
      Heap --> Leaf`,
  },
];
