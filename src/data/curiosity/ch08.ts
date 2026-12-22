import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH08_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-08-01': makeExperience(
    'The Zero-Millisecond Timer That Lost',
    'A timer is queued before a promise reaction, yet the promise prints first. The event loop does not treat every queued callback as one equally prioritized line.',
    'timeline',
    [
      ['Turn 1 · the stack clears', 'The current job finishes first', 'A timer callback and a promise reaction are queued while synchronous code is still running. The current call stack must finish before the browser or Node host chooses the next work.', 'A zero delay is a minimum scheduling request, not a guarantee that a timer runs immediately.', 'A long synchronous task can delay both queues and rendering.', 'stack', 'DIAG-EVENT-LOOP'],
      ['Turn 2 · the checkpoint', 'Microtasks drain before the next task', 'After a task, the host performs a microtask checkpoint, draining promise reactions and queueMicrotask callbacks, including microtasks queued during that drain, before taking another task or making a rendering opportunity.', 'The exact task and rendering model is defined by the host platform, especially WHATWG HTML in browsers.', 'A microtask queued forever can prevent rendering and input tasks from getting a turn.', 'looper', 'DIAG-EVENT-LOOP'],
      ['Turn 3 · the frame', 'Rendering is an opportunity, not a guaranteed timer', 'Browsers may render between tasks when the event loop reaches a rendering opportunity. A recursive timer yields to other tasks, while a recursive microtask can starve the loop.', 'Do not use a timer as a precise animation clock or assume a fixed frame rate.', 'Starvation is a scheduling bug, not a reason to add more timers.', 'browsera', 'DIAG-EVENT-LOOP'],
    ],
    ['Tasks versus microtasks', 'A task is a discrete host-scheduled callback such as a timer or event.', 'A microtask checkpoint drains promise jobs and related microtasks before the next task and rendering opportunity.', 'Reason about the host event loop rather than imagining one FIFO queue.'],
    ['Queue a timer and a promise reaction', 'Predict and inspect the output order.', 'Queue a microtask from inside a microtask and observe the checkpoint.', 'Try a bounded recursive timer versus an unbounded microtask loop.'],
    ['DIAG-EVENT-LOOP'],
    'LAB-TIMERS',
  ),

  'LES-08-02': makeExperience(
    'The Dashboard That Waited in a Line',
    'Three independent endpoints are awaited one after another. Starting the requests together changes the shape of the wait, but failure and cancellation need separate decisions.',
    'comparison',
    [
      ['Pattern 1 · waterfall', 'Awaiting each request serializes independent work', 'const a = await getA(); const b = await getB(); does not start getB until getA has fulfilled. If the requests are independent, this creates an unnecessary waterfall.', 'Starting promises before awaiting them allows concurrent work, but every promise still needs a rejection handler.', 'Sequential await is often correct when one result is needed to make the next request.', 'courier', 'DIAG-ASYNC-AWAIT'],
      ['Pattern 2 · all or settled', 'Choose the failure contract', 'Promise.all rejects when one input rejects and does not wait for a complete successful result set. Promise.allSettled waits for every input and reports each fulfillment or rejection.', 'Neither combinator cancels the other requests automatically.', 'A fast failure can leave sibling work running unless abort signals are used.', 'vault', 'DIAG-PROMISE-STATE'],
      ['Pattern 3 · cancellation', 'Abort is a separate signal', 'AbortController can cancel fetch or another API that supports AbortSignal. Promise.try and newer combinators depend on runtime support and should not be assumed everywhere.', 'Concurrency, error aggregation, and cancellation are three different design questions.', 'An aborted request can reject with an AbortError; handle that outcome deliberately.', 'pip', 'DIAG-ASYNC-AWAIT'],
    ],
    ['Starting work versus awaiting it', 'Calling getA() starts the operation and returns a promise.', 'await pauses the enclosing async function until that promise settles.', 'Start independent work together when the failure and cancellation policy allows it.'],
    ['Start three independent requests', 'Compare sequential await with Promise.all.', 'Make one request fail and inspect allSettled results.', 'Abort a fetch and handle the rejection.'],
    ['DIAG-ASYNC-AWAIT', 'DIAG-PROMISE-STATE'],
    'LAB-ASYNC-AWAIT',
  ),

  'LES-08-03': makeExperience(
    'The Microtask That Would Not Let Go',
    'A recursive promise reaction keeps queuing itself. The page cannot paint or respond because the event loop never reaches a rendering opportunity.',
    'investigation',
    [
      ['Evidence 1 · the endless drain', 'New microtasks join the current checkpoint', 'A step that queues another promise reaction can keep the microtask queue nonempty. The browser drains that queue before the next task or rendering opportunity, so clicks and paints are starved.', 'queueMicrotask and promise reactions participate in the same microtask checkpoint model.', 'A bounded loop may finish; the problem is an unbounded or excessively long drain.', 'looper', 'DIAG-EVENT-LOOP'],
      ['Evidence 2 · the yielding alternative', 'A task boundary gives other work a chance', 'setTimeout can yield to the host event loop between turns, allowing input and rendering opportunities. Browsers may clamp nested timer delays, so it is not a precise scheduler.', 'Use tasks for work that should yield, and microtasks for work that should complete before the next task.', 'A timer does not make an infinite loop safe; it only changes when control returns.', 'browsera', 'DIAG-EVENT-LOOP'],
      ['Evidence 3 · the diagnosis', 'Measure the queue, not just the CPU', 'A frozen tab with no paint despite a responsive network is a clue to scheduling. Inspect recursive microtask scheduling and long tasks before optimizing rendering.', 'The language specification calls promise jobs; the HTML platform defines the browser checkpoint and rendering opportunity.', 'Do not “fix” starvation by adding random delays without addressing the loop.', 'vault', 'DIAG-EVENT-LOOP'],
    ],
    ['Microtask drain versus task yielding', 'A microtask checkpoint can include newly queued microtasks.', 'A task boundary can allow input and rendering opportunities.', 'Bound and diagnose recursive scheduling instead of treating timers as a magic fix.'],
    ['Create a recursive microtask with a bound', 'Observe when rendering gets a turn.', 'Compare a recursive timer with the same bounded work.', 'Inspect a starved page in DevTools and identify the scheduling pattern.'],
    ['DIAG-EVENT-LOOP'],
    'LAB-TIMERS',
  ),

  'LES-08-04': makeExperience(
    'The Widget That Took Down the Whole Dashboard',
    'One weather request fails, and Promise.all hides healthy profile and notification results. The combinator determines whether partial success is visible.',
    'comparison',
    [
      ['Option 1 · all', 'One rejection fails the aggregate', 'Promise.all returns a promise that rejects as soon as an input rejects. It is useful when every result is required, but a non-critical widget can take down the whole view.', 'The other promises may continue running even after the aggregate rejects.', 'Failing fast is a policy choice, not automatic cancellation.', 'vault', 'DIAG-PROMISE-STATE'],
      ['Option 2 · allSettled', 'Keep every outcome', 'Promise.allSettled waits for all inputs and returns fulfillment or rejection records. A dashboard can render healthy widgets and show an error for weather.', 'It does not throw for an individual rejection; the caller must inspect each record.', 'It still waits for every input, including slow ones.', 'arbor', 'DIAG-PROMISE-STATE'],
      ['Option 3 · race and any', 'Choose which outcome matters', 'Promise.race settles with the first input to settle, including a rejection. Promise.any waits for the first fulfillment and rejects only when all inputs reject.', 'Neither combinator cancels losing or sibling requests by itself.', 'Pair a timeout or abort policy with the combinator when resources must be released.', 'pip', 'DIAG-PROMISE-STATE'],
    ],
    ['All required versus partial success', 'all is appropriate when every result is required.', 'allSettled preserves partial outcomes for independent widgets.', 'Choose the combinator from the user-facing failure policy, then add cancellation separately.'],
    ['Resolve profile and reject weather', 'Compare all with allSettled output.', 'Test race with a rejection first and any with one fulfillment.', 'Abort sibling fetches after the chosen policy is satisfied.'],
    ['DIAG-PROMISE-STATE'],
    'LAB-PROMISE-COMB',
  ),

  'LES-08-05': makeExperience(
    'The Waterfall in the Profile Page',
    'Three 300 ms calls are written with consecutive awaits. The page waits for all three sequentially unless the requests are started before the first await.',
    'timeline',
    [
      ['Stop 1 · the waterfall', 'await suspends only its async function', 'Each await waits for its own promise before the next statement runs. Independent calls written this way form a waterfall even though the network could serve them concurrently.', 'The async function is suspended; the rest of the program is not necessarily blocked.', 'A long synchronous section before the first await still runs immediately.', 'courier', 'DIAG-ASYNC-AWAIT'],
      ['Stop 2 · the concurrent start', 'Create promises before awaiting them', 'const user = getUser(); const orders = getOrders(); const alerts = getAlerts(); starts all three operations. Awaiting Promise.all afterward lets them travel concurrently.', 'Starting work early is useful only when the results are independent and the failure policy is understood.', 'Promise.all still fails as a whole if one request rejects.', 'arbor', 'DIAG-ASYNC-AWAIT'],
      ['Stop 3 · the abort boundary', 'Signals compose with the lifecycle', 'An AbortController can cancel requests when the page unmounts, a newer request supersedes old work, or a timeout expires. Signals do not make promise combinators cancel automatically.', 'Tie abort ownership to a clear owner and handle AbortError separately from a server failure.', 'A cancelled request may still have server-side effects if the operation is not idempotent.', 'vault', 'DIAG-RETRY-BACKOFF'],
    ],
    ['Waterfall versus concurrent start', 'Sequential awaits wait for each operation in turn.', 'Starting promises first allows independent operations to overlap.', 'Choose concurrency only with explicit failure and cancellation handling.'],
    ['Write three independent calls sequentially', 'Start them together and compare timing.', 'Reject one request and inspect the aggregate.', 'Abort all requests on unmount and handle the outcome.'],
    ['DIAG-ASYNC-AWAIT', 'DIAG-RETRY-BACKOFF'],
    'LAB-ABORT-RACE',
  ),
};
