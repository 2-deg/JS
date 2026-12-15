// Predefined inert JSON fixtures powering all 5 interactive educational visualizations.
// ZERO learner code execution — every step is a pre-authored, manually verified state snapshot.

export interface LoopStep {
  activeLine: number;
  title: string;
  explanation: string;
  stack: string[];
  microtasks: string[];
  tasks: string[];
  consoleOut: string[];
  paintDue: boolean;
}

export const VIZ_LOOP_CODE = [
  "console.log('1:sync');",
  'setTimeout(() => {',
  "  console.log('5:timeout');",
  '}, 0);',
  'Promise.resolve().then(() => {',
  "  console.log('3:microtask-1');",
  "  queueMicrotask(() => console.log('4:microtask-2'));",
  '});',
  "console.log('2:sync-end');",
];

export const VIZ_LOOP_STEPS: LoopStep[] = [
  {
    activeLine: 0,
    title: 'Initial Script Task',
    explanation: 'The script enters the Call Stack as the current task and runs synchronously.',
    stack: ['<script>', "console.log('1:sync')"],
    microtasks: [],
    tasks: [],
    consoleOut: ['1:sync'],
    paintDue: false,
  },
  {
    activeLine: 1,
    title: 'Timer Scheduled to Task Queue',
    explanation: 'setTimeout hands the callback to the browser timer API. Even with 0ms delay, it lands in the Task Queue — never jumping the current turn.',
    stack: ['<script>', 'setTimeout(cb, 0)'],
    microtasks: [],
    tasks: ['timeout cb (0ms)'],
    consoleOut: ['1:sync'],
    paintDue: false,
  },
  {
    activeLine: 4,
    title: 'Promise Handler Queued as Microtask',
    explanation: 'Promise.resolve() fulfills immediately. Its .then() callback is enqueued in the VIP Microtask Queue, ahead of future tasks and painting.',
    stack: ['<script>', '.then(micro1)'],
    microtasks: ['microtask-1'],
    tasks: ['timeout cb (0ms)'],
    consoleOut: ['1:sync'],
    paintDue: false,
  },
  {
    activeLine: 8,
    title: 'Synchronous Script Finishes',
    explanation: 'The last synchronous line runs. Next, the Call Stack empties — triggering a Microtask Checkpoint before painting or taking another task.',
    stack: ['<script>', "console.log('2:sync-end')"],
    microtasks: ['microtask-1'],
    tasks: ['timeout cb (0ms)'],
    consoleOut: ['1:sync', '2:sync-end'],
    paintDue: false,
  },
  {
    activeLine: 5,
    title: 'Microtask 1 Runs & Enqueues Microtask 2',
    explanation: 'The event loop dequeues microtask-1. Calling queueMicrotask() pushes microtask-2 into the SAME microtask queue being drained!',
    stack: ['microtask-1', 'queueMicrotask(micro2)'],
    microtasks: ['microtask-2'],
    tasks: ['timeout cb (0ms)'],
    consoleOut: ['1:sync', '2:sync-end', '3:microtask-1'],
    paintDue: false,
  },
  {
    activeLine: 6,
    title: 'Microtask Queue Drains Completely',
    explanation: 'The loop cannot move to rendering or setTimeout until the Microtask Queue is empty, so microtask-2 executes right now.',
    stack: ['microtask-2'],
    microtasks: [],
    tasks: ['timeout cb (0ms)'],
    consoleOut: ['1:sync', '2:sync-end', '3:microtask-1', '4:microtask-2'],
    paintDue: true,
  },
  {
    activeLine: 2,
    title: 'Optional Paint, Then Next Task',
    explanation: 'With the microtask queue empty, the browser may paint a frame (~16.6ms @ 60Hz) and then dequeues ONE task: the setTimeout callback.',
    stack: ['timeout cb'],
    microtasks: [],
    tasks: [],
    consoleOut: ['1:sync', '2:sync-end', '3:microtask-1', '4:microtask-2', '5:timeout'],
    paintDue: false,
  },
];

export interface StackClosureStep {
  activeLine: number;
  title: string;
  explanation: string;
  stack: string[];
  heap: string[];
  output: string[];
}

export const VIZ_STACK_CODE = [
  'function makeCounter(start) {',
  '  let count = start;',
  '  return {',
  '    inc: () => ++count,',
  '    get: () => count,',
  '  };',
  '}',
  'const c1 = makeCounter(10);',
  'c1.inc();',
  'console.log(c1.get());',
];

