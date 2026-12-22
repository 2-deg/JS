import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH16_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-16-01': makeExperience(
    'The State With Three Impossible Badges',
    'A request can show loading, error, and success together because four independent flags can disagree. Make the allowed states explicit and let events drive transitions.',
    'comparison',
    [
      ['Model 1 · boolean soup', 'Independent flags can contradict', 'isLoading, isError, isSuccess, and data can be updated by separate asynchronous callbacks. A race can leave loading and error true while old data remains visible.', 'A discriminated state such as idle, loading, success, or error makes one status explicit and gives each state its own payload.', 'A state machine should define which events are legal in each state, not merely rename the flags.', 'arbor', 'DIAG-STATE-MACHINE'],
      ['Model 2 · events', 'Transitions have an owner', 'An event-driven design can publish requestStarted, requestSucceeded, and requestFailed events. A reducer or state machine validates the transition and ignores or handles stale responses deliberately.', 'EventTarget and CustomEvent provide a dependency-free event mechanism in browser JavaScript; an AbortSignal can help clean up listeners.', 'Events do not automatically provide ordering, persistence, or authorization.', 'courier', 'DIAG-STATE-MACHINE'],
      ['Model 3 · boundaries', 'SOLID is about change, not ceremony', 'Clean boundaries keep network, UI, and domain rules separable so one can change without rewriting the others. SOLID principles are guidelines for manageable dependencies, not a checklist of class names.', 'A small explicit state model often beats a large inheritance hierarchy or a global event bus.', 'Too many events and abstractions can make a simple request flow harder to debug.', 'vault', 'DIAG-STATE-MACHINE'],
    ],
    ['Flag bag versus explicit state machine', 'Independent booleans can represent contradictory combinations.', 'A discriminated status and defined transitions make impossible UI states unrepresentable.', 'Model the allowed states and events before choosing a framework.'],
    ['Simulate two overlapping requests', 'Make loading, error, and success flags disagree.', 'Replace them with a discriminated status and explicit events.', 'Identify which transitions should be ignored when a response is stale.'],
    ['DIAG-STATE-MACHINE'],
    'LAB-STATE-MACHINE',
  ),

  'LES-16-02': makeExperience(
    'The Chat With Too Many Truths',
    'Loading, error, empty, and messages can contradict one another in a chat view. Keep server data, UI state, and derived values in distinct roles.',
    'timeline',
    [
      ['Stop 1 · the reducer', 'One action produces one next state', 'A pure reducer can transition from loading to success or error using the action and current state. A discriminated status prevents loading and error from being true simultaneously.', 'A reducer is a function of state and action; it should not perform network or DOM side effects itself.', 'Signals and VDOM are different update mechanisms, not replacements for a correct state model.', 'arbor', 'DIAG-SIGNAL-VDOM'],
      ['Stop 2 · ownership', 'Server cache and UI state differ', 'Server cache may need stale-while-revalidate behavior, while a modal open state or draft text belongs to client UI. Derived values such as filteredItems can be computed instead of copied into another store.', 'Optimistic UI can show a tentative result before confirmation, but it needs rollback and reconciliation when the request fails.', 'Do not store duplicate synchronized copies of the same value without an owner.', 'courier', 'DIAG-SIGNAL-VDOM'],
      ['Stop 3 · the empty state', 'Derive what the status already implies', 'An empty message list is a property of the success data, not an independent boolean that can conflict with loading or error. Render the empty state only for the appropriate status and data shape.', 'Keep derived UI decisions close to the state that determines them.', 'A failed request should not be presented as an empty successful inbox.', 'vault', 'DIAG-SIGNAL-VDOM'],
    ],
    ['Owned state versus derived state', 'Server data and client UI state have different lifecycles.', 'Derived values can be computed from the source state instead of stored twice.', 'Use a reducer or signals with a clear owner and explicit optimistic rollback.'],
    ['Build a chat state reducer', 'Create contradictory boolean states and inspect them.', 'Model loading, success, error, and empty as explicit states.', 'Simulate a failed optimistic send and roll it back.'],
    ['DIAG-SIGNAL-VDOM'],
    'LAB-STATE-MACHINE',
  ),

  'LES-16-03': makeExperience(
    'The Health Check Behind a Synchronous Read',
    'One API handler performs a large synchronous file read and JSON loop. Every other request waits because Node’s JavaScript runs on one main thread.',
    'timeline',
    [
      ['Phase 1 · the block', 'Synchronous work owns the main thread', 'fs.readFileSync and a heavy CPU loop prevent the main JavaScript thread from returning to the libuv event loop. Other requests and health checks cannot be serviced while that work runs.', 'Node uses libuv for event-loop phases and I/O, while user JavaScript still needs a thread to execute.', 'A synchronous disk read is especially dangerous when its size or latency is uncontrolled.', 'stack', 'DIAG-NODE-LIBUV'],
      ['Phase 2 · the loop', 'Phases and jobs have ordering rules', 'libuv cycles through timers, pending callbacks, poll, check, and close phases. Promise microtasks and process.nextTick have their own drain rules and can starve progress if scheduled endlessly.', 'Node’s event loop is not identical to a browser’s rendering loop.', 'A long microtask chain can delay the next phase even without a synchronous CPU loop.', 'looper', 'DIAG-NODE-LIBUV'],
      ['Phase 3 · the boundary', 'Move CPU work or use streams', 'Worker threads can isolate CPU-heavy work, while streams and asynchronous file APIs can avoid loading an entire large file into memory. Backpressure matters when a fast producer outruns a slow consumer.', 'A server boundary should protect unrelated requests from one tenant’s workload.', 'Moving work to a worker does not remove the need for memory limits and backpressure.', 'arbor', 'DIAG-NODE-LIBUV'],
    ],
    ['Event-loop phases versus JavaScript execution', 'libuv schedules I/O and callbacks across phases.', 'Synchronous JavaScript and unbounded jobs can prevent the loop from making progress.', 'Protect the server with asynchronous I/O, bounded work, streams, or workers.'],
    ['Run a large synchronous read in a handler', 'Observe a concurrent health check.', 'Replace it with asynchronous I/O or a worker and compare.', 'Inspect stream backpressure with a slow consumer.'],
    ['DIAG-NODE-LIBUV'],
  ),

  'LES-16-04': makeExperience(
    'The Type Assertion That Believed Everything',
    'The backend renames name to fullName, but TypeScript still passes because as User is an assertion, not a runtime check. Follow the boundary between compile-time types and runtime data.',
    'investigation',
    [
      ['Clue 1 · erasure', 'Types disappear before execution', 'TypeScript checks types during compilation and removes type annotations, interfaces, and as assertions from the emitted JavaScript. A mismatched API response can therefore reach production without a runtime error at compile time.', 'Structural typing compares shapes; it does not verify that a particular JSON value has that shape.', 'strict mode and noUncheckedIndexedAccess can catch many mistakes, but not unvalidated external data.', 'vault', 'DIAG-TS-ERASURE'],
      ['Clue 2 · validation', 'Validate at the trust boundary', 'Parse untrusted network JSON, storage values, and postMessage payloads with explicit guards or a runtime schema library. A type assertion says “trust me”; a schema can say what was actually received.', 'Runtime validation can transform or reject data before it enters the application.', 'A schema library does not make a malicious payload safe by itself; validation rules still matter.', 'arbor', 'DIAG-TS-ERASURE'],
      ['Clue 3 · trade-offs', 'Frameworks and WASM change the boundary', 'Frameworks can provide their own typed APIs, while WebAssembly can run compiled code with its own memory and interface rules. Neither removes the need to validate data crossing JavaScript, network, or host boundaries.', 'Choose a framework or WASM based on team, performance, and integration needs rather than type syntax alone.', 'A compiled artifact can still contain vulnerable dependencies or incorrect assumptions.', 'pip', 'DIAG-TS-ERASURE'],
    ],
    ['Compile-time shape versus runtime value', 'TypeScript types describe expected structure at compile time.', 'Network and other external values need runtime validation before use.', 'Keep assertions out of untrusted boundaries and validate the actual data.'],
    ['Assert that an API response is User', 'Change the backend field and inspect the emitted JavaScript.', 'Add a runtime schema guard at the fetch boundary.', 'Compare a framework typed API with a WASM boundary.'],
    ['DIAG-TS-ERASURE'],
  ),
};
