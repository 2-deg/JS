import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH06_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-06-01': makeExperience(
    'The Freezer That Locked Only the Outer Door',
    'Object.freeze stops user.name from changing, but user.prefs.theme still moves. A lock is a property of one object, not a force field around its entire graph.',
    'gallery',
    [
      ['Exhibit A · the outer object', 'freeze changes direct property flags', 'Object.freeze makes the object’s own direct properties non-writable and non-configurable and prevents adding new properties. It does not recursively freeze objects stored in those properties.', 'A nested prefs object remains a separate mutable object unless it is frozen too.', 'In sloppy mode a failed write can be silent; strict mode can throw.', 'vault', 'DIAG-OBJECT-LOCKS'],
      ['Exhibit B · the descriptors', 'The flags have names and defaults', 'Ordinary properties start writable, enumerable, and configurable. Object.defineProperty can create a different descriptor, and omitted boolean attributes on a new property default to false.', 'Descriptor flags control writes, enumeration, deletion, and redefinition differently.', 'A frozen property is not the same thing as an accessor with a getter and no setter.', 'arbor', 'DIAG-OBJECT-LOCKS'],
      ['Exhibit C · copying', 'A shallow copy shares the nested rooms', 'Spread and Object.assign copy top-level properties, but nested objects are still referenced. A deep copy or immutable data structure is needed when nested mutation must be prevented.', 'Freezing, sealing, and preventExtensions each lock a different set of operations on one object.', 'Do not mistake const for deep immutability or a shallow copy for a deep clone.', 'heap', 'DIAG-OBJECT-LOCKS'],
    ],
    ['One-object integrity versus graph integrity', 'freeze, seal, and preventExtensions act on one object.', 'Nested objects need their own treatment when deep immutability is required.', 'Inspect descriptors and references before promising that configuration cannot change.'],
    ['Freeze a user with nested preferences', 'Attempt writes at both levels in strict mode.', 'Inspect the property descriptor flags.', 'Compare a shallow copy with a deeply copied value.'],
    ['DIAG-OBJECT-LOCKS'],
    'LAB-COPY',
  ),

  'LES-06-02': makeExperience(
    'The Method on the Prototype Shelf',
    'Fifty thousand users do not need fifty thousand copies of greet. Follow the prototype link, then open the private-field cabinet.',
    'timeline',
    [
      ['Stop 1 · delegation', 'Methods can live once on a prototype', 'Class methods are defined on User.prototype, and each instance has a hidden prototype link to that object. Property reads walk upward when the instance does not own the property.', 'Reads and writes differ: an ordinary write often creates an own property instead of changing the prototype.', 'A setter or non-writable inherited property can change what a write does.', 'arbor', 'DIAG-PROTO-LOOKUP'],
      ['Stop 2 · privacy', 'An underscore is a label, not a wall', '#secret class fields are private internal slots, not ordinary visible properties. They are absent from Object.keys, JSON serialization, and for...in, and access is checked by the class brand.', '_secret communicates convention to readers but does not enforce runtime privacy.', 'A Proxy or method receiver can interact with private fields in non-obvious ways.', 'vault', 'DIAG-PROTO-LOOKUP'],
      ['Stop 3 · inheritance', 'super connects two prototype links', 'A derived class links its prototype to the parent prototype for instance methods and its constructor to the parent constructor for static methods. super() initializes the derived instance before this is used.', 'Private fields belong to the class that declares them; inheritance does not make them public.', 'Calling super or accessing this in the wrong constructor order can throw.', 'pip', 'DIAG-PROTO-LOOKUP'],
    ],
    ['Prototype delegation versus private slots', 'Prototypes share methods through a chain.', '#private fields are inaccessible internal slots with a class-brand check.', 'Use prototypes for shared behavior and private fields for enforced state privacy.'],
    ['Inspect two instances and their prototype', 'Read a method and write a same-named property.', 'Try to access #secret from outside the class.', 'Inspect static and instance super links in a small inheritance example.'],
    ['DIAG-PROTO-LOOKUP'],
    'LAB-CLASS-SUPER',
  ),

  'LES-06-03': makeExperience(
    'The Reactive Window',
    'A Proxy can watch ordinary property operations without requiring a setter method. Reflect is the key that forwards the operation without losing the original receiver.',
    'comparison',
    [
      ['Trap 1 · interception', 'A proxy stands between code and target', 'A Proxy handler can intercept get, set, has, deleteProperty, ownKeys, apply, construct, and other fundamental operations. The target still performs the underlying work unless the trap chooses otherwise.', 'Reactivity is an application design built on these traps, not a magic feature of every object.', 'A proxy is a distinct object identity from its target.', 'arbor', 'DIAG-PROXY-REFLECT'],
      ['Trap 2 · the receiver', 'Forward receiver to preserve behavior', 'Reflect.get(target, property, receiver) forwards the proxy as the receiver. If an inherited getter reads this.otherProp, using the raw target as receiver can bypass the proxy and miss reactive reads.', 'Using target[property] inside a get trap can bind the getter to target instead of the proxy.', 'Private fields can make proxy receivers fail brand checks unless methods are deliberately handled.', 'vault', 'DIAG-PROXY-REFLECT'],
      ['Trap 3 · invariants', 'A proxy cannot lie about locked properties', 'ECMAScript invariants constrain traps when target properties are non-configurable or non-writable. A get trap cannot return an arbitrary different value for such a property without throwing.', 'Reflect forwarding preserves normal semantics instead of reimplementing every operation incorrectly.', 'Proxy wrapping does not make private state publicly inspectable.', 'pip', 'DIAG-PROXY-REFLECT'],
    ],
    ['Intercepting versus forwarding', 'A trap can observe or replace an operation.', 'Reflect forwards the operation with the correct target, receiver, and arguments.', 'Preserve receiver and invariant behavior when building reactive or debugging proxies.'],
    ['Build a logging get trap', 'Read an inherited getter through the proxy.', 'Compare target[property] with Reflect.get(..., receiver).', 'Attempt to violate a non-configurable property invariant.'],
    ['DIAG-PROXY-REFLECT'],
    'LAB-PROXY-REFLECT',
  ),

  'LES-06-04': makeExperience(
    'The Configuration That Escaped Through a Nested Object',
    'The outer config is frozen, but config.api.timeoutMs still changes. The team expected a deep lock and got a shallow one.',
    'investigation',
    [
      ['Evidence 1 · the boundary', 'Freeze does not recurse', 'Object.freeze(config) prevents replacing config.api and changing its direct flags, but the api object’s own timeout property remains writable. Each object has its own descriptor set.', 'A deep immutability guarantee requires freezing or copying every relevant nested object, or using an immutable representation.', 'Sloppy-mode writes may fail silently while strict-mode writes throw.', 'vault', 'DIAG-OBJECT-LOCKS'],
      ['Evidence 2 · accessors', 'A getter can compute, a setter can transform', 'Accessor properties can run code on reads and writes instead of storing a simple data value. Their enumerability and configurability are still descriptor concerns.', 'A getter should not hide unexpected side effects in code that expects a plain value.', 'A getter without a setter is not writable in the ordinary data-property sense.', 'arbor', 'DIAG-OBJECT-LOCKS'],
      ['Evidence 3 · the safer design', 'Make ownership explicit', 'Keep mutable configuration in a clearly owned object, expose a narrow read-only interface, or create a new configuration value when settings change. Do not rely on a shallow freeze as a security boundary.', 'Immutability is a design contract, not just a JavaScript flag.', 'Deep freezing can have performance and interoperability costs; measure before applying it everywhere.', 'pip', 'DIAG-OBJECT-LOCKS'],
    ],
    ['Shallow integrity versus deep integrity', 'A shallow lock protects direct properties of one object.', 'Nested objects and shared references need separate treatment.', 'Choose immutable values or explicit ownership when the guarantee must span a graph.'],
    ['Freeze a nested config and attempt both writes', 'Inspect descriptors on config and config.api.', 'Compare sloppy and strict mode behavior.', 'Design a read-only interface for a mutable settings owner.'],
    ['DIAG-OBJECT-LOCKS'],
    'LAB-COPY',
  ),

  'LES-06-05': makeExperience(
    'The Family Tree With Too Many Branches',
    'A game needs flying, swimming, and shooting capabilities in combinations that no single class hierarchy can represent cleanly. Follow the prototype parent and the capability boundary.',
    'comparison',
    [
      ['Problem 1 · single parent', 'One prototype chain cannot fork freely', 'JavaScript objects have one direct prototype parent. A deep Entity → MovingEntity → FlyingEntity chain works for one lineage, but independent capabilities quickly force artificial subclasses.', 'Class inheritance models an is-a relationship; it is not a general capability combinator.', 'Multiple combinations can produce duplicate hierarchies and unclear ownership.', 'arbor', 'DIAG-PROTO-LOOKUP'],
      ['Problem 2 · composition', 'Capabilities can be composed', 'Composition can attach or delegate flying, swimming, and shooting behavior independently. A duck can combine them without inventing a new family branch for every combination.', 'Mixins can share behavior, but they also increase indirection and make method conflicts harder to reason about.', 'Composition does not remove the need to define ownership and interfaces.', 'courier', 'DIAG-PROTO-LOOKUP'],
      ['Problem 3 · construction', 'super initializes before this', 'A derived constructor must call super() before accessing this because the parent constructor initializes the instance. Static inheritance uses a separate constructor prototype link.', 'Choose inheritance for stable taxonomies and composition for variable capabilities.', 'A mixin does not automatically solve private-field or method-collision problems.', 'vault', 'DIAG-PROTO-LOOKUP'],
    ],
    ['Is-a taxonomy versus has-a capability', 'Inheritance represents a stable parent-child relationship.', 'Composition combines independently owned behaviors.', 'Model the actual product relationship before choosing a class hierarchy.'],
    ['Model a flying swimming duck with inheritance', 'Then model it with composed capabilities.', 'Inspect both prototype links in a derived class.', 'Identify a method-name collision in a mixin design.'],
    ['DIAG-PROTO-LOOKUP'],
    'LAB-CLASS-SUPER',
  ),

  'LES-06-06': makeExperience(
    'The Getter Behind the Glass',
    'A reactive proxy returns target[prop], but an inherited getter reads this.firstName directly on the target. The observation misses the proxy’s own read.',
    'investigation',
    [
      ['Clue 1 · receiver loss', 'target[prop] chooses the wrong this', 'Inside a get trap, reading target[prop] invokes an inherited getter with target as this. A nested this.firstName read therefore bypasses the proxy and does not trigger the expected reactive get trap.', 'Reflect.get(target, prop, receiver) forwards the proxy as the receiver for the getter.', 'Private fields can still reject a proxy receiver because the private brand belongs to the target.', 'vault', 'DIAG-PROXY-REFLECT'],
      ['Clue 2 · identity', 'Raw and proxied references are different keys', 'proxy === target is false. Using both as Map or Set keys can create separate entries even though they wrap the same underlying target.', 'Choose one canonical reference for identity-sensitive collections and state.', 'A proxy does not clone the target or make its private fields public.', 'heap', 'DIAG-PROXY-REFLECT'],
      ['Clue 3 · invariants', 'The engine checks what the trap claims', 'For non-configurable, non-writable own data properties, a get trap cannot report an arbitrary different value. Violating that invariant throws a TypeError.', 'Reflect forwarding is often safer than hand-copying default behavior.', 'Proxy traps are powerful instrumentation, not permission to break object invariants.', 'arbor', 'DIAG-PROXY-REFLECT'],
    ],
    ['Raw target versus proxy receiver', 'A raw-target read can bypass nested traps.', 'A forwarded receiver keeps getter reads inside the proxy.', 'Preserve identity, private-brand, and invariant rules when designing a proxy.'],
    ['Read an inherited getter through a proxy', 'Compare target[prop] with Reflect.get forwarding.', 'Use raw and proxy references as Map keys.', 'Attempt a prohibited trap result for a locked property.'],
    ['DIAG-PROXY-REFLECT'],
    'LAB-PROXY-TRAP',
  ),
};
