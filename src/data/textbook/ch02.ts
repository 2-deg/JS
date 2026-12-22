import type { ConceptLesson } from '../../types/schema';

export const CH02_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-02-01',
    chapterId: 'CH02',
    order: 1,
    title: 'Statements, Expressions, Comments, Semicolons & ASI',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-01-07'],
    openingProblem: {
      scenario: 'A beginner writes a helper function whose return statement breaks the opening curly brace onto the next line for neat formatting. Suddenly the function returns undefined every single time — with zero syntax errors.',
      question: 'Why did placing a newline right after the return keyword silently break the entire function?',
      reveal: 'JavaScript applies Automatic Semicolon Insertion (ASI). Because return is a restricted production in ECMA-262, a line break right after return triggers an implicit semicolon — turning return\n{ ok: true } into return; followed by an unreachable block!',
    },
    whatItIs: 'Every JavaScript program is built from two grammatical units: **expressions** (fragments that evaluate to a value, such as `2 + 3`, `user.name`, or `isReady ? "Go" : "Wait"`) and **statements** (instructions that perform an action or control flow, such as `let x = 5;`, `if (...) {}`, or `return value;`). **Comments** (`// single-line` and `/* multi-line */`) explain intent and constraints for human readers; the parser skips them completely before execution. **Semicolons** terminate statements explicitly, while **ASI** fills in missing semicolons only at specific parse-error boundaries and restricted keywords.',
    formalDefinition: 'ECMA-262 defines ASI as a small set of parse-error/recovery rules, not a general “newline means semicolon” feature. A LineTerminator after `return` can produce `return;`; after `break`/`continue` it can end a label; a LineTerminator before postfix `++`/`--` affects parsing. A newline after `throw` is a SyntaxError, not an implicit semicolon. ASI also applies at end of input when the parser cannot continue the statement.',
    whyItExists: 'Knowing expressions versus statements instantly explains why you can pass `a + b` inside `console.log(a + b)` or JSX `{...}` — while `if (x) {}` produces a SyntaxError there. Learning comments and ASI eliminates the mysterious "undefined return" and "calling an array" bugs beginners hit during their first week.',
    internals: 'The lexer ignores whitespace and comments while tracking whether a LineTerminator appeared between two tokens. When a line starts with `(`, `[`, `` ` ``, `+`, `-`, or `/`, the parser assumes you are continuing the previous line — so omitting a semicolon before `[1, 2].forEach(...)` tries to index the previous expression! Similarly, `//` stops at the first newline; `/* ... */` ends at the first `*/` and cannot be nested safely.',
    syntax: {
      pattern: 'let total = 2 + 3; // statement containing expression (2 + 3)\n/* multi-line note explaining WHY, not WHAT */',
      summary: 'Prefer explicit semicolons and write comments that capture rationale, invariants, and trade-offs.',
      parametersOrParts: [
        { name: 'Expression', detail: 'Produces a value and can appear anywhere a value is expected (function arguments, right side of =, template ${...}).' },
        { name: 'Statement', detail: 'Directs control flow or declares bindings; cannot sit directly inside function call parentheses.' },
        { name: '// comment', detail: 'Single-line comment lasting until the line break.' },
        { name: '/* comment */', detail: 'Block comment spanning lines; cannot nest another /* ... */ inside.' },
      ],
    },
    analogy: {
      title: 'Phrases vs Full Sentences With Optional Punctuation',
      mapping: [
        { part: 'Noun phrase ("the blue box")', concept: 'Expression (evaluates to a value)' },
        { part: 'Complete command ("Open the box.")', concept: 'Statement (performs an action)' },
        { part: 'Margin pencil note', concept: 'Comment (ignored by runtime, invaluable to teammates)' },
        { part: 'Over-eager auto-period app', concept: 'ASI guessing where statements end' },
      ],
      whereItBreaks: 'English readers tolerate ambiguous punctuation using context; JavaScript parsers follow strict deterministic token rules, so one newline after `return` or a missing `;` before `(` changes program meaning silently.',
    },
    examples: [
      {
        id: 'EX-L02-01-A',
        label: 'ASI Trap After return vs Safe Brace Placement',
        role: 'failure',
        language: 'js',
        runtimeLabel: 'Node v22 / ECMA-262',
        verification: 'verified_node_v22',
        code: `function broken() {
  return
  { ok: true }; // ASI inserts ";" after return -> returns undefined!
}

function fixed() {
  return {
    ok: true,
  };
}
console.log(broken(), fixed());`,
        expectedOutput: 'undefined { ok: true }',
        caption: 'Always keep the opening brace or value on the same line as return so ASI never ends the statement early.',
        annotations: [
          { line: 2, note: 'Restricted production: newline immediately after return forces virtual semicolon → return;' },
          { line: 3, note: 'Parsed as an unreachable labeled block statement, NOT a returned object literal!' },
          { line: 7, note: 'Opening brace { starts on the same line as return, so the object literal is returned normally.' },
          { line: 8, note: 'Trailing comma after ok: true keeps future git diffs to one clean line.' },
          { line: 11, note: 'Prints undefined from broken() and { ok: true } from fixed().' },
        ],
      },
      {
        id: 'EX-L02-01-B',
        label: 'ASI Trap Before Starting [ or ( on a New Line',
        role: 'failure',
        language: 'js',
        runtimeLabel: 'Node v22 / ECMA-262',
        verification: 'verified_node_v22',
        code: `const greeting = 'hi'
[1, 2, 3].forEach((n) => console.log(n)) // Parsed as 'hi'[1, 2, 3]!`,
        expectedOutput: 'TypeError: Cannot read properties of undefined (reading \'forEach\')',
        caption: 'Without explicit semicolons, a line starting with [ merges into the line above as bracket property access.',
        annotations: [
          { line: 1, note: 'No trailing semicolon — parser checks if the next token can continue the expression.' },
          { line: 2, note: 'Comma operator evaluates 1, 2, 3 → 3; reads "hi"[3] (undefined), then calls undefined.forEach(...).' },
        ],
      },
    ],
    whenToUse: [
      'Write explicit semicolons consistently (or adopt Prettier / ESLint to enforce one rule repo-wide).',
      'Write comments explaining WHY an edge case, workaround, or spec constraint exists.',
    ],
    whenNotToUse: [
      'Avoid redundant comments like // add 1 to count right above count += 1.',
      'Avoid leaving commented-out dead code blocks in commits — Git history preserves them.',
    ],
    alternatives: [
      { name: 'Prettier no-semi style', tradeoffs: 'Automatically inserts defensive leading `;` before lines starting with `[` or `(`, relying on tooling instead of manual discipline.' },
    ],
    commonMistakes: [
      'Breaking a newline right after `return`, `throw`, `break`, or `continue`.',
      'Passing a statement (`if`, `for`, `let`) where an expression is required (such as inside `foo(...)`).',
      'Trying to nest block comments (`/* outer /* inner */ broken */`) — the first `*/` closes the entire comment.',
    ],
    edgeCases: [
      'An `expression statement` wraps a bare expression (`foo();`) as a statement.',
      'Function declarations are statements; `function() {}` assigned to a variable or wrapped in `(function() {})` is an expression.',
      'Wrapping multi-line returns in parentheses `return (\n  value\n);` keeps ASI safe.',
    ],
    realWorldUse: 'Every linter rule, JSX template, and code formatter builds directly on the expression-vs-statement distinction.',
    crossCutting: {
      compatibility: 'ASI rules are identical in every ECMAScript runtime since ES1.',
    },
    linkedQuestionIds: ['QB-02-M01', 'QB-02-D01'],
    revisionSummary: [
      'Expressions produce values; statements direct control flow or declare bindings.',
      'Comments (//, /* */) document WHY — parsers skip them completely.',
      'ASI silently breaks `return\\n{...}` and lines starting with `[` or `(` without explicit semicolons.',
    ],
    sources: ['SRC-ECMA262', 'SRC-MDN', 'SRC-JSINFO'],
  },
  {
    id: 'LES-02-02',
    chapterId: 'CH02',
    order: 2,
    title: 'Variables: let, const, var, Temporal Dead Zone & Reassignment vs Mutation',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-02-01'],
    openingProblem: {
      scenario: 'A developer declares const cart = ["book"]; and pushes "pen" onto it. It succeeds without error — so they conclude const is "broken" and does not make things constant.',
      question: 'What did const actually freeze — the variable name or the array sitting inside memory?',
      reveal: 'const locks the **binding** (which box or reference the variable name points to), NOT the internal contents of an object or array. You cannot reassign cart = ["hat"], yet mutating cart.push("pen") edits the same array object.',
    },
    whatItIs: 'Variables bind an identifier name to a value or object reference inside a lexical scope. **const** creates a block-scoped binding that must be initialized immediately and cannot be reassigned. **let** creates a block-scoped binding that can be reassigned later. **var** is the legacy function-scoped (or global-scoped) declaration that initializes to `undefined` before execution reaches its line and leaks outside `if`/`for` blocks.',
    formalDefinition: 'In ECMA-262, `let` and `const` create uninitialized lexical bindings in the enclosing Block Environment Record; reading or writing them before evaluation reaches their initializer throws `ReferenceError` (the Temporal Dead Zone, or TDZ). `var` binds in the VariableEnvironment of the nearest function or script.',
    whyItExists: 'Legacy `var` caused widespread loop bugs, accidental shadowing across `if` blocks, and silent reads of `undefined` before initialization. `const` and `let` (ES2015) narrow variable lifetimes strictly to `{ ... }` blocks and make accidental reassignment impossible when using `const`.',
    internals: 'Every block `{ ... }` allocates bindings before running statements inside it ("hoisting"). The crucial difference is initialization: `var` is initialized to `undefined` immediately, whereas `let`/`const` remain strictly *uninitialized* until the engine executes the declaration line. That gap between entering the block and executing the initializer is the Temporal Dead Zone — a temporal (time) boundary, not merely a textual line check.',
    syntax: {
      pattern: 'const MAX = 10; let count = 0; // default to const, use let only when reassigning',
      summary: 'Valid identifiers start with a letter, `_`, or `$`, may include digits after the first character, are case-sensitive, and cannot match reserved keywords (`class`, `return`, `await` in modules).',
      parametersOrParts: [
        { name: 'const', detail: 'Block-scoped, must have initializer, cannot be reassigned; object contents remain mutable.' },
        { name: 'let', detail: 'Block-scoped and reassignable; a declaration without an initializer initializes the binding to undefined after its TDZ.' },
        { name: 'var', detail: 'Legacy function/global-scoped, hoisted as undefined, allows duplicate redeclaration (avoid in new code).' },
      ],
    },
    analogy: {
      title: 'Labels Taped Onto Storage Boxes',
      mapping: [
        { part: 'Super-glued label', concept: 'const binding (label cannot move to another box)' },
        { part: 'Re-stickable label', concept: 'let binding (label can point to a new box)' },
        { part: 'Changing items inside the box', concept: 'Mutating an object or array referenced by const' },
      ],
      whereItBreaks: 'For primitives (`42`, `"hi"`), values are immutable anyway — so a `const` pointing to a primitive effectively never changes. Mutability only surprises beginners when `const` points to an object/array/Map/Set.',
    },
    doodle: {
      speaker: 'heap',
      mood: 'warn',
      speech: 'const welded the arrow to MY box — it never welded the lid shut!',
      caption: 'Heap reminds you: const locks the reference binding, not object properties inside.',
    },
    examples: [
      {
        id: 'EX-L02-02-A',
        label: 'const Reassignment vs Object Mutation',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const cart = ['book'];
cart.push('pen');       // ✅ Allowed: mutates the same array object
console.log(cart);

// cart = ['notebook']; // ❌ TypeError: Assignment to constant variable`,
        expectedOutput: "['book', 'pen']",
        caption: 'Use const by default to prevent accidental reassignment; use Object.freeze() or immutable copies when you also want to block mutation.',
        annotations: [
          { line: 1, note: 'Creates binding cart pointing to heap array #A1 containing ["book"].', stateDelta: 'cart → #A1["book"]' },
          { line: 2, note: 'Mutates array #A1 in place; binding cart still points to #A1.', stateDelta: 'cart → #A1["book", "pen"]' },
          { line: 3, note: 'Logs mutated contents ["book", "pen"].' },
          { line: 5, note: 'Reassigning cart tries to move the label to a new array #A2 — forbidden for const.' },
        ],
        stateTable: {
          caption: 'Binding vs heap memory across lines',
          headers: ['After line', 'Binding cart', 'Array #A1 contents'],
          rows: [
            ['1', '→ #A1 (locked)', '["book"]'],
            ['2', '→ #A1 (locked)', '["book", "pen"]'],
            ['5 (if uncommented)', 'TypeError thrown', '["book", "pen"]'],
          ],
        },
      },
      {
        id: 'EX-L02-02-B',
        label: 'Temporal Dead Zone (TDZ) vs var Hoisting',
        role: 'failure',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `console.log(legacy); // undefined (var hoisted & pre-initialized)
var legacy = 1;

console.log(modern); // ReferenceError: Cannot access 'modern' before initialization
let modern = 2;`,
        expectedOutput: 'undefined, then ReferenceError',
        caption: 'Both declarations are hoisted to their scope entry, but let/const remain trapped in the TDZ until initialized.',
        annotations: [
          { line: 1, note: 'var is initialized to undefined when entering the scope, masking the ordering bug.' },
          { line: 2, note: 'Assigns 1 to legacy only now during execution.' },
          { line: 4, note: 'modern exists in this scope, yet is uninitialized (TDZ) — throws ReferenceError!' },
          { line: 5, note: 'TDZ ends only when execution reaches this initializer line.' },
        ],
      },
    ],
    whenToUse: [
      'Use `const` for every binding that does not get reassigned (~85–90% of declarations).',
      'Use `let` for counters, accumulators, and values genuinely reassigned across steps.',
    ],
    whenNotToUse: [
      'Do not use `var` in new ES2015+ code.',
      'Do not assume `const obj = {...}` prevents property changes (deep immutability requires explicit copies or freezing).',
    ],
    alternatives: [
      { name: 'Object.freeze(obj)', tradeoffs: 'Prevents shallow property reassignment on an object (throws in strict mode), though nested objects remain mutable unless frozen recursively.' },
    ],
    commonMistakes: [
      'Assuming `let` and `const` are "not hoisted" (they ARE hoisted into TDZ — which is why reading `modern` inside a block shadows an outer `modern` and throws!).',
      'Calling a variable `const user` and mutating `user.role` unexpectedly across functions.',
    ],
    edgeCases: [
      '`typeof x` is safe for an undeclared variable ("undefined"), yet THROWS `ReferenceError` if `x` is in the TDZ of the current block!',
      'Using `let` inside `for (let i = 0; i < 3; i++)` creates a fresh per-iteration binding for closures.',
    ],
    realWorldUse: 'Defaulting to `const` makes code reviews easier: readers know immediately a name never changes identity later in a long function.',
    crossCutting: {
      security: 'Block-scoped `let`/`const` prevent accidental pollution of `window`/`globalThis`.',
    },
    linkedQuestionIds: ['MCQ-02-01', 'CONCEPT-02-01', 'QB-02-M02', 'QB-02-P01'],
    revisionSummary: [
      'Default to `const`, switch to `let` only when reassigning, retire `var`.',
      '`const` locks the binding reference, NOT internal properties of objects/arrays.',
      '`let`/`const` hoist into the Temporal Dead Zone until their initializer line runs.',
    ],
    sources: ['SRC-ECMA262', 'SRC-YDKJSY', 'SRC-MDN'],
  },
  {
    id: 'LES-02-03',
    chapterId: 'CH02',
    order: 3,
    title: 'The 7 Primitive Types + typeof Quirks & Safe Checks',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-02-02'],
    openingProblem: {
      scenario: 'A developer writes if (typeof value === "object") to check for configuration objects. When someone passes null, the guard passes and the very next line crashes with Cannot read properties of null.',
      question: 'Why does JavaScript claim null has type "object" even though null is a primitive?',
      reveal: 'Because an early JavaScript representation quirk was preserved for backward compatibility! In JavaScript, null is a primitive value — always check value === null explicitly alongside typeof.',
    },
    whatItIs: 'ECMA-262 defines **7 primitive types** (immutable, non-object values): `string` (UTF-16 text), `number` (IEEE-754 64-bit float, including `NaN`, `Infinity`, `-0`), `bigint` (arbitrary-precision integers like `9007199254740993n`), `boolean` (`true`/`false`), `undefined` (unassigned / missing value), `null` (intentional absence of value), and `symbol` (guaranteed-unique identifier key). Everything else — plain objects, arrays, functions, `Date`, `Map`, `Set`, `RegExp` — belongs to the `object` type category.',
    whyItExists: 'Knowing exact primitive types prevents silent precision loss with large IDs (where `Number` truncates past `2^53 - 1`), avoids `NaN !== NaN` traps, and clarifies why calling `"hello".toUpperCase()` works (temporary auto-boxing) without mutating the original string.',
    internals: 'Every primitive is copied *by value* and cannot be mutated internally. When you access a method on a primitive like `"hi".toUpperCase()`, the engine conceptually wraps it in a temporary wrapper object (`ToObject`), runs the method, returns the new string, and discards the wrapper. Numbers store 53 bits of integer precision (`Number.MAX_SAFE_INTEGER === 9007199254740991`), which explains both `0.1 + 0.2 === 0.30000000000000004` (binary floating-point rounding) and why 64-bit database IDs must stay strings or `BigInt`s.',
    examples: [
      {
        id: 'EX-L02-03-A',
        label: 'Checking Every Type Safely (Including null, NaN & Array)',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `console.log(typeof null);            // 'object' (legacy bug!)
console.log(typeof []);              // 'object' (use Array.isArray)
console.log(typeof (() => {}));      // 'function' (callable object)
console.log(typeof 10n);             // 'bigint'
console.log(typeof Symbol('id'));    // 'symbol'
console.log(Number.isNaN(NaN));      // true
console.log(Number.isNaN('hello'));  // false (does not coerce!)
console.log(0.1 + 0.2);              // 0.30000000000000004`,
        expectedOutput: 'object | object | function | bigint | symbol | true | false | 0.30000000000000004',
        caption: 'Combine typeof with explicit null, Array.isArray(), and Number.isNaN() checks for accurate runtime narrowing.',
        annotations: [
          { line: 1, note: 'Historical ES1 bug: always guard value !== null && typeof value === "object".' },
          { line: 2, note: 'Arrays are specialized objects; use Array.isArray(x) (safe across iframes/realms too).' },
          { line: 3, note: 'Functions are objects with a [[Call]] internal slot, so typeof carves out "function".' },
          { line: 4, note: 'BigInt suffix n holds integers past Number.MAX_SAFE_INTEGER with zero rounding.' },
          { line: 5, note: 'Every Symbol("id") call creates a distinct unguessable identity token.' },
          { line: 6, note: 'Number.isNaN checks strictly for the numeric NaN value without coercing strings.' },
          { line: 7, note: 'Unlike global isNaN("hello") (which returns true!), Number.isNaN("hello") returns false.' },
          { line: 8, note: 'IEEE-754 binary floats cannot represent 0.1 or 0.2 exactly — store money in integer cents!' },
        ],
      },
    ],
    whenToUse: [
      'Store monetary amounts in integer minor units (cents/paise) or use decimals libraries — never float dollars.',
      'Keep 64-bit SQL/Snowflake IDs as strings or `BigInt`s when exceeding `Number.MAX_SAFE_INTEGER`.',
      'Use `null` when intentionally clearing a value; leave `undefined` for missing/optional parameters.',
    ],
    whenNotToUse: [
      'Do not use `globalThis.isNaN(x)` — always use `Number.isNaN(x)`.',
      'Do not mix `BigInt` and `Number` with `+` (`1n + 1` throws `TypeError`).',
      'Do not rely on `typeof x === "object"` without `x !== null`.',
    ],
    alternatives: [
      { name: 'Integer cents / paise', tradeoffs: 'Exact addition/subtraction using normal JS numbers up to ~$90 trillion.' },
      { name: 'TypeScript static types', tradeoffs: 'Checks primitive boundaries at build time, eliminating many runtime typeof mistakes.' },
    ],
    commonMistakes: [
      'Writing `if (x === NaN)` — always `false` because IEEE-754 defines `NaN !== NaN`.',
      'Assuming `JSON.stringify` supports `BigInt` (it throws `TypeError: Do not know how to serialize a BigInt` without a replacer).',
    ],
    edgeCases: [
      '`Object.is(-0, +0)` is `false` even though `-0 === +0` is `true`.',
      '`Object.is(NaN, NaN)` is `true` — useful for exact same-value checks.',
      'JavaScript strings store UTF-16 code units, so `"😀".length === 2` (surrogate pair!). Use `[..."😀"].length` or `Intl.Segmenter` for visible characters.',
    ],
    realWorldUse: 'E-commerce checkouts compute prices in integer cents to avoid `$19.990000000000002`, and Twitter/X Snowflake IDs ship as `id_str` strings so browsers never truncate the last digits.',
    crossCutting: {
      compatibility: 'BigInt is universally supported across modern browsers and Node 10.4+; JSON serialization requires explicit string conversion.',
    },
    linkedQuestionIds: ['MCQ-02-02', 'CONCEPT-02-02', 'QB-02-M03', 'QB-02-P02'],
    revisionSummary: [
      '7 primitives: string, number, bigint, boolean, undefined, null, symbol (all immutable).',
      'typeof null === "object" (historical bug); use Array.isArray() and Number.isNaN().',
      '0.1 + 0.2 !== 0.3 because of IEEE-754 floats; use integer cents for money.',
    ],
    sources: ['SRC-ECMA262', 'SRC-MDN', 'SRC-EXPLORING'],
  },
  {
    id: 'LES-02-04',
    chapterId: 'CH02',
    order: 4,
    title: 'Operators, Precedence, Short-Circuiting (&&, ||, ??) & Equality',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-02-03'],
    openingProblem: {
      scenario: 'A game tracks score = 0 and displays const label = score || 100;. Players who actually scored 0 points see "100" on the scoreboard instead of "0"!',
      question: 'Which operator provides a fallback ONLY for null and undefined while preserving valid 0, false, and ""?',
      reveal: 'Use the nullish coalescing operator `??` instead of `||`! `0 || 100` treats `0` as falsy and returns `100`, whereas `0 ?? 100` sees that `0` is neither `null` nor `undefined` and correctly returns `0`.',
    },
    whatItIs: 'Operators combine expressions according to **precedence** (which binds tighter: `*` before `+`, `&&` before `||`, unary before binary) and **associativity** (left-to-right for `a - b - c`, right-to-left for `a = b = 1` and `2 ** 3 ** 2`). Crucially, JavaScript logical operators (`&&`, `||`, `??`) return **one of their actual operands**, NOT a coerced boolean — and stop early (**short-circuit**) as soon as the outcome is decided. Equality comes in three flavors: strict `===` (no coercion), loose `==` (coerces mismatched types), and `Object.is(a, b)` (SameValue: distinguishes `NaN` equality and `-0`/`+0`).',
    whyItExists: 'Precedence bugs silently miscalculate conditions and arithmetic. Confusing `||` with `??` wipes out legitimate `0`, `""`, and `false` settings. Relying on `==` invites memorized weirdness (`"" == 0` is `true`, `[] == ![]` is `true`).',
    internals: '`a || b` evaluates `a`; if `ToBoolean(a)` is `true`, it returns `a` without ever evaluating `b`. `a && b` returns `a` if falsy, else evaluates and returns `b`. `a ?? b` evaluates `b` *only* when `a === null || a === undefined`. Mixing `??` with `&&` or `||` without parentheses is a deliberate SyntaxError in ECMA-262 to prevent precedence mistakes!',
    examples: [
      {
        id: 'EX-L02-04-A',
        label: '|| vs ?? With Valid Falsy Values',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const retries = 0;
const title = '';
const missing = undefined;

console.log(retries || 3);       // 3  ❌ overwrites valid 0
console.log(retries ?? 3);       // 0  ✅ keeps valid 0
console.log(title ?? 'Untitled'); // '' ✅ keeps explicit empty string
console.log(missing ?? 'guest'); // 'guest' ✅ falls back on null/undefined`,
        expectedOutput: '3 | 0 | "" | guest',
        caption: 'Use ?? for defaults whenever 0, "", or false are legitimate values.',
        annotations: [
          { line: 5, note: '0 is falsy, so || discards 0 and evaluates the fallback 3.' },
          { line: 6, note: '0 is non-nullish, so ?? short-circuits and returns 0 directly.' },
          { line: 7, note: 'Empty string is intentional input (not null/undefined), so ?? preserves "".' },
          { line: 8, note: 'undefined IS nullish, so ?? evaluates and returns "guest".' },
        ],
      },
      {
        id: 'EX-L02-04-B',
        label: 'Precedence, Optional Chaining & Strict Equality',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const user = { profile: { age: 0 } };
const age = user?.profile?.age ?? 'unknown';
const total = (2 + 3) * 4;           // parentheses clarify intent over 2 + 3 * 4 (14)
console.log(age, total, '5' === 5, Object.is(NaN, NaN));`,
        expectedOutput: '0 20 false true',
        caption: 'Pair optional chaining (?.) with nullish coalescing (??), parenthesize non-obvious precedence, and prefer === over ==.',
        annotations: [
          { line: 2, note: '?. stops safely returning undefined if user or profile were nullish; ?? keeps age 0.' },
          { line: 3, note: '* binds tighter than +, so parentheses change 14 into 20 and aid readability.' },
          { line: 4, note: '"5" === 5 checks type + value (false); Object.is handles NaN === NaN edge case (true).' },
        ],
      },
    ],
    whenToUse: [
      'Default to `===` / `!==` everywhere.',
      'Use `??` for optional/nullish defaults and `?.` for safe deep reads on optional objects.',
      'Add parentheses whenever combining `&&`, `||`, arithmetic, or ternary expressions.',
    ],
    whenNotToUse: [
      'Avoid `==` (the lone common idiom `x == null` checks both `null` and `undefined`, though `x === null || x === undefined` is even clearer).',
      'Never chain `a && b ?? c` without parentheses (SyntaxError).',
    ],
    alternatives: [
      { name: 'Default parameters (fn(retries = 3))', tradeoffs: 'Replace `undefined` cleanly without replacing `null`, `0`, `""`, or `false`.' },
    ],
    commonMistakes: [
      'Expecting `a && b` to always return `true` or `false` (it returns one of the operands).',
      'Writing `2 ** 3 ** 2` expecting `(2 ** 3) ** 2 === 64` — `**` is right-associative, yielding `2 ** 9 === 512`!',
    ],
    edgeCases: [
      '`optional?.prop` only short-circuits for `null`/`undefined` — if `optional` is `false`, `0`, or `""`, it continues reading.',
      '`??=` assigns only when the left side is `null` or `undefined`.',
    ],
    realWorldUse: 'UI form defaults, pagination limits (`limit ?? 20`), and config merging rely on `??` + `?.` daily.',
    crossCutting: {
      compatibility: '`?.` and `??` (ES2020) are universal in modern browsers and Node 14+.',
    },
    linkedQuestionIds: ['QB-02-M04', 'QB-02-M05', 'QB-02-P03', 'QB-02-C01'],
    revisionSummary: [
      'Prefer `===` (no coercion) and `Object.is` for `NaN`/`-0` identity.',
      '`||` falls back on any falsy value (`0`, `""`, `false`); `??` falls back ONLY on `null`/`undefined`.',
      '`&&`, `||`, `??` return one of their actual operands and short-circuit.',
    ],
    sources: ['SRC-ECMA262', 'SRC-MDN', 'SRC-JSINFO'],
  },
  {
    id: 'LES-02-05',
    chapterId: 'CH02',
    order: 5,
    title: 'Conditionals: if / else if / else, Ternary Operator & switch Fall-Through',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-02-04'],
    openingProblem: {
      scenario: 'A role router uses switch (role) with cases for "admin", "editor", and "viewer". An admin signs in and mysteriously sees the editor banner AND viewer banner concatenated right underneath!',
      question: 'Why did JavaScript keep running into the next case after already matching "admin"?',
      reveal: 'Because JavaScript `switch` cases fall through by default until they hit a `break`, `return`, or `throw` (or the closing brace). Without `break`, a matching `case` is merely an entry jump label.',
    },
    whatItIs: 'Conditional statements choose which branch runs next. `if / else if / else` evaluates boolean conditions sequentially top-down (first match wins). The **ternary conditional expression** `cond ? a : b` chooses between two *values* inside an expression. **`switch`** compares one expression strictly (`===`) against multiple `case` labels with optional `default` fallback.',
    whyItExists: 'Real applications branch constantly on user roles, HTTP statuses, form states, and feature flags. Choosing the cleanest branching shape (`if` vs early-return guard clauses vs `switch` vs lookup object/`Map`) keeps deeply nested "arrow code" flat and readable.',
    internals: '`switch (x)` evaluates `x` once, then tests each `case expr:` using **strict equality (`===`)**. Once a match succeeds, execution falls straight through subsequent statements (including later `case` labels!) until a `break` or `return`. Each `case` shares the same single block scope for the whole `switch` — so declaring `let msg` inside two different `case` clauses throws `SyntaxError` unless you wrap the case body in `{ ... }`!',
    examples: [
      {
        id: 'EX-L02-05-A',
        label: 'switch Fall-Through Bug vs Early-Return Lookup',
        role: 'alternative',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function badgeWithSwitch(role) {
  switch (role) {
    case 'admin':
      return 'Full Access';
    case 'editor':
    case 'reviewer': // intentional grouped fall-through
      return 'Edit Access';
    default:
      return 'Read Only';
  }
}

const ROLE_LABELS = new Map([
  ['admin', 'Full Access'],
  ['editor', 'Edit Access'],
  ['reviewer', 'Edit Access'],
]);
console.log(badgeWithSwitch('admin'), ROLE_LABELS.get('guest') ?? 'Read Only');`,
        expectedOutput: 'Full Access Read Only',
        caption: 'Returning directly removes forgotten-break bugs; a Map lookup turns pure value-to-value switches into clean data.',
        annotations: [
          { line: 2, note: 'switch evaluates role once and tests each case strictly (===).' },
          { line: 4, note: 'return exits the entire function immediately, making a forgotten break impossible.' },
          { line: 5, note: 'Intentional fall-through: empty case "editor" shares logic with "reviewer".' },
          { line: 8, note: 'default catches any unmatched role safely.' },
          { line: 13, note: 'Map avoids prototype-key collisions (unlike plain objects with "toString"/"constructor").' },
        ],
      },
      {
        id: 'EX-L02-05-B',
        label: 'Guard Clauses Flattening Nested if/else',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function checkoutMessage(user, itemsCount) {
  if (!user) return 'Please sign in';
  if (itemsCount === 0) return 'Your cart is empty';
  return user.isPro ? 'Free express shipping!' : 'Standard shipping';
}
console.log(checkoutMessage({ isPro: true }, 2));`,
        expectedOutput: 'Free express shipping!',
        caption: 'Handle invalid/edge states early at the top so the happy path stays unindented at the bottom.',
        annotations: [
          { line: 2, note: 'Guard clause #1 exits early when user is null/undefined.' },
          { line: 3, note: 'Guard clause #2 handles empty cart without adding an else block.' },
          { line: 4, note: 'Simple single ternary chooses between two values concisely.' },
        ],
      },
    ],
    whenToUse: [
      'Use `if`/`else` for ranges, compound conditions, or distinct checks.',
      'Use early-return guard clauses to eliminate deep indentation.',
      'Use `switch` (with `return` or `break`) or a `Map` for discrete exact-value branching.',
      'Use ternary `cond ? a : b` strictly for short single-level value choices.',
    ],
    whenNotToUse: [
      'Avoid deeply nested ternaries (`a ? b ? c : d : e`) — they destroy readability.',
      'Avoid plain object lookups `obj[untrustedKey]` for arbitrary strings without `Object.hasOwn` or `Map` (keys like `"constructor"` collide with `Object.prototype`!).',
    ],
    alternatives: [
      { name: 'Map / Object.hasOwn dispatch table', tradeoffs: 'Easier to extend via data config; great when every branch simply maps key → value or key → handler function.' },
    ],
    commonMistakes: [
      'Forgetting `break` inside a `switch` clause that mutates a variable instead of returning.',
      'Writing `if (status === 200 || 201)` — `201` is always truthy! Must be `status === 200 || status === 201`.',
      'Declaring `const x` in two sibling `case` blocks without `{ ... }` braces around each case.',
    ],
    edgeCases: [
      '`switch` matches `NaN`? No — because `NaN === NaN` is `false`!',
      '`switch (true) { case score >= 90: ... }` works legally because each case expression evaluates and compares strictly to `true`.',
    ],
    realWorldUse: 'State-machine reducers, HTTP status handlers, permission checks, and UI banner selectors all build on flat conditionals and `switch`.',
    crossCutting: {
      security: 'Always include a safe `default` deny branch in authorization switches.',
    },
    linkedQuestionIds: ['QB-02-M06', 'QB-02-D02'],
    revisionSummary: [
      'Prefer flat guard clauses over deeply nested `if`/`else` pyramids.',
      '`switch` uses `===` and falls through until `break`/`return`/`throw`.',
      'Avoid nested ternaries; use `Map` for safe dynamic key→value tables.',
    ],
    sources: ['SRC-ECMA262', 'SRC-MDN', 'SRC-ELOQUENT'],
  },
  {
    id: 'LES-02-06',
    chapterId: 'CH02',
    order: 6,
    title: 'Loops: for, while, do...while, for...of, for...in, break, continue & Labels',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-02-05'],
    openingProblem: {
      scenario: 'A beginner loops over const prices = [10, 20, 30] using for (const p in prices) and sums total += p. Instead of 60, the console prints "0012"!',
      question: 'Why did for...in turn the numbers into "0012" instead of adding 10 + 20 + 30?',
      reveal: '`for...in` iterates over **enumerable string property KEYS** (including inherited prototype keys!) — so `p` was `"0"`, `"1"`, `"2"` instead of `10`, `20`, `30`. Always use **`for...of`** to iterate values of arrays, strings, Maps, and Sets!',
    },
    whatItIs: 'JavaScript provides five core loops matching distinct iteration goals: **`for`** (counter/index-controlled loop), **`while`** (repeat while condition holds, zero or more times), **`do...while`** (run body *at least once*, then check condition), **`for...of`** (ES2015: iterate **values** from any iterable — arrays, strings, `Map`, `Set`, `NodeList`, generators), and **`for...in`** (iterate **enumerable string property keys**, including inherited keys). Inside any loop, `break` exits immediately, `continue` skips to the next iteration, and a rare `label:` lets nested loops break/continue an outer loop.',
    whyItExists: 'Picking the wrong loop causes off-by-one bugs, prototype-pollution surprises, infinite loops, and string-index concatenation (`"0012"`). Picking the right loop expresses intent immediately.',
    internals: '`for...of` calls the object’s `[Symbol.iterator]()` protocol — cleanly yielding values one at a time and working on strings by Unicode code point (never splitting emoji surrogate pairs!). `for...in` walks the entire prototype chain looking for enumerable string keys (never Symbols). Meanwhile, `for (let i = 0; i < arr.length; i++)` creates a fresh lexical binding `i` per iteration (a crucial ES2015 fix over `var i`).',
    examples: [
      {
        id: 'EX-L02-06-A',
        label: 'Choosing the Right Loop: for...of vs for...in vs Classic for',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const prices = [10, 20, 30];

let sum = 0;
for (const price of prices) {
  sum += price; // values: 10, 20, 30 -> 60
}

const config = { host: 'localhost', port: 4173 };
for (const [key, val] of Object.entries(config)) {
  console.log(key, val); // safe own enumerable pairs only
}

for (const i in prices) {
  console.log(typeof i, i); // 'string' '0', '1', '2' — avoid for arrays!
}`,
        expectedOutput: 'sum: 60 | host localhost | port 4173 | string 0, string 1, string 2',
        caption: 'Use for...of for iterables, Object.entries()/Object.keys() for plain objects, and avoid for...in on arrays.',
        annotations: [
          { line: 4, note: 'for...of pulls values via [Symbol.iterator](); works with break, continue, and await!' },
          { line: 5, note: 'Adds numeric values directly: 0→10→30→60.', stateDelta: 'sum: 10 → 30 → 60' },
          { line: 9, note: 'Object.entries() reads ONLY own enumerable keys — immune to inherited prototype keys.' },
          { line: 13, note: 'for...in yields string keys ("0", "1", "2") and walks prototype chain — buggy on arrays.' },
        ],
        stateTable: {
          caption: 'Loop trace for sum',
          headers: ['Iteration', 'price', 'sum after += price'],
          rows: [
            ['1st', '10', '10'],
            ['2nd', '20', '30'],
            ['3rd', '30', '60'],
          ],
        },
      },
      {
        id: 'EX-L02-06-B',
        label: 'break, continue & Labeled Nested Loop Exit',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const grid = [[1, 2], [3, -1], [5, 6]];
let found = null;

search: for (let r = 0; r < grid.length; r++) {
  for (let c = 0; c < grid[r].length; c++) {
    if (grid[r][c] === 0) continue; // skip zeros
    if (grid[r][c] < 0) {
      found = [r, c];
      break search; // exits BOTH loops immediately!
    }
  }
}
console.log(found);`,
        expectedOutput: '[1, 1]',
        caption: 'A loop label lets break exit nested loops cleanly without extra boolean flags (or wrap in a function and return).',
        annotations: [
          { line: 4, note: 'Declares label "search" attached to the outer for loop.' },
          { line: 6, note: 'continue skips the rest of the current inner iteration and increments c.' },
          { line: 9, note: 'break search jumps straight out of BOTH loops — row [5, 6] is never scanned.' },
        ],
      },
    ],
    whenToUse: [
      '`for...of` — default loop for arrays, strings, `Set`, `Map`, and async iterables (`for await...of`).',
      '`for (let i = 0; i < n; i++)` — when you need the numeric index, reverse order, or step size > 1.',
      '`while` — when iteration count is unknown upfront (draining a queue, reading chunks).',
      '`do...while` — rare; menus/retries that must execute once before testing.',
    ],
    whenNotToUse: [
      'Avoid `for...in` on arrays (string keys + inherited properties + unpredictable custom order).',
      'Avoid `.forEach()` when you need `break`, `continue`, or `await` inside the loop body (`for...of` supports all three!).',
    ],
    alternatives: [
      { name: 'Array methods (.map, .filter, .reduce, .some, .find)', tradeoffs: 'Declarative transformations without mutable index bookkeeping; `.some`/`.find` short-circuit cleanly, whereas `.map`/`.filter` always scan the full array.' },
    ],
    commonMistakes: [
      'Off-by-one bug: `i <= arr.length` reads `arr[arr.length]` (`undefined`) on the extra final pass.',
      'Forgetting to update the loop variable inside `while (...)`, causing an infinite loop that freezes the tab.',
      'Mutating an array length while iterating over it forward (`splice` skips the next element!).',
    ],
    edgeCases: [
      '`for...of` works on Unicode strings: `for (const ch of "😀!")` runs 2 times, not 3.',
      'Duplicate labels in nested labeled statements are a SyntaxError in both strict and sloppy modes; use unique labels or a function return.',
    ],
    realWorldUse: 'Scanning DOM lists, draining offline sync queues (`while (queue.length > 0)`), and validating form entries all rely on picking the right loop.',
    crossCutting: {
      performance: 'An accidental `O(n²)` nested loop over 10,000 items runs 100 million steps — swap inner search for a `Set`/`Map` lookup to drop to `O(n)`.',
    },
    linkedQuestionIds: ['QB-02-M07', 'QB-02-C02', 'QB-02-C03'],
    revisionSummary: [
      '`for...of` = values of iterables (supports `break`/`continue`/`await`); `for...in` = enumerable string keys (avoid on arrays).',
      '`Object.entries(obj)` safely iterates own keys/values of plain objects.',
      'Watch off-by-one (`< length`), infinite `while` loops, and mutating arrays during forward iteration.',
    ],
    sources: ['SRC-ECMA262', 'SRC-MDN', 'SRC-ELOQUENT'],
  },
  {
    id: 'LES-02-07',
    chapterId: 'CH02',
    order: 7,
    title: 'Explicit vs Implicit Type Coercion, Truthy/Falsy & ToPrimitive',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-02-04'],
    openingProblem: {
      scenario: 'A beginner reads quantity = "2" from an <input type="number"> element (.value is ALWAYS a string!). Writing quantity + 1 produces "21" instead of 3 — yet quantity * 3 produces 6!',
      question: 'Why did + turn "2" and 1 into "21", while * turned "2" and 3 into 6?',
      reveal: 'The `+` operator is overloaded for BOTH numeric addition AND string concatenation: if *either* operand becomes a string, `+` concatenates! Multiplication (`*`), subtraction (`-`), and division (`/`) are strictly numeric, so they coerce operands with `Number()`.',
    },
    whatItIs: 'Type conversion happens in two ways: **explicit coercion** (calling `Number(x)`, `String(x)`, `Boolean(x)`, `parseInt(x, 10)`) where intent is clear, and **implicit coercion** triggered automatically by operators (`+`, `-`, `==`, `!`, `if (x)`, template literals `` `${x}` ``). Every value converted to boolean lands in either the **8 falsy values** (`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`) or **truthy** (everything else — including `"0"`, `"false"`, `[]`, and `{}`!).',
    whyItExists: 'JavaScript is dynamically typed and evolved to keep early web scripts forgiving. Understanding the three internal spec conversions — `ToBoolean`, `ToNumber`, and `ToString` (plus `ToPrimitive` for objects) — turns seemingly "random WAT moments" into predictable rules you never need to guess.',
    internals: 'When an object participates in `+`, `==`, or comparison, ECMA-262 runs `ToPrimitive(obj, hint)`: first checking `[Symbol.toPrimitive](hint)`, then trying `valueOf()` and `toString()` (order depends on hint `"number"` vs `"string"`). For an empty array `[]`, `valueOf()` returns the array itself (not primitive), so JS falls back to `[].toString()` → `""`! That is why `[] + {}` yields `"[object Object]"` and `Number([])` yields `0`.',
    examples: [
      {
        id: 'EX-L02-07-A',
        label: 'Explicit Conversion vs Implicit Surprises',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const rawQty = '2'; // DOM input.value is always a string!
console.log(rawQty + 1);              // '21' (string concatenation)
console.log(Number(rawQty) + 1);      // 3    (explicit & safe)
console.log(Number('12px'));          // NaN  (strict numeric parse)
console.log(parseInt('12px', 10));    // 12   (stops at first non-digit)
console.log(Boolean('false'), Boolean('0'), Boolean([])); // true true true!`,
        expectedOutput: "'21' | 3 | NaN | 12 | true true true",
        caption: 'Convert untrusted input strings explicitly at system boundaries using Number(), String(), Boolean(), or parseInt(..., 10).',
        annotations: [
          { line: 2, note: 'Binary + sees a string operand on the left, so it converts 1 → "1" and concatenates.' },
          { line: 3, note: 'Number("2") yields 2; check Number.isFinite(n) before doing math on user input.' },
          { line: 4, note: 'Number() rejects trailing junk ("12px" → NaN), making it safer for strict form validation.' },
          { line: 5, note: 'parseInt always takes radix 10 explicitly and stops parsing at "p".' },
          { line: 6, note: 'Any non-empty string (even "false" or "0") and every object/array is truthy!' },
        ],
      },
    ],
    whenToUse: [
      'Explicitly parse input values at form/API boundaries: `Number(raw)` + `Number.isFinite(n)`.',
      'Use template literals `` `${val}` `` intentionally when building human-readable strings.',
    ],
    whenNotToUse: [
      'Avoid cryptic unary coercion tricks (`+str`, `~~num`, `!!x`) when `Number(str)` or `Boolean(x)` reads far more clearly.',
      'Never rely on `Boolean(rawText)` expecting `"false"` to become `false`.',
    ],
    alternatives: [
      { name: 'Schema validators (Zod / Valibot / hand-written guards)', tradeoffs: 'Validate and coerce external JSON payloads once at runtime boundaries.' },
    ],
    commonMistakes: [
      'Forgetting `input.value` is always a string even for `<input type="number">`.',
      'Passing `Number("")` expecting `NaN` — `Number("")` and `Number("   ")` return `0`!',
      'Using `Boolean([])` expecting `false` (check `arr.length > 0` instead).',
    ],
    edgeCases: [
      'Only 8 values are falsy in JavaScript: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN` (`document.all` is the lone legacy HTML quirk).',
      '`Number(null)` is `0`, while `Number(undefined)` is `NaN`.',
    ],
    realWorldUse: 'Checkout forms, URL query params (`url.searchParams.get("page")`), and `localStorage.getItem()` all return strings — explicit conversion prevents `"1" + 1 === "11"` pagination bugs.',
    crossCutting: {
      security: 'Unexpected type coercion on JSON inputs (`{"admin": []}` passing truthy checks!) causes real authorization bugs — always check exact runtime types.',
    },
    linkedQuestionIds: ['CONCEPT-02-03', 'QB-02-M08', 'QB-02-P04'],
    revisionSummary: [
      'Only 8 falsy values exist (`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`); `"0"`, `"false"`, `[]`, `{}` are all truthy.',
      'Convert DOM/query/storage strings explicitly with `Number()`, `String()`, `Boolean()`.',
      'Watch `Number("") === 0` and `+` concatenating whenever either side is a string.',
    ],
    sources: ['SRC-ECMA262', 'SRC-YDKJSY', 'SRC-MDN'],
  },
  {
    id: 'LES-02-08',
    chapterId: 'CH02',
    order: 8,
    title: 'Defensive Error Handling Basics: try / catch / finally & Error Anatomy',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-02-05'],
    openingProblem: {
      scenario: 'A user pastes corrupted JSON into an "Import settings" box. Calling JSON.parse(text) without a try/catch throws an uncaught SyntaxError, crashing the event handler and leaving the loading spinner stuck forever.',
      question: 'How do you catch expected parse failures AND guarantee cleanup code (like hiding the spinner) runs whether parsing succeeded or threw?',
      reveal: 'Wrap the risky boundary call in `try { ... } catch (err) { ... } finally { ... }`. `catch` handles the thrown `Error` cleanly; `finally` runs regardless of success, error, or early `return`.',
    },
    whatItIs: 'Errors represent runtime failures that cannot be completed normally. When code executes `throw new Error("...")`, JavaScript unwinds the Call Stack frame by frame until hitting the nearest enclosing `catch` block (or reporting an uncaught exception if none exists). An `Error` instance exposes `.name` (`SyntaxError`, `TypeError`, `ReferenceError`, `RangeError`), `.message`, a non-standard `.stack` debugging trace whose availability and format vary by runtime, and ES2022 `.cause` for chaining root errors.',
    whyItExists: 'Returning magic values like `-1` or `null` forces every caller to remember manual checks or silently propagates corrupt data. Structured exceptions separate the normal happy path from failure recovery, while `finally` guarantees cleanup (closing loading flags, releasing locks).',
    internals: 'Note two subtle rules: (1) `try/catch` only intercepts **synchronous** exceptions thrown inside its block — it cannot catch errors thrown inside a future `setTimeout` callback (async failures need `try/catch` inside `async` functions or `.catch()`). (2) If `finally` executes a `return` or `throw`, it *overrides* any pending `return` or thrown error from `try` or `catch` — so never put `return` inside `finally`.',
    examples: [
      {
        id: 'EX-L02-08-A',
        label: 'Safe JSON Import With try / catch / finally & cause',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function parseSettings(raw) {
  let loading = true;
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new Error('Invalid settings JSON', { cause: err });
  } finally {
    loading = false; // ALWAYS runs, even though try returned or catch threw!
  }
}

try {
  parseSettings('{bad json');
} catch (err) {
  console.log(err.message, '| cause:', err.cause?.name);
}`,
        expectedOutput: 'Invalid settings JSON | cause: SyntaxError',
        caption: 'Wrap narrow risky calls in try/catch, preserve the original error via { cause }, and reserve finally purely for cleanup.',
        annotations: [
          { line: 4, note: 'JSON.parse throws SyntaxError synchronously on malformed JSON.' },
          { line: 6, note: 'Wraps technical error with user-facing context while preserving original err in .cause (ES2022).' },
          { line: 8, note: 'finally executes before parseSettings exits — both on normal return and rethrow.' },
          { line: 15, note: 'Reads both clean wrapper message and underlying SyntaxError via err.cause?.name.' },
        ],
      },
    ],
    whenToUse: [
      'Wrap genuine runtime boundaries you cannot prevent statically: `JSON.parse`, `localStorage`, `new URL()`, network `fetch`, file I/O.',
      'Re-throw with `{ cause: err }` when translating low-level errors into domain-friendly messages.',
    ],
    whenNotToUse: [
      'Never write empty `catch {}` blocks that swallow bugs silently!',
      'Never wrap normal control flow (like finding an item in an array) in `try/catch` — use `if` checks instead.',
    ],
    alternatives: [
      { name: 'Result objects ({ ok: true, value } | { ok: false, error })', tradeoffs: 'Explicit failure handling in return types — great when failure is a routine expected branch (like form validation).' },
    ],
    commonMistakes: [
      'Using `try { setTimeout(() => { throw ... }) } catch` expecting it to catch the timer error (it will not!).',
      'Putting `return` inside `finally`, silently swallowing thrown exceptions from `try`/`catch`.',
      'Throwing plain strings (`throw "oops"`) instead of `new Error("oops")` — strings lack `.stack` traces.',
    ],
    edgeCases: [
      'ES2019 optional catch binding lets you write `catch { ... }` when you intentionally ignore the error object.',
      'Where supported, ES2026 `Error.isError(err)` identifies real Error objects across realms (unlike `err instanceof Error`); check runtime availability before relying on it.',
    ],
    realWorldUse: 'Trace itself wraps `localStorage.getItem`/`JSON.parse` in `try/catch` so private-browsing quota limits or corrupted storage never crash the app.',
    crossCutting: {
      security: 'Show friendly messages to users in production — never dump raw internal stack traces or secrets into the DOM.',
      accessibility: 'Announce recoverable errors in `role="alert"` or `aria-live="polite"` regions so screen-reader users hear them.',
    },
    linkedQuestionIds: ['QB-02-M09', 'QB-02-D03', 'QB-02-S01'],
    revisionSummary: [
      'Always `throw new Error(...)` (with optional `{ cause }`), never bare strings.',
      '`try/catch` only intercepts synchronous errors in its turn; `finally` always runs for cleanup.',
      'Never swallow errors silently or put `return` inside `finally`.',
    ],
    sources: ['SRC-ECMA262', 'SRC-MDN', 'SRC-JSINFO'],
  },
];
