import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH07_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-07-01': makeExperience(
    'The Conveyor That Only Makes Three Items',
    'A filter, map, and slice pipeline processes half a million records to keep three. A lazy iterator lets each stage ask for only what the next stage needs.',
    'timeline',
    [
      ['Station 1 · demand', 'Values are pulled, not all materialized', 'An iterator exposes next(), returning { value, done }. A generator can produce one value at a time, so a take(3) stage can stop requesting after three matches.', 'Lazy iteration avoids building the full intermediate arrays that an eager filter/map/slice pipeline creates.', 'Laziness reduces allocation; it does not make an expensive callback free for every item actually visited.', 'courier', 'DIAG-ITERATOR-LAZY'],
      ['Station 2 · suspension', 'A generator remembers its place', 'Calling a generator function returns a generator object without running its body. Each next() resumes after the previous yield and can pass a value back into that yield expression.', 'The generator retains its local state between steps rather than allocating the entire output sequence.', 'A generator is not automatically async; for...of and for await...of have different protocols.', 'arbor', 'DIAG-ITERATOR-LAZY'],
      ['Station 3 · cleanup', 'Early exit still runs finally', 'Breaking out of for...of calls the iterator’s return method when present. Generator finally blocks can release resources during that early close.', 'Iterator helpers and runtime support vary; check the exact methods and engine compatibility.', 'An iterator that never closes cleanly can leak a file, connection, or other resource.', 'vault', 'DIAG-ITERATOR-LAZY'],
    ],
    ['Eager pipeline versus lazy pipeline', 'Array methods can allocate and traverse whole intermediate collections.', 'Generators and iterator helpers can pull values on demand and stop early.', 'Measure how many items are actually needed before choosing the representation.'],
    ['Request only three matching records', 'Trace next() calls through filter, map, and take.', 'Break out of a generator loop and inspect finally.', 'Check iterator-helper support in your target runtime.'],
    ['DIAG-ITERATOR-LAZY'],
    'LAB-ITER',
  ),

  'LES-07-02': makeExperience(
    'The Export That Keeps Its Pulse',
    'An imported count changes after inc() runs in one module system and appears frozen in another. Follow the binding, not just the imported name.',
    'comparison',
    [
      ['Phase 1 · construction', 'Modules are fetched and parsed', 'ES module loading constructs module records and discovers dependencies before evaluating application code. This phase is separate from running top-level statements.', 'A module graph is more than a list of import statements; instantiation and evaluation have their own jobs.', 'A syntax or resolution failure can prevent evaluation from starting.', 'arbor', 'DIAG-ESM-PHASES'],
      ['Phase 2 · live bindings', 'Imports are read-only links', 'During instantiation, imported and exported names are wired to shared bindings. When the exporter updates count, an importer reading that live binding sees the new value; the importer cannot reassign the export.', 'CommonJS destructuring or copying a primitive property can produce a snapshot instead of a live link.', 'A CommonJS exports object can itself be mutated later, so “CommonJS is always frozen” is too broad.', 'courier', 'DIAG-ESM-PHASES'],
      ['Phase 3 · evaluation', 'Execution happens once per realm', 'Module bodies evaluate in dependency order, and repeated imports reuse the module record. Top-level code can therefore run before another module in a cycle has finished initializing.', 'Live bindings do not make an uninitialized let or const readable.', 'A cycle can work for some function declarations and fail for a top-level const read.', 'vault', 'DIAG-ESM-PHASES'],
    ],
    ['Live binding versus copied value', 'An ES import reads a shared exported binding.', 'Copying a CommonJS primitive into a local variable creates a snapshot of that value.', 'Inspect how the module system exposes exports before predicting update behavior.'],
    ['Export a let count and increment it', 'Import the binding and observe updates.', 'Compare destructured CommonJS output with an ES module import.', 'Trace construction, instantiation, and evaluation for a small graph.'],
    ['DIAG-ESM-PHASES'],
    'LAB-ESM-CYCLE',
  ),

  'LES-07-03': makeExperience(
    'The ID Factory That Refuses to Build Ten Million IDs',
    'A function that returns an entire array allocates before the caller asks for the first ID. A generator produces the sequence on demand instead.',
    'gallery',
    [
      ['Exhibit A · the suspended body', 'Calling is not running', 'A generator function call creates a suspended generator object. Its body starts only when next() is called, so the caller can request just the first few IDs.', 'The generator retains its current position and local state between yields.', 'A large loop inside one next() call can still allocate or block; laziness is per step, not a performance guarantee.', 'arbor', 'DIAG-ITERATOR-LAZY'],
      ['Exhibit B · async sequences', 'A different door for asynchronous values', 'An async generator and for await...of consume async iterables, waiting for each next result. A synchronous iterable does not become async merely because it is used with await.', 'Use async iteration for streams, paged results, or other asynchronous sources.', 'An async generator still needs its own cleanup and error handling.', 'courier', 'DIAG-ITERATOR-LAZY'],
      ['Exhibit C · the return path', 'Closing is part of the protocol', 'return() can close a generator and run finally blocks. Consumers that stop early should use constructs such as for...of or explicitly call return when managing a custom iterator.', 'A generator’s state is not the same as a promise or a cancellable network request.', 'Failing to close an iterator can leave resources open.', 'vault', 'DIAG-ITERATOR-LAZY'],
    ],
    ['Synchronous generation versus async generation', 'A generator yields values through next().', 'An async generator yields through asynchronous next results and works with for await...of.', 'Choose the protocol that matches the source and the consumer.'],
    ['Generate five IDs from a large sequence', 'Inspect when the generator body starts.', 'Consume an async generator with for await...of.', 'Break early and verify cleanup.'],
    ['DIAG-ITERATOR-LAZY'],
    'LAB-ITER',
  ),

  'LES-07-04': makeExperience(
    'The Error With a Second Envelope',
    'A helper replaces a network failure with a friendly message, but the original 503 disappears from the logs. A cause can carry the first failure forward.',
    'investigation',
    [
      ['Clue 1 · the lost root', 'A new message is not the whole story', 'Catching an error and throwing new Error(\"Load failed\") without options discards the original object unless something else retains it. The user gets a clean message while diagnostics lose the root cause.', 'Error options can store cause, which may be any value rather than only another Error.', 'A generic message can hide the difference between a network failure and a validation failure.', 'vault', 'DIAG-ERR-CAUSE'],
      ['Clue 2 · the chain', 'cause preserves the original object', 'new Error(\"Could not load cart\", { cause: err }) keeps err reachable as a non-enumerable own cause property. Logs and debuggers can inspect the chain without changing ordinary Object.keys behavior.', 'A custom Error subclass can add domain-specific fields while preserving the standard name, message, and stack behavior.', 'Do not serialize an error and assume its cause or stack will survive automatically.', 'arbor', 'DIAG-ERR-CAUSE'],
      ['Clue 3 · the boundary', 'Translate at the edge', 'A service boundary can present a safe domain message while retaining the original error for server-side logging. Avoid exposing stack traces, tokens, or internal details to users.', 'Error design is about both diagnostics and the information disclosure boundary.', 'A cause chain is useful evidence, not permission to log sensitive payloads.', 'pip', 'DIAG-ERR-CAUSE'],
    ],
    ['Message versus root cause', 'A new Error creates a new diagnostic object.', 'The cause option retains the original failure for inspection.', 'Translate messages at boundaries without throwing away the evidence.'],
    ['Catch a 503 and rethrow a domain error', 'Inspect error.cause and its descriptor.', 'Compare Object.keys with debugger inspection.', 'Design a user-safe message that does not expose internals.'],
    ['DIAG-ERR-CAUSE'],
  ),

  'LES-07-05': makeExperience(
    'The Circular Module and the Uninitialized Name',
    'Two modules import each other. A function declaration can be callable during the cycle, while a top-level const read hits the temporal dead zone.',
    'timeline',
    [
      ['Stop 1 · instantiation', 'Bindings are wired before evaluation', 'The module graph is instantiated with live binding slots before module bodies run. Function declarations can be initialized during this phase, while let and const remain uninitialized until evaluation reaches them.', 'A circular import is not automatically an error; timing determines whether a binding is readable.', 'Reading an uninitialized binding can throw ReferenceError.', 'arbor', 'DIAG-ESM-PHASES'],
      ['Stop 2 · evaluation', 'One realm, one evaluation', 'Each module record evaluates at most once per realm. Dynamic import can load a module later at runtime, which is useful for code splitting but does not bypass module initialization rules.', 'A cached module record is shared by importers in that realm.', 'A cycle can appear to work in one order and fail after refactoring the top-level code.', 'courier', 'DIAG-ESM-PHASES'],
      ['Stop 3 · symbols', 'Well-known symbols are shared protocols', 'Symbols such as Symbol.iterator and Symbol.toStringTag let objects participate in language protocols. They are not private fields, and global symbol registration has different identity semantics.', 'Use well-known symbols to standardize behavior rather than to hide state.', 'A symbol-keyed property can still be visible to reflection and should not be treated as a security wall.', 'vault', 'DIAG-SYM-PROTO'],
    ],
    ['Function declarations versus top-level constants', 'Function declarations can be initialized early in a module cycle.', 'let and const bindings remain in TDZ until their initializer runs.', 'Design cycles around initialization order or remove the cycle.'],
    ['Create a two-module cycle', 'Read a function and a const during evaluation.', 'Inspect repeated and dynamic imports in one realm.', 'Attach Symbol.iterator to a custom iterable.'],
    ['DIAG-ESM-PHASES', 'DIAG-SYM-PROTO'],
    'LAB-ESM-CYCLE',
  ),
};
