import type { ConceptLesson } from '../../types/schema';

export const CH03B_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-03-05',
    chapterId: 'CH03',
    order: 5,
    title: 'Pure Functions, Side Effects & Referential Transparency',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['Community Pattern', 'ECMA-262'],
    prerequisites: ['LES-03-01'],
    openingProblem: {
      scenario: 'A shopping cart helper applyDiscount(cart) silently mutates cart.total directly AND reads Date.now() to check whether a weekend coupon applies. Two identical unit tests pass on Saturday and fail on Monday.',
      question: 'Why did a seemingly simple 5-line function become flaky across days and callers?',
      reveal: 'It had two hidden side effects/external dependencies: mutating its caller’s object AND reading the system clock implicitly. Passing `nowMs` explicitly and returning a fresh object makes the function deterministic and effortlessly testable.',
    },
    whatItIs: 'A **pure function** obeys two strict rules: (1) given the same arguments, it always returns the exact same output (determinism), and (2) it produces zero observable side effects — it does not mutate caller arguments, change global variables, write to `localStorage`, touch the DOM, log to stdout, or fire network requests. **Referential transparency** means you can mentally replace a call like `add(2, 3)` with its result `5` anywhere without changing program behavior.',
    whyItExists: 'Real applications obviously need side effects (rendering pixels, calling APIs, saving files). Separating *pure calculation cores* ("functional core") from thin *effectful shells* ("imperative shell") isolates bugs where they are hardest to reproduce — letting 90% of business rules run in millisecond unit tests without mocks, timers, or browsers.',
    internals: 'JavaScript passes primitives by value and object/array arguments by sharing their heap reference pointer. Therefore a function receiving `items` cannot rely on the language to stop accidental `items.push(...)` or `items.sort(...)` mutation. Discipline — copying inputs with spread, `slice()`, `toSorted()`, or `Object.freeze()` in tests — enforces purity at runtime.',
    examples: [
      {
        id: 'EX-L03-05-A',
        label: 'Impure Mutation vs Pure Immutable Calculation',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function applyCouponPure(subtotalPaise, couponCode, isWeekend) {
  const rate = couponCode === 'WEEKEND10' && isWeekend ? 0.1 : 0;
  const discount = Math.round(subtotalPaise * rate);
  return { subtotalPaise, discount, totalPaise: subtotalPaise - discount };
}

console.log(applyCouponPure(10000, 'WEEKEND10', true));
console.log(applyCouponPure(10000, 'WEEKEND10', false));`,
        expectedOutput: '{ subtotalPaise: 10000, discount: 1000, totalPaise: 9000 }\n{ subtotalPaise: 10000, discount: 0, totalPaise: 10000 }',
        caption: 'Injecting `isWeekend` as an explicit argument removes clock flakiness completely — tests pass identically on Monday and Sunday.',
        annotations: [
          { line: 1, note: 'All external inputs (amount, coupon, calendar rule) arrive explicitly through parameters.' },
          { line: 3, note: 'Integer rounding keeps minor currency units exact without float drift.' },
          { line: 4, note: 'Returns a brand-new object leaving caller state untouched.' },
        ],
      },
      {
        id: 'EX-L03-05-B',
        label: 'Avoiding Accidental Argument Mutation',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function topThree(scores) {
  return scores.toSorted((a, b) => b - a).slice(0, 3);
}
const raw = [42, 91, 67, 88, 55];
console.log(topThree(raw), raw.length, raw[0]);`,
        expectedOutput: '[ 91, 88, 67 ] 5 42',
        caption: 'ES2023 `.toSorted()` keeps `raw` intact at index 0 (`42`) instead of reordering the caller’s array silently.',
        annotations: [
          { line: 2, note: '`.toSorted()` allocates a copy before sorting; `.slice(0, 3)` returns a trimmed copy.' },
          { line: 5, note: 'Caller’s original `raw[0]` remains `42` — safe for React/state equality comparisons.' },
        ],
      },
    ],
    whenToUse: ['Pricing, tax, validation, sorting, filtering, parsers, reducers, and state transitions.', 'Any logic unit-tested without browser APIs or network calls.'],
    whenNotToUse: ['I/O boundaries (`fetch`, DOM painting, IndexedDB, timers) where side effects are the actual goal — keep those thin and explicit.'],
    alternatives: [{ name: 'Controlled local mutation inside a fresh copy', tradeoffs: 'Mutating an array created inside the same function (never escaping before return!) stays externally pure while avoiding extra allocations in hot loops.' }],
    commonMistakes: ['Calling `arr.sort()`, `arr.reverse()`, or `arr.splice()` directly on a parameter array.', 'Reading `Date.now()`, `Math.random()`, or `localStorage` silently inside a "helper" function.', 'Assuming `const obj = ...` makes object properties immutable (`const` locks the binding, not the heap properties!).'],
    edgeCases: ['`console.log()` inside a calculation is technically a side effect.', 'Functions returning objects containing shared nested sub-objects leak mutation risk unless nested fields are copied too.'],
    realWorldUse: 'Checkout calculators (ST-03), SKU lookup matrices (ST-12), and Undo/Redo document reducers (ST-15) all rely on pure state functions so UI bugs stay trivially reproducible.',
    revisionSummary: ['Pure = deterministic output + zero observable side effects.', 'Pass clock/randomness (`nowMs`, `rng`) as parameters to crush flaky tests.', 'Isolate impure I/O (DOM, fetch, storage) at the outer edges of your module.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-ELOQUENT'],
  },
  {
    id: 'LES-03-06',
    chapterId: 'CH03',
    order: 6,
    title: 'Function Composition, Partial Application & Currying',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['Community Pattern', 'ECMA-262'],
    prerequisites: ['LES-03-05'],
    openingProblem: {
      scenario: 'Three different pages repeat the exact same string cleanup: `const slug = s.trim().toLowerCase().replaceAll(" ", "-");` — slightly inconsistently across files.',
      question: 'How can small single-purpose functions combine into reusable pipelines without nested parentheses becoming unreadable?',
      reveal: 'Composing tiny unary functions with a left-to-right `pipe()` helper turns nested `c(b(a(x)))` calls into crisp linear steps: `pipe(trim, lower, slugify)(input)`.',
    },
    whatItIs: '**Composition** feeds the output of one function directly into the next. **Partial application** pre-fills one or more arguments of a function, returning a specialized function expecting the remaining arguments (`const addTax = multiplyBy(1.18)`). **Currying** transforms an N-argument function `f(a, b, c)` into a chain of single-argument functions `f(a)(b)(c)`.',
    whyItExists: 'Configuring reusable behavior once (such as a logger bound to `"API"` or a formatter bound to `"en-IN"`) avoids repeating boilerplate arguments everywhere while preserving clear naming.',
    internals: 'Every curried or partially applied factory simply returns a closure capturing the pre-supplied arguments inside its `[[Environment]]` record. Note JavaScript does NOT automatically auto-curry multi-argument functions like Haskell — you opt in explicitly when readability genuinely improves.',
    examples: [
      {
        id: 'EX-L03-06-A',
        label: 'Left-to-Right pipe() + Partial Configuration',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const pipe = (...fns) => (initial) => fns.reduce((val, fn) => fn(val), initial);
const trim = (s) => s.trim();
const lower = (s) => s.toLowerCase();
const replaceWith = (from, to) => (s) => s.replaceAll(from, to);

const toSlug = pipe(trim, lower, replaceWith(' ', '-'));
console.log(toSlug('  Hello Trace JS  '));`,
        expectedOutput: 'hello-trace-js',
        caption: '`replaceWith(" ", "-")` returns a specialized 1-argument function fitting straight into `pipe(...)`.',
        annotations: [
          { line: 1, note: 'reduce threads `val` left-to-right through every function in `fns`.' },
          { line: 4, note: 'Partially applied configuration function: first call configures, second transforms string.' },
          { line: 6, note: 'Reads top-to-bottom / left-to-right like the real transformation order.' },
        ],
      },
      {
        id: 'EX-L03-06-B',
        label: 'Practical Logger Factory via Currying',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const makeFormatter = (prefix) => (msg) => \`[\${prefix}] \${msg}\`;
const authLog = makeFormatter('AUTH');
const netLog = makeFormatter('NET');
console.log(authLog('Signed in'), netLog('200 OK'));`,
        expectedOutput: '[AUTH] Signed in [NET] 200 OK',
        caption: 'Curried factories eliminate repetitive prefix arguments cleanly across modules.',
        annotations: [
          { line: 1, note: 'Inner arrow closes over `prefix` so each created logger remembers its own tag.' },
          { line: 4, note: 'Both loggers remain completely independent without global state.' },
        ],
      },
    ],
    whenToUse: ['Configuring reusable callbacks (`.filter(hasRole("admin"))`, formatters, validators).', 'Linear data-transformation stages where intermediate names add clarity.'],
    whenNotToUse: ['Deeply nested currying chains (`a(b)(c)(d)(e)`) that obscure simple arithmetic or make stack traces noisy for teammates.'],
    alternatives: [{ name: 'Plain named helper function', tradeoffs: 'Often clearer and easier to step through in DevTools than clever point-free pipelines.' }],
    commonMistakes: ['Passing a multi-arg function like `parseInt` straight into `.map(parseInt)` — `.map` supplies `(value, index)` so `parseInt("10", 1)` returns `NaN`!'],
    edgeCases: ['`pipe()` with zero functions acts as the identity function returning `initial` unchanged.'],
    realWorldUse: 'Middleware stacks, event-handler factories (`onClick(handleDelete(item.id))`), and reusable array predicates across real web dashboards.',
    revisionSummary: ['`pipe()` runs left-to-right (`reduce`); `compose()` runs right-to-left (`reduceRight`).', 'Partial application beats passing redundant config args at every call site.', 'Wrap callbacks explicitly (`s => parseInt(s, 10)`) to avoid `.map` extra-arg bugs.'],
    linkedQuestionIds: [],
    sources: ['SRC-ELOQUENT', 'SRC-ECMA262'],
  },
  {
    id: 'LES-03-07',
    chapterId: 'CH03',
    order: 7,
    title: 'Callbacks, Higher-Order Functions & Inversion of Control',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-03-01'],
    openingProblem: {
      scenario: 'A developer passes `processPayment` as a callback to a third-party retry helper. Later they discover the helper accidentally invoked the callback **twice** on a timeout, charging the customer twice.',
      question: 'What architectural risk appears whenever you hand a callback function to another function to call later?',
      reveal: '**Inversion of Control**: you surrender control over *when*, *how many times*, *with what `this`*, and *whether* errors are caught when invoking your callback. That exact risk is why Promises were invented to reclaim control!',
    },
    whatItIs: 'A **higher-order function (HOF)** either accepts a function as an argument (a **callback**, e.g., `array.filter(fn)`, `el.addEventListener("click", fn)`, `setTimeout(fn, 100)`) or returns a new function. Synchronous callbacks execute immediately before the HOF returns; asynchronous callbacks wait in a browser/Node queue until an event or timer fires.',
    whyItExists: 'HOFs separate *iteration/orchestration boilerplate* (looping, event subscription, retrying) from *domain policy* (what to match, how to react to a click).',
    internals: 'Passing `fn` without parentheses transfers a reference to the function object itself — adding `()` invokes it immediately and passes its *return value* instead (one of the top 3 beginner DOM bugs!).',
    examples: [
      {
        id: 'EX-L03-07-A',
        label: 'Building Your Own filter() HOF',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function myFilter(items, predicate) {
  const out = [];
  for (let i = 0; i < items.length; i++) {
    if (predicate(items[i], i, items)) out.push(items[i]);
  }
  return out;
}
console.log(myFilter([5, 12, 3, 20], (n) => n >= 10));`,
        expectedOutput: '[ 12, 20 ]',
        caption: 'Writing `myFilter` once removes all mystery behind built-in `.filter()`, `.map()`, and `.some()`.',
        annotations: [
          { line: 1, note: '`predicate` is a callback function describing the yes/no test.' },
          { line: 4, note: 'Passing `(item, index, array)` mirrors native `Array.prototype.filter` contract.' },
        ],
      },
      {
        id: 'EX-L03-07-B',
        label: 'Passing Function Reference vs Accidental Immediate Call',
        role: 'failure',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function runTwice(fn) {
  fn();
  fn();
}
let count = 0;
runTwice(() => { count += 1; }); // GOOD: passes callback
console.log(count);`,
        expectedOutput: '2',
        caption: 'Writing `runTwice(inc())` passes `undefined` instead of `inc` and throws `TypeError: fn is not a function`.',
        annotations: [
          { line: 6, note: 'Wrap args in an arrow `() => doWork(id)` whenever you need to pass parameters later.' },
          { line: 7, note: '`count` increments inside each deferred call → `2`.' },
        ],
      },
    ],
    whenToUse: ['Array transforms (`map`, `filter`, `reduce`, `find`), event listeners, timers, and custom iteration helpers.'],
    whenNotToUse: ['Multi-step async sequences — prefer Promises + `async/await` to avoid callback nesting and inversion-of-control bugs.'],
    alternatives: [{ name: 'Promises / AbortSignal', tradeoffs: 'Promises guarantee at-most-once settlement and composable error propagation.' }],
    commonMistakes: ['Writing `btn.addEventListener("click", save())` instead of `btn.addEventListener("click", save)`.', 'Forgetting `return` inside curly-braced arrow callbacks (`items.map(x => { x * 2 })` yields `[undefined, ...]`).'],
    edgeCases: ['Native `Array.prototype.forEach` ignores `await` inside an `async` callback and cannot be stopped with `break`!'],
    realWorldUse: 'Every DOM listener, `ResizeObserver`, `IntersectionObserver`, and array rendering transform inside Trace relies on higher-order callbacks.',
    revisionSummary: ['HOF = takes or returns a function.', 'Pass `fn` (reference), not `fn()` (result), when deferring execution.', 'Watch for Inversion of Control — prefer Promises for async coordination.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-YDKJSY'],
  },
  {
    id: 'LES-03-08',
    chapterId: 'CH03',
    order: 8,
    title: 'Recursion, Base Cases & Safe Iterative Alternatives',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-03-01'],
    openingProblem: {
      scenario: 'A recursive DOM walker handles normal web pages effortlessly, then throws `RangeError: Maximum call stack size exceeded` on a deeply nested 20,000-node HTML document.',
      question: 'Why does JavaScript overflow the call stack on deep recursion even when the algorithm terminates mathematically?',
      reveal: 'Every nested call pushes a new frame onto the Call Stack until returning. Even though ES2015 specified Proper Tail Calls, most major JS engines (V8/Chromium, SpiderMonkey) deliberately do NOT ship PTC — so deep linear recursion overflows!',
    },
    whatItIs: '**Recursion** solves a problem by reducing it to smaller identical subproblems until hitting a **base case** that returns directly without recursing. It shines naturally on **tree/graph data** (nested JSON, DOM subtrees, file folders, comment threads) where depth is modest.',
    whyItExists: 'Some hierarchical structures have arbitrary nesting depth that cannot be written with a fixed number of nested `for` loops.',
    internals: 'Each call allocates a fresh Execution Context frame storing local parameters and return address. Once the base case returns, frames unwind LIFO returning accumulated results. Converting recursion into an explicit heap `stack = [root]` array loop keeps Call Stack depth at O(1) while handling millions of nodes safely!',
    examples: [
      {
        id: 'EX-L03-08-A',
        label: 'Recursive Tree Sum (Clean for Modest Depth)',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function countNodes(node) {
  let total = 1;
  for (const child of node.children ?? []) {
    total += countNodes(child);
  }
  return total;
}
const tree = { children: [{}, { children: [{}] }] };
console.log(countNodes(tree));`,
        expectedOutput: '4',
        caption: 'Base case is implicit when `node.children` is empty or undefined — loop runs 0 times and returns `1`.',
        annotations: [
          { line: 2, note: 'Count the current node itself first.' },
          { line: 4, note: 'Recurse on every smaller child subtree; each frame owns its own isolated `total`.' },
        ],
      },
      {
        id: 'EX-L03-08-B',
        label: 'Stack-Safe Iterative Tree Walker (Zero Overflow Risk)',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function countNodesIterative(root) {
  const stack = [root];
  let total = 0;
  while (stack.length > 0) {
    const cur = stack.pop();
    total += 1;
    for (const child of cur.children ?? []) stack.push(child);
  }
  return total;
}
console.log(countNodesIterative({ children: [{}, { children: [{}] }] }));`,
        expectedOutput: '4',
        caption: 'Moving the stack onto the JS Heap array lets you walk 500,000 nested nodes with zero `RangeError`.',
        annotations: [
          { line: 2, note: 'Heap array replaces the finite engine Call Stack.' },
          { line: 5, note: 'LIFO `.pop()` produces identical DFS traversal order safely.' },
        ],
      },
    ],
    whenToUse: ['Tree traversals of bounded depth (ASTs, JSON schemas, small comment threads, chapter hierarchies).'],
    whenNotToUse: ['Linear loops (`sum 1..100000`) or untrusted user-supplied deeply nested trees — use explicit heap stacks or `while` loops!'],
    alternatives: [{ name: 'Explicit heap stack/queue', tradeoffs: 'Slightly more verbose code in exchange for complete immunity to call stack overflows and easy pause/resume.' }],
    commonMistakes: ['Missing or unreachable base case (`n - 1` skipping `n === 0` when `n` starts negative!).', 'Assuming tail recursion avoids stack overflow across V8/Node/Firefox.'],
    edgeCases: ['Cyclic object graphs crash naive walkers forever — track visited objects inside a `WeakSet` or `Set`!'],
    realWorldUse: 'DOM serialization, nested sidebar TOCs, JSON deep validators, and DAG prerequisite cycle detection (`tests/dag.test.ts` in Trace!).',
    revisionSummary: ['Every recursion needs a guaranteed base case moving strictly closer to termination.', 'Do not rely on tail-call optimization in V8/SpiderMonkey.', 'Switch to an explicit heap `stack = [root]` for arbitrary/untrusted depths.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-ELOQUENT'],
  },
];
