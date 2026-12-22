import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH04_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-04-01': makeExperience(
    'The Staircase That Remembers Where to Land',
    'Three functions call one another. Follow the frames upward when an error appears and downward when each return lands.',
    'timeline',
    [
      ['Floor 1 · main', 'A caller waits for a result', 'main calls loadProfile, which calls formatName. Each call needs its own parameters, local variables, receiver, and place to resume.', 'A function call is not a shared notebook: every active invocation gets a new execution context.', 'Reusing one local variable across recursive calls would destroy the caller’s state.', 'stack', 'DIAG-EXEC-CONTEXT'],
      ['Floor 2 · the stack', 'The newest frame is on top', 'When formatName throws, the error starts at the innermost active frame. The stack unwinds while each caller’s return address and environment become unreachable unless something else retains them.', 'Call-stack order is last in, first out; lexical outer links are a separate map.', 'A stack trace is evidence of active calls, not a complete history of every function ever run.', 'arbor', 'DIAG-EXEC-CONTEXT'],
      ['Floor 3 · the return', 'Land exactly where you paused', 'Returning pops the current context and resumes the caller with the returned value. If an inner function survives, its lexical environment can survive too; that is the beginning of a closure.', 'The call stack manages active execution; the heap manages values and environments that outlive it.', 'Do not confuse a popped context with proof that every referenced object has been collected.', 'heap', 'DIAG-CLOSURE-ENV'],
    ],
    ['Active invocation versus lexical home', 'A call pushes a context with its own bindings and this value.', 'A function’s lexical environment points outward from where it was written.', 'Keep the two maps separate when debugging scope and stack traces.'],
    ['Trace main → loadProfile → formatName', 'Mark each frame’s local parameters and return destination.', 'Throw from the innermost function and read the stack from top to bottom.', 'Return a closure and identify which environment it still references.'],
    ['DIAG-EXEC-CONTEXT', 'DIAG-CLOSURE-ENV'],
    'LAB-EXEC-CTX',
  ),

  'LES-04-02': makeExperience(
    'The Variable That Would Not Sit Still',
    'Three timers all print the same value. The closures did not freeze a number; they kept looking at a binding that later changed.',
    'investigation',
    [
      ['Clue 1 · one var', 'One binding, three callbacks', 'A var loop creates one function-scoped i. The loop finishes and mutates i to 3 before the timers run, so every callback reads that same final value.', 'Closures capture variable bindings, not necessarily the values visible at creation time.', 'A snapshot intuition predicts 0, 1, 2; the shared var binding produces 3, 3, 3.', 'vault', 'DIAG-CLOSURE-ENV'],
      ['Clue 2 · a fresh iteration', 'let gives each iteration a new binding', 'Using let in the loop creates a fresh binding for each iteration. Each timer closes over a different i, so the callbacks can print 0, 1, 2.', 'Per-iteration bindings are an intentional language mechanism, not a timer optimization.', 'If you need a snapshot from a mutable binding, copy the value explicitly.', 'pip', 'DIAG-TDZ-WINDOW'],
      ['Clue 3 · the invisible keep-alive', 'A live closure can retain more than the number', 'An inner function can keep an outer environment alive after the outer call returns. Engines may optimize unused bindings, but application code should not depend on a particular engine’s retention heuristics.', 'Captured bindings can keep their values reachable; unrelated large locals should be scoped or cleared deliberately.', 'Do not build a memory-leak diagnosis around undocumented V8 context-retention behavior.', 'heap', 'DIAG-MEM-LEAKS'],
    ],
    ['Live binding versus value snapshot', 'A closure reads the current value of a captured binding when it runs.', 'A snapshot requires copying the value or using a fresh per-iteration binding.', 'Inspect the binding, not just the syntax, before predicting asynchronous output.'],
    ['Predict the three timer outputs', 'Compare var and let in the same loop.', 'Change one captured value after creating a closure and observe the later read.', 'Inspect what a returned closure keeps alive after its outer call returns.'],
    ['DIAG-CLOSURE-ENV', 'DIAG-TDZ-WINDOW'],
    'LAB-CLOSURE-LOOP',
  ),

  'LES-04-03': makeExperience(
    'The Method Without Its Owner',
    'A method works on counter.increment(), then fails when the same function is handed to a button. Follow the receiver at the call site.',
    'comparison',
    [
      ['Rule 1 · the dot', 'A method call supplies a receiver', 'counter.increment() calls the function with counter as this. The function body can read counter.count through that receiver.', 'Regular functions determine this from how they are called, not from where they were defined.', 'Extracting the function and invoking it as a plain call loses that receiver.', 'stack', 'DIAG-THIS-RULES'],
      ['Rule 2 · the arrow', 'An arrow keeps a lexical this', 'An arrow does not create its own this. It uses the this from the surrounding lexical scope, which is useful for callbacks but surprising for object methods.', 'Arrow functions also cannot be used as constructors with new.', 'Do not replace every method with an arrow just to make callback syntax shorter.', 'pip', 'DIAG-THIS-RULES'],
      ['Rule 3 · explicit control', 'call, apply, and bind choose deliberately', 'call and apply invoke immediately with a chosen receiver and argument list; bind returns a new function with a fixed receiver and preset arguments.', 'A bound function’s receiver cannot be replaced by a later call or apply.', 'Passing a method reference is not the same as binding it.', 'courier', 'DIAG-THIS-RULES'],
    ],
    ['Implicit receiver versus explicit receiver', 'A method call or event system may supply this implicitly.', 'call, apply, bind, or an arrow make the receiver choice explicit or lexical.', 'Name the receiver before debugging a method that appears to lose this.'],
    ['Detach counter.increment and invoke it', 'Predict this in strict mode.', 'Bind the method and compare it with an arrow callback.', 'Inspect what this an event listener supplies to a regular handler.'],
    ['DIAG-THIS-RULES'],
    'LAB-FN-CALL',
  ),

  'LES-04-04': makeExperience(
    'The Curly-Brace Door That var Ignores',
    'A status changes outside an if block even though the declaration appears inside it. The braces are a boundary for some declarations, not all.',
    'gallery',
    [
      ['Exhibit A · var', 'Function scope crosses the braces', 'var status inside if belongs to the nearest enclosing function or module-like outer scope. The block does not create a private var binding, so the outer status can change.', 'let, const, and class respect block scope; var does not.', 'A block can look private on the page while var still leaks its binding.', 'vault', 'DIAG-TDZ-WINDOW'],
      ['Exhibit B · lookup', 'Shadowing is a new address', 'An inner let with the same name hides an outer binding for lookups inside that block. It does not overwrite the outer value, and reading the inner binding before initialization can hit the TDZ.', 'Name lookup walks from the current lexical environment outward.', 'A same-named outer variable does not make an uninitialized inner let safe to read.', 'arbor', 'DIAG-CLOSURE-ENV'],
      ['Exhibit C · loop', 'let can create a fresh address each time', 'A for (let i = 0; ...) loop has a per-iteration binding, which is why closures created in each iteration can retain different values.', 'Block scope and per-iteration loop bindings solve different visibility problems.', 'Using var in the same loop can reintroduce one shared binding.', 'pip', 'DIAG-TDZ-WINDOW'],
    ],
    ['var versus block-scoped declarations', 'var is scoped to the enclosing function or outer scope.', 'let and const are scoped to the current block and have a temporal dead zone.', 'Choose the declaration by the lifetime and visibility you want.'],
    ['Draw the scope of each declaration', 'Trace status before and after the if block.', 'Read an inner let before its initializer and inspect the error.', 'Compare closure output for var and let loop counters.'],
    ['DIAG-TDZ-WINDOW', 'DIAG-CLOSURE-ENV'],
    'LAB-SHADOW',
  ),

  'LES-04-05': makeExperience(
    'The Timer That Forgot the Timer Object',
    'A tick method works until it is passed to setTimeout. The function reference survives; the receiver does not come along automatically.',
    'comic',
    [
      ['Panel 1 · the detached reference', 'timer.tick is only a function', 'Reading timer.tick retrieves the function object. It does not package timer with it, so a later plain invocation has no timer receiver.', 'A property access and a method call are different operations.', 'Expecting the object on the left of the dot to remain attached is a common source of this errors.', 'stack', 'DIAG-THIS-RULES'],
      ['Panel 2 · the bound duplicate', 'bind creates a new callable wrapper', 'timer.tick.bind(timer) returns a bound function that supplies timer whenever it is invoked. The original method is unchanged.', 'Binding is explicit and creates a new function object; it does not mutate the method.', 'A later call or apply cannot replace the receiver already fixed by bind.', 'courier', 'DIAG-THIS-RULES'],
      ['Panel 3 · the arrow alternative', 'An arrow can capture the desired this', 'An arrow created inside a scope with the desired this can preserve that lexical receiver for a callback. It is not a universal replacement for methods.', 'Lexical this and bound this are different mechanisms with different construction rules.', 'Do not use an arrow with new or expect it to have its own arguments object.', 'pip', 'DIAG-THIS-RULES'],
    ],
    ['Passing a reference versus binding it', 'Passing timer.tick transfers only the function value.', 'Binding or wrapping supplies the receiver the callback needs.', 'Make the receiver choice visible at the call site.'],
    ['Detach and invoke tick', 'Try bind(timer) and an arrow wrapper.', 'Compare strict-mode plain calls with method calls.', 'Inspect the function identity before and after bind.'],
    ['DIAG-THIS-RULES'],
    'LAB-FN-CALL',
  ),

  'LES-04-06': makeExperience(
    'The Tiny Handler with a Heavy Backpack',
    'A three-line dashboard handler seems innocent until memory stays high after a large dataset is no longer needed. Inspect what the closure actually captures.',
    'investigation',
    [
      ['Evidence 1 · the live environment', 'A returned handler can keep a scope alive', 'If a handler closes over a large variable, that binding remains reachable while the handler is reachable. The outer function returning does not automatically erase captured state.', 'Closure retention follows reachable references; it is not a timer or a fixed snapshot.', 'A large value captured by a long-lived handler can remain in memory longer than expected.', 'heap', 'DIAG-MEM-LEAKS'],
      ['Evidence 2 · engine optimization', 'Do not rely on a specific retention heuristic', 'Engines can optimize which local bindings a closure needs. That can make a small example look safe, but it is not a portable ownership rule for application code.', 'Write explicit ownership: keep large temporary data out of long-lived closures.', 'A sibling closure or engine detail should not be your only memory-safety strategy.', 'arbor', 'DIAG-CLOSURE-ENV'],
      ['Evidence 3 · the cleanup experiment', 'Shrink the captured world', 'Finish processing, remove references to the large dataset, and keep only the small configuration the handler needs. If a long-lived callback must use it later, pass it explicitly or store it with a clear lifecycle.', 'Private state is useful when its lifetime matches the closure; it is a liability when it outlives the useful work.', 'Nulling a variable can help only when it actually removes the relevant strong reference.', 'pip', 'DIAG-MEM-LEAKS'],
    ],
    ['Useful private state versus accidental retention', 'A closure can deliberately keep small configuration private.', 'A large temporary value captured by a long-lived handler can keep memory alive.', 'Match captured state to the callback’s lifetime and inspect strong references.'],
    ['Build a handler around a large temporary array', 'Inspect retention after the outer function returns.', 'Move the large value out of the captured scope and measure again.', 'Compare explicit parameter passing with hidden closure state.'],
    ['DIAG-MEM-LEAKS', 'DIAG-CLOSURE-ENV'],
    'LAB-GC-REACHABILITY',
  ),
};
