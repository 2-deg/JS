import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH17_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-17-01': makeExperience(
    'The Blog Post With the Wrong Stage',
    'A feature is called standard because a blog says so, then crashes in an older browser. Follow the proposal stage, annual cutoff, and actual runtime support separately.',
    'timeline',
    [
      ['Stage 1 · proposal', 'A stage is a process, not a support promise', 'TC39 proposals move through stages as they are discussed, specified, tested, and implemented. Stage 2.7 can indicate a stable design ready for further testing and feedback before Stage 3.', 'Stage 4 means the proposal is ready for inclusion in the next annual ECMAScript edition after the applicable cutoff; it does not mean every browser already supports it.', 'A blog’s “standard JavaScript” label can skip the cutoff and implementation details.', 'arbor', 'DIAG-TC39-STAGES'],
      ['Stage 2 · edition', 'Annual editions have a cutoff', 'Finished Stage 4 proposals are considered for an annual edition, while later proposals may target a subsequent edition. Test262 and engine implementations provide conformance evidence across runtimes.', 'ES2025, ES2026, and later labels should be checked against the exact feature and publication, not guessed from a feature’s popularity.', 'A feature can be specified but still require a polyfill or runtime flag in a target environment.', 'courier', 'DIAG-TC39-STAGES'],
      ['Stage 3 · deployment', 'Compatibility is a separate checkpoint', 'MDN Baseline and browser compatibility data can help assess shipping support, but they should be checked for the exact API and runtime. Decorators, Temporal, and other features should not be assumed to have the same status.', 'Feature detection and a deliberate polyfill or build strategy are safer than a blog label.', 'A proposal’s stage and a browser’s implementation status are different axes of evidence.', 'vault', 'DIAG-TC39-STAGES'],
    ],
    ['Proposal stage versus browser support', 'TC39 stages describe proposal maturity and edition readiness.', 'MDN Baseline, compatibility data, and runtime checks describe whether a target can use the feature.', 'Verify all three before adopting a feature without a fallback.'],
    ['Check Temporal and Decorators in the proposal process', 'Find their current stage and specification links.', 'Compare Stage 4 with actual browser compatibility.', 'Choose a polyfill or feature-detection strategy for an older target.'],
    ['DIAG-TC39-STAGES'],
  ),

  'LES-17-02': makeExperience(
    'The Object Nobody Used but Everybody Kept',
    'A dashboard grows after repeated navigation even though garbage collection is automatic. The missing question is reachability, not whether the code still “uses” the object.',
    'investigation',
    [
      ['Clue 1 · roots', 'A reference chain can keep an object alive', 'Objects reachable from globalThis, active stack frames, registered listeners, timers, or caches remain reachable. GC can reclaim objects only when no such strong reference chain remains.', 'The language does not specify exactly when or how a particular engine collects garbage.', 'Generational young and old spaces are engine implementation details, not portable JavaScript semantics.', 'heap', 'DIAG-GC-GEN'],
      ['Clue 2 · weak tools', 'Weak references do not create deterministic cleanup', 'WeakRef can hold a weak reference without keeping its target alive, and FinalizationRegistry can observe cleanup callbacks. Their timing is nondeterministic and may never run for an object during a session.', 'Do not use finalization callbacks for critical resource cleanup such as closing locks or flushing files.', 'A weak reference can remain non-undefined even when no strong reference appears to remain.', 'vault', 'DIAG-GC-GEN'],
      ['Clue 3 · diagnosis', 'Find the owner, then remove the retention', 'Heap snapshots and retainer paths can show which global listener, timer, cache, or closure keeps a route alive. Clean up that owner and verify with repeated measurements.', 'WeakRef is a specialized tool, not a substitute for removing strong references.', 'A forced GC in a test can make behavior look different from production.', 'arbor', 'DIAG-GC-GEN'],
    ],
    ['Reachability versus use', 'An object can be unreachable from application logic but still reachable from a GC root.', 'WeakRef and FinalizationRegistry expose weak relationships, not deterministic cleanup scheduling.', 'Remove the strong reference that owns the retention and measure the result.'],
    ['Retain a route through a global listener', 'Inspect the retainer path in a heap snapshot.', 'Compare WeakRef and FinalizationRegistry timing without relying on it.', 'Clean up the listener and measure repeated navigation.'],
    ['DIAG-GC-GEN'],
    'LAB-GC-SWEEP',
  ),

  'LES-17-03': makeExperience(
    'The Array From Another Frame',
    'An iframe editor creates an array with a different Array prototype. instanceof fails across realms even though the value is still an array.',
    'comparison',
    [
      ['Boundary 1 · realms', 'Each realm has its own intrinsics', 'A browser tab, iframe, or worker can have its own realm with distinct built-in prototypes. An array created in one realm does not have the other realm’s Array.prototype in its prototype chain.', 'instanceof can therefore return false for a cross-realm array even though Array.isArray returns true.', 'Error.isError, where supported, provides a realm-aware error check; do not assume every runtime has it.', 'arbor', 'DIAG-REALM-BOUNDARY'],
      ['Boundary 2 · abstract operations', 'The specification defines internal checks', 'Array.isArray and other abstract operations inspect internal slots or define cross-realm behavior rather than relying on a developer’s prototype comparison. They are part of the language contract.', 'Engine optimizations such as hidden classes, inline caches, and JIT compilation are implementation details, not ECMAScript requirements.', 'A shape or inline-cache optimization should never change observable language semantics.', 'vault', 'DIAG-REALM-BOUNDARY'],
      ['Boundary 3 · measurement', 'Optimize only after evidence', 'V8 shapes and inline caches can make repeated property access fast when objects have compatible layouts, but deleting properties or changing shapes can alter performance.', 'Measure real bottlenecks in the target engine before optimizing for hidden classes or JIT behavior.', 'Cross-realm correctness comes first; an optimization must not break it.', 'pip', 'DIAG-REALM-BOUNDARY'],
    ],
    ['Prototype identity versus internal type checks', 'instanceof depends on prototype identity within a realm.', 'Array.isArray recognizes arrays across realms; Error.isError is a guarded option where supported.', 'Use language-defined checks for cross-realm values and treat engine optimizations as non-normative.'],
    ['Create an array in an iframe realm', 'Compare instanceof with Array.isArray.', 'Check Error.isError availability before using it.', 'Measure a property-access hotspot before changing object shapes.'],
    ['DIAG-REALM-BOUNDARY'],
    'LAB-REALM',
  ),
};
