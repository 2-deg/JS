import type { CuriosityJourney } from '../../types/schema';
import { makeExperience } from './experience';

export const REMAINING_CHAPTER_CURIOSITY: Record<string, CuriosityJourney> = {
  CH03: makeExperience(
    'The Function Workshop: Receiver, Environment, Relay',
    'A function can lose its owner, read the wrong tax rate, or change a cart while calculating. Follow the call, the lexical address, and the value handed onward.',
    'comparison',
    [
      ['Act 1 · the call', 'A function arrives with privileges', 'Declarations, expressions, and arrows enter scope differently. A regular call can supply a receiver; an arrow keeps lexical this and cannot be constructed.', 'Function form determines initialization and receiver behavior, not just syntax.', 'A method replaced by an arrow can lose the object it expected.', 'stack', 'DIAG-CURIOSITY-CH03-FUNCTION-ACTORS'],
      ['Act 2 · the environment', 'Where written matters as much as where called', 'Lexical scope follows the function’s hidden outer environment. A caller’s same-named local variable does not rewrite it, and a closure can keep that environment alive.', 'Scope is a static map of bindings; the call stack is a separate map of active invocations.', 'Dynamic-scope intuition can predict the wrong tax rate.', 'arbor', 'DIAG-CURIOSITY-CH03-SCOPE-MAP'],
      ['Act 3 · the relay', 'Pure steps can be composed safely', 'A pure calculation receives explicit inputs and returns a value. Higher-order functions pass behavior, while composition connects small steps and recursion mirrors nested structure.', 'Keep effects at the boundary and choose recursion or an explicit stack for the input shape.', 'A hidden sort, clock read, or unbounded recursive call can invalidate the story.', 'courier', 'DIAG-CURIOSITY-CH03-PURITY-FIREWALL'],
    ],
    ['Callable syntax versus runtime behavior', 'Each function form has its own initialization and receiver rules.', 'Lexical environment, call stack, purity, and traversal each require a separate mental model.', 'Inspect the call, the environment, and the effect before choosing the form.'],
    ['Follow one method through a call', 'Trace a lexical name lookup across two scopes.', 'Compare a pure pipeline with a mutating cart calculation.', 'Choose recursion or an explicit stack for a nested tree.'],
    ['DIAG-CURIOSITY-CH03-FUNCTION-ACTORS', 'DIAG-CURIOSITY-CH03-SCOPE-MAP', 'DIAG-CURIOSITY-CH03-PURITY-FIREWALL'],
  ),

  CH04: makeExperience(
    'The Memory Backpack: What Survives a Call',
    'A stack frame disappears on return, but a closure can keep its environment. A detached method can also lose the receiver it needed.',
    'timeline',
    [
      ['Stop 1 · the frame', 'Active calls have their own contexts', 'Each invocation has local bindings, a receiver, and a return destination. The call stack unwinds in LIFO order when functions return or throw.', 'A stack trace shows active calls, not every function that ever ran.', 'A popped frame does not prove that captured environments were collected.', 'stack', 'DIAG-EXEC-CONTEXT'],
      ['Stop 2 · the backpack', 'Closures retain bindings', 'An inner function can keep an outer lexical environment reachable. Loop bindings and captured large values determine what the callback can read and retain.', 'Closures capture live bindings rather than automatically freezing values.', 'Engine optimization is not a portable reason to leave large state captured.', 'heap', 'DIAG-CLOSURE-ENV'],
      ['Stop 3 · the receiver', 'A function reference is not a bound method', 'Extracting a method transfers the function value, not its object. call, apply, bind, and arrows provide different explicit ways to choose this.', 'Make the receiver choice visible before debugging a detached callback.', 'A bound receiver cannot be replaced by a later call or apply.', 'vault', 'DIAG-THIS-RULES'],
    ],
    ['Execution context versus retained environment', 'A call context manages active execution.', 'A closure can retain a lexical environment after the call returns.', 'Separate stack lifetime, closure lifetime, and receiver selection when debugging.'],
    ['Trace a nested call and its return', 'Create a closure around a loop binding.', 'Detach a method and choose a receiver explicitly.', 'Inspect what a long-lived handler keeps alive.'],
    ['DIAG-EXEC-CONTEXT', 'DIAG-CLOSURE-ENV', 'DIAG-THIS-RULES'],
  ),

  CH05: makeExperience(
    'The Representation Cabinet: Bytes, Keys, and Clocks',
    'A string can contain more code units than visible characters, a cache can inherit a constructor, and a date can become yesterday. Inspect the representation behind each symptom.',
    'gallery',
    [
      ['Exhibit A · text', 'Storage units are not graphemes', 'UTF-16 code units, Unicode code points, and grapheme clusters describe different text boundaries. Intl.Segmenter is the appropriate tool when visible characters matter.', 'A surrogate pair can be split by indexing even though iteration may preserve it.', 'A code-unit length limit can reject a perfectly visible username.', 'arbor', 'DIAG-UNICODE-LAYERS'],
      ['Exhibit B · collections', 'Keys have identity and lifecycle', 'Map and Set accept arbitrary keys with SameValueZero equality, while weak collections hide enumeration and size because collection timing is nondeterministic.', 'Plain objects can expose inherited names such as constructor.', 'Choose strong or weak collections based on inventory and ownership needs.', 'heap', 'DIAG-MAP-OBJ'],
      ['Exhibit C · time and data', 'Representation determines meaning', 'Date-only strings, UTC instants, stateful regexes, and large JSON numbers each require explicit handling. Newer APIs should be checked against the target runtime.', 'A precise conversion or source-aware reviver preserves information better than a blind assertion.', 'Do not assume a newer API eliminates every legacy compatibility problem.', 'vault', 'DIAG-JSON-CLONE'],
    ],
    ['Representation versus presentation', 'The same visible value can have several internal representations.', 'Explicit conversion, segmentation, collection choice, and timezone handling make behavior predictable.', 'Identify the layer where information or meaning was lost.'],
    ['Measure an emoji and segment a family emoji', 'Use constructor as a Map key.', 'Parse a date in two timezones and inspect a large JSON number.', 'Check runtime support for a newer collection or JSON API.'],
    ['DIAG-UNICODE-LAYERS', 'DIAG-MAP-OBJ', 'DIAG-JSON-CLONE'],
  ),

  CH06: makeExperience(
    'The Object With Many Doors',
    'An object can be frozen on the outside, inherit a method, and be watched through a proxy. Follow descriptors, prototype links, and receivers through each door.',
    'investigation',
    [
      ['Door 1 · descriptors', 'Integrity is shallow by default', 'freeze, seal, and preventExtensions act on one object. Nested objects remain separate mutable values unless their own integrity is addressed.', 'Property descriptor flags control writes, enumeration, configuration, and accessors differently.', 'A shallow copy can share nested objects with the original.', 'vault', 'DIAG-OBJECT-LOCKS'],
      ['Door 2 · prototypes', 'Reads delegate; writes often create', 'Class methods live on prototypes and instances delegate through a hidden link. Private #fields use internal slots rather than visible properties, while super connects parent and child prototype links.', 'Single inheritance is a taxonomy tool, not a general capability composition system.', 'An underscore prefix is not a privacy boundary.', 'arbor', 'DIAG-PROTO-LOOKUP'],
      ['Door 3 · proxies', 'Forward the receiver and respect invariants', 'A Proxy can intercept operations, but Reflect.get with the original receiver preserves getter behavior. Proxy identity differs from its target, and non-configurable property invariants cannot be lied about.', 'Reactive wrappers need deliberate identity, private-field, and invariant handling.', 'A proxy is instrumentation, not a security sandbox.', 'pip', 'DIAG-PROXY-REFLECT'],
    ],
    ['Object integrity versus object behavior', 'Descriptors and prototypes determine how properties behave.', 'Proxies intercept operations but must preserve receiver and invariant semantics.', 'Inspect the specific door before assuming an object is immutable, private, or reactive.'],
    ['Freeze an object with a nested preference', 'Inspect a prototype method and a private field.', 'Read an inherited getter through a proxy and compare receiver forwarding.', 'Identify which object identity should be used as a Map key.'],
    ['DIAG-OBJECT-LOCKS', 'DIAG-PROTO-LOOKUP', 'DIAG-PROXY-REFLECT'],
  ),

  CH07: makeExperience(
    'The Module and Iterator Observatory',
    'Values can arrive one at a time and bindings can update after import. Follow demand, live links, initialization order, and error context across module and iterator boundaries.',
    'timeline',
    [
      ['Stop 1 · demand', 'Lazy values can stop early', 'Generators and iterators produce values through next rather than materializing a complete array. Early exit can run finally cleanup, while async iteration uses a different protocol.', 'Laziness avoids whole-sequence allocation but does not make every step cheap.', 'An iterator that is not closed can retain resources.', 'courier', 'DIAG-ITERATOR-LAZY'],
      ['Stop 2 · links', 'ES exports are live bindings', 'Instantiation wires imports to exported bindings before evaluation. A later exporter update is visible through the import, while a copied primitive can remain a snapshot.', 'Construction, instantiation, and evaluation are separate phases.', 'CommonJS snapshots and ES live bindings should not be conflated.', 'arbor', 'DIAG-ESM-PHASES'],
      ['Stop 3 · boundaries', 'Cycles and causes need initialization context', 'Circular modules can expose function declarations before top-level constants initialize. Error cause preserves the original failure while a domain message crosses a boundary.', 'Well-known symbols standardize protocols rather than creating private state.', 'A cycle can work for one declaration and fail for another.', 'vault', 'DIAG-ERR-CAUSE'],
    ],
    ['Demand-driven values versus live bindings', 'Iterators control when values are produced.', 'ES module imports refer to shared bindings with initialization timing.', 'Inspect both the value journey and the module initialization journey.'],
    ['Take three items from a large iterator', 'Trace an export update through an import.', 'Create a module cycle and read a top-level const.', 'Inspect an error and its cause chain.'],
    ['DIAG-ITERATOR-LAZY', 'DIAG-ESM-PHASES', 'DIAG-ERR-CAUSE'],
  ),

  CH08: makeExperience(
    'The Event-Loop Night Shift',
    'A zero timer loses to a promise reaction, independent requests form a waterfall, and a recursive microtask can freeze the page. Follow the queues and the cancellation boundary.',
    'timeline',
    [
      ['Shift 1 · queues', 'The current job and checkpoint matter', 'After synchronous work, the host drains microtasks before the next task and rendering opportunity. A zero-delay timer is not an immediate callback, and an endless microtask drain can starve input and paint.', 'The browser’s task and rendering model is defined by the platform, not by a single universal FIFO queue.', 'queueMicrotask and promise reactions can both keep the checkpoint nonempty.', 'looper', 'DIAG-EVENT-LOOP'],
      ['Shift 2 · concurrency', 'Starting work is not awaiting it', 'Independent requests can be started together and awaited as an aggregate. all, allSettled, race, and any express different failure policies, but none automatically cancels sibling work.', 'Sequential await is useful when each request depends on the previous result.', 'A fast rejection can leave other requests running.', 'courier', 'DIAG-PROMISE-STATE'],
      ['Shift 3 · recovery', 'Cancellation is a separate signal', 'AbortController can cancel APIs that support AbortSignal when a view unmounts or a newer request supersedes old work. Handle AbortError and server failures deliberately.', 'Promise combinators coordinate outcomes; they do not provide a complete cancellation policy.', 'A cancelled request may still have server-side effects if it is not idempotent.', 'vault', 'DIAG-ASYNC-AWAIT'],
    ],
    ['Queue order versus concurrency', 'Event-loop checkpoints determine when callbacks run.', 'Starting independent promises early allows overlap but requires failure and cancellation handling.', 'Reason about scheduling, aggregate outcomes, and abort ownership separately.'],
    ['Queue a timer and a promise reaction', 'Start three independent requests and compare timing.', 'Create a bounded microtask loop and observe rendering.', 'Abort a fetch when a view unmounts.'],
    ['DIAG-EVENT-LOOP', 'DIAG-PROMISE-STATE', 'DIAG-ASYNC-AWAIT'],
  ),

  CH09: makeExperience(
    'The Interface Backstage',
    'An interface is a stage with events, focus, encapsulation, and observers. Follow one interaction from the clicked node to the DOM update and the cleanup path.',
    'gallery',
    [
      ['Exhibit A · events', 'Delegation listens at a stable ancestor', 'A click can bubble through ancestors, allowing one parent listener to handle current and future buttons. preventDefault and stopPropagation affect different behavior and should be used narrowly.', 'focusin and focusout are useful delegatable focus events; FormData still needs downstream validation.', 'A dynamic target can be nested inside the intended control.', 'pip', 'DIAG-DOM-DELEGATION'],
      ['Exhibit B · boundaries', 'Components need an explicit interface', 'Custom elements and Shadow DOM encapsulate markup and ordinary styles, while slots and parts define intentional composition. Native dialog provides modal top-layer behavior, but accessible focus and naming still require design.', 'Shadow DOM is not a security sandbox, and native dialog behavior does not replace keyboard testing.', 'Lifecycle callbacks and observers need cleanup when ownership ends.', 'arbor', 'DIAG-SHADOW-DOM'],
      ['Exhibit C · safe updates', 'Build nodes and observe conditions', 'createElement with textContent avoids interpreting user text as HTML; a DocumentFragment batches insertion. IntersectionObserver and ResizeObserver move condition detection out of a hot scroll loop.', 'Nodes and attributes, text and markup, and visibility and resize are different contracts.', 'Disconnect observers when a component is removed.', 'vault', 'DIAG-DOM-SAFE'],
    ],
    ['Interaction versus implementation', 'Events, focus, DOM nodes, and observers have distinct contracts.', 'Native components provide useful behavior but still need accessible design and cleanup.', 'Trace the complete interaction and its failure path before changing the DOM.'],
    ['Delegate a click from a newly added row', 'Open a native dialog and test its keyboard path.', 'Insert a hostile username as text and batch a fragment.', 'Observe an element resize and disconnect the observer.'],
    ['DIAG-DOM-DELEGATION', 'DIAG-SHADOW-DOM', 'DIAG-DOM-SAFE'],
  ),

  CH10: makeExperience(
    'The Network Relay',
    'A request can be preflighted, cached, retried, streamed, or duplicated. Follow the origin and the business contract at every relay.',
    'comparison',
    [
      ['Relay 1 · permission', 'CORS is a browser boundary', 'A non-simple cross-origin request can trigger OPTIONS preflight. curl does not enforce browser CORS, and fetch resolves HTTP error statuses rather than throwing for them.', 'Credentials require explicit origin and credential headers rather than a wildcard.', 'A network success does not prove browser read permission.', 'vault', 'DIAG-CORS-PREFLIGHT'],
      ['Relay 2 · recovery', 'A retry needs an idempotency contract', 'A timeout leaves the outcome uncertain. Backoff and jitter reduce load, but only server-supported idempotency can make a retried POST safe from duplicate business effects.', 'GET, PUT, and DELETE have idempotent semantics, but retries still need a deliberate policy.', 'Honor Retry-After and bound attempts.', 'courier', 'DIAG-RETRY-BACKOFF'],
      ['Relay 3 · transport', 'Direction and request shape choose the channel', 'WebSocket supports bidirectional messaging, EventSource handles server-to-client GET text events, and fetch streaming can carry POST bodies and custom headers. Object URLs and BroadcastChannel serve different local or tab-scope roles.', 'Automatic reconnect does not guarantee server-side resume or authorization.', 'Choose the transport from the protocol, not from novelty.', 'arbor', 'DIAG-REST-VS-RPC'],
    ],
    ['Network success versus application safety', 'CORS, retries, and transports solve different boundary problems.', 'A safe system defines permission, duplicate prevention, cancellation, and protocol direction.', 'Inspect the actual exchange and the server contract before retrying or streaming.'],
    ['Trace a cross-origin DELETE', 'Simulate a timeout and a duplicate POST.', 'Compare WebSocket, SSE, polling, and fetch streaming.', 'Create and revoke a local object URL for a file.'],
    ['DIAG-CORS-PREFLIGHT', 'DIAG-RETRY-BACKOFF', 'DIAG-REST-VS-RPC'],
  ),

  CH11: makeExperience(
    'The Offline Shelf',
    'A page can leave the network and keep working, but storage, workers, routing, and service workers each have different ownership and lifecycle rules.',
    'timeline',
    [
      ['Shelf 1 · storage', 'Choose by data and security lifecycle', 'localStorage is synchronous string storage for small preferences; IndexedDB handles larger structured records; Cache API stores HTTP assets. HttpOnly cookies reduce script access to session cookies but do not solve CSRF.', 'Quota, eviction, and persistence are browser-dependent, and large synchronous reads can hurt responsiveness.', 'Do not put access tokens beside an offline inbox for convenience.', 'vault', 'DIAG-STORAGE-MATRIX'],
      ['Shelf 2 · workers', 'Move work and ownership deliberately', 'A worker can keep heavy computation off the main thread. Transfer moves an ArrayBuffer and detaches the sender; SharedArrayBuffer requires cross-origin isolation and synchronization.', 'HiDPI canvas needs a larger backing bitmap and a matching transform, not just CSS scaling.', 'A detached buffer cannot be reused without a new allocation or copy.', 'heap', 'DIAG-WORKER-TRANSFER'],
      ['Shelf 3 · lifecycle', 'Routing and workers have update boundaries', 'A router should preserve native modified clicks and handle popstate, title, focus, and host fallbacks. A service worker can wait to protect open tabs from mixed versions and provide offline fetches in a secure context.', 'pushState does not fire popstate, and skipWaiting is a deliberate migration decision.', 'Offline support is a product contract, not a guarantee for every API.', 'arbor', 'DIAG-SW-LIFE'],
    ],
    ['Storage and worker ownership versus page lifecycle', 'Each API has its own durability, transfer, and update rules.', 'A coherent offline application needs storage, routing, and worker lifecycle designed together.', 'Trace what survives a refresh, unmount, transfer, or network loss.'],
    ['Compare localStorage, IndexedDB, cookies, and Cache API', 'Transfer a buffer and inspect sender detachment.', 'Ctrl+click a route link and call pushState.', 'Install a second service worker with an open tab and go offline.'],
    ['DIAG-STORAGE-MATRIX', 'DIAG-WORKER-TRANSFER', 'DIAG-SW-LIFE'],
  ),

  CH12: makeExperience(
    'The Engineering Detective',
    'A surprising result is a clue, not a verdict. Follow evidence from the pinned runtime and lockfile to the debugger, commit, and production bundle.',
    'investigation',
    [
      ['Clue 1 · reproduce', 'Make the environment repeatable', 'Pin the runtime, commit the lockfile, and use consistent lint and formatting checks. Different runtimes and unresolved dependencies can produce different errors before application logic is even reached.', 'Node, Deno, and Bun have distinct ecosystems; a command that works in one is not automatically portable.', 'A clean audit is useful evidence but not a supply-chain guarantee.', 'arbor', 'DIAG-GIT-PR'],
      ['Clue 2 · observe', 'Pause where state changes', 'Breakpoints, watches, call stacks, logpoints, network initiators, and source maps reveal the exact execution context. Random console logs add noise and can change timing.', 'A conditional breakpoint is useful only when its condition targets the right event.', 'A regression test should preserve the discovered failure.', 'pip', 'DIAG-DEBUG-SCI'],
      ['Clue 3 · deliver', 'Make changes reversible and assets analyzable', 'Atomic commits make review and rollback precise. Static module graphs enable tree-shaking, code splitting, content hashes, and safe immutable caching when their side-effect and URL assumptions hold.', 'Browser-exposed environment variables are public, and source maps need an access policy.', 'Do not force-push shared history or reuse a hash for changed content.', 'vault', 'DIAG-BUNDLER-PIPE'],
    ],
    ['Environment evidence versus application evidence', 'Reproducible tooling establishes the baseline.', 'Debugger evidence identifies the state transition; Git and bundling make delivery reversible and analyzable.', 'Use one controlled experiment at a time and preserve the lesson as a test.'],
    ['Clone the repository on another machine', 'Find the assignment that produces NaN with a breakpoint.', 'Split a mixed commit and inspect its staged diff.', 'Inspect a production bundle for unused exports and public environment variables.'],
    ['DIAG-GIT-PR', 'DIAG-DEBUG-SCI', 'DIAG-BUNDLER-PIPE'],
  ),

  CH13: makeExperience(
    'The Test Laboratory',
    'A green suite is evidence with a boundary. Follow what each test layer can prove, where jsdom stops, and how controlled time makes failures reproducible.',
    'comparison',
    [
      ['Bench 1 · layers', 'Coverage is not confidence', 'Unit tests isolate logic, integration tests exercise DOM contracts, and real-browser tests cover platform behavior. Heavy mocks and high line coverage can hide broken user journeys.', 'Test observable contracts rather than private helper names or exact call counts.', 'A regression test should reproduce a real bug before the fix.', 'arbor', 'DIAG-TEST-TROPHY'],
      ['Bench 2 · environment', 'jsdom is not a real browser', 'jsdom can exercise many DOM APIs in Node but does not provide real CSS layout, service-worker lifecycle, GPU compositing, or the complete browser security model.', 'Choose a test environment from the claim being tested.', 'A real browser can still miss a particular device, font, or network condition.', 'pip', 'DIAG-TEST-JSDOM'],
      ['Bench 3 · determinism', 'Control time and shared inputs', 'Fake timers, injected clocks and random sources, observable-state assertions, and cleanup make tests reproducible. Real-clock sleeps depend on scheduler timing and can fail intermittently on CI.', 'A test double should model the contract under test rather than hide the behavior.', 'A single passing run does not prove determinism.', 'vault', 'DIAG-TEST-REGRESSION'],
    ],
    ['Executed lines versus observable behavior', 'Coverage measures execution, not the correctness of every integration.', 'Each test layer proves a different boundary, and deterministic tests control hidden inputs.', 'Choose tests by risk and make each failure reproducible.'],
    ['Write a checkout-button regression', 'Identify a behavior jsdom cannot prove.', 'Replace a real-clock sleep with controlled time.', 'Run the suite in different orders with shared state reset.'],
    ['DIAG-TEST-TROPHY', 'DIAG-TEST-JSDOM', 'DIAG-TEST-REGRESSION'],
  ),

  CH14: makeExperience(
    'The Security Checkpoint',
    'Every input crosses a checkpoint. Follow untrusted text, messages, URLs, and object keys through the defenses—and through the places where one defense cannot stop another attack.',
    'investigation',
    [
      ['Checkpoint 1 · code and policy', 'Safe sinks and CSP are separate layers', 'textContent avoids HTML interpretation, while a restrictive CSP can block some script sources. unsafe-inline broadens the attack path, and frame-ancestors and reporting directives require HTTP headers.', 'HttpOnly cookies reduce document.cookie access but do not prevent CSRF or every token theft technique.', 'Trusted Types can constrain specific sinks when correctly enabled.', 'vault', 'DIAG-XSS-DEFENSE'],
      ['Checkpoint 2 · messages and framing', 'Verify sender, source, and payload', 'postMessage listeners should check exact origin and source before acting and validate the payload. SameSite cookies and anti-CSRF tokens protect requests, while frame-ancestors helps prevent clickjacking.', 'A wildcard target origin or substring origin check can admit an unintended sender.', 'Server-side authorization remains necessary after a message or request arrives.', 'arbor', 'DIAG-CSRF-FLOW'],
      ['Checkpoint 3 · data and dependencies', 'URLs and object keys are active inputs', 'Parse URL values and allowlist exact protocols before assigning href or navigating. Guard unsafe prototype merges and review dependency provenance, lockfiles, and install scripts.', 'Avoiding innerHTML does not make javascript: URLs or prototype pollution impossible.', 'A clean build does not prove every dependency is trustworthy.', 'pip', 'DIAG-URL-ALLOWLIST'],
    ],
    ['One control versus layered trust boundaries', 'Each defense protects a specific path.', 'Hostile input can reach markup, script, messages, URLs, and object graphs through different sinks.', 'Validate at the boundary and preserve independent security controls.'],
    ['Reflect a hostile query into the page', 'Send a forged postMessage from another origin.', 'Assign a javascript: URL and attempt an unsafe prototype merge.', 'Review a CSP and a dependency lockfile for missing controls.'],
    ['DIAG-XSS-DEFENSE', 'DIAG-CSRF-FLOW', 'DIAG-URL-ALLOWLIST'],
  ),

  CH15: makeExperience(
    'The Performance Observatory',
    'A slow interface leaves timing and memory evidence. Follow loading, interaction, stability, frames, and retained objects instead of chasing a magic score.',
    'gallery',
    [
      ['Exhibit A · user metrics', 'LCP, INP, and CLS are different questions', 'Largest Contentful Paint concerns loading, Interaction to Next Paint concerns responsiveness, and Cumulative Layout Shift concerns unexpected movement. Good thresholds are evaluated using real-user distributions, not one laptop run.', 'Prioritize the actual LCP resource, shorten interaction tasks, and reserve space for late content.', 'A synthetic score cannot capture every device and network condition.', 'arbor', 'DIAG-CORE-VITALS'],
      ['Exhibit B · frames', 'Read, write, and measure the budget', 'A 60 fps frame has roughly 16.7 ms. Reading geometry after a style write can force layout; transform and opacity often avoid layout and paint but remain browser-dependent.', 'Batch reads and writes, use rendering opportunities deliberately, and inspect long tasks.', 'requestAnimationFrame is a scheduling opportunity, not a guaranteed frame rate.', 'browsera', 'DIAG-FRAME-BUDGET'],
      ['Exhibit C · memory', 'Reachability determines what GC can reclaim', 'Listeners, timers, detached DOM references, and uncapped caches can keep a closed view alive. Heap snapshots and retainer paths identify the owner; WeakRef is not a general cleanup mechanism.', 'Clean up acquired resources when the view is destroyed and measure repeated navigation.', 'GC timing is nondeterministic, so do not rely on a finalizer for critical cleanup.', 'vault', 'DIAG-MEM-LEAKS'],
    ],
    ['Metrics versus mechanisms', 'Core Web Vitals describe user outcomes.', 'Frame budgets, layout thrashing, and reachability explain possible engineering causes.', 'Measure the symptom and inspect the mechanism before applying a fix.'],
    ['Profile a product page on mobile', 'Animate a sidebar and inspect forced layout.', 'Open and close a route repeatedly and compare heap snapshots.', 'Reserve late-content space and measure CLS again.'],
    ['DIAG-CORE-VITALS', 'DIAG-FRAME-BUDGET', 'DIAG-MEM-LEAKS'],
  ),

  CH16: makeExperience(
    'The Systems Blueprint',
    'A large application is a set of boundaries. Follow state transitions, Node’s event loop, and the compile-time versus runtime boundary before choosing a framework.',
    'comparison',
    [
      ['Blueprint 1 · state', 'Make impossible states unrepresentable', 'A discriminated status and explicit events prevent loading, error, and success from coexisting. Reducers keep transitions pure, while server cache and client UI state need distinct owners.', 'Optimistic UI needs rollback and reconciliation when a request fails.', 'Events and signals do not replace a correct state model.', 'arbor', 'DIAG-STATE-MACHINE'],
      ['Blueprint 2 · runtime', 'Protect the server thread', 'Node runs user JavaScript on one main thread, so synchronous reads and heavy loops can block unrelated requests. libuv phases, microtasks, streams, and worker threads require different scheduling and backpressure decisions.', 'Asynchronous I/O and bounded work protect other tenants; a worker still needs memory and concurrency limits.', 'Node’s event loop is not the browser rendering loop.', 'stack', 'DIAG-NODE-LIBUV'],
      ['Blueprint 3 · types', 'Validate the runtime boundary', 'TypeScript erases annotations and as assertions before execution. Structural typing describes expected shapes, while network, storage, and postMessage data need runtime validation.', 'Frameworks and WASM change integration trade-offs, not the need for trust-boundary checks.', 'A compile-time pass is not proof that production data is valid.', 'vault', 'DIAG-TS-ERASURE'],
    ],
    ['State model versus runtime and type boundaries', 'State machines define legal transitions.', 'Node scheduling and TypeScript erasure determine what happens at runtime.', 'Design ownership and validation explicitly instead of relying on framework syntax.'],
    ['Simulate overlapping request states', 'Run a synchronous handler beside a health check.', 'Change an API response field after a TypeScript assertion.', 'Identify the owner of server data and client UI state.'],
    ['DIAG-STATE-MACHINE', 'DIAG-NODE-LIBUV', 'DIAG-TS-ERASURE'],
  ),

  CH17: makeExperience(
    'The Engine’s Backstage',
    'Proposals mature on a schedule, garbage collection follows reachability, and engines optimize behind the scenes. Follow evidence across standards, memory, and realms.',
    'timeline',
    [
      ['Stop 1 · standards', 'Stage and support are different checkpoints', 'TC39 stages describe proposal maturity and readiness for annual editions. Stage 4 does not guarantee browser support, so check the exact feature, cutoff, MDN Baseline, and target runtime before adoption.', 'Test262 and engine implementations provide conformance evidence across runtimes.', 'A blog label cannot substitute for proposal and compatibility verification.', 'arbor', 'DIAG-TC39-STAGES'],
      ['Stop 2 · memory', 'Reachability beats intention', 'GC reclaims unreachable objects, while roots such as listeners, timers, and caches can retain a view. WeakRef and FinalizationRegistry have nondeterministic timing and are not critical cleanup mechanisms.', 'Generational collection and hidden classes are engine implementation details.', 'Heap snapshots and retainer paths provide evidence about ownership.', 'heap', 'DIAG-GC-GEN'],
      ['Stop 3 · semantics', 'Realms and optimizations have different rules', 'Cross-realm arrays can fail instanceof but pass Array.isArray. Error.isError is a guarded option where supported, while shapes, inline caches, and JIT behavior are non-normative engine optimizations.', 'Language-defined checks preserve cross-realm semantics better than prototype identity comparisons.', 'Measure before optimizing for hidden classes or other engine internals.', 'vault', 'DIAG-REALM-BOUNDARY'],
    ],
    ['Standards versus implementation', 'Proposal stages and language semantics define the contract.', 'Browser support, GC timing, hidden classes, and JIT behavior depend on the engine and runtime.', 'Verify each layer independently before adopting or optimizing.'],
    ['Check a proposal and its browser support', 'Retain an object through a global listener.', 'Compare cross-realm instanceof with Array.isArray.', 'Measure a property-access hotspot before changing object shapes.'],
    ['DIAG-TC39-STAGES', 'DIAG-GC-GEN', 'DIAG-REALM-BOUNDARY'],
  ),

  CH18: makeExperience(
    'The Production Control Room',
    'A release is a set of observable decisions. Follow ownership, release evidence, rollback, and the server’s trust boundary from prototype to production.',
    'gallery',
    [
      ['Console 1 · architecture', 'Name ownership and failure recovery', 'A production system defines data ownership, network synchronization, performance budgets, security, accessibility, observability, and explicit trade-offs. A technology list alone misses these contracts.', 'A state model and server-authoritative rules reduce contradictory states and client bypasses.', 'A capstone should demonstrate failure paths, not only the happy path.', 'arbor', 'DIAG-CAPSTONE-BOUND'],
      ['Console 2 · release', 'Make rollout and rollback rehearsed', 'CI gates, structured monitoring, feature flags, and gradual rollouts limit blast radius. Immutable artifacts support rollback, while entry documents and service-worker updates need deliberate cache handling.', 'Telemetry must exclude secrets and sensitive user data.', 'A rollback restores artifacts; it does not undo already committed external side effects.', 'vault', 'DIAG-RELEASE-GATES'],
      ['Console 3 · trust', 'The browser is untrusted', 'Hiding a button with CSS does not prevent an API call, and a client-supplied price is not authoritative. The server must authenticate, validate, calculate, and authorize every operation.', 'Accessible controls, keyboard paths, performance limits, and offline behavior remain user requirements alongside security.', 'Idempotency and rollback need to cover external effects as well as UI state.', 'pip', 'DIAG-CAPSTONE-BOUND'],
    ],
    ['Prototype versus production contract', 'A prototype demonstrates a happy path.', 'Production requires ownership, failure recovery, evidence, accessible user journeys, and server-authoritative trust boundaries.', 'Review the system as observable behavior and rehearsed recovery.'],
    ['Review a checkout capstone', 'Simulate a release with a broken critical journey.', 'Alter price and role values in the browser and inspect server enforcement.', 'Rehearse a rollback and verify telemetry excludes secrets.'],
    ['DIAG-CAPSTONE-BOUND', 'DIAG-RELEASE-GATES'],
  ),
};
