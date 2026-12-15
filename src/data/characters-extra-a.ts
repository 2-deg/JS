import type { ChapterStoryboard } from '../types/schema';

export const EXTRA_STORYBOARDS_A: ChapterStoryboard[] = [
  {
    chapterId: 'CH01',
    title: 'Strip 1B — Why #fragment Never Leaves the Browser',
    leadCast: 'pip',
    boundaryNote: 'Pip tests what HTTP GET actually puts on the wire when a URL contains ?tab=js#top.',
    panels: [
      { speaker: 'pip', mood: 'curious', speech: 'Does the server scroll me down to #top when I click this link?', caption: 'Pip checks the address bar.' },
      { speaker: 'courier', mood: 'calm', speech: 'Nope! I strip #top before knocking on the server door — only /guide?tab=js rides the wire.', caption: 'Network boundary.' },
      { speaker: 'browsera', mood: 'aha', speech: 'Once HTML arrives, I scroll locally to id="top" myself!', caption: 'Local fragment jump.' },
    ],
  },
  {
    chapterId: 'CH01',
    title: 'Strip 1C — Classic <script> vs defer Parallelism',
    leadCast: 'browsera',
    boundaryNote: 'Why putting defer on scripts rescues slow page loads.',
    panels: [
      { speaker: 'browsera', mood: 'warn', speech: 'Classic <script> in <head>?! Stop everything — I cannot build the DOM until this downloads!', caption: 'Parser blocked.' },
      { speaker: 'pip', mood: 'curious', speech: 'What if we add defer or type="module"?', caption: 'Modern fix.' },
      { speaker: 'vee', mood: 'celebrate', speech: 'Then Courier fetches me in parallel, and I wait politely until HTML parsing finishes!', caption: 'Zero blocking.' },
    ],
  },
  {
    chapterId: 'CH02',
    title: 'Strip 2B — The Return Newline ASI Ambush',
    leadCast: 'pip',
    boundaryNote: 'One innocent newline after return turns an object into undefined.',
    panels: [
      { speaker: 'pip', mood: 'curious', speech: 'I put { ok: true } on the line below return — looks tidy!', caption: 'Formatting habit.' },
      { speaker: 'vee', mood: 'warn', speech: 'Restricted production! I silently drop a semicolon right after return.', caption: 'ASI fires.' },
      { speaker: 'stack', mood: 'aha', speech: 'So the caller receives undefined instead of { ok: true }! Keep the { on the same line.', caption: 'Bug squashed.' },
    ],
  },
  {
    chapterId: 'CH02',
    title: 'Strip 2C — Nullish ?? vs Logical || on Zero',
    leadCast: 'pip',
    boundaryNote: 'When a valid score of 0 gets overwritten by a fallback.',
    panels: [
      { speaker: 'pip', mood: 'busy', speech: 'Player scored 0 points, so I wrote score || 100 as default.', caption: 'Classic trap.' },
      { speaker: 'vee', mood: 'warn', speech: '0 is falsy! Handing back 100 free points!', caption: 'Overwritten zero.' },
      { speaker: 'browsera', mood: 'celebrate', speech: 'Use score ?? 100 so ONLY null and undefined trigger the fallback!', caption: 'Exact intent.' },
    ],
  },
  {
    chapterId: 'CH03',
    title: 'Strip 3B — Arrow Function Lexical `this` Mystery',
    leadCast: 'pip',
    boundaryNote: 'Why an arrow method inside an object prints undefined.',
    panels: [
      { speaker: 'pip', mood: 'curious', speech: 'greet: () => this.name sits RIGHT inside user! Why is it undefined?', caption: 'Method trap.' },
      { speaker: 'vee', mood: 'calm', speech: 'Arrows skip their own `this` completely and grab whatever surrounded the object literal.', caption: 'Lexical capture.' },
      { speaker: 'stack', mood: 'aha', speech: 'Use shorthand greet() {} for object methods, and save arrows for inner callbacks!', caption: 'Clean rule.' },
    ],
  },
  {
    chapterId: 'CH03',
    title: 'Strip 3C — Passing fn vs fn() Into a Listener',
    leadCast: 'pip',
    boundaryNote: 'Why saving fires immediately on page load instead of on click.',
    panels: [
      { speaker: 'pip', mood: 'warn', speech: 'I wrote btn.addEventListener("click", save()) and it saved right at boot!', caption: 'Parentheses bug.' },
      { speaker: 'browsera', mood: 'busy', speech: 'Those () ran save immediately and handed me its return value: undefined!', caption: 'Wrong argument.' },
      { speaker: 'pip', mood: 'celebrate', speech: 'Drop the () — hand over save itself so Browsera calls it on click!', caption: 'Reference passed.' },
    ],
  },
  {
    chapterId: 'CH04',
    title: 'Strip 4B — The Per-Iteration `let` Miracle',
    leadCast: 'pip',
    boundaryNote: 'How `for (let i)` solves the old `[3, 3, 3]` loop closure puzzle.',
    panels: [
      { speaker: 'pip', mood: 'warn', speech: 'With `var i`, all three buttons alert 3!', caption: 'Shared slot.' },
      { speaker: 'heap', mood: 'calm', speech: 'One single `var` drawer ended at 3 before anybody clicked.', caption: 'Single binding.' },
      { speaker: 'vee', mood: 'celebrate', speech: 'Switch to `let i` — I mint a brand-new drawer on every turn of the loop!', caption: '0, 1, 2 saved.' },
    ],
  },
  {
    chapterId: 'CH04',
    title: 'Strip 4C — Detached Method Loses Its Dot',
    leadCast: 'stack',
    boundaryNote: 'Passing `timer.tick` directly to `setTimeout`.',
    panels: [
      { speaker: 'stack', mood: 'warn', speech: 'setTimeout called tick() with NO object left of the dot!', caption: 'Detached call.' },
      { speaker: 'vee', mood: 'calm', speech: 'In strict mode, default `this` drops straight to undefined.', caption: 'Lost receiver.' },
      { speaker: 'pip', mood: 'aha', speech: 'Wrap it as () => timer.tick() or .bind(timer) to keep the receiver glued on!', caption: 'Bound cleanly.' },
    ],
  },
  {
    chapterId: 'CH05',
    title: 'Strip 5B — Surrogate Pair Emoji Split',
    leadCast: 'pip',
    boundaryNote: 'Why `"😀".length` equals 2 and `.slice(0, 1)` breaks it.',
    panels: [
      { speaker: 'pip', mood: 'curious', speech: 'One smiling face — why does JS claim its length is 2?', caption: 'UTF-16 surprise.' },
      { speaker: 'heap', mood: 'calm', speech: 'High Unicode emojis need TWO 16-bit UTF-16 code units side by side.', caption: 'Surrogate pair.' },
      { speaker: 'browsera', mood: 'celebrate', speech: 'Slice visual letters with Intl.Segmenter so you never cut an emoji in half!', caption: 'Grapheme-safe.' },
    ],
  },
  {
    chapterId: 'CH05',
    title: 'Strip 5C — Stateful Regex `/g` Flip-Flop',
    leadCast: 'pip',
    boundaryNote: 'When calling `.test()` twice toggles true → false.',
    panels: [
      { speaker: 'pip', mood: 'warn', speech: 'I tested the exact same string "a1" twice and got true, then FALSE!', caption: 'Flaky validator.' },
      { speaker: 'vee', mood: 'calm', speech: 'Your `/g` flag bumped `lastIndex` to 2 after the first hit.', caption: 'Hidden cursor.' },
      { speaker: 'pip', mood: 'aha', speech: 'Drop `/g` for boolean checks — keep `/g` strictly for `.matchAll()`!', caption: 'Stateless fix.' },
    ],
  },
  {
    chapterId: 'CH06',
    title: 'Strip 6B — Shallow `Object.freeze()` Illusion',
    leadCast: 'vault',
    boundaryNote: 'Locking the front door while leaving the nested safe open.',
    panels: [
      { speaker: 'vault', mood: 'calm', speech: 'Object.freeze(cfg) locks top-level keys only — it is strictly shallow!', caption: 'One level deep.' },
      { speaker: 'pip', mood: 'warn', speech: 'So cfg.api.timeout = 999999 still slipped right through?!', caption: 'Nested mutation.' },
      { speaker: 'arbor', mood: 'aha', speech: 'Walk nested objects with a WeakSet cycle guard to deep-freeze cleanly!', caption: 'True lock.' },
    ],
  },
  {
    chapterId: 'CH06',
    title: 'Strip 6C — Proxy `Reflect` Receiver Check',
    leadCast: 'pip',
    boundaryNote: 'Preserving `this === proxy` inside inherited getters.',
    panels: [
      { speaker: 'pip', mood: 'curious', speech: 'Why not just return `target[prop]` inside my Proxy get trap?', caption: 'Shortcut temptation.' },
      { speaker: 'vee', mood: 'warn', speech: 'That swaps `this` inside getters back to raw target — skipping reactivity tracking!', caption: 'Bypassed trap.' },
      { speaker: 'arbor', mood: 'celebrate', speech: 'Always forward via Reflect.get(target, prop, receiver)!', caption: 'Receiver intact.' },
    ],
  },
  {
    chapterId: 'CH07',
    title: 'Strip 7B — Live ESM Bindings vs Snapshot Copy',
    leadCast: 'vee',
    boundaryNote: 'Why `import { count }` updates automatically after `inc()`.',
    panels: [
      { speaker: 'vee', mood: 'calm', speech: 'Instantiation wires your import straight to counter.js’s live read-only slot.', caption: 'Shared slot.' },
      { speaker: 'pip', mood: 'curious', speech: 'So when inc() changes count to 1, I see 1 immediately?', caption: 'Live read.' },
      { speaker: 'vault', mood: 'warn', speech: 'Yes! Reading stays live — just don’t try `count = 9` from outside (TypeError)!', caption: 'Read-only view.' },
    ],
  },
  {
    chapterId: 'CH07',
    title: 'Strip 7C — Lazy Generator Pull Power',
    leadCast: 'heap',
    boundaryNote: 'Infinite loops made harmless with `yield`.',
    panels: [
      { speaker: 'heap', mood: 'warn', speech: 'Building a 10-million-item ID array will blow my memory warehouse!', caption: 'Eager cost.' },
      { speaker: 'looper', mood: 'aha', speech: 'Switch to `function*` — yield pauses cleanly until the caller asks `.next()`.', caption: 'Lazy pull.' },
      { speaker: 'pip', mood: 'celebrate', speech: 'Zero giant array, constant O(1) memory, and infinite sequences work safely!', caption: 'Clean generator.' },
    ],
  },
  {
    chapterId: 'CH08',
    title: 'Strip 8B — Microtask Queue Starvation Freeze',
    leadCast: 'looper',
    boundaryNote: 'Why infinite `Promise.resolve().then()` freezes every click.',
    panels: [
      { speaker: 'looper', mood: 'warn', speech: 'I MUST empty 100% of microtasks before Browsera can paint a single frame!', caption: 'Drain rule.' },
      { speaker: 'pip', mood: 'busy', speech: 'Oops — my recursive Promise keeps refilling the queue forever!', caption: 'Starved UI.' },
      { speaker: 'browsera', mood: 'celebrate', speech: 'Yield with setTimeout(0) or scheduler.yield() so clicks and frames slip through!', caption: 'Smooth loop.' },
    ],
  },
  {
    chapterId: 'CH08',
    title: 'Strip 8C — Parallel `await` Kills Waterfalls',
    leadCast: 'courier',
    boundaryNote: 'Cutting 900ms down to 300ms with `Promise.all`.',
    panels: [
      { speaker: 'courier', mood: 'busy', speech: 'Awaiting user, then orders, then alerts one-by-one wastes 3 full trips!', caption: 'Waterfall.' },
      { speaker: 'pip', mood: 'aha', speech: 'Start all three Promises first, THEN await Promise.allSettled([...])!', caption: 'Overlapped I/O.' },
      { speaker: 'browsera', mood: 'celebrate', speech: 'All widgets finish together — and one broken widget won’t crash the rest!', caption: 'Fast & resilient.' },
    ],
  },
  {
    chapterId: 'CH09',
    title: 'Strip 9B — `e.target` vs `closest()` Icon Click',
    leadCast: 'pip',
    boundaryNote: 'The sneaky SVG inside a delete button.',
    panels: [
      { speaker: 'pip', mood: 'warn', speech: 'Clicking the trash icon didn’t match button.dataset.del!', caption: 'Missed hit.' },
      { speaker: 'browsera', mood: 'calm', speech: 'You tapped the `<svg>` child inside `<button>`, so e.target was `<svg>`!', caption: 'Nested target.' },
      { speaker: 'vee', mood: 'celebrate', speech: 'Use e.target.closest("[data-del]") to climb straight up to the real button!', caption: 'Bulletproof delegation.' },
    ],
  },
  {
    chapterId: 'CH09',
    title: 'Strip 9C — Native `<dialog>` Beats Div Overlays',
    leadCast: 'pip',
    boundaryNote: 'Top layer, backdrop, Escape, and focus restoration free.',
    panels: [
      { speaker: 'pip', mood: 'busy', speech: 'I wrote 180 lines of z-index hacks and focus-trap code for one modal!', caption: 'DIY pain.' },
      { speaker: 'browsera', mood: 'aha', speech: 'Just call dialog.showModal() — Top Layer, Escape, and inert background are built in!', caption: 'Platform API.' },
      { speaker: 'vault', mood: 'celebrate', speech: 'Less JS, better accessibility, zero z-index wars!', caption: 'Ship less.' },
    ],
  },
];
