import type { LabSimulationVariant } from '../types/schema';

/** Authored, inert alternatives for selected simulations. */
export const LAB_VARIANTS: Record<string, LabSimulationVariant[]> = {
  'LAB-VAR-MEM': [
    {
      id: 'var-const-object-mutation',
      label: 'Const binding, mutable object',
      description: 'Keep the binding fixed while changing the object it refers to. Watch which value actually changes.',
      code: `const cart = { items: 1 };\nconst sameCart = cart;\nsameCart.items = 2;`,
      frames: [
        { label: 'Create the cart', activeLine: 1, speaker: 'heap', explanation: 'The const binding cart refers to object #A with one item.', memory: [{ slot: 'cart', value: '→ #A' }, { slot: '#A', value: '{ items: 1 }', highlight: true }] },
        { label: 'Alias the same object', activeLine: 2, speaker: 'heap', explanation: 'sameCart receives the same reference; no second object is copied.', memory: [{ slot: 'sameCart', value: '→ #A', highlight: true }, { slot: '#A', value: '{ items: 1 }' }] },
        { label: 'Mutate through the alias', activeLine: 3, speaker: 'pip', explanation: 'The bindings still point to #A, but its items value changes. Both names observe the mutation.', memory: [{ slot: 'cart.items', value: '2', highlight: true }, { slot: 'sameCart.items', value: '2' }] },
      ],
    },
  ],
  'LAB-FN-CALL': [
    {
      id: 'fn-explicit-receiver',
      label: 'Choose the receiver explicitly',
      description: 'Call the same method with two different receivers and compare the result.',
      code: `const user = { name: 'Ada', greet() { return this.name; } };\nconsole.log(user.greet());\nconsole.log(user.greet.call({ name: 'Grace' }));`,
      frames: [
        { label: 'Method call', activeLine: 2, speaker: 'vee', explanation: 'The dot call supplies user as the receiver, so this.name reads Ada.', output: ['Ada'] },
        { label: 'Explicit call receiver', activeLine: 3, speaker: 'stack', explanation: 'call supplies a different receiver object; the function body is unchanged.', output: ['Ada', 'Grace'] },
      ],
    },
  ],
  'LAB-CLOSURE-LOOP': [
    {
      id: 'closure-let-per-iteration',
      label: 'Give each iteration its own binding',
      description: 'Use let instead of var and observe three independent closure environments.',
      code: `const fns = [];\nfor (let i = 0; i < 3; i++) {\n  fns.push(() => i);\n}\nfns.map((fn) => fn());`,
      frames: [
        { label: 'First iteration', activeLine: 3, speaker: 'heap', explanation: 'Iteration zero creates a lexical binding i = 0 for its closure.', memory: [{ slot: 'closure 0', value: 'i → 0', highlight: true }] },
        { label: 'Later iterations', activeLine: 3, speaker: 'heap', explanation: 'Each iteration creates a fresh binding rather than sharing one mutable var slot.', memory: [{ slot: 'closure 1', value: 'i → 1' }, { slot: 'closure 2', value: 'i → 2' }] },
        { label: 'Call the closures', activeLine: 5, speaker: 'pip', explanation: 'Each closure reads its own binding, producing [0, 1, 2].', output: ['[0, 1, 2]'] },
      ],
    },
  ],
  'LAB-TIMERS': [
    {
      id: 'timers-microtask-first',
      label: 'Microtask before the timer task',
      description: 'Schedule a promise reaction and a zero-delay timer in the same turn, then compare their order.',
      code: `setTimeout(() => console.log('task'), 0);\nPromise.resolve().then(() => console.log('microtask'));\nconsole.log('sync');`,
      frames: [
        { label: 'Current turn runs', activeLine: 3, speaker: 'stack', explanation: 'The synchronous log runs immediately; both callbacks are waiting.', output: ['sync'] },
        { label: 'Queues are populated', activeLine: 1, speaker: 'looper', explanation: 'The timer callback is a task; the promise reaction is a microtask.', queues: [{ name: 'Microtasks', items: ['log microtask'] }, { name: 'Tasks', items: ['log task'] }] },
        { label: 'Drain microtasks', activeLine: 2, speaker: 'pip', explanation: 'After the current task, the microtask checkpoint runs before the next timer task.', output: ['sync', 'microtask'] },
        { label: 'Run the timer task', activeLine: 1, speaker: 'courier', explanation: 'Only now does the task queue get another turn.', output: ['sync', 'microtask', 'task'] },
      ],
    },
  ],
  'LAB-PROMISE-COMB': [
    {
      id: 'promise-all-settled-partial',
      label: 'Keep partial results',
      description: 'One request fails while the others succeed. Compare waiting for every settlement with fail-fast aggregation.',
      code: `const ok = (value, ms) => new Promise((resolve) => setTimeout(() => resolve(value), ms));\nconst fail = (error, ms) => new Promise((_, reject) => setTimeout(() => reject(error), ms));\nconst requests = [ok('A', 30), fail('E', 10), ok('B', 20)];\nPromise.allSettled(requests).then(console.log);`,
      frames: [
        { label: 'First request rejects', activeLine: 3, speaker: 'courier', explanation: 'The rejection is recorded, but allSettled does not reject the aggregate.', memory: [{ slot: 'E', value: 'rejected', highlight: true }] },
        { label: 'Other requests settle', activeLine: 3, speaker: 'looper', explanation: 'A and B still finish; the aggregate waits for every input.', memory: [{ slot: 'A', value: 'fulfilled' }, { slot: 'B', value: 'fulfilled' }] },
        { label: 'Return every outcome', activeLine: 4, speaker: 'pip', explanation: 'The result contains fulfilled and rejected entries instead of hiding partial information.', output: ['[fulfilled A, rejected E, fulfilled B]'] },
      ],
    },
  ],
  'LAB-DOM-DELEGATION': [
    {
      id: 'delegation-outside-control',
      label: 'A click outside the button',
      description: 'Click row padding rather than the delete button. The containment guard should prevent an unintended deletion.',
      code: `list.addEventListener('click', (event) => {\n  const button = event.target.closest('[data-del]');\n  if (!button || !list.contains(button)) return;\n  removeItem(button.dataset.del);\n});`,
      frames: [
        { label: 'Click the row padding', activeLine: 1, speaker: 'browsera', explanation: 'The target is the row, not the delete button or its icon.', memory: [{ slot: 'event.target', value: '<li>', highlight: true }] },
        { label: 'No matching ancestor', activeLine: 2, speaker: 'vee', explanation: 'closest looks upward but finds no [data-del] ancestor, so button is null.', memory: [{ slot: 'button', value: 'null', highlight: true }] },
        { label: 'Guard stops the action', activeLine: 3, speaker: 'vault', explanation: 'The early return prevents removeItem from running for an unrelated click.', output: ['No item removed'] },
      ],
    },
  ],
  'LAB-IDEMPOTENCY-KEY': [
    {
      id: 'idempotency-new-intent',
      label: 'A new intent needs a new key',
      description: 'The learner changes the cart and starts a separate purchase. Compare that with retrying the same intent.',
      code: `const firstKey = crypto.randomUUID(); // cart A intent\nconst secondKey = crypto.randomUUID(); // edited cart B intent\nfetch('/api/orders', { method: 'POST', headers: { 'Idempotency-Key': firstKey } });\nfetch('/api/orders', { method: 'POST', headers: { 'Idempotency-Key': secondKey } });`,
      frames: [
        { label: 'First purchase intent', activeLine: 1, speaker: 'vault', explanation: 'The first key identifies one user intent and its retries.', memory: [{ slot: 'firstKey', value: 'intent A', highlight: true }] },
        { label: 'Edited cart is a new intent', activeLine: 2, speaker: 'pip', explanation: 'Changing the purchase creates a distinct intent, so it receives a distinct key.', memory: [{ slot: 'secondKey', value: 'intent B', highlight: true }] },
        { label: 'Server sees two intents', activeLine: 4, speaker: 'courier', explanation: 'Different keys allow two legitimate orders; retries within either intent still reuse its key.', output: ['Order A and Order B are distinct'] },
      ],
    },
  ],
  'LAB-CSP-SINK': [
    {
      id: 'csp-create-text-node',
      label: 'Build a text node instead',
      description: 'Use createElement and textContent to construct the same untrusted string without an HTML parsing sink.',
      code: `const input = '<img src=x onerror="steal()">';\nconst paragraph = document.createElement('p');\nparagraph.textContent = input;`,
      frames: [
        { label: 'Create an element', activeLine: 2, speaker: 'browsera', explanation: 'createElement makes an empty paragraph; it does not parse the input string.', memory: [{ slot: 'paragraph', value: '<p></p>' }] },
        { label: 'Assign literal text', activeLine: 3, speaker: 'vault', explanation: 'textContent creates a Text node containing the payload characters, not an img element or event handler.', memory: [{ slot: 'paragraph.firstChild', value: 'Text: <img …>', highlight: true }] },
        { label: 'No executable markup', activeLine: 3, speaker: 'pip', explanation: 'There is no HTML parser and no event handler to execute.', output: ['Safe inert text'] },
      ],
    },
  ],
  'LAB-STATE-MACHINE': [
    {
      id: 'state-retry-after-error',
      label: 'Retry from an explicit error state',
      description: 'A request fails, then the learner retries. Follow the legal transitions rather than toggling unrelated booleans.',
      code: `const transitions = {\n  idle: { FETCH: 'loading' },\n  loading: { REJECT: 'error', RESOLVE: 'success' },\n  error: { RETRY: 'loading' },\n  success: {},\n};\nlet status = 'idle';\nstatus = transitions[status].FETCH;\nstatus = transitions[status].REJECT;\nstatus = transitions[status].RETRY;\nstatus = transitions[status].RESOLVE;`,
      frames: [
        { label: 'Request fails', activeLine: 9, speaker: 'vault', explanation: 'The state becomes error, making the failure visible instead of leaving an ambiguous boolean soup.', memory: [{ slot: 'status', value: 'error', highlight: true }] },
        { label: 'Retry starts', activeLine: 10, speaker: 'courier', explanation: 'RETRY is an explicit transition from error to loading.', memory: [{ slot: 'status', value: 'loading', highlight: true }] },
        { label: 'Retry succeeds', activeLine: 11, speaker: 'pip', explanation: 'RESOLVE moves loading to success; the UI has one unambiguous view for each state.', output: ['success'] },
      ],
    },
  ],
  'LAB-URL-DNS-HTTP': [
    {
      id: 'url-fragment-only-change',
      label: 'Change only the fragment',
      description: 'Move from #top to #details. Compare the local browser state with the HTTP request path.',
      code: `https://example.com/guide?tab=js#top\nhttps://example.com/guide?tab=js#details`,
      frames: [
        { label: 'First local fragment', activeLine: 1, speaker: 'browsera', explanation: 'The browser records #top for local scrolling.', memory: [{ slot: 'fragment', value: '#top', highlight: true }] },
        { label: 'Fragment changes locally', activeLine: 2, speaker: 'pip', explanation: 'Only the fragment changes; the origin, path, and query remain the same.', memory: [{ slot: 'fragment', value: '#details', highlight: true }] },
        { label: 'Same wire request', activeLine: 2, speaker: 'courier', explanation: 'Fragments are not sent in HTTP requests, so both URLs use the same path and query.', memory: [{ slot: 'wire path', value: '/guide?tab=js', highlight: true }] },
      ],
    },
  ],
  'LAB-CI-PIPELINE': [
    {
      id: 'ci-lockfile-mismatch',
      label: 'Stop on a lockfile mismatch',
      description: 'A dependency manifest and lockfile disagree. See why the pipeline should stop before building or deploying.',
      code: `1. npm ci (manifest and lockfile disagree)\n2. tsc --noEmit (not reached)\n3. vite build (not reached)`,
      frames: [
        { label: 'Locked install fails', activeLine: 1, speaker: 'vault', explanation: 'npm ci refuses an out-of-sync manifest/lockfile pair instead of silently resolving a different tree.', memory: [{ slot: 'CI gate', value: 'FAILED', highlight: true }] },
        { label: 'Later checks do not run', activeLine: 2, speaker: 'stack', explanation: 'Typechecking and building are not allowed to hide the reproducibility failure.', output: ['No release artifact'] },
      ],
    },
  ],
};
