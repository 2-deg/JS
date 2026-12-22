// Bespoke option-specific rationales for QB-01..QB-06 (60 MCQs × 4 options = 240 explanations).
// Every incorrect distractor explains why that specific choice is wrong, the misconception behind it,
// and what JavaScript / the browser actually does.
export const RATIONALES_PART_1: Record<string, [string, string, string, string]> = {
  // CH01
  'QB-01-M01': [
    'async downloads in parallel too, but can execute when available without source-order guarantees.',
    'Correct: for parser-inserted classic scripts, defer overlaps download with HTML parsing and runs in document order after parsing and before DOMContentLoaded.',
    'nomodule only prevents modern ES-module browsers from executing a legacy fallback classic script; it does not schedule order.',
    'crossorigin configures CORS credentials mode for fetching scripts across origins, not script execution timing.',
  ],
  'QB-01-M02': [
    'document.querySelector belongs to the WHATWG DOM Living Standard supplied by browsers, not ECMA-262 (absent in bare Node.js).',
    'localStorage is part of the WHATWG HTML Web Storage API provided by browser hosts, not the core JavaScript language.',
    'Correct: Array.prototype.map is defined by ECMA-262; conforming runtimes provide the same specified behavior unless the built-in is modified.',
    'fetch is a WHATWG Fetch Standard host API: browsers expose it on window, and Node 18+ provides a global fetch; it is not defined inside ECMA-262.',
  ],
  'QB-01-M03': [
    'Classic scripts are non-strict by default unless a "use strict" directive opts in; ES Modules are always strict.',
    'Correct: ECMA-262 mandates strict mode automatically inside every ES Module without writing "use strict".',
    'Quirks mode is an HTML CSS/layout rendering mode triggered by a missing <!doctype html>, unrelated to JS execution mode.',
    'JavaScript has no standard compatibility-mode keyword; strictness is selected by the code context and directives.',
  ],
  'QB-01-M04': [
    'Deferred scripts still get fetched and parsed before running—they avoid blocking HTML parsing while downloading, but do not run during parsing.',
    'Correct: early discovery can let the parser or preload scanner start fetching in parallel with HTML parsing; faster paint is not guaranteed.',
    'defer applies to classic scripts (which stay sloppy unless opted in) and does not toggle strict mode.',
    'CORS enforcement depends on origin and CORS settings, not on whether the script tag is in <head> or <body>.',
  ],
  'QB-01-M05': [
    'A <div> with a click handler lacks keyboard Enter activation, focusability, context-menu "Open in new tab", and screen-reader link role.',
    'Correct: semantic <a href="..."> provides native keyboard, context-menu, screen-reader, and no-JS navigation; crawlers can follow it.',
    'Adding tabindex only makes a <span> focusable; it still lacks link role, Enter activation, middle-click, and non-JS navigation.',
    'A <button> signals an action rather than navigation, breaks "copy link URL" / middle-click, and fails if JS is unavailable.',
  ],
  'QB-01-M06': [
    'In this unresolved-assignment case, sloppy mode can create a global property; strict mode does not.',
    'Correct: when the assignment executes in strict mode, an unresolved binding throws ReferenceError instead of creating a global property.',
    'The language does not define a warning-and-ignore result for this strict-mode assignment; it throws ReferenceError.',
    'Strict mode does not initialize an unresolved binding to undefined; the assignment throws ReferenceError.',
  ],
  'QB-01-M07': [
    'Module top-level bindings do not attach to window. In classic scripts, top-level var and function declarations can create global object properties, while top-level let/const do not.',
    'Correct: module top-level bindings belong to that module environment, not window; exports make them available to importers.',
    'JavaScript never stores module variables as properties on the document.body DOM element.',
    'There is no globalThis.modules registry object in browsers or the ECMAScript specification.',
  ],
  'QB-01-M08': [
    'Arrays are objects (reference types), never primitives—typeof [] returns "object".',
    'Correct: each realm has its own Array.prototype, so instanceof can fail across realms; Array.isArray() performs a realm-aware array check.',
    'iframes do not freeze built-in prototypes; their globals and prototypes are simply distinct object identities.',
    'Passing an array reference directly between same-origin windows does not run JSON serialization or strip prototypes.',
  ],
  'QB-01-M09': [
    'Requiring JS to show primary readable text creates a brittle blank screen if scripts fail, stall, or are blocked.',
    'Correct: progressive enhancement provides a readable semantic HTML/CSS baseline and layers JS interactivity on top when available.',
    'Progressive enhancement keeps CSS presentation intact; it avoids depending solely on JS for baseline functionality.',
    'A large upfront script can add download and main-thread work, but actual LCP impact depends on loading strategy and measurement.',
  ],
  'QB-01-M10': [
    'Waiting for every image, iframe, and subresource belongs to the window "load" event, not DOMContentLoaded; stylesheet dependencies can also delay deferred scripts.',
    'Correct: DOMContentLoaded fires after parsing and deferred classic/default module scripts execute, without waiting for images; stylesheet dependencies can delay deferred scripts, and async modules are not awaited.',
    'DOMContentLoaded fires after parsing reaches the end of the document, never before parsing begins.',
    'DOMContentLoaded is an automatic document lifecycle event and occurs before window load, not only after user interaction.',
  ],

  // CH02
  'QB-02-M01': [
    'const does NOT deeply freeze nested properties; `user.name = "Grace"` succeeds unless you freeze the object explicitly.',
    'Correct: const prevents rebinding the identifier (`user = {}` throws TypeError) while allowing mutation of object contents.',
    'New properties like `user.role = "admin"` can still be added freely to a const-bound plain object.',
    'const is strictly an in-memory binding rule with zero persistence to localStorage or disk.',
  ],
  'QB-02-M02': [
    'Surprisingly, typeof null never returns "null"—even though null is its own primitive type in ECMA-262.',
    'Only uninitialized or missing bindings return "undefined"; typeof null returns "object".',
    'Correct: a 1995 type-tag bug made null share the object tag 0; frozen forever for web compatibility. Guard with `val === null`.',
    'null is falsy in Boolean context, yet its typeof tag is "object", never "boolean".',
  ],
  'QB-02-M03': [
    'Global isNaN("hello") coerces non-numbers via ToNumber first, falsely returning true for ordinary strings!',
    'IEEE-754 defines NaN as unequal to every value including itself, so `NaN === NaN` always returns false.',
    'Correct: Number.isNaN performs zero coercion and returns true strictly for the numeric NaN value.',
    'NaN is a special IEEE-754 numeric value, so `typeof NaN` is "number"—never "NaN".',
  ],
  'QB-02-M04': [
    'Returning 42 is what logical OR (`0 || 42`) does because 0 is falsy—nullish coalescing specifically preserves 0.',
    'Correct: `??` falls back ONLY when the left side is null or undefined, so 0 passes through untouched.',
    'Neither operand is undefined; `??` evaluates directly to its left operand 0.',
    'Numeric 0 is never converted to boolean false by `??`; it returns the exact numeric value 0.',
  ],
  'QB-02-M05': [
    '2^31 - 1 is the max signed 32-bit integer (used by JS bitwise operators), far smaller than IEEE-754 double integer precision.',
    'Correct: 53 bits of significand precision keep every consecutive integer exact up to 2^53 - 1; above that, use BigInt.',
    'Number.MAX_VALUE (~1.79e308) represents huge magnitude with giant gaps between representable integers—not unit precision.',
    '2^64 - 1 requires a 64-bit unsigned integer; IEEE-754 double reserves 11 bits for exponent and 1 for sign.',
  ],
  'QB-02-M06': [
    'Symbols are NOT encrypted or hidden from reflection—`Object.getOwnPropertySymbols()` and `Reflect.ownKeys()` still see them.',
    'Correct: every `Symbol()` call yields a distinct identity, preventing accidental string-key collisions on shared objects.',
    'JSON.stringify silently skips Symbol keys and Symbol values—they never serialize to JSON.',
    'Symbols have no alphabetic sort order and are skipped entirely by `Object.keys()` and `for...in`.',
  ],
  'QB-02-M07': [
    'SyntaxError occurs at parse time (e.g., duplicate `let` in the same block), whereas TDZ access fails at runtime.',
    'TypeError fires for invalid operations on existing values (e.g., reassigning a `const`), not reading an uninitialized `let`.',
    'Correct: `let` is hoisted as `<uninitialized>` in the Lexical Environment; accessing it in the TDZ throws ReferenceError.',
    'RangeError signals out-of-bounds numeric/stack limits (like `new Array(-1)`), unrelated to variable initialization.',
  ],
  'QB-02-M08': [
    'BigInt never implicitly widens a Number into a BigInt because floats may carry fractions or lost precision.',
    'Normalizing BigInt down to Number would silently truncate precision above 2^53 - 1, so JS refuses.',
    'Correct: ECMA-262 forbids mixed BigInt + Number arithmetic; explicitly cast `BigInt(5)` or `Number(10n)`.',
    'The `+` operator concatenates only when at least one operand is a String—never for BigInt + Number.',
  ],
  'QB-02-M09': [
    'Both `===` and `Object.is` return false for `null` vs `undefined` and `""` vs `0` (only `==` coerces those).',
    'Correct: `Object.is` uses SameValue—equating NaN with NaN (true) and separating +0 from -0 (false).',
    'Fresh array/object literals have distinct heap references, so both `===` and `Object.is` return false.',
    'Different types (boolean vs number) return false under both `===` and `Object.is`.',
  ],
  'QB-02-M10': [
    'BigInt zero (`0n`) is one of the 8 falsy values in JavaScript alongside `0` and `-0`.',
    'Empty string `""` (length 0) is falsy in `ToBoolean`.',
    'Correct: every non-empty string—including `"false"` and `"0"`—is truthy because JS checks length, not content.',
    'NaN is always falsy in conditional checks despite `typeof NaN === "number"`.',
  ],

  // CH03
  'QB-03-M01': [
    'Arrow functions lack a `[[Construct]]` internal slot and `.prototype` property; `new (() => {})()` throws TypeError.',
    'Correct: arrow functions inherit `this` lexically from their enclosing scope and ignore `.call()`/`.apply()`/`.bind()` thisArg.',
    'Arrow functions do NOT create an `arguments` object—referencing `arguments` reads an outer regular function or throws.',
    'Concise-body arrows (`x => x * 2`) implicitly return the expression without writing the `return` keyword.',
  ],
  'QB-03-M02': [
    'call() binds `this` and invokes the function immediately with comma-separated arguments—it does not return a reusable function.',
    'apply() also invokes immediately (taking arguments as an array); it does not return a new bound function.',
    'Correct: bind() returns a fresh bound function preserving `this` (and optional preset arguments) for later invocation.',
    'There is no standard `Function.prototype.invoke()` method in ECMAScript.',
  ],
  'QB-03-M03': [
    '0 is an explicit numeric value, so `fn(0)` keeps `0` and does NOT trigger the default `10`.',
    'Unlike `??`, default parameters treat `null` as an intentionally supplied value—so `fn(null)` returns `null`.',
    'Correct: default parameters activate exclusively when the argument is omitted or explicitly `undefined`.',
    'Empty string `""` is defined and explicit, so `fn("")` keeps `""` rather than falling back to `10`.',
  ],
  'QB-03-M04': [
    'A slow, lengthy function is still pure if it stays deterministic and side-effect-free; performance is orthogonal to purity.',
    'Correct: pure functions are referentially transparent—identical outputs for identical inputs and zero observable side effects.',
    'Syntax choice (arrow vs function declaration) has zero bearing on whether a function reads/mutates external state.',
    'Loops over local variables are totally pure as long as no outside state is read or mutated.',
  ],
  'QB-03-M05': [
    'The legacy array-like `arguments` object is distinct from rest parameters; `arguments` lacks Array methods like `.map()`.',
    'Correct: `...args` collects remaining arguments into a genuine `Array` supporting `.map()`, `.filter()`, and `.reduce()`.',
    'Rest parameters never wrap arguments into a `Map`; they preserve positional indices inside an `Array`.',
    'Rest parameters never deduplicate arguments into a `Set`; repeated arguments are preserved in order.',
  ],
  'QB-03-M06': [
    'Math.round(x) accepts a number and returns a number—no function enters or exits it.',
    'Correct: filter() accepts a predicate callback function, making it a textbook higher-order function.',
    'String.prototype.trim() operates solely on string data and returns a string without taking or returning a function.',
    'Number.isFinite(x) inspects a primitive value and returns a boolean—never a function.',
  ],
  'QB-03-M07': [
    'The freshly created `this` is returned only when the constructor returns nothing or returns a *primitive* value.',
    'Correct: returning any non-null object (or function) from a constructor overrides the instance created by `new`.',
    'Constructors never yield `undefined` when called with `new`; they return either `this` or the explicit object.',
    'Explicitly returning an object from a constructor is legal ECMAScript behavior and throws no TypeError.',
  ],
  'QB-03-M08': [
    'Hoisting registers declarations at scope creation time before execution; it does not reshape function arity.',
    'Correct: currying turns an n-ary call `add(a, b)` into a chain of unary calls `add(a)(b)`.',
    'Delegation forwards lookup/events through prototypes or ancestor DOM nodes, unrelated to nested unary functions.',
    'Coercion converts values between types during operator evaluation, not function parameter currying.',
  ],
  'QB-03-M09': [
    'Surprisingly it is valid syntax! `a:` is parsed as a JavaScript statement label followed by expression statement `1`.',
    'Correct: `{` after `=>` begins a function block body, so `a:` is treated as a label with no return; wrap in `({ a: 1 })`.',
    'Arrows return objects effortlessly whenever wrapped in parentheses `() => ({ a: 1 })` or an explicit `return { a: 1 }`.',
    'Strict mode never strips object keys; the function simply never created an object literal at all.',
  ],
  'QB-03-M10': [
    'Although written in ES6 strict-mode spec text, V8 (Chrome/Node) and SpiderMonkey (Firefox) intentionally never shipped PTC.',
    'Correct: Safari/JSC implements PTC, while Chrome/Node/Firefox throw RangeError on unbounded recursion—use loops for arbitrary depth.',
    'async functions suspend onto microtask promises rather than reusing stack frames synchronously as tail calls.',
    'var only changes variable scoping rules; it has zero connection to call-stack tail-call elimination.',
  ],

  // CH04
  'QB-04-M01': [
    'A frozen snapshot would mean updates to outer `let count` would never be visible—contradicting how JS closures behave.',
    'Correct: closures hold live references (`[[Environment]]`) to outer lexical bindings, observing and updating real changes.',
    'Closures retain access to any referenced binding type (objects, functions, strings, primitives), not only numbers.',
    'Cloning globalThis would waste massive memory and break identity; closures link strictly to their enclosing Lexical Environment.',
  ],
  'QB-04-M02': [
    'let does not make timers synchronous; `setTimeout` callbacks still fire later inside the Task Queue.',
    'Correct: ECMA-262 specifies a fresh Lexical Environment binding per `for (let ...)` iteration so each callback gets its own `i`.',
    'let does not duplicate or clone timers; each iteration simply closes over a separate binding instance.',
    'Block-scoping variables cannot disable the asynchronous browser Event Loop.',
  ],
  'QB-04-M03': [
    'Dynamic scoping resolves names via the runtime call stack (used in Bash/old Lisp), which JavaScript never uses for variables.',
    'Correct: variable scope chains are fixed lexically by where functions are written in source code (only `this` is call-site dynamic).',
    'Caller chains affect `this` and stack traces, never lexical variable resolution.',
    'JS scope trees are determined statically at parse time (save rare legacy direct `eval`/`with` anti-patterns).',
  ],
  'QB-04-M04': [
    'const arrow declarations hoist into the TDZ uninitialized; calling them above their line throws ReferenceError.',
    'let function expressions also reside in the TDZ until the assignment line executes, throwing ReferenceError.',
    'Correct: function declarations hoist both binding AND initialized body so they are callable earlier in their scope.',
    'var hoists initialized to `undefined`, so invoking `f()` before assignment throws `TypeError: f is not a function`.',
  ],
  'QB-04-M05': [
    'Because the returned closure still references outer bindings, outer variables survive as long as the closure remains reachable.',
    'Correct: mark-and-sweep GC frees memory once zero live GC roots (stack, globals, listeners, timers) can reach the object.',
    'Modern engines do not rely on naive reference counting (which failed on cycles); reachability from roots rules.',
    'JavaScript specifies no fixed 60-second garbage collection clock; engines trigger GC heuristically under allocation pressure.',
  ],
  'QB-04-M06': [
    'let is strictly block-scoped inside `{}` blocks (if, for, bare braces).',
    'const is strictly block-scoped just like let—invisible outside the `{}` where it was declared.',
    'Correct: var ignores `{}` block boundaries and attaches to the nearest enclosing function, module, or global scope.',
    'class declarations obey block scoping and TDZ rules just like let and const.',
  ],
  'QB-04-M07': [
    'V8 cannot collect `bigArr` while a live click listener holds a reachable closure referencing it.',
    'Correct: an attached DOM event listener acts as a GC root holding the closure environment and `bigArr` until removed.',
    'Browser JS engines do not transparently swap arbitrary retained JS arrays onto disk.',
    'QuotaExceededError applies to Web Storage / IndexedDB writes, not normal in-memory heap retention.',
  ],
  'QB-04-M08': [
    'SyntaxError only occurs when redeclaring the *same* `const`/`let` identifier in the *exact same* scope.',
    'Declaring a new `const count = 2` inside an inner block never mutates the outer `count` binding.',
    'Correct: the inner binding shadows the outer name only inside that block; outer `count` remains 1 unchanged.',
    'Lexical bindings are never merged; the nearest enclosing binding simply wins lookup.',
  ],
  'QB-04-M09': [
    'Closures carry tiny environment indirection rather than guaranteeing a 10x speedup over globals.',
    'Correct: closures restrict direct external mutation and prevent unrelated scripts from clobbering `window.count`.',
    'HTML5 never mandates closure counters; it is purely a software-design encapsulation pattern.',
    'Closures remain strictly single-threaded inside the JS main thread; they do not spawn parallelism.',
  ],
  'QB-04-M10': [
    'eval() does not disable DOM APIs; its performance harm comes from breaking static scope analysis.',
    'Correct: direct eval() can inspect or introduce bindings dynamically, preventing engines from pruning unused outer variables.',
    'eval() runs locally in the JS engine with zero HTTPS or network protocol overhead.',
    'eval() never rewrites let declarations into var inside the enclosing function.',
  ],

  // CH05
  'QB-05-M01': [
    'JSON APIs naturally deserialize into plain objects, and JSON.stringify(new Map()) outputs "{}" unless converted.',
    'Correct: Map handles non-string keys, frequent add/delete, O(1) `.size`, and avoids `__proto__`/`toString` collisions.',
    'Small fixed-shape configs suit plain objects well (lighter memory and stable hidden-class shapes).',
    'CSS never requires JavaScript Map instances; CSS reads DOM trees and custom properties.',
  ],
  'QB-05-M02': [
    'JS has no rule counting emojis as double characters—2 is a direct artifact of UTF-16 surrogate pair encoding.',
    'Correct: strings expose UTF-16 code units; astral plane emojis (`U+1F680`) span a high + low surrogate pair (2 units).',
    'This behavior is standardized verbatim in ECMA-262 across all browsers and Node.js—not a browser bug.',
    'Emoji literals contain no hidden space characters; both units encode the single code point.',
  ],
  'QB-05-M03': [
    'arr.sort() mutates the caller array in place—one of the most common state bugs in frontend apps.',
    'Correct: ES2023 `toSorted()` returns a fresh sorted array copy while leaving the original untouched.',
    'JavaScript Array has no `.orderBy()` method in ECMA-262.',
    'arr.splice() mutates the original array in place to remove/insert items rather than sorting immutably.',
  ],
  'QB-05-M04': [
    'This is standardized ECMA-262 behavior, not an engine bug—sort() defaults to string code-unit order.',
    'Correct: without a comparator `(a, b) => a - b`, sort() converts elements to strings so `"10" < "2"`.',
    'Default sort uses deterministic UTF-16 comparison, never random tie-breaking.',
    'All 3 elements remain in the output array; 10 is simply ordered before 2 lexicographically.',
  ],
  'QB-05-M05': [
    'JSON handles ordinary UTF-8 strings fine; its data loss hits JS-specific types, `undefined`, and cycles.',
    'Correct: JSON round-tripping strips `undefined`/functions, turns Dates into strings, empties Maps/Sets, and crashes on cycles.',
    'JSON serialization speed on numbers is rarely the limitation—type fidelity and cycle safety are.',
    'Neither JSON.stringify nor structuredClone requires network fetch APIs.',
  ],
  'QB-05-M06': [
    'Correct: Set deduplicates via SameValueZero preserving first-seen insertion order `[1, 2, 3]`.',
    'Set preserves first-seen order (`1, 2, 3`), never reversing the array.',
    'Spreading `[...new Set(...)]` produces an Array, not a Set object wrapper.',
    'Set never preserves duplicate numeric values like the second `2` or `1`.',
  ],
  'QB-05-M07': [
    'Assigning dynamic bracket keys is valid JS syntax and throws no SyntaxError.',
    'Correct: untrusted keys like `"__proto__"` can mutate prototype links or collide with inherited Object methods.',
    'Setting an arbitrary string key on a plain object never deletes the global `Array` constructor.',
    'Single property assignment takes nanoseconds and does not block the UI thread.',
  ],
  'QB-05-M08': [
    'intersection(B) returns only elements present in BOTH Set A AND Set B—not A OR B.',
    'Correct: ES2025 `A.union(B)` returns a new Set containing elements from Set A, Set B, or both.',
    'difference(B) returns elements in A that are NOT in B (A \\ B).',
    'The ES2025 method is named `isSubsetOf(B)` (returning boolean), not `subset(B)`.',
  ],
  'QB-05-M09': [
    'indexOf uses strict equality (`===`), where `NaN === NaN` is false, so `[NaN].indexOf(NaN)` returns `-1`!',
    'Correct: `includes()` uses SameValueZero equality, matching `NaN` accurately.',
    'join().includes("NaN") falsely matches the literal string `"NaN"` or words like `"banana"`/`"NaN-check"`.',
    'Callback `x === NaN` always evaluates to false for every value including `NaN`.',
  ],
  'QB-05-M10': [
    'Primitives (strings/numbers) cannot be garbage-collected by identity, so WeakSet throws TypeError if you add them.',
    'Correct: WeakSet holds weak references strictly to objects and non-registered symbols so GC can reclaim them freely.',
    'Functions are objects and allowed, yet WeakSet is NOT restricted to functions—plain objects and DOM nodes work too.',
    'Raw JSON text is a primitive string and is rejected with TypeError by WeakSet.add().',
  ],

  // CH06
  'QB-06-M01': [
    'Copying methods onto every instance would waste memory for thousands of objects; class syntax avoids that.',
    'Correct: class methods live once on `Car.prototype` and every instance delegates to them via `[[Prototype]]`.',
    'Class methods are never attached to `window` unless explicitly copied there.',
    'Static blocks hold constructor-level initialization code, not instance methods.',
  ],
  'QB-06-M02': [
    'Regular `{}` literals inherit `Object.prototype`; `Object.create(null)` specifically removes that link.',
    'Correct: passing `null` creates a bare dictionary with zero prototype chain—no `toString`, `constructor`, or `__proto__`.',
    'Function.prototype is linked to functions, not objects returned by `Object.create(null)`.',
    '`Object.getPrototypeOf(Object.create(null))` returns `null`, never `undefined`.',
  ],
  'QB-06-M03': [
    'Subclasses do NOT return undefined for premature `this` access—they fail fast loudly.',
    'Correct: derived constructors delegate object allocation to `super()`, so touching `this` beforehand throws ReferenceError.',
    'JavaScript never silently invokes `Object()` when `super()` was skipped.',
    'Missing `super()` before `this` is a hard runtime exception, not a console warning.',
  ],
  'QB-06-M04': [
    'Bracket lookup `obj["#balance"]` looks for an ordinary public string property literally named `"#balance"`, not private `#balance`.',
    '`_balance` is only a naming convention for a completely public property, unrelated to `#balance`.',
    'Correct: `#fields` enforce hard lexical encapsulation—referencing `obj.#balance` outside the class is a SyntaxError.',
    'Object.values(), Object.keys(), and JSON.stringify() all completely exclude private `#fields`.',
  ],
  'QB-06-M05': [
    'JSON performance is unrelated; Object.hasOwn fixes prototype-shadowing and null-prototype crash bugs.',
    'Correct: `Object.hasOwn(obj, key)` works even on `Object.create(null)` or objects that overwrite `hasOwnProperty`.',
    'Object.hasOwn checks ONLY own properties—unlike the `in` operator, it never walks the prototype chain.',
    'Object.hasOwn is a read-only predicate and never freezes or mutates the target object.',
  ],
  'QB-06-M06': [
    'Curly braces are purely syntactic; true differences lie in runtime semantics like `new`-enforcement and TDZ.',
    'Correct: classes enforce strict mode, throw TypeError if called without `new`, obey TDZ, and make methods non-enumerable.',
    'Classic constructor functions attached methods to `Fn.prototype` too—having methods does not separate them.',
    'Plain constructor functions serve as constructors themselves; `class` adds spec-enforced invariants.',
  ],
  'QB-06-M07': [
    'Reflect is chosen for specification correctness with prototype receivers, not shorter syntax.',
    'Correct: `Reflect.set(..., receiver)` preserves the true `this` receiver for inherited setters and returns a boolean.',
    'Reflect.set mutates normally unless target is frozen—it never freezes objects.',
    'Reflect strictly respects target writability and strict-mode invariants rather than bypassing them.',
  ],
  'QB-06-M08': [
    'Inheritance (`extends`) is NOT deprecated—it remains valid for true shallow hierarchies and built-in subclassing.',
    'Correct: composing focused small helpers avoids rigid base classes where changing one parent breaks distant children.',
    'JavaScript classes store arrays, Maps, Sets, and any values just fine.',
    'Object composition has no direct connection to HTML parser speed.',
  ],
  'QB-06-M09': [
    'writable: false blocks value reassignment—it does not hide the property from `Object.keys()` or `for...in`.',
    'Correct: `enumerable: false` omits a property from `Object.keys()` and `for...in` (the default for ES6 class methods).',
    'configurable: false blocks deleting the property or modifying its descriptor flags, not enumeration.',
    'There is no per-property `sealed: true` descriptor flag (`Object.seal()` applies to an entire object).',
  ],
  'QB-06-M10': [
    'A common trap! `Object.freeze(obj)` only locks top-level slots; nested child objects stay completely mutable.',
    'Correct: `Object.freeze` is shallow—clone/update immutably or write recursive freezing if deep locking is required.',
    'Arrays are objects and freeze shallowly just like plain objects (nested objects inside arrays stay mutable).',
    'Strict mode causes violations on frozen slots to throw TypeError instead of silently failing, yet freeze remains shallow.',
  ],
};
