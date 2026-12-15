import type { ConceptLesson } from '../../types/schema';

export const CH04_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-04-01',
    chapterId: 'CH04',
    order: 1,
    title: 'Execution Contexts, Call Stack & Lexical Environments',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-03-02'],
    openingProblem: {
      scenario: 'Three functions call each other: main() calls loadProfile(), which calls formatName(). When formatName() hits an error, DevTools prints a stack trace with formatName on top and main at the bottom.',
      question: 'How does JavaScript track exactly where to return after each function finishes — and where local variables live while it runs?',
      reveal: 'Every function call pushes a brand-new **Execution Context** (holding its own Lexical Environment, `this` binding, and instruction position) onto the **Call Stack** (LIFO: Last In, First Out). Returning pops the top context and resumes the caller right where it paused.',
    },
    whatItIs: 'An **Execution Context** is the runtime record JavaScript creates to execute code — one Global/Module context at startup, plus one fresh context per function invocation. Each context runs in two phases: the **Creation Phase** (builds the Environment Record, registers hoisted function declarations, creates `var` as `undefined` and `let`/`const` as uninitialized TDZ, binds `this` and outer `[[Environment]]`) and the **Execution Phase** (runs statements line-by-line, assigns values, and pushes callee contexts). The **Call Stack** holds active Execution Contexts; only the very top frame runs right now (single-threaded execution).',
    whyItExists: 'Mastering Execution Contexts dissolves every "magic" JavaScript question at once: why hoisting behaves differently for `var`/`let`/`function`, why recursive calls never overwrite each other’s local `n`, and how browser Event Loop turns wait for an empty Call Stack.',
    internals: 'Each Environment Record contains bindings mapping identifier names to values (or heap object pointers). The `OuterEnv` link points lexically outward. When a function finishes and pops from the Call Stack, its Environment Record becomes garbage-collectible *unless* a returned/stored inner function still references it — which is the exact mechanical birth of a **closure**!',
    doodle: {
      speaker: 'stack',
      mood: 'aha',
      speech: 'Last frame pushed is ALWAYS first frame popped — I never jump into the middle!',
      caption: 'Stack enforces strict LIFO order across synchronous function calls.',
    },
    examples: [
      {
        id: 'EX-L04-01-A',
        label: 'Tracing Call Stack Growth & Unwind Step-by-Step',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function double(n) {
  return n * 2;
}
function addTwoAndDouble(x) {
  const sum = x + 2;
  return double(sum);
}
const result = addTwoAndDouble(3);
console.log(result);`,
        expectedOutput: '10',
        caption: 'Click through each line to watch frames push onto the Call Stack and pop as values return.',
        annotations: [
          { line: 8, note: 'Global frame pushes addTwoAndDouble(x = 3) onto the Call Stack.', stateDelta: 'Stack: [Global, addTwoAndDouble(3)]' },
          { line: 5, note: 'Inside addTwoAndDouble, sum initializes to 5 in its own local Environment Record.', stateDelta: 'sum = 5' },
          { line: 6, note: 'Pushes double(n = 5) on top; addTwoAndDouble pauses waiting for return value.', stateDelta: 'Stack: [Global, addTwoAndDouble, double(5)]' },
          { line: 2, note: 'double returns 10 and pops off the stack — n disappears.', stateDelta: 'Stack: [Global, addTwoAndDouble]' },
          { line: 9, note: 'addTwoAndDouble returns 10 and pops; Global stores result = 10 and logs it.', stateDelta: 'Stack: [Global] | result = 10' },
        ],
        stateTable: {
          caption: 'Call Stack snapshots',
          headers: ['Moment', 'Active Call Stack (bottom → top)', 'Local bindings'],
          rows: [
            ['Start', 'Global', 'result: <uninitialized>'],
            ['Line 5', 'Global → addTwoAndDouble', 'x: 3, sum: 5'],
            ['Line 2', 'Global → addTwoAndDouble → double', 'n: 5'],
            ['Line 9', 'Global', 'result: 10'],
          ],
        },
      },
    ],
    whenToUse: [
      'Trace unfamiliar bugs or stack traces by reading frames top-down (where the error threw → who called it → root entry).',
    ],
    whenNotToUse: [
      'Do not confuse the Call Stack (active synchronous frames) with the Heap (where objects, arrays, and closures persist across frames).',
    ],
    alternatives: [
      { name: 'DevTools Sources Call Stack panel', tradeoffs: 'Inspect real live Execution Context frames and Scope values directly when paused on a breakpoint.' },
    ],
    commonMistakes: [
      'Believing calling a function shares local variables across overlapping recursive calls (every call gets its OWN frame!).',
      'Assuming `setTimeout(fn, 0)` interrupts a running function mid-frame (it waits until the Call Stack is completely empty).',
    ],
    edgeCases: [
      'Async functions split into synchronous prefix (runs on stack) and suspended continuation (resumed later as a microtask).',
      'Stack traces omit async ancestor frames unless the engine stitches async stack traces (DevTools enables this by default).',
    ],
    realWorldUse: 'Reading production error stacks, profiling long synchronous tasks, and reasoning about event-loop timing all depend on this exact stack-frame model.',
    crossCutting: {
      performance: 'Deeply nested allocations and megabyte-long call stacks harm CPU cache locality and risk `RangeError` stack overflow.',
    },
    linkedQuestionIds: ['MCQ-04-01', 'CONCEPT-04-01', 'QB-04-M01', 'QB-04-P01'],
    revisionSummary: [
      'Each function call pushes a fresh Execution Context (Creation Phase → Execution Phase) onto the LIFO Call Stack.',
      'Hoisting arises directly from Creation Phase binding registration.',
      'Single-threaded JS runs strictly the top frame until it returns or throws.',
    ],
    sources: ['SRC-ECMA262', 'SRC-YDKJSY', 'SRC-MDN'],
  },
  {
    id: 'LES-04-02',
    chapterId: 'CH04',
    order: 2,
    title: 'Closures Under the Hood: Live Bindings, Factories & Loop Traps',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-04-01'],
    openingProblem: {
      scenario: 'A classic interview snippet runs for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 10); } and prints "3, 3, 3" instead of "0, 1, 2" — even though the callback was created when i was 0, 1, and 2!',
      question: 'Does a closure snapshot a variable’s value when created, or hold a live reference to the variable binding?',
      reveal: 'A closure holds a **live reference** to the outer Lexical Environment binding — NOT a frozen copy of its value! Because `var i` creates ONE shared binding mutated up to `3` before timers run, all three callbacks read `3`. Switching `var` to `let` creates a fresh binding *per iteration*, printing `0, 1, 2`.',
    },
    whatItIs: 'A **closure** is a function paired with its preserved outer Lexical Environment (`[[Environment]]`). Whenever an inner function outlives its creator (returned from a factory, passed to a timer, saved as a DOM event handler), JavaScript keeps the referenced outer variables alive on the heap so the inner function can keep reading **and mutating** them privately.',
    whyItExists: 'Closures enable true private state without classes (counters, caches, token holders), callback state retention (remembering which button index was clicked), memoization, debounce/throttle utilities, and functional hooks.',
    internals: 'Modern engines (V8, SpiderMonkey, JavaScriptCore) optimize closures using *context analysis*: they only keep variables on the heap if an inner function actually captures them, freeing unreferenced locals immediately. Watch one subtle memory-leak catch though: in V8, if TWO inner closures share the same outer scope and ONE closure holds a huge unused array while the other lives forever on `window`, older engine heuristics could retain that shared scope context longer than expected — clear big unused locals or avoid nesting huge buffers beside long-lived handlers.',
    doodle: {
      speaker: 'vault',
      mood: 'celebrate',
      speech: 'I carry a live backpack to the outer variables — not a photocopy!',
      caption: 'Vault captures the actual live binding, so later updates remain visible through the closure.',
    },
    examples: [
      {
        id: 'EX-L04-02-A',
        label: 'Private Encapsulated State via Closure Factory',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function createCounter(start = 0) {
  let count = start; // private heap binding — unreachable except via returned API
  return {
    inc() { count += 1; return count; },
    dec() { count -= 1; return count; },
    value() { return count; },
  };
}

const a = createCounter(10);
const b = createCounter(0);
console.log(a.inc(), a.inc(), b.inc(), a.value());`,
        expectedOutput: '11 12 1 12',
        caption: 'Each createCounter() call spawns an independent Environment Record — a and b never collide.',
        annotations: [
          { line: 2, note: 'Allocated inside this call’s Environment Record; preserved because returned methods close over it.' },
          { line: 4, note: 'Mutates the live binding count directly and returns the updated value.' },
          { line: 10, note: 'Creates instance a with its own isolated count = 10.', stateDelta: 'a.[count] = 10' },
          { line: 11, note: 'Creates instance b with a completely separate count = 0.', stateDelta: 'b.[count] = 0' },
          { line: 12, note: 'Two increments on a (11, 12), one on b (1), a.value() still 12.' },
        ],
      },
      {
        id: 'EX-L04-02-B',
        label: 'var Shared Binding (3,3,3) vs let Per-Iteration Binding (0,1,2)',
        role: 'failure',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const badFns = [];
for (var i = 0; i < 3; i++) {
  badFns.push(() => i); // all 3 close over the SAME var i!
}
const goodFns = [];
for (let j = 0; j < 3; j++) {
  goodFns.push(() => j); // each iteration creates a FRESH binding j!
}
console.log('var:', badFns.map((f) => f()));
console.log('let:', goodFns.map((f) => f()));`,
        expectedOutput: 'var: [3, 3, 3] | let: [0, 1, 2]',
        caption: 'Switch var to let in loops so every closure captures its own independent iteration binding.',
        annotations: [
          { line: 2, note: 'Single function/global binding i mutated 0 → 1 → 2 → 3.' },
          { line: 3, note: 'All 3 closures point to that exact same live i, which ends at 3.' },
          { line: 6, note: 'ECMA-262 PerIterationEnvironment allocates 3 distinct bindings j=0, j=1, j=2.' },
          { line: 9, note: 'Logs var: [3, 3, 3].' },
          { line: 10, note: 'Logs let: [0, 1, 2].' },
        ],
      },
    ],
    whenToUse: [
      'Use closures for factories with private state, debounce/throttle, memoization caches, event handlers, and module helpers.',
    ],
    whenNotToUse: [
      'Avoid accidentally closing over megabyte DOM nodes/arrays inside long-lived listeners (detach listeners or extract just the small scalar ID!).',
    ],
    alternatives: [
      { name: 'ES2022 Class `#private` fields', tradeoffs: 'Slightly more memory-efficient methods shared on the prototype when creating 10,000+ instances.' },
    ],
    commonMistakes: [
      'Believing closures snapshot primitive values at creation time (they hold LIVE references!).',
      'Forgetting stale-closure bugs in UI callbacks that read an outdated parameter snapshot from an earlier render.',
    ],
    edgeCases: [
      'Storing thousands of closures inside a global array keeps every captured outer variable alive until removed — a classic SPA memory leak.',
      'Even `let` loops work cleanly because ECMA-262 creates a hidden per-iteration environment copying the previous `j`.',
    ],
    realWorldUse: 'Debounce search bars, React hooks (`useState`/`useEffect`), Express middleware factories, and memoized selectors all run on closures.',
    crossCutting: {
      performance: 'When instantiating tens of thousands of identical objects, prefer class prototype methods over recreating fresh closure functions per instance.',
      security: 'Closures hide secrets from casual external property access (`obj.token` is `undefined`), though JS debuggers in the same process can still inspect them.',
    },
    linkedQuestionIds: ['CODING-04-01', 'PREDICT-04-01', 'CONCEPT-04-02', 'QB-04-C01', 'QB-04-I01'],
    revisionSummary: [
      'Closure = function + live `[[Environment]]` reference (NOT a static snapshot).',
      '`for (var i...)` shares one binding (`3, 3, 3`); `for (let j...)` allocates one binding per iteration (`0, 1, 2`).',
      'Watch long-lived closures holding huge unused objects in memory.',
    ],
    sources: ['SRC-ECMA262', 'SRC-YDKJSY', 'SRC-MDN'],
  },
  {
    id: 'LES-04-03',
    chapterId: 'CH04',
    order: 3,
    title: 'The 5 Rules of `this`, Explicit Binding (call/apply/bind) & Method Loss',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-04-01'],
    openingProblem: {
      scenario: 'A developer passes a class method directly into a button handler: btn.addEventListener("click", counter.increment). Clicking throws "Cannot read properties of undefined (reading \'count\')" — even though counter.increment() worked seconds earlier!',
      question: 'Why did removing the parentheses and passing counter.increment lose `this`?',
      reveal: 'For regular functions, `this` is determined at **call time** — not where the method was defined! Extracting `counter.increment` hands the bare function pointer to `addEventListener`, which calls it with `btn` (or `undefined` in timers), NOT `counter`.',
    },
    whatItIs: 'For regular functions, **`this`** follows **four call-site rules plus one lexical exception** (ordered highest precedence to lowest):\n1. **`new` binding:** `new Foo()` binds `this` to the freshly created instance.\n2. **Explicit binding:** `fn.call(ctx, a, b)`, `fn.apply(ctx, [a, b])`, or `fn.bind(ctx)` locks `this` to `ctx`.\n3. **Implicit (method) binding:** `obj.fn()` binds `this` to `obj` (the object immediately left of the dot).\n4. **Default binding:** standalone `fn()` binds `this` to `undefined` in strict mode / ESM (or `globalThis` in sloppy mode).\n5. **Lexical arrow exception:** arrow functions skip rules 1–4 entirely and inherit `this` permanently from their enclosing lexical scope!',
    whyItExists: 'Dynamic `this` lets thousands of object instances share a single method stored once on `Class.prototype` instead of allocating duplicate functions per instance. Explicit `call`/`apply`/`bind` lets you borrow methods safely or lock callbacks.',
    internals: '`fn.bind(ctx, arg1)` returns a **bound exotic function** wrapping `fn`: even calling `boundFn.call(other)` later will NOT override `ctx` (only `new boundFn()` overrides `bind`’s `this`!). Note that `btn.addEventListener("click", handler)` explicitly sets `this` inside regular `handler` to `event.currentTarget` (`btn`) per WHATWG DOM.',
    doodle: {
      speaker: 'pip',
      mood: 'warn',
      speech: 'Don’t ask where I was written — look at the CALL SITE (unless I’m an arrow!).',
      caption: 'Pip checks new → call/apply/bind → object left of dot → default undefined.',
    },
    examples: [
      {
        id: 'EX-L04-03-A',
        label: 'Lost Method `this` Fixed via Arrow Wrapper or .bind()',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const timer = {
  label: 'Pomodoro',
  announce() {
    return \`Running: \${this?.label}\`;
  },
};

const detached = timer.announce;         // loses receiver!
const bound = timer.announce.bind(timer); // locks receiver permanently

console.log(timer.announce()); // implicit: 'Running: Pomodoro'
console.log(detached());       // default strict: 'Running: undefined'
console.log(bound());          // explicit bind: 'Running: Pomodoro'
console.log(detached.call({ label: 'Deep Work' })); // 'Running: Deep Work'`,
        expectedOutput: 'Running: Pomodoro | Running: undefined | Running: Pomodoro | Running: Deep Work',
        caption: 'Pass () => timer.announce() or timer.announce.bind(timer) whenever handing a method to a callback.',
        annotations: [
          { line: 8, note: 'Copies just the function pointer — reference to timer is completely discarded.' },
          { line: 9, note: '.bind(timer) returns a brand-new function whose [[BoundThis]] stays locked to timer.' },
          { line: 11, note: 'Implicit binding: timer sits immediately left of the dot.' },
          { line: 12, note: 'Standalone call in strict mode / ESM sets this = undefined.' },
          { line: 13, note: 'Explicit bound receiver wins even without a dot.' },
          { line: 14, note: '.call(ctx) invokes immediately with one-shot explicit this.' },
        ],
      },
    ],
    whenToUse: [
      'Use regular method shorthand (`save() {}`) on objects and classes that need dynamic `this`.',
      'Use arrow functions for inner callbacks inside methods (`items.map(() => this.prefix + ...)`).',
      'Use `.bind(this)` once when registering a removable DOM listener (`removeEventListener` needs the exact same bound reference!).',
    ],
    whenNotToUse: [
      'Do not call `.call()` or `.bind()` expecting it to change `this` inside an arrow function (arrows ignore explicit `this` silently!).',
      'Do not define object literal methods as arrows if they read `this`.',
    ],
    alternatives: [
      { name: 'Class arrow field (`handleClick = () => { ... }`)', tradeoffs: 'Locks `this` automatically per instance, at the cost of allocating one function object per instance instead of sharing on prototype.' },
    ],
    commonMistakes: [
      'Calling `el.removeEventListener("click", obj.fn.bind(obj))` — `.bind()` creates a NEW function reference every time, so the listener is never removed!',
      'Using `.apply(null, args)` just to spread an array when `fn(...args)` is cleaner.',
    ],
    edgeCases: [
      'Chained access `a.b.fn()` binds `this` to `b` (immediately left of the dot), NOT `a`.',
      'Indirect eval or `(0, obj.fn)()` strips the reference base and triggers default binding (`undefined` in strict mode).',
    ],
    realWorldUse: 'Class components, DOM controller classes, custom EventEmitters, and method borrowing (`Object.prototype.hasOwnProperty.call`) all depend on mastering `this`.',
    crossCutting: {
      compatibility: 'Notice `Object.hasOwn(obj, key)` (ES2022) replaces the verbose `Object.prototype.hasOwnProperty.call(obj, key)` idiom cleanly.',
    },
    linkedQuestionIds: ['MCQ-04-02', 'CONCEPT-04-03', 'QB-04-P02', 'QB-04-D01', 'QB-04-I02'],
    revisionSummary: [
      'Regular function `this` precedence: `new` > `call`/`apply`/`bind` > `obj.fn()` > `undefined` (strict).',
      'Arrow functions ignore all 4 rules and capture lexical `this` permanently.',
      'Save the `.bind()` result in a variable if you later pass it to `removeEventListener`.',
    ],
    sources: ['SRC-ECMA262', 'SRC-YDKJSY', 'SRC-MDN'],
  },
];
