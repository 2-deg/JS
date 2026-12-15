import type { ConceptLesson } from '../../types/schema';

export const CH04B_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-04-04',
    chapterId: 'CH04',
    order: 4,
    title: 'Block vs Function Scope, Shadowing & Lexical Lookup',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-04-01'],
    openingProblem: {
      scenario: 'A learner declares `var status = "open"` inside an `if (true)` block assuming it stays private to the block — silently overwriting the outer `status = "closed"` variable.',
      question: 'Why did `if (true) { var status = "open"; }` leak outside the curly braces when `let` would not?',
      reveal: '`var` ignores `{ ... }` blocks completely and binds to the nearest enclosing *function* (or global/module) scope! Only `let`, `const`, and `class` respect block scope.',
    },
    whatItIs: '**Lexical scope** means variable visibility is determined strictly by *where code is written* in source text — never where a function is called from. JavaScript creates scopes at three levels: **Global/Module scope**, **Function scope** (`var`, parameters), and **Block scope** (`let`, `const`, `class`, `catch` param). **Shadowing** occurs when an inner scope declares a binding with the same name as an outer binding, temporarily hiding the outer variable inside that inner region.',
    whyItExists: 'Tight block scopes keep temporary loop indices and `if`-branch variables from polluting surrounding functions or colliding accidentally across distant lines.',
    internals: 'Every Lexical Environment holds an Environment Record (local bindings) plus an `[[OuterEnv]]` reference pointing to the enclosing textual scope. Name lookup walks `current → outer → ... → global`. Note `let` inside a `for (let i = 0; ...)` loop actually creates a **brand-new binding per iteration**, fixing the famous async loop closure bug!',
    examples: [
      {
        id: 'EX-L04-04-A',
        label: 'Lexical Scope vs Caller Scope + Shadowing',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const level = 'global';
function readLevel() {
  return level; // Always sees where readLevel was WRITTEN!
}
function caller() {
  const level = 'caller-local';
  return readLevel();
}
console.log(caller());`,
        expectedOutput: 'global',
        caption: 'JavaScript is lexically scoped, NOT dynamically scoped — `readLevel()` never sees `caller()`’s local `level`.',
        annotations: [
          { line: 3, note: '`readLevel`’s `[[OuterEnv]]` points to module/global scope permanently.' },
          { line: 6, note: 'Shadows `level` inside `caller()`, leaving `readLevel` completely unaffected.' },
        ],
      },
      {
        id: 'EX-L04-04-B',
        label: 'for (var i) vs for (let i) Loop Closures',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const varFns = [];
for (var i = 0; i < 3; i++) varFns.push(() => i);

const letFns = [];
for (let j = 0; j < 3; j++) letFns.push(() => j);

console.log(varFns.map((f) => f()), letFns.map((f) => f()));`,
        expectedOutput: '[ 3, 3, 3 ] [ 0, 1, 2 ]',
        caption: '`let` creates a fresh per-iteration binding so each callback remembers its own snapshot (`0`, `1`, `2`).',
        annotations: [
          { line: 2, note: 'One shared function-scoped `var i` finishes at `3` before any arrow runs!' },
          { line: 5, note: 'Each iteration of `for (let j)` allocates a separate Lexical Environment slot.' },
        ],
      },
    ],
    whenToUse: ['Default to `const`; switch to `let` only when reassignment is needed; avoid `var` in modern codebases.'],
    whenNotToUse: ['Avoid shadowing important outer names (`id`, `state`, `error`) inside long functions — pick specific names (`innerErr`, `nextState`) instead.'],
    alternatives: [{ name: 'Separate pure helper functions', tradeoffs: 'Shorter functions reduce nesting depth and eliminate shadowing confusion automatically.' }],
    commonMistakes: ['Reading a shadowed `let` before its declaration inside the same block — throws `ReferenceError` (TDZ!) even if an outer binding with the same name exists!'],
    edgeCases: ['`catch (e)` creates its own block scope for `e`.'],
    realWorldUse: 'Loop-generated button click handlers (`items.forEach` or `for (const item of items)`) rely on per-iteration lexical bindings so clicking row 2 deletes row 2.',
    revisionSummary: ['Lexical = determined by source placement, never call site.', '`let`/`const` are block-scoped; `var` leaks out of `if`/`for` blocks.', 'Avoid shadowing outer variables with identical names.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-YDKJSY'],
  },
  {
    id: 'LES-04-05',
    chapterId: 'CH04',
    order: 5,
    title: 'Explicit `this` Control: call, apply, bind & Detached Methods',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-04-03'],
    openingProblem: {
      scenario: 'Passing a class method straight to a timer — `setTimeout(timer.tick, 100)` — throws `TypeError: Cannot read properties of undefined (reading "count")` even though `timer.tick()` works fine.',
      question: 'Why did `timer.tick` lose `timer` simply because it was passed without parentheses?',
      reveal: 'Extracting `timer.tick` reads only the bare function reference, stripping the receiver object left of the dot! When `setTimeout` invokes it later as a plain call, `this` becomes `undefined` (strict mode) or `globalThis`.',
    },
    whatItIs: 'For regular (non-arrow) functions, JavaScript gives you three explicit methods on `Function.prototype` to lock `this` deliberately: **`fn.call(ctx, a, b)`** (invoke immediately with comma-separated args), **`fn.apply(ctx, [a, b])`** (invoke immediately with arg array), and **`fn.bind(ctx, presetArg)`** (return a permanently bound *new* function without calling it yet).',
    whyItExists: 'Explicit binding lets you borrow methods safely (`Object.prototype.hasOwnProperty.call(obj, key)`), pass object methods safely as callbacks, or preserve `this` inside reusable utilities.',
    internals: '`.bind(ctx)` creates a *Bound Function Exotic Object* with internal slots `[[BoundThis]]`, `[[BoundTargetFunction]]`, and `[[BoundArguments]]`. Binding **cannot** be overridden later by `.call()` or `.apply()` — though `new boundFn()` still takes higher precedence!',
    examples: [
      {
        id: 'EX-L04-05-A',
        label: 'call vs apply vs bind on Detached Method',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function greet(salutation, punct) {
  return \`\${salutation}, \${this.name}\${punct}\`;
}
const user = { name: 'Meera' };
console.log(greet.call(user, 'Hello', '!'));
console.log(greet.apply(user, ['Hi', '.']));
const boundGreet = greet.bind(user, 'Welcome');
console.log(boundGreet('!!'));`,
        expectedOutput: 'Hello, Meera!\nHi, Meera.\nWelcome, Meera!!',
        caption: '`call` and `apply` execute immediately; `bind` returns a reusable wrapper with both `this` and `"Welcome"` locked in.',
        annotations: [
          { line: 5, note: '`.call(thisArg, arg1, arg2)` invokes right away.' },
          { line: 6, note: '`.apply(thisArg, argsArray)` — mostly replaced by spread `fn.call(u, ...args)` today.' },
          { line: 7, note: '`.bind` creates a new function without invoking `greet` yet (great for event listeners!).' },
        ],
      },
      {
        id: 'EX-L04-05-B',
        label: 'Re-Binding Cannot Override an Earlier .bind()',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function who() { return this.label; }
const first = who.bind({ label: 'ONE' });
const second = first.bind({ label: 'TWO' });
console.log(second(), first.call({ label: 'THREE' }));`,
        expectedOutput: 'ONE ONE',
        caption: 'Hard binding wins permanently against subsequent `.bind()`, `.call()`, and `.apply()` calls!',
        annotations: [
          { line: 3, note: 'Second `.bind()` wraps `first`, which still forces `[[BoundThis]] = { label: "ONE" }`.' },
        ],
      },
    ],
    whenToUse: ['Passing a class method into `addEventListener` or `setTimeout` (`() => obj.method()` or `obj.method.bind(obj)`).', 'Borrowing generic prototype methods safely without mutating objects.'],
    whenNotToUse: ['Calling `.bind()` on arrow functions — arrows ignore `thisArg` completely because their `this` is lexical!'],
    alternatives: [{ name: 'Arrow wrapper `() => timer.tick()`', tradeoffs: 'Usually cleaner and avoids subtle `.bind` identity surprises when removing listeners (save the wrapper reference if you need `removeEventListener`!).' }],
    commonMistakes: ['Calling `el.removeEventListener("click", this.onClick.bind(this))` — `.bind()` creates a brand-new function reference so removal silently does nothing!'],
    edgeCases: ['In strict mode, `fn.call(null)` keeps `this === null` rather than coercing to `globalThis`.'],
    realWorldUse: 'Event-listener cleanup (`AbortController`), method borrowing (`Object.hasOwn` supersedes old `hasOwnProperty.call` pattern!), and legacy React/class components.',
    revisionSummary: ['`call` = immediate + arg list; `apply` = immediate + array; `bind` = returns bound function.', 'Arrow functions ignore `call/apply/bind` `thisArg`.', 'Never pass a fresh `.bind()` inline to `removeEventListener` — use `AbortController`!'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-YDKJSY'],
  },
  {
    id: 'LES-04-06',
    chapterId: 'CH04',
    order: 6,
    title: 'Closures in Production: Private State, Factories & Leak Hygiene',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262', 'V8 Engine-Specific'],
    prerequisites: ['LES-04-02'],
    openingProblem: {
      scenario: 'A dashboard builds a small closure handler `onClick` inside a function that previously loaded a 40 MB JSON array `rawRows`. Even after `rawRows` is no longer needed, the page keeps 40 MB pinned in memory.',
      question: 'How can a tiny 3-line click callback accidentally keep an unrelated 40 MB array alive?',
      reveal: 'Because JavaScript closures share a single **Scope Context** within the same function! If *another* sibling closure inside the same function references `rawRows`, engines like V8 may retain that shared context — pinning `rawRows` until ALL sibling closures are garbage collected.',
    },
    whatItIs: 'A **closure** is a function paired with live references to the lexical bindings of its surrounding scopes. Beyond counters, closures power real-world encapsulation: **private counters/tokens**, **debounce/throttle timers**, **once() guards**, and **memoization caches** — with zero `this` bugs.',
    whyItExists: 'Before `#private` class fields, closures were JavaScript’s primary mechanism for true unforgeable privacy: external callers literally cannot inspect or mutate closed-over variables except through returned methods.',
    internals: 'Modern engines optimize unused variables out of closure environments during compilation — yet any variable captured by *even one* live inner function keeps its slot alive on the heap. Nulling huge temporary arrays (`rawRows = null`) once processing ends or splitting heavy loaders into separate functions prevents accidental retention.',
    examples: [
      {
        id: 'EX-L04-06-A',
        label: 'once(fn) Guard & Bounded Debounce Pattern',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function once(fn) {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}

let boots = 0;
const init = once(() => ++boots);
console.log(init(), init(), init(), boots);`,
        expectedOutput: '1 1 1 1',
        caption: 'Private `called` and `result` live safely inside `once`’s closure — impossible to forge or reset externally.',
        annotations: [
          { line: 2, note: '`called` flips before calling `fn` so even throwing/re-entrant calls cannot execute twice.' },
          { line: 15, note: 'Calling `init()` three times executes the underlying boot function strictly once.' },
        ],
      },
      {
        id: 'EX-L04-06-B',
        label: 'Private Bank Vault (True Lexical Encapsulation)',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function createVault(initial) {
  let balance = initial;
  return {
    deposit(amt) { if (amt > 0) balance += amt; },
    read() { return balance; },
  };
}
const v = createVault(100);
v.deposit(50);
console.log(v.read(), v.balance);`,
        expectedOutput: '150 undefined',
        caption: 'There is no `v.balance` property to tamper with — only the explicit methods close over `balance`.',
        annotations: [
          { line: 2, note: '`balance` exists exclusively inside the heap Lexical Environment.' },
          { line: 10, note: 'Reading `v.balance` directly yields `undefined` because it is not an object property.' },
        ],
      },
    ],
    whenToUse: ['Encapsulating timers (`debounce`, `throttle`), one-shot initializers (`once`), and compact stateful factories.'],
    whenNotToUse: ['Creating thousands of identical objects each duplicating method closures — prefer `class` prototype methods when memory per instance matters!'],
    alternatives: [{ name: 'Class with `#private` fields', tradeoffs: 'Shares methods on the prototype (lower RAM for 10,000+ instances) while keeping `#field` privacy.' }],
    commonMistakes: ['Holding a closure referencing a huge temporary array or detached DOM node long after its work ends.'],
    edgeCases: ['Closures capture **live bindings**, NOT frozen value snapshots — mutations are visible across every inner function sharing that binding.'],
    realWorldUse: 'Search autocomplete debouncing (ST-02), undo grace timers (ST-09), and module-level caches across Trace.',
    revisionSummary: ['Closures keep *live* references to outer variables, not copies.', 'Split heavy setup buffers out of long-lived listener scopes to prevent heap leaks.', 'Use `class` prototypes when instantiating tens of thousands of objects.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-V8-MAGLEV'],
  },
];