export const VIZ_STACK_STEPS: StackClosureStep[] = [
  {
    activeLine: 7,
    title: 'Call makeCounter(10)',
    explanation: 'A fresh Execution Context for makeCounter is pushed onto the Call Stack. Parameter start receives 10.',
    stack: ['Global Frame', 'makeCounter(start=10)'],
    heap: ['Env#1 { start: 10, count: <TDZ> }'],
    output: [],
  },
  {
    activeLine: 1,
    title: 'Initialize Lexical Binding',
    explanation: 'let count exits the TDZ and is initialized to 10 inside Env#1.',
    stack: ['Global Frame', 'makeCounter(start=10)'],
    heap: ['Env#1 { start: 10, count: 10 }'],
    output: [],
  },
  {
    activeLine: 2,
    title: 'Create Object & Closures',
    explanation: 'Both inc and get store a hidden [[Environment]] pointer to live Env#1 — NOT a frozen copy of the number 10.',
    stack: ['Global Frame', 'makeCounter(start=10)'],
    heap: ['Env#1 { count: 10 }', 'Obj#A { inc -> Env#1, get -> Env#1 }'],
    output: [],
  },
  {
    activeLine: 8,
    title: 'makeCounter Pops — Heap Env Survives!',
    explanation: 'makeCounter finishes and pops off the stack, yet Env#1 stays alive on the Heap because c1 holds Obj#A whose methods reference Env#1.',
    stack: ['Global Frame', 'c1.inc()'],
    heap: ['Env#1 { count: 10 -> 11 }', 'Obj#A { inc -> Env#1, get -> Env#1 }'],
    output: [],
  },
  {
    activeLine: 9,
    title: 'get() Reads Live Mutated Binding',
    explanation: 'c1.get() follows its [[Environment]] link to Env#1 and observes count === 11, proving closures share live bindings.',
    stack: ['Global Frame', 'c1.get()'],
    heap: ['Env#1 { count: 11 }', 'Obj#A { inc -> Env#1, get -> Env#1 }'],
    output: ['11'],
  },
];

export interface ProtoLookupPath {
  prop: string;
  result: string;
  steps: Array<{ node: string; found: boolean; note: string }>;
}

export const VIZ_PROTO_NODES = [
  { id: 'acct', title: 'acct (instance)', props: ['owner: "Asha"', '#balance: 150 (hard private)'] },
  { id: 'Account.prototype', title: 'Account.prototype', props: ['constructor', 'deposit()', 'get balance()'] },
  { id: 'Object.prototype', title: 'Object.prototype', props: ['toString()', 'valueOf()', 'hasOwnProperty()'] },
  { id: 'null', title: 'null', props: ['End of [[Prototype]] chain'] },
];

export const VIZ_PROTO_PATHS: ProtoLookupPath[] = [
  {
    prop: 'owner',
    result: '"Asha" (own property)',
    steps: [
      { node: 'acct', found: true, note: 'Found "owner" directly as an own property on acct. Lookup stops immediately.' },
    ],
  },
  {
    prop: 'deposit',
    result: 'Function deposit() (inherited)',
    steps: [
      { node: 'acct', found: false, note: 'Not an own property on acct. Follow hidden [[Prototype]] link.' },
      { node: 'Account.prototype', found: true, note: 'Found deposit() on Account.prototype! Called with this === acct.' },
    ],
  },
  {
    prop: 'toString',
    result: 'Function toString() (inherited)',
    steps: [
      { node: 'acct', found: false, note: 'Not on acct. Follow [[Prototype]].' },
      { node: 'Account.prototype', found: false, note: 'Not on Account.prototype. Follow [[Prototype]].' },
      { node: 'Object.prototype', found: true, note: 'Found toString() on Object.prototype!' },
    ],
  },
  {
    prop: 'missingProp',
    result: 'undefined',
    steps: [
      { node: 'acct', found: false, note: 'Not on acct.' },
      { node: 'Account.prototype', found: false, note: 'Not on Account.prototype.' },
      { node: 'Object.prototype', found: false, note: 'Not on Object.prototype.' },
      { node: 'null', found: false, note: 'Reached null — end of chain. Returns undefined.' },
    ],
  },
];

export interface DomPropagationNode {
  id: string;
  label: string;
  phaseNote: string;
}

