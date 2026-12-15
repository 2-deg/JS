import type { ConceptLesson } from '../../types/schema';

export const CH03_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-03-01',
    chapterId: 'CH03',
    order: 1,
    title: 'Function Forms: Declarations, Expressions, Arrow Functions & Parameters',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-02-02'],
    openingProblem: {
      scenario: 'A learner replaces a regular method greet() inside an object literal with greet: () => "Hi " + this.name. Calling user.greet() suddenly prints "Hi undefined" instead of "Hi Asha".',
      question: 'Why did the arrow function fail to read user.name even though it sits directly inside user?',
      reveal: 'Arrow functions do NOT have their own `this` binding, `arguments` object, or `new` constructor capability! They capture `this` lexically from the surrounding scope — here, the module or global scope where `this.name` is `undefined`.',
    },
    whatItIs: 'Functions are first-class callable objects in JavaScript — you can store them in variables, pass them as arguments, return them from other functions, and attach properties to them. JavaScript gives you three core forms: **Function Declarations** (`function add(a, b) {}`, fully hoisted with body), **Function Expressions** (`const add = function(a, b) {}`, initialized only when reached), and **Arrow Functions** (`const add = (a, b) => a + b`, concise lexical-`this` syntax). Modern parameter lists add **default values** (`b = 1`), **rest parameters** (`...nums` collecting remaining args into a real Array), and **destructuring parameters** (`{ name, role = "viewer" }`).',
    whyItExists: 'Reusing named logic eliminates copy-paste bugs, isolates temporary variables inside local scope, and lets you describe *what* an operation transforms (`.map(x => x * 2)`) cleanly. Arrow functions specifically solved the classic callback bug where inner callbacks lost the outer method’s `this`.',
    internals: 'Every regular function creates a fresh Execution Context with its own `this` receiver, `arguments` array-like object, and Lexical Environment when invoked. Declarations are hoisted *with their body* before line 1 executes inside a script/function, allowing forward calls (`sum(2, 3)` above `function sum()`). Arrow functions omit `[[Construct]]` (calling `new arrow()` throws `TypeError`) and omit own `this`/`arguments`/`super`/`new.target`, resolving those names outward through the lexical scope chain.',
    syntax: {
      pattern: 'function greet(name = "Guest", ...tags) { return `${name}: ${tags.join(", ")}`; }',
      summary: 'Defaults trigger ONLY for `undefined` (not `null`, `0`, or `""`); rest parameters must be the last parameter.',
      parametersOrParts: [
        { name: 'name = "Guest"', detail: 'Default parameter evaluated lazily on every call where the argument is omitted or undefined.' },
        { name: '...tags', detail: 'Rest parameter capturing remaining arguments into a genuine Array (replaces legacy `arguments`).' },
        { name: '() => ({ ok: true })', detail: 'Arrow returning an object literal MUST wrap `{ ... }` in parentheses so JS does not parse a block.' },
      ],
    },
    examples: [
      {
        id: 'EX-L03-01-A',
        label: 'Declaration vs Expression vs Arrow Object Return',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `console.log(square(4)); // 16 — declarations are hoisted completely

function square(n) {
  return n * n;
}

const makeUser = (name, role = 'learner') => ({ name, role });
console.log(makeUser('Asha'));
console.log(makeUser('Kiran', null)); // null does NOT trigger default!`,
        expectedOutput: "16 | { name: 'Asha', role: 'learner' } | { name: 'Kiran', role: null }",
        caption: 'Wrap implicit arrow object returns in parentheses, and remember default parameters only replace undefined.',
        annotations: [
          { line: 1, note: 'Works before line 3 because function declarations hoist both name AND body.' },
          { line: 3, note: 'Named declaration: great for top-level helpers and clear stack traces.' },
          { line: 7, note: 'Parentheses around ({ name, role }) distinguish an object literal from a function block.' },
          { line: 9, note: 'Explicit null is preserved by default parameters — only undefined triggers "learner".' },
        ],
      },
      {
        id: 'EX-L03-01-B',
        label: 'Rest Parameters vs Legacy arguments',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function sumAll(label, ...nums) {
  const total = nums.reduce((acc, n) => acc + n, 0);
  return \`\${label}: \${total}\`;
}
console.log(sumAll('Subtotal', 10, 20, 30));`,
        expectedOutput: 'Subtotal: 60',
        caption: 'Rest parameters (...nums) work in arrow functions too and give you a real Array with .reduce(), .map(), and .filter().',
        annotations: [
          { line: 1, note: 'label captures arg #0; ...nums collects all remaining args into a true Array [10, 20, 30].' },
          { line: 2, note: 'Arrow callback sums values starting from initial accumulator 0.' },
          { line: 5, note: 'Output formats "Subtotal: 60".' },
        ],
      },
    ],
    whenToUse: [
      'Use `function name()` declarations for top-level readable helpers and recursive functions.',
      'Use arrow functions for callbacks (`.map`, event handlers inside classes) where concise syntax or lexical `this` helps.',
    ],
    whenNotToUse: [
      'Do not use arrow functions as object methods that reference `this`, or as constructors called with `new`.',
      'Do not mutate default object/array params expecting isolation — JS re-evaluates defaults fresh per call, which is safe, unlike Python!',
    ],
    alternatives: [
      { name: 'Options object parameter ({ host, port = 4173 })', tradeoffs: 'Self-documenting call sites when a function needs 3+ optional settings.' },
    ],
    commonMistakes: [
      'Writing `const f = x => { a: x }` — JS parses `{ a: x }` as a label inside a block and returns `undefined`!',
      'Using `...rest` before another parameter (`(a, ...rest, b)` is a SyntaxError).',
      'Expecting `function expr` (`const f = function() {}`) to hoist before its `const` line (hits TDZ!).',
    ],
    edgeCases: [
      'Default expressions run lazily at call time and can reference earlier parameters: `(a, b = a * 2) => b`.',
      'Functions missing an explicit `return` return `undefined` automatically.',
    ],
    realWorldUse: 'Array pipelines, React/UI components, event callbacks, and API helpers rely on choosing the right function form daily.',
    crossCutting: {
      accessibility: 'Avoid anonymous inline arrow clutter in huge stack traces — naming exported functions improves debugging speed.',
    },
    linkedQuestionIds: ['MCQ-03-01', 'QB-03-M01', 'QB-03-P01'],
    revisionSummary: [
      'Declarations hoist body + name; expressions follow `const`/`let` TDZ.',
      'Arrow functions capture lexical `this` and cannot be called with `new`.',
      'Defaults trigger only on `undefined`; wrap implicit arrow object returns in `({ ... })`.',
    ],
    sources: ['SRC-ECMA262', 'SRC-MDN', 'SRC-JSINFO'],
  },
  {
    id: 'LES-03-02',
    chapterId: 'CH03',
    order: 2,
    title: 'Scope Chain, Lexical Scoping, Block Scope & Shadowing',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-03-01'],
    openingProblem: {
      scenario: 'A helper function defines const tax = 0.2 inside the function, then calls printTotal() which was written at the top level where const tax = 0.05. Surprisingly, printTotal() uses 0.05 — ignoring the caller’s 0.2!',
      question: 'Why did printTotal() read tax = 0.05 instead of the caller’s tax = 0.2?',
      reveal: 'JavaScript uses **lexical (static) scoping**, not dynamic scoping. Where a function is **written** in source code decides its outer scope chain — never where it happens to be **called**!',
    },
    whatItIs: 'Scope determines where an identifier is visible and alive. JavaScript has three scope layers: **Global/Module scope** (module-level bindings stay private to the file in ESM!), **Function scope**, and **Block scope** (`{ ... }` for `let`, `const`, `class`, and block-scoped functions in strict mode). When resolving a variable name, the engine starts at the innermost scope and walks outward step-by-step along the lexical outer links until finding the binding or throwing `ReferenceError`. Declaring an inner variable with the same name as an outer one is called **shadowing**.',
    whyItExists: 'Lexical scoping lets you reason about what a function reads purely by looking at its surrounding file — even if a third-party library calls your callback from somewhere completely different.',
    internals: 'Every time a function is *created*, ECMA-262 stores a hidden internal slot `[[Environment]]` pointing to the Lexical Environment where it was authored. Even if you pass that function halfway across your codebase and invoke it 10 frames deep inside another module, variable lookup follows `[[Environment]]`, never the dynamic Call Stack!',
    doodle: {
      speaker: 'vee',
      mood: 'curious',
      speech: 'I only look outward from where you WROTE the function — I never peek into whoever called it!',
      caption: 'Vee enforces lexical lookup rules statically from source nesting.',
    },
    examples: [
      {
        id: 'EX-L03-02-A',
        label: 'Lexical Scope Beats Caller Scope (Shadowing Demo)',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const tax = 0.05;

function printTotal(price) {
  return price * (1 + tax); // sees lexical outer tax = 0.05
}

function checkout() {
  const tax = 0.2; // shadows outer tax ONLY inside checkout!
  return printTotal(100);
}

console.log(checkout());`,
        expectedOutput: '105',
        caption: 'Pass changing data explicitly as parameters rather than hoping a callee picks up a local shadowed variable.',
        annotations: [
          { line: 1, note: 'Module/outer tax binding = 0.05.' },
          { line: 4, note: 'printTotal.[[Environment]] points to outer scope, so tax resolves to 0.05.' },
          { line: 8, note: 'Creates a separate inner binding tax = 0.2 inside checkout — does NOT mutate outer tax.' },
          { line: 9, note: 'Calling printTotal from here does NOT change printTotal’s lexical scope chain.' },
          { line: 12, note: 'Returns 100 * 1.05 = 105.' },
        ],
      },
    ],
    whenToUse: [
      'Keep variable scopes as small and local as practical (prefer block/module scope over globals).',
      'Pass configuration explicitly as arguments to reusable functions.',
    ],
    whenNotToUse: [
      'Avoid accidental shadowing across nested functions — ESLint `no-shadow` catches confusing reused names.',
    ],
    alternatives: [
      { name: 'Explicit parameters & return values', tradeoffs: 'Makes functions self-contained, pure, and trivial to test.' },
    ],
    commonMistakes: [
      'Assuming `var` respects `if (...) { var x = 1; }` block braces (it leaks out to the enclosing function or global!).',
      'Expecting a nested variable shadow to overwrite the outer variable.',
    ],
    edgeCases: [
      'Shadowing an outer `const x = 1` with `let x = 2` inside a block makes `console.log(x)` *above* `let x` throw TDZ `ReferenceError` inside that block!',
      'Top-level `const` in an ES module does NOT attach to `window` / `globalThis`.',
    ],
    realWorldUse: 'Module scoping prevents hundreds of third-party npm packages from colliding on helper names like `format`, `id`, or `config`.',
    crossCutting: {
      security: 'Principle of least privilege: narrow scopes prevent unrelated code paths from reading sensitive values like auth tokens.',
    },
    linkedQuestionIds: ['MCQ-03-02', 'CONCEPT-03-01', 'QB-03-M02', 'QB-03-P02'],
    revisionSummary: [
      'JavaScript is lexically scoped: lookup follows where a function was WRITTEN, not called.',
      '`let`/`const` obey `{ ... }` block scope; `var` leaks to function/global scope.',
      'Inner same-name bindings shadow outer ones without mutating them.',
    ],
    sources: ['SRC-ECMA262', 'SRC-YDKJSY', 'SRC-MDN'],
  },
  {
    id: 'LES-03-03',
    chapterId: 'CH03',
    order: 3,
    title: 'Pure Functions, Side Effects, Higher-Order Functions & Composition',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-03-02'],
    openingProblem: {
      scenario: 'A shopping cart function calculateTotal(items) secretly sorts items in place and subtracts a global coupon variable. Calling it twice for the same cart displays two different totals!',
      question: 'What property makes a function predictable, testable, and safe to call repeatedly?',
      reveal: 'Purity! A **pure function** produces the exact same output for the same inputs and performs **zero observable side effects** (no mutating inputs, no globals, no DOM/network/storage writes).',
    },
    whatItIs: 'A **pure function** depends solely on its arguments and returns a new value without mutating external state. A **side effect** is any interaction beyond returning a value (mutating an array parameter, writing `localStorage`, calling `fetch`, updating the DOM, logging, reading `Date.now()`). A **higher-order function (HOF)** either takes a function as an argument (`.map`, `.filter`, `addEventListener`) or returns a new function (debounce, memoize, factories). **Composition** wires small pure functions together into a readable pipeline (`f(g(x))`).',
    whyItExists: 'Real apps MUST have side effects (otherwise nothing ever appears on screen or saves to disk!). The engineering breakthrough is isolating pure calculation logic ("Functional Core") away from thin I/O side effects ("Imperative Shell"), slashing hidden state bugs and making unit tests effortless.',
    internals: 'Because JavaScript treats functions as first-class values, passing `isAdult` into `users.filter(isAdult)` passes a reference pointer — zero extra copying. Returning a function from a factory (`const multiplyBy = factor => n => n * factor`) captures `factor` inside a closure so the returned function remains pure while specialized.',
    examples: [
      {
        id: 'EX-L03-03-A',
        label: 'Impure Mutation vs Pure Immutable Pipeline',
        role: 'alternative',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `// ❌ Impure: mutates caller's array in place via .sort()
// function topTwoBad(scores) { return scores.sort((a, b) => b - a).slice(0, 2); }

// ✅ Pure: .toSorted() (ES2023) leaves caller's array completely untouched
const topTwo = (scores) => scores.toSorted((a, b) => b - a).slice(0, 2);

const raw = [72, 95, 84, 91];
console.log(topTwo(raw), raw);`,
        expectedOutput: '[95, 91] [72, 95, 84, 91]',
        caption: 'ES2023 non-mutating array methods (.toSorted, .toReversed, .toSpliced, .with) keep pure transforms concise.',
        annotations: [
          { line: 5, note: 'toSorted() clones before sorting — caller’s raw array never changes order.' },
          { line: 7, note: 'Original order [72, 95, 84, 91] stays intact for charts, undo, or assertions.' },
          { line: 8, note: 'Prints top two [95, 91] while raw remains untouched!' },
        ],
      },
      {
        id: 'EX-L03-03-B',
        label: 'Tiny Reusable Higher-Order pipe() Function',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const pipe = (...fns) => (initial) => fns.reduce((val, fn) => fn(val), initial);

const clean = pipe(
  (s) => s.trim(),
  (s) => s.toLowerCase(),
  (s) => s.replaceAll(' ', '-')
);
console.log(clean('  Hello Trace Crew  '));`,
        expectedOutput: 'hello-trace-crew',
        caption: 'Composing tiny single-job pure functions makes multi-step data transformations read top-to-bottom like prose.',
        annotations: [
          { line: 1, note: 'Returns a new function that threads initial left-to-right through every fn in fns.' },
          { line: 4, note: 'Step 1: strips outer whitespace → "Hello Trace Crew".' },
          { line: 5, note: 'Step 2: lowercases → "hello trace crew".' },
          { line: 6, note: 'Step 3: replaces spaces with hyphens → "hello-trace-crew".' },
        ],
      },
    ],
    whenToUse: [
      'Write pure helpers for pricing, sorting, filtering, validation, formatting, and state reducers.',
      'Use HOFs like `.map`/`.filter`/`.reduce`, `debounce`, and `pipe` when transformations stay clear and short.',
    ],
    whenNotToUse: [
      'Avoid deeply abstracted point-free composition pipelines that hide types and stack traces from teammates.',
      'In tight hot loops over millions of items, copying arrays on every step increases GC pressure — use a single explicit loop there.',
    ],
    alternatives: [
      { name: 'Explicit sequential variables', tradeoffs: 'Slightly more verbose than `pipe()`, much easier to inspect step-by-step in DevTools breakpoints.' },
    ],
    commonMistakes: [
      'Calling `.sort()` or `.reverse()` directly on props/state arrays, silently mutating shared data!',
      'Using `.reduce()` for simple mapping or filtering where `.map()`/`.filter()` reads twice as clearly.',
    ],
    edgeCases: [
      'Shallow copying (`[...arr]`) prevents array reordering mutation, though nested objects inside still share references.',
      'Reading `Date.now()` or `Math.random()` inside a function makes it impure — inject them as default params for easy testing!',
    ],
    realWorldUse: 'Redux/Zustand reducers, data formatting layers, URL slug builders, and analytics pipelines all rely on pure functions and HOFs.',
    crossCutting: {
      performance: 'Pure functions unlock safe memoization (caching by input) and predictable UI diffing (React.memo / referential checks).',
    },
    linkedQuestionIds: ['CODING-03-01', 'CONCEPT-03-02', 'QB-03-C01', 'QB-03-I01'],
    revisionSummary: [
      'Pure = same inputs → same output + zero observable side effects.',
      'Use ES2023 `.toSorted`/`.toReversed`/`.toSpliced`/`.with` to avoid silent input mutation.',
      'HOFs take or return functions; compose small steps and push I/O side effects to the edges.',
    ],
    sources: ['SRC-ELOQUENT', 'SRC-MDN', 'SRC-EFFECTIVE'],
  },
  {
    id: 'LES-03-04',
    chapterId: 'CH03',
    order: 4,
    title: 'Recursion, Base Cases, Stack Overflow & Currying Basics',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-03-01'],
    openingProblem: {
      scenario: 'A learner needs to sum numbers inside an arbitrarily deeply nested comment tree (replies inside replies inside replies). A single for loop only reaches one level down.',
      question: 'How do you traverse a tree whose depth you cannot know ahead of time?',
      reveal: 'Use **recursion** (calling the function on each child subtree until hitting a leaf base case) — or an explicit stack `while (stack.length)` loop if depth could reach thousands of levels!',
    },
    whatItIs: '**Recursion** solves a problem by reducing it to smaller identical subproblems until reaching a **base case** that returns directly without recursing. Every recursive call pushes a fresh frame onto the Call Stack; missing or unreachable base cases exhaust stack memory and throw `RangeError: Maximum call stack size exceeded`. Separately, **currying** transforms an `f(a, b, c)` function into chained single-argument calls `f(a)(b)(c)` so you can pre-configure reusable partial functions.',
    whyItExists: 'Trees — DOM nodes, nested JSON folders, ASTs, comment threads — are naturally self-similar. Recursion mirrors that structure directly in ~8 clear lines. Currying and partial application let you build configured utilities like `const logAuth = createLogger("auth")` cleanly.',
    internals: 'Note an important JavaScript engine fact: although ES2015 specified Proper Tail Calls (PTC), **V8 (Chrome/Node) and SpiderMonkey (Firefox) do NOT enable PTC** (only Safari/JavaScriptCore implements it in strict mode). Never rely on tail-call recursion for 100,000-element arrays in cross-browser JavaScript — convert deep linear recursion into an explicit `while` loop or stack array.',
    examples: [
      {
        id: 'EX-L03-04-A',
        label: 'Recursive Nested Tree Count + Safe Iterative Alternative',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const thread = {
  text: 'Root',
  replies: [
    { text: 'R1', replies: [{ text: 'R1a', replies: [] }] },
    { text: 'R2', replies: [] },
  ],
};

function countComments(node) {
  let total = 1; // base contribution of current node
  for (const child of node.replies) {
    total += countComments(child);
  }
  return total;
}
console.log(countComments(thread));`,
        expectedOutput: '4',
        caption: 'Every recursive step must move strictly closer to a terminating leaf/base case (here, empty replies: []).',
        annotations: [
          { line: 10, note: 'Counts the current node (1). Base case triggers naturally when node.replies is empty.' },
          { line: 11, note: 'Loops through direct children — each call gets its own total frame on the Call Stack.' },
          { line: 12, note: 'Recurses into a strictly smaller subtree and adds its returned count.' },
          { line: 16, note: 'Root + R1 + R1a + R2 = 4.' },
        ],
      },
      {
        id: 'EX-L03-04-B',
        label: 'Currying for Reusable Configured Helpers',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const formatCurrency = (currency) => (amount) =>
  \`\${currency} \${amount.toFixed(2)}\`;

const inINR = formatCurrency('₹');
console.log(inINR(499.5), inINR(1200));`,
        expectedOutput: '₹ 499.50 ₹ 1200.00',
        caption: 'Currying specializes a multi-argument function once so downstream callers pass only the varying value.',
        annotations: [
          { line: 1, note: 'Outer function captures currency in a closure and returns a specialized inner function.' },
          { line: 4, note: 'Fixes currency to "₹" without repeating it on every line.' },
          { line: 5, note: 'Formats two amounts concisely (note: prefer Intl.NumberFormat in production apps!).' },
        ],
      },
    ],
    whenToUse: [
      'Use recursion for naturally bounded trees (DOM traversal, JSON config walking, menu trees, depth < ~1,000).',
      'Use an explicit stack (`const stack = [root]; while (stack.length) { ... }`) for unbounded untrusted user nesting.',
    ],
    whenNotToUse: [
      'Do not rely on recursive loops for large flat arrays or assume Tail Call Optimization works in V8/Node/Firefox.',
    ],
    alternatives: [
      { name: 'Explicit array stack / queue loop', tradeoffs: 'Zero Call Stack overflow risk regardless of depth, slightly more boilerplate.' },
    ],
    commonMistakes: [
      'Forgetting the base case or mutating nothing toward termination → instant `RangeError: Maximum call stack size exceeded`.',
      'Forgetting `return` in front of the recursive call, causing `undefined` to bubble back up.',
    ],
    edgeCases: [
      'Cyclic object graphs (A points to B points to A) recurse infinitely unless tracked in a `WeakSet` of visited nodes!',
      'Typical V8 Call Stack limit is ~10,000–15,000 simple frames (varies by local variable frame size).',
    ],
    realWorldUse: 'File explorers, nested Redux/JSON diffing, syntax parsers, and React component trees all traverse recursively (React Fiber switched to an explicit linked-list stack specifically so rendering can pause!).',
    crossCutting: {
      security: 'Untrusted deeply nested JSON payloads can DoS a naive recursive validator — enforce a `maxDepth` limit!',
    },
    linkedQuestionIds: ['QB-03-C02', 'QB-03-D01', 'QB-03-S01'],
    revisionSummary: [
      'Recursion = base case + strictly smaller subproblem; track visited nodes on cycles.',
      'V8/Node & SpiderMonkey do NOT enable Proper Tail Calls — use an explicit stack for deep/untrusted input.',
      'Currying (`a => b => ...`) fixes configuration early via closures.',
    ],
    sources: ['SRC-ECMA262', 'SRC-ELOQUENT', 'SRC-MDN'],
  },
];
