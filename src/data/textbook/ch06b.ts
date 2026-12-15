import type { ConceptLesson } from '../../types/schema';

export const CH06B_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-06-04',
    chapterId: 'CH06',
    order: 4,
    title: 'Property Descriptors, Getters/Setters & Shallow Integrity Locks',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-06-01'],
    openingProblem: {
      scenario: 'A team calls `Object.freeze(config)` expecting deeply locked immutable settings. Moments later, `config.api.timeoutMs = 999999` succeeds silently with zero error!',
      question: 'Why did `Object.freeze()` allow mutating `config.api.timeoutMs`?',
      reveal: '`Object.freeze()`, `Object.seal()`, and `Object.preventExtensions()` are strictly **shallow**! Freezing `config` stops reassigning `config.api = {}`, NOT mutating properties inside the nested object `config.api` points to.',
    },
    whatItIs: 'Every object property carries hidden **descriptor attributes**: `value` (or `get`/`set` accessor functions), `writable` (can reassign?), `enumerable` (appears in `Object.keys`/`for...in`?), and `configurable` (can delete or change descriptor?). Integrity locks escalate strictly: `preventExtensions` (no new keys) → `seal` (no new/delete/reconfig) → `freeze` (also `writable: false` on data props).',
    whyItExists: 'Descriptors explain why built-in properties like `Array.prototype.map` do not show up in `for...in` loops (`enumerable: false`), and how computed getters expose derived values cleanly without storing stale duplicated fields.',
    internals: 'In **sloppy mode**, writing to a frozen property fails *silently*. In **strict mode / ES Modules** (all modern apps!), writing throws a `TypeError` immediately — turning silent corruption into catchable bugs.',
    examples: [
      {
        id: 'EX-L06-04-A',
        label: 'Shallow Freeze Trap & Recursive deepFreeze()',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `'use strict';
function deepFreeze(obj, seen = new WeakSet()) {
  if (!obj || typeof obj !== 'object' || seen.has(obj)) return obj;
  seen.add(obj);
  for (const val of Object.values(obj)) deepFreeze(val, seen);
  return Object.freeze(obj);
}
const cfg = deepFreeze({ api: { timeoutMs: 5000 } });
console.log(Object.isFrozen(cfg), Object.isFrozen(cfg.api));`,
        expectedOutput: 'true true',
        caption: 'Tracking visited references in a `WeakSet` stops infinite recursion on circular objects cleanly.',
        annotations: [
          { line: 2, note: 'Optional `seen` WeakSet prevents stack overflow if an object references itself.' },
          { line: 6, note: 'Freezes parent object only after locking nested values.' },
        ],
      },
      {
        id: 'EX-L06-04-B',
        label: 'Getter Descriptor vs Data Property',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const cart = {
  items: [100, 250],
  get total() {
    return this.items.reduce((a, b) => a + b, 0);
  },
};
console.log(cart.total, Object.getOwnPropertyDescriptor(cart, 'total')?.get !== undefined);`,
        expectedOutput: '350 true',
        caption: 'Getters keep derived state permanently in sync without maintaining a second stale `total` field.',
        annotations: [
          { line: 3, note: 'Runs dynamically on property access (`cart.total`), never needs parentheses.' },
        ],
      },
    ],
    whenToUse: ['`Object.freeze` for shared constant enums/config; getters for cheap derived read-only properties.'],
    whenNotToUse: ['Do not put heavy O(n) sorting or I/O inside a getter — callers expect property reads (`obj.x`) to be cheap and side-effect-free!'],
    alternatives: [{ name: 'Immutable conventions + TypeScript `readonly`', tradeoffs: 'Zero runtime traversal cost during development while preserving clean data objects.' }],
    commonMistakes: ['Assuming `Object.freeze(nested)` locks nested arrays or sub-objects.', 'Forgetting `Object.defineProperty` defaults `writable`, `enumerable`, and `configurable` to **`false`** (unlike normal literal `{ a: 1 }` which defaults all three to `true`!).'],
    edgeCases: ['`Object.freeze(new Date())` does NOT freeze `Date`’s internal `[[DateValue]]` slot (`d.setFullYear(2099)` still works!) or `Map`/`Set` internal slots.'],
    realWorldUse: 'Freezing static config tables and state snapshots in dev/test builds to catch accidental reducer mutation instantly.',
    revisionSummary: ['All 3 integrity locks are strictly shallow.', '`defineProperty` defaults flags to `false`; literals default to `true`.', 'Getters stay clean only for cheap, pure derived reads.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-MDN'],
  },
  {
    id: 'LES-06-05',
    chapterId: 'CH06',
    order: 5,
    title: 'Class Inheritance vs Composition & Mixin Trade-offs',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262', 'Community Pattern'],
    prerequisites: ['LES-06-02'],
    openingProblem: {
      scenario: 'A game starts with `Entity → MovingEntity → FlyingEntity`. Next week product asks for a `SwimmingFlyingDuck` and a `StationaryShootingTurret` — suddenly the rigid single-inheritance tree breaks!',
      question: 'Why do deep `extends` chains fail when requirements combine capabilities freely?',
      reveal: 'JavaScript supports **single inheritance only** (one `[[Prototype]]` parent per object). Modeling independent capabilities ("canFly", "canShoot") as a strict family tree forces artificial duplicate hierarchies.',
    },
    whatItIs: '**Inheritance** (`class Dog extends Animal`) expresses a permanent *"is-a"* hierarchy sharing methods along the `[[Prototype]]` chain. **Composition** assembles independent capability objects/functions (*"has-a"* / *"can-do"*), keeping dependencies explicit, shallow, and easy to remix or test.',
    whyItExists: 'Favoring composition over deep inheritance prevents the *Fragile Base Class* problem where modifying a helper method in `Base` silently breaks six distant subclasses.',
    internals: '`class Child extends Parent` links `Child.prototype.__proto__ = Parent.prototype` (instance methods) AND `Child.__proto__ = Parent` (static methods). `super()` MUST run in a derived constructor before touching `this` because the parent allocates the underlying instance.',
    examples: [
      {
        id: 'EX-L06-05-A',
        label: 'Composition Factory Mixing Capabilities Cleanly',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const withLog = (prefix) => ({ log: (msg) => \`[\${prefix}] \${msg}\` });
const withCounter = () => {
  let n = 0;
  return { next: () => ++n };
};

function createService(name) {
  return { name, ...withLog(name), ...withCounter() };
}
const svc = createService('Auth');
console.log(svc.log('ready'), svc.next(), svc.next());`,
        expectedOutput: '[Auth] ready 1 2',
        caption: 'Combine exactly the capabilities each object needs without forcing artificial `extends` ancestors!',
        annotations: [
          { line: 8, note: 'Spreads small focused capability helpers directly onto the fresh service object.' },
          { line: 11, note: 'Each service owns its own independent counter closure.' },
        ],
      },
      {
        id: 'EX-L06-05-B',
        label: 'Keep Class Inheritance Shallow (e.g. Custom Error)',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}
const err = new ValidationError('email', 'Invalid format');
console.log(err instanceof Error, err.name, err.field);`,
        expectedOutput: 'true ValidationError email',
        caption: 'Extending built-in `Error` or `HTMLElement` is the gold-standard legitimate use of `extends`!',
        annotations: [
          { line: 3, note: 'Always invoke `super(message)` before assigning `this.name` / `this.field`.' },
        ],
      },
    ],
    whenToUse: ['`extends` for genuine engine contracts (`Error`, Custom Elements `HTMLElement`) and shallow 1-level hierarchies; composition for almost all domain/UI logic.'],
    whenNotToUse: ['Avoid 3+ level `extends` trees or mutating `Object.prototype` / built-in prototypes globally.'],
    alternatives: [{ name: 'Plain modules + functions taking data', tradeoffs: 'Simplest architecture of all in JS — zero `this`, tree-shakeable in Vite/Rollup!' }],
    commonMistakes: ['Accessing `this` before `super()` in a subclass constructor throws `ReferenceError`.', 'Accidentally colliding method names when spreading two mixins together.'],
    edgeCases: ['Class `#private` fields do NOT follow dynamic `this` — calling a method reading `#secret` on a borrowed/subclassed proxy fails with `TypeError`!'],
    realWorldUse: 'Trace itself uses plain ES modules + composed DOM/renderer functions (`src/components/*.ts`) instead of deep class hierarchies.',
    revisionSummary: ['Prefer composition over deep inheritance.', 'Reserve `extends` for built-in contracts (`Error`, `HTMLElement`) and shallow hierarchies.', 'Call `super()` before `this` in derived constructors.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-EFFECTIVE'],
  },
  {
    id: 'LES-06-06',
    chapterId: 'CH06',
    order: 6,
    title: '`Proxy` Traps, `Reflect` Forwarding & Invariant Safety',
    tier: 'advanced',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-06-04'],
    openingProblem: {
      scenario: 'A reactive state wrapper builds a `Proxy` whose `get(target, prop)` returns `target[prop]`. Suddenly an inherited getter reading `this.firstName` bypasses the proxy completely and stops firing reactivity!',
      question: 'Why did `target[prop]` skip the proxy’s own trap when reading an inherited getter?',
      reveal: 'Reading `target[prop]` binds `this` inside the getter to raw **`target`**, NOT the proxy! Passing `receiver` via **`Reflect.get(target, prop, receiver)`** preserves the proxy as `this`.',
    },
    whatItIs: '**`Proxy(target, handler)`** wraps an object so fundamental operations (`get`, `set`, `has`, `deleteProperty`, `apply`, `construct`) pass through your trap functions first. **`Reflect`** mirrors every trap 1-to-1 as clean functions (`Reflect.get`, `Reflect.set`) implementing default object semantics accurately.',
    whyItExists: 'Powers fine-grained reactive frameworks (Vue 3 reactivity!), strict validation wrappers, revocable security tokens (`Proxy.revocable`), and transparent logging/debugging instrumentation.',
    internals: 'ECMA-262 enforces strict **Proxy Invariants** — for example, if `target` has a non-configurable, non-writable data property `x: 5`, a `get` trap **cannot** lie and return `99` (JS throws `TypeError`). Also note `proxy === target` is `false`, so comparing object identity in `Set`/`WeakMap` breaks if both raw and proxied refs mix!',
    examples: [
      {
        id: 'EX-L06-06-A',
        label: 'Safe Validation Proxy With Reflect.get/set Forwarding',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const target = {
  _n: 2,
  get doubled() { return this._n * 2; },
};
const tracked = [];
const proxy = new Proxy(target, {
  get(t, prop, receiver) {
    tracked.push(String(prop));
    return Reflect.get(t, prop, receiver);
  },
  set(t, prop, val, receiver) {
    if (prop === '_n' && (typeof val !== 'number' || val < 0)) return false;
    return Reflect.set(t, prop, val, receiver);
  },
});
console.log(proxy.doubled, tracked);`,
        expectedOutput: "4 [ 'doubled', '_n' ]",
        caption: 'Because `Reflect.get` forwards `receiver`, reading `doubled` tracks BOTH `doubled` AND `_n`!',
        annotations: [
          { line: 9, note: 'Passing `receiver` keeps `this === proxy` inside the `doubled` getter.' },
          { line: 12, note: 'Returning `false` rejects invalid writes (throwing `TypeError` in strict mode!).' },
        ],
      },
      {
        id: 'EX-L06-06-B',
        label: 'Proxy.revocable() For Temporary Capability Access',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const { proxy, revoke } = Proxy.revocable({ token: 'ok' }, {});
console.log(proxy.token);
revoke();
try { console.log(proxy.token); } catch (e) { console.log(e.name); }`,
        expectedOutput: 'ok\nTypeError',
        caption: 'Revocable proxies shut down access permanently once a plugin or session expires.',
        annotations: [
          { line: 3, note: 'Nulls internal target ref and makes every subsequent operation throw `TypeError`.' },
        ],
      },
    ],
    whenToUse: ['Framework reactivity engines, dev-only immutability/typo checks, revocable plugin capabilities.'],
    whenNotToUse: ['Hot tight math loops (proxies add trap overhead!) or wrapping built-ins with internal slots (`Map`, `Date`, `Promise`) unless you bind methods properly (`val.bind(t)`).'],
    alternatives: [{ name: 'Explicit getter/setter functions or class `#private` fields', tradeoffs: 'Faster, simpler stack traces, zero identity mismatch (`a === b`).' }],
    commonMistakes: ['Wrapping a `new Map()` in a bare `Proxy` and calling `proxy.get("k")` — throws `TypeError: Method Map.prototype.get called on incompatible receiver` because `this` lacks `[[MapData]]`!', 'Forgetting `return true` from a `set` trap (always throws `TypeError` in strict mode!).'],
    edgeCases: ['Proxies cannot intercept `===` equality checks or `typeof`.'],
    realWorldUse: 'Vue 3 reactive state tracking, Immer copy-on-write immutable drafts, and sandboxed dev instrumentation.',
    revisionSummary: ['Always forward default trap behavior with `Reflect.*(..., receiver)`.', 'Proxy `set` must return a boolean (`Reflect.set` does this automatically!).', 'Avoid proxying `Map`/`Set`/`Date` naively — internal slots require the raw target as `this`.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-MDN'],
  },
];