export const VIZ_DOM_NODES: DomPropagationNode[] = [
  { id: 'window', label: 'window', phaseNote: 'Top-level capture start / bubble end' },
  { id: 'document', label: 'document', phaseNote: 'Root document node' },
  { id: 'ul#task-list', label: 'ul#task-list (delegated)', phaseNote: 'Single receptionist listener lives here' },
  { id: 'button.delete', label: 'button[data-action="delete"]', phaseNote: 'Semantic interactive control' },
  { id: 'svg.icon', label: 'svg (clicked icon)', phaseNote: 'event.target (deepest clicked node)' },
];

export interface RenderScenario {
  id: 'thrash' | 'batched';
  label: string;
  totalMs: string;
  summary: string;
  code: string;
  bars: Array<{ label: string; duration: string; segments: Array<{ kind: 'js' | 'layout' | 'paint' | 'comp'; widthClass: string }> }>;
}

export const VIZ_RENDER_SCENARIOS: RenderScenario[] = [
  {
    id: 'thrash',
    label: 'Interleaved Read/Write (Layout Thrashing)',
    totalMs: '44ms (Drops frames!)',
    summary: 'Reading offsetHeight immediately after writing style.width forces the browser to recompute Layout synchronously inside every loop iteration.',
    code: `for (const card of cards) {\n  const h = card.offsetHeight; // Forced Sync Layout!\n  card.style.width = h * 1.5 + 'px';\n}`,
    bars: [
      { label: 'Iter 1', duration: '12ms', segments: [{ kind: 'js', widthClass: 'w-10' }, { kind: 'layout', widthClass: 'w-30' }] },
      { label: 'Iter 2', duration: '12ms', segments: [{ kind: 'js', widthClass: 'w-10' }, { kind: 'layout', widthClass: 'w-30' }] },
      { label: 'Iter 3', duration: '12ms', segments: [{ kind: 'js', widthClass: 'w-10' }, { kind: 'layout', widthClass: 'w-30' }] },
      { label: 'Paint+GPU', duration: '8ms', segments: [{ kind: 'paint', widthClass: 'w-20' }, { kind: 'comp', widthClass: 'w-12' }] },
    ],
  },
  {
    id: 'batched',
    label: 'Batched Reads Then Writes (60fps Smooth)',
    totalMs: '11ms (Fits 16.6ms budget)',
    summary: 'Batch all geometric reads first, then apply writes together using transform/opacity when possible so the browser computes Layout at most once.',
    code: `const heights = cards.map((c) => c.offsetHeight); // 1 read batch\ncards.forEach((c, i) => {\n  c.style.width = heights[i] * 1.5 + 'px'; // 1 write batch\n});`,
    bars: [
      { label: 'Read Batch', duration: '3ms', segments: [{ kind: 'js', widthClass: 'w-12' }] },
      { label: 'Write Batch', duration: '2ms', segments: [{ kind: 'js', widthClass: 'w-8' }] },
      { label: '1x Layout', duration: '3ms', segments: [{ kind: 'layout', widthClass: 'w-15' }] },
      { label: 'Paint+GPU', duration: '3ms', segments: [{ kind: 'paint', widthClass: 'w-8' }, { kind: 'comp', widthClass: 'w-8' }] },
    ],
  },
];

export const VISUALIZATIONS_META = [
  { id: 'VIZ-STACK-01' as const, chapterId: 'CH04', title: 'Call Stack & Closure Heap Stepper', subtitle: 'Watch Env#1 stay alive on the heap after makeCounter() pops off the stack.' },
  { id: 'VIZ-LOOP-02' as const, chapterId: 'CH08', title: 'Browser Event Loop Stepper', subtitle: 'Step through sync execution, Microtask Checkpoint draining, paint, and task selection.' },
  { id: 'VIZ-PROTO-03' as const, chapterId: 'CH06', title: '[[Prototype]] Lookup Walker', subtitle: 'Trace property resolution from an instance up to Account.prototype, Object.prototype, and null.' },
  { id: 'VIZ-DOM-04' as const, chapterId: 'CH09', title: 'DOM Propagation & Delegation Lab', subtitle: 'Toggle capture and stopPropagation() to inspect event.target vs event.currentTarget.' },
  { id: 'VIZ-RENDER-05' as const, chapterId: 'CH13', title: 'Layout Thrashing Comparator', subtitle: 'Contrast interleaved read/write forced layout against batched DOM updates.' },
];
