import type { ConceptLesson } from '../../types/schema';

export const CH06_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-06-01',
    chapterId: 'CH06',
    order: 1,
    title: 'Property Descriptors, Immutability (freeze / seal / preventExtensions) & Copying',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-02-02'],
    openingProblem: {
      scenario: 'A developer calls Object.freeze(user) where user = { name: "Asha", prefs: { theme: "dark" } }. Writing user.name = "X" fails — yet user.prefs.theme = "light" STILL mutates user!',
      question: 'Why did Object.freeze() lock user.name while leaving user.prefs.theme editable?',
      reveal: '`Object.freeze()` is **shallow**! It marks only the own direct properties of `user` non-writable and non-configurable — the nested `prefs` object is a separate heap object whose own properties stay writable unless frozen recursively.',
    },
    whatItIs: 'Every object property carries hidden metadata called a **Property Descriptor**: `value` (or `get`/`set` accessor pair), `writable` (can reassign?), `enumerable` (appears in `Object.keys`/`for...in`?), and `configurable` (can delete or alter descriptor?). JavaScript provides three escalating integrity locks: **`Object.preventExtensions(obj)`** (blocks new properties), **`Object.seal(obj)`** (blocks new/deleted/reconfigured properties while allowing value writes), and **`Object.freeze(obj)`** (blocks new, deleted, reconfigured, AND value writes — shallowly!).',
    whyItExists: 'Understanding descriptors explains why `arr.length` and built-in methods do not show up in `Object.keys()`, how getters/setters compute derived values transparently, and why shallow spreads (`{ ...obj }`) silently alias nested objects.',
    internals: 'Creating a property via normal literal `{ a: 1 }` sets `{ writable: true, enumerable: true, configurable: true }`. Creating one via `Object.defineProperty(obj, "a", { value: 1 })` defaults all three booleans to **`false`** — a frequent surprise! In strict mode, writing to a `writable: false` or frozen property throws `TypeError`; in sloppy mode it fails silently.',
    examples: [
      {
        id: 'EX-L06-01-A',
        label: 'Shallow Freeze vs structuredClone() Deep Copy',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const original = { name: 'Asha', prefs: { theme: 'dark' } };
const shallow = { ...original };
const deep = structuredClone(original);

deep.prefs.theme = 'light';
console.log('original after deep edit:', original.prefs.theme); // 'dark'

shallow.prefs.theme = 'sepia';
console.log('original after shallow edit:', original.prefs.theme); // 'sepia'!

Object.freeze(original);
console.log(Object.isFrozen(original), Object.isFrozen(original.prefs)); // true false`,
        expectedOutput: 'dark | sepia! | true false',
        caption: 'Spread ({ ...obj }) and Object.freeze() are shallow; structuredClone() deep-clones Dates, Maps, Sets, Arrays, and cycles safely.',
        annotations: [
          { line: 2, note: 'Shallow copy creates a new top-level object, sharing the exact same prefs pointer!' },
          { line: 3, note: 'structuredClone() recursively clones nested data, Dates, Maps, Sets, and circular refs (no functions).' },
          { line: 5, note: 'Mutating deep.prefs does NOT touch original.prefs.' },
          { line: 8, note: 'Mutating shallow.prefs DOES corrupt original.prefs!' },
          { line: 12, note: 'Shows original is frozen (true) while nested original.prefs is NOT (false).' },
        ],
      },
    ],
    whenToUse: [
      'Use `Object.freeze()` for top-level constant enum/config tables.',
      'Use `structuredClone()` for deep copies of data state (supports `Date`, `Map`, `Set`, `ArrayBuffer`, cycles).',
      'Use `Object.hasOwn(obj, key)` (ES2022) to check own properties safely.',
    ],
    whenNotToUse: [
      'Never use `JSON.parse(JSON.stringify(x))` for general cloning — it silently drops `undefined`, `NaN`→`null`, `Date`→string, `Map`/`Set`→`{}`, and throws on `BigInt`/cycles!',
      'Do not pass functions or DOM nodes to `structuredClone()` (throws `DataCloneError`).',
    ],
    alternatives: [
      { name: 'Shallow immutable spread per modified path', tradeoffs: 'Standard in Redux/React: copy only the changed branch so unchanged subtrees share references cleanly and stay fast.' },
    ],
    commonMistakes: [
      'Assuming `Object.freeze()` works recursively on nested arrays/objects.',
      'Using `in` (`"toString" in obj`) when you meant own property check (`Object.hasOwn(obj, key)`).',
    ],
    edgeCases: [
      '`Object.defineProperty` on an existing non-configurable property throws `TypeError` (except turning `writable: true → false`).',
      'Object spread `{ ...obj }` copies only **own enumerable** properties (skips getters’ laziness by invoking them once and skips prototypes!).',
    ],
    realWorldUse: 'State snapshots, config constants, library enums, and safe undo/redo history stacks.',
    crossCutting: {
      security: 'Never blindly merge untrusted JSON keys onto objects with `obj[k] = v` without ignoring `"__proto__"`, `"constructor"`, and `"prototype"` (Prototype Pollution!).',
    },
    linkedQuestionIds: ['MCQ-06-01', 'QB-06-M01', 'CONCEPT-06-01'],
    revisionSummary: [
      'Descriptors: `writable`, `enumerable`, `configurable` (default `true` in literals, `false` in `defineProperty`).',
      '`preventExtensions` < `seal` < `freeze` — all three are **shallow**.',
      'Use `structuredClone()` for deep data clones and `Object.hasOwn()` for safe key checks.',
    ],
    sources: ['SRC-ECMA262', 'SRC-MDN', 'SRC-OWASP-DOMXSS'],
  },
  {
    id: 'LES-06-02',
    chapterId: 'CH06',
    order: 2,
    title: 'Prototypes, Inheritance Chain, Classes, #Private Fields & super',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-06-01', 'LES-04-03'],
    openingProblem: {
      scenario: 'A beginner creates two user instances from class User { greet() { ... } } and wonders why memory does not explode with 50,000 copies of greet() — then accidentally runs user1._secret = 123 expecting `_secret` to be private.',
      question: 'Where does greet() actually live in memory, and how do you enforce TRUE private fields in JavaScript?',
      reveal: 'Methods defined inside a `class` live **once** on `User.prototype` — all 50,000 instances delegate upward via their hidden `[[Prototype]]` link! And underscore prefixes (`_secret`) are merely a naming convention; real runtime privacy uses **`#secret`** (ES2022 private class fields).',
    },
    whatItIs: 'JavaScript uses **prototypal inheritance**: every object holds an internal `[[Prototype]]` link (readable via `Object.getPrototypeOf(obj)`) pointing to another object or `null`. Reading `obj.prop` checks `obj`’s own properties first, then walks upward along the prototype chain until found or returning `undefined`. ES2015 **`class`** syntax is clean, strict-mode sugar over constructor functions and prototypes — adding **`extends`/`super`** inheritance, `static` methods/blocks, getters/setters, and ES2022 **`#private`** fields/methods enforced by the engine itself.',
    whyItExists: 'Prototype delegation shares behavior across thousands of instances with almost zero memory duplication. `class` gives developers familiar structure with strict safety guards (calling a class without `new` throws `TypeError`, class bodies are always strict, `#private` fields cannot be read or forged from outside).',
    internals: 'Note two crucial differences between writing a property and reading one: **reads** walk the prototype chain, while **writes** (`obj.x = 1`) normally create an own property on `obj` (shadowing any inherited value without mutating the prototype — unless the prototype defines a setter or non-writable property!). Also note **`#private` fields are NOT properties** — they live in private internal slots invisible to `Object.keys()`, `JSON.stringify()`, `for...in`, and `Proxy` traps.',
    doodle: {
      speaker: 'arbor',
      mood: 'calm',
      speech: 'Don’t have that method on yourself? Walk up my chain — I share one copy with everyone!',
      caption: 'Arbor walks [[Prototype]] upward on reads and stops at null.',
    },
    examples: [
      {
        id: 'EX-L06-02-A',
        label: 'ES2022 Class With #Private Field, Inheritance & Shared Prototype Method',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `class Account {
  #balance = 0; // true engine-enforced private field (not visible outside!)
  constructor(owner, initial = 0) {
    this.owner = owner;
    this.#balance = initial;
  }
  deposit(amount) {
    if (amount <= 0) throw new RangeError('Amount must be positive');
    this.#balance += amount;
  }
  get balance() { return this.#balance; }
}

class SavingsAccount extends Account {
  constructor(owner, initial, rate) {
    super(owner, initial); // MUST call super() before using "this"!
    this.rate = rate;
  }
}

const a = new SavingsAccount('Asha', 1000, 0.05);
a.deposit(250);
console.log(a.balance, Object.keys(a), a.deposit === SavingsAccount.prototype.deposit);`,
        expectedOutput: "1250 ['owner', 'rate'] true",
        caption: '#balance stays completely hidden from Object.keys() and external writes, while deposit() is shared on the prototype.',
        annotations: [
          { line: 2, note: 'True hard privacy: accessing a.#balance outside Account is a SyntaxError!' },
          { line: 16, note: 'In derived classes, super() initializes "this" — reading this before super() throws ReferenceError.' },
          { line: 23, note: 'Logs 1250, only public own keys ["owner", "rate"], and confirms method sharing (true).' },
        ],
      },
    ],
    whenToUse: [
      'Use `class` with `#private` fields for rich stateful entities, errors (`class AppError extends Error`), controllers, and Web Components (`extends HTMLElement`).',
      'Use `Object.create(null)` for pure dictionaries with zero prototype chain.',
    ],
    whenNotToUse: [
      'Do not build deep 5-level class inheritance trees ("Gorilla holding a banana") — prefer small composed helper objects.',
      'Never modify built-in prototypes (`Array.prototype.myHelper = ...`) — breaks future ECMAScript methods and other libraries!',
    ],
    alternatives: [
      { name: 'Factory functions + closures', tradeoffs: 'Avoids `this` binding pitfalls completely; allocates methods per instance unless composed via shared helper functions.' },
    ],
    commonMistakes: [
      'Accessing `this` in a subclass constructor before calling `super()`.',
      'Expecting `obj.#secret` to work dynamically via `obj["#secret"]` (impossible — private names are statically lexically scoped).',
    ],
    edgeCases: [
      'Subclasses inherit both instance prototype (`Child.prototype → Parent.prototype`) AND static prototype (`Child → Parent`)!',
      'Using `instanceof` fails across realms (iframes) — prefer `Array.isArray()`, `Error.isError()`, or explicit discriminant fields.',
    ],
    realWorldUse: 'Built-in DOM APIs (`HTMLButtonElement → HTMLElement → Element → Node → EventTarget`), custom `Error` hierarchies, and Web Components all use prototype/class chains.',
    crossCutting: {
      performance: 'Initializing consistent properties in the same order inside `constructor` lets V8/SpiderMonkey share a single fast Hidden Class / Shape.',
    },
    linkedQuestionIds: ['CODING-06-01', 'CONCEPT-06-02', 'QB-06-M02', 'QB-06-C01', 'QB-06-I01'],
    revisionSummary: [
      'Reads delegate up `[[Prototype]]` to `null`; writes create own properties (unless setter/non-writable).',
      '`class` shares methods on `.prototype`; `#private` fields enforce real lexical runtime privacy.',
      'Call `super()` before `this` in derived constructors; never mutate built-in prototypes.',
    ],
    sources: ['SRC-ECMA262', 'SRC-YDKJSY', 'SRC-MDN'],
  },
  {
    id: 'LES-06-03',
    chapterId: 'CH06',
    order: 3,
    title: 'Metaprogramming: Proxy, Reflect & the Complete Trap Catalog',
    tier: 'advanced',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-06-02'],
    openingProblem: {
      scenario: 'Vue 3 needs to automatically re-render the exact UI component whenever someone mutates state.count++ — without forcing developers to call state.set("count", state.count + 1)!',
      question: 'How does JavaScript intercept ordinary property reads and writes transparently at runtime?',
      reveal: 'With **`Proxy`** paired with **`Reflect`**! Wrapping `target` in `new Proxy(target, handler)` lets you intercept fundamental object operations (`get`, `set`, `has`, `deleteProperty`, `ownKeys`, `apply`, `construct`) and forward default behavior cleanly with `Reflect.get(target, prop, receiver)`.',
    },
    whatItIs: 'A **`Proxy(target, handler)`** wraps an object and intercepts up to **13 fundamental internal operations ("traps")**: `get`, `set`, `has` (`in`), `deleteProperty`, `ownKeys`, `getOwnPropertyDescriptor`, `defineProperty`, `getPrototypeOf`, `setPrototypeOf`, `isExtensible`, `preventExtensions`, `apply` (calling a function), and `construct` (`new`). **`Reflect`** exposes matching static methods (`Reflect.get`, `Reflect.set`, etc.) that execute default engine behavior and return clean booleans rather than throwing.',
    whyItExists: 'Older `Object.defineProperty` getters (used in Vue 2) could NOT detect brand-new keys added later or array index/length changes. `Proxy` handles dynamic keys, `in` checks, `delete`, and validation cleanly at the object boundary.',
    internals: 'Always forward `receiver` in `Reflect.get(target, prop, receiver)` inside a `get` trap! Why? If `target` contains a getter reading `this.otherProp`, omitting `receiver` binds `this` to the raw unwrapped `target`, bypassing your Proxy for `otherProp`! Also remember **Proxy invariants**: JavaScript forbids a Proxy from lying about non-configurable or non-writable own properties (throwing `TypeError` if violated) and warns that `target` with `#private` fields fails when invoked with `receiver = proxy` unless methods rebind `this` to `target`.',
    examples: [
      {
        id: 'EX-L06-03-A',
        label: 'Validated Reactive State Proxy Using Reflect',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function createValidated(initial, onChange) {
  return new Proxy(initial, {
    get(target, prop, receiver) {
      return Reflect.get(target, prop, receiver); // preserves getter "this" as proxy!
    },
    set(target, prop, value, receiver) {
      if (prop === 'age' && (typeof value !== 'number' || value < 0)) {
        throw new RangeError('age must be a non-negative number');
      }
      const ok = Reflect.set(target, prop, value, receiver);
      if (ok) onChange(prop, value);
      return ok; // MUST return true in strict mode when write succeeded!
    },
  });
}

const log = [];
const profile = createValidated({ age: 25 }, (k, v) => log.push(\`\${k}=\${v}\`));
profile.age = 26;
console.log(profile.age, log);`,
        expectedOutput: "26 ['age=26']",
        caption: 'Always forward operations through Reflect.* with the receiver argument, and return boolean true/false from set traps.',
        annotations: [
          { line: 4, note: 'Passing receiver ensures getters inside target see the Proxy instead of raw target.' },
          { line: 7, note: 'Rejects invalid negative or non-numeric age writes immediately at the boundary.' },
          { line: 10, note: 'Reflect.set returns boolean success without swallowing descriptor edge cases.' },
          { line: 12, note: 'Returning false from a set trap throws TypeError automatically in strict mode.' },
        ],
      },
    ],
    whenToUse: [
      'Use `Proxy` sparingly in framework reactivity cores, validation wrappers, debug logging, or revocable capability tokens (`Proxy.revocable`).',
    ],
    whenNotToUse: [
      'Avoid wrapping hot inner-loop arrays/math objects in Proxies — trap overhead slows tight loops significantly.',
      'Do not expect `proxy === original` (`false` — a Proxy has a distinct object identity!).',
    ],
    alternatives: [
      { name: 'Explicit getters/setters or update methods', tradeoffs: 'Zero Proxy overhead, trivial debugging, compatible with `#private` class fields out of the box.' },
    ],
    commonMistakes: [
      'Forgetting `return true` at the end of a `set` trap (throws `TypeError: \'set\' on proxy: trap returned falsish`).',
      'Omitting `receiver` in `Reflect.get(target, prop, receiver)`.',
      'Wrapping `new Map()` directly in a Proxy — built-in `Map.prototype.get` checks the `[[MapData]]` internal slot on `this`, throwing `TypeError` unless bound to `target`!',
    ],
    edgeCases: [
      '`Proxy.revocable(target, handler)` returns `{ proxy, revoke }` so calling `revoke()` permanently disables access.',
      'Accessing `#private` fields on a proxied class instance throws `TypeError: Cannot read private member` unless the method binds `target`.',
    ],
    realWorldUse: 'Vue 3 reactivity, MobX, Immer draft recording, and capability-restricted test mocks.',
    crossCutting: {
      security: '`Proxy.revocable()` helps revoke plugin access to sensitive objects when a plugin unmounts.',
      performance: 'Reserve Proxies for state boundaries, not per-frame pixel buffers.',
    },
    linkedQuestionIds: ['QB-06-M03', 'QB-06-P01', 'CONCEPT-06-03'],
    revisionSummary: [
      '`Proxy` intercepts up to 13 object operations; pair with `Reflect.*` forwarding `receiver`.',
      'Always return a boolean from `set` traps; watch Proxy invariants on frozen/non-configurable properties.',
      'Built-ins with internal slots (`Map`, `Date`, `#private` fields) fail on bare Proxies without binding `target`.',
    ],
    sources: ['SRC-ECMA262', 'SRC-MDN', 'SRC-EXPLORING'],
  },
];
