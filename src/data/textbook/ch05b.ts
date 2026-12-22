import type { ConceptLesson } from '../../types/schema';

export const CH05B_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-05-05',
    chapterId: 'CH05',
    order: 5,
    title: 'Sparse Arrays, TypedArrays & Binary Buffer Views',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-05-02'],
    openingProblem: {
      scenario: 'A learner creates `const slots = new Array(3); slots.map(() => "x");` expecting `["x", "x", "x"]` — and instead gets `[ <3 empty items> ]`.',
      question: 'Why did `.map()` refuse to run the callback even once when `slots.length` is 3?',
      reveal: '`new Array(3)` allocates a **sparse array** with length `3` and **zero** actual index properties (`0`, `1`, `2` do not exist!). Array callbacks (`map`, `filter`, `forEach`) skip empty holes completely.',
    },
    whatItIs: 'Regular JavaScript arrays are dynamic, heterogeneous hash/element objects capable of **holes** (missing integer keys). **TypedArrays** (`Uint8Array`, `Int32Array`, `Float64Array`) are fixed-length, dense, homogeneous binary views sitting over raw `ArrayBuffer` byte memory — zero holes, zero object wrappers, guaranteed byte width.',
    whyItExists: 'Parsing video chunks, network streams, Canvas pixels, audio buffers, and high-frequency telemetry ring buffers (ST-18) demands predictable binary layouts and flat O(1) memory without garbage-collection churn.',
    internals: 'An `ArrayBuffer(16)` is 16 raw untyped bytes. Multiple views (`new Uint8Array(buf)` vs `new Float64Array(buf)`) can inspect the exact same bytes simultaneously. Multi-byte reads depend on host CPU endianness unless you use `DataView` (explicit big/little-endian).',
    examples: [
      {
        id: 'EX-L05-05-A',
        label: 'Sparse Hole Trap vs Array.from Safe Fill',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const sparse = [1, , 3]; // hole at index 1!
console.log(sparse.map((x) => x * 10)); // skips index 1!
console.log(Array.from({ length: 3 }, (_, i) => i + 1)); // dense [1, 2, 3]`,
        expectedOutput: '[ 10, <1 empty item>, 30 ]\n[ 1, 2, 3 ]',
        caption: 'Always initialize fixed-size arrays with `Array.from({ length: n }, fn)` or `.fill(val)` (primitives only!) instead of `new Array(n).map(...)`.',
        annotations: [
          { line: 1, note: 'Missing slot between commas creates a hole: `1 in sparse` is `false`!' },
          { line: 3, note: '`Array.from` treats empty slots as `undefined`, creating a clean dense array.' },
        ],
      },
      {
        id: 'EX-L05-05-B',
        label: 'Zero-Copy Shared ArrayBuffer Views',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const bytes = new Uint8Array([0x01, 0x00, 0x02, 0x00]);
const u16 = new Uint16Array(bytes.buffer);
console.log(bytes.byteLength, u16.length, u16[0]);`,
        expectedOutput: '4 2 1',
        caption: 'On little-endian CPUs, bytes `[0x01, 0x00]` reinterpret as 16-bit integer `1` with zero copying!',
        annotations: [
          { line: 2, note: 'Uses the exact underlying `bytes.buffer` memory directly.' },
          { line: 3, note: 'Use `DataView` when reading cross-machine binary formats (PNG/WAV/network packets) needing explicit endianness!' },
        ],
      },
    ],
    whenToUse: ['Regular dense arrays for UI data; `TypedArray` + `DataView` for streams, Canvas, WebAudio, Crypto, and fixed ring buffers.'],
    whenNotToUse: ['Never use `new Array(n).fill({})` for objects — every slot shares the **exact same object reference**! Use `Array.from({ length: n }, () => ({}))` instead.'],
    alternatives: [{ name: 'DataView', tradeoffs: 'Slightly slower than TypedArray indexing but explicitly specifies big-endian vs little-endian byte order.' }],
    commonMistakes: ['Writing `delete arr[i]` (leaves a sparse hole keeping `arr.length` unchanged!) instead of `arr.splice(i, 1)` or `arr.toSpliced(i, 1)`.'],
    edgeCases: ['`Uint8Array` wraps silently modulo 256 (`256 → 0`); use `Uint8ClampedArray` (Canvas pixels!) to clamp `[0, 255]`.'],
    realWorldUse: 'Real-time metrics ring buffer in ST-18 (`Float64Array`), video MSE segments in ST-01, and streaming UTF-8 decoders in ST-17.',
    revisionSummary: ['Holes break `.map`/`.filter`; prefer `Array.from({ length }, mapFn)`.', 'Never `.fill({})` objects (shared alias bug!).', 'Use `Uint8Array`/`Float64Array` for raw bytes and constant-memory telemetry.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-MDN'],
  },
  {
    id: 'LES-05-06',
    chapterId: 'CH05',
    order: 6,
    title: 'Regular Expressions: Flags, `lastIndex`, Lookarounds & ReDoS Safety',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-05-01'],
    openingProblem: {
      scenario: 'A form validator writes `const HAS_DIGIT = /\\d/g;`. Calling `HAS_DIGIT.test("abc1")` returns `true`, then calling it a second time on the exact same string `"abc1"` returns `false`!',
      question: 'Why does a seemingly pure regex test return alternating true/false answers on identical input?',
      reveal: 'Adding the global `/g` flag makes `RegExp` **stateful**: every `.test()` updates `re.lastIndex`! Calling `.test()` again resumes past the previous match instead of starting at index 0.',
    },
    whatItIs: 'Regular Expressions define compact pattern-matching automata for text search, tokenization, and lightweight validation. Key flags: **`i`** (case-insensitive), **`g`** (global match all), **`m`** (multiline `^/$`), **`s`** (dot matches newline), **`u`** (full Unicode code points + `\\p{Letter}`!), **`v`** (ES2024 Unicode Sets).',
    whyItExists: 'Matching structured patterns like `#hashtags`, ISO dates, or token boundaries takes 1 readable regex line instead of dozens of fragile `indexOf` slices.',
    internals: 'JavaScript’s backtracking NFA regex engine can suffer **exponential backtracking (ReDoS)** on nested quantifiers like `(a+)+$` when given adversarial input like `"aaaaaaaaaaaaaaaaaaaa!"` — freezing the entire Main Thread or Node event loop!',
    examples: [
      {
        id: 'EX-L05-06-A',
        label: 'Named Capture Groups + Unicode Property Escapes',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const DATE_RE = /^(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})$/;
const match = DATE_RE.exec('2026-12-15');
console.log(match?.groups);
const WORD_RE = /[\\p{Letter}\\p{Mark}]+/u;
console.log(WORD_RE.exec('नमस्ते 123')?.[0]);`,
        expectedOutput: "[Object: null prototype] { year: '2026', month: '12', day: '15' }\nनमस्ते",
        caption: 'Named groups replace brittle `match[1]/match[2]` indices, while `/u` + `[\\p{Letter}\\p{Mark}]` preserves Indic combining marks cleanly!',
        annotations: [
          { line: 1, note: 'Anchored `^...$` validates the entire string, not just a substring inside garbage!' },
          { line: 4, note: 'Include `\\p{Mark}` with `\\p{Letter}` so Devanagari matras/virama (`्`, `े`) stay attached — `\\p{Letter}+` alone truncates "नमस्ते" to "नमस"!' },
        ],
      },
      {
        id: 'EX-L05-06-B',
        label: 'Never Reuse /g With .test()',
        role: 'failure',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const bad = /\\d/g;
console.log(bad.test('a1'), bad.test('a1'));
const good = /\\d/;
console.log(good.test('a1'), good.test('a1'));`,
        expectedOutput: 'true false\ntrue true',
        caption: 'Drop `/g` whenever checking boolean match presence; use `str.matchAll(re)` when iterating all matches safely.',
        annotations: [
          { line: 2, note: 'First call sets `bad.lastIndex = 2`; second call fails and resets `lastIndex = 0`!' },
          { line: 4, note: 'Stateless regex returns consistent `true` every time.' },
        ],
      },
    ],
    whenToUse: ['Simple structured tokenization, format hints, anchors with bounded quantifiers, `str.matchAll()`.'],
    whenNotToUse: ['Parsing full nested HTML, JSON, Markdown, or SQL — use a real parser/DOM sanitizer! Never run untrusted regexes or nested `(a+)+` patterns on unbounded input.'],
    alternatives: [{ name: 'String methods (`startsWith`, `includes`, `URL` constructor)', tradeoffs: 'Far faster, clearer, and 100% immune to ReDoS.' }],
    commonMistakes: ['Forgetting to escape literal dots `\\.` (`example.com` matches `exampleXcom`!).', 'Forgetting `^`/`$` anchors on validation regexes.', 'Never try parsing `<script>` tags with regex for XSS security!'],
    edgeCases: ['`matchAll()` requires the `/g` flag and throws `TypeError` without it (returning a fresh iterator without mutating `lastIndex`!).'],
    realWorldUse: 'Safe hashtag splitting in ST-11, strict token regex in ST-13 (`/^tok_[a-zA-Z0-9_]{8,64}$/`), and query lexing in ST-06.',
    revisionSummary: ['Avoid `/g` with `.test()`; use stateless regex or `.matchAll()`.', 'Always pass `/u` for international Unicode scripts (`\\p{Letter}`).', 'Guard against ReDoS by avoiding nested quantifiers `(x+)+` and capping input length.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-OWASP-DOMXSS', 'SRC-MDN'],
  },
  {
    id: 'LES-05-07',
    chapterId: 'CH05',
    order: 7,
    title: 'Dates, Timezones, `Intl` Formatting & Temporal Overview',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262', 'Stage 4 (ES2027)'],
    prerequisites: ['LES-05-01'],
    openingProblem: {
      scenario: 'A booking app stores `"2026-12-15"` and parses `new Date("2026-12-15")`. Learners in New York see **December 14** because UTC midnight shifts backward five hours in local time!',
      question: 'Why did JavaScript turn a calendar date with no time into yesterday evening?',
      reveal: 'Per ECMA-262, date-only ISO strings (`YYYY-MM-DD`) parse as **UTC midnight**, whereas date-time strings without `Z` (`YYYY-MM-DDTHH:mm`) parse as **local time** — and `Date` has no concept of a timezone-free calendar date!',
    },
    whatItIs: 'Legacy `Date` wraps a single integer: milliseconds since Unix Epoch (`1970-01-01T00:00:00Z`). The built-in **`Intl`** namespace (`Intl.DateTimeFormat`, `Intl.NumberFormat`, `Intl.RelativeTimeFormat`, `Intl.Collator`) handles locale-correct formatting natively with zero heavy libraries. TC39’s **Temporal** API (Stage 4 in the current registry, expected in ES2027) introduces immutable `PlainDate`, `ZonedDateTime`, and `Instant` types addressing `Date`’s design flaws; native support still varies by runtime.',
    whyItExists: 'Hardcoding `"DD/MM/YYYY"` or hand-rolling currency commas breaks global users across locales, DST jumps, and calendars.',
    internals: 'Always transport timestamps over APIs as UTC ISO-8601 (`2026-12-15T07:45:00Z`) or epoch milliseconds (`Date.now()`). Format strictly at the UI display edge using `Intl.*` with an explicit `timeZone` option when determinism across regions matters.',
    examples: [
      {
        id: 'EX-L05-07-A',
        label: 'Locale-Accurate Currency & Date Formatting With Intl',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
const dateFmt = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
const rel = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
console.log(inr.format(123456.5), dateFmt.format(new Date('2026-12-15T00:00:00Z')), rel.format(-2, 'day'));`,
        expectedOutput: '₹1,23,456.50 15 Dec 2026 2 days ago',
        caption: 'Notice Indian numbering (`1,23,456.50`), UTC-pinned calendar day, and localized relative phrasing — zero npm dependencies!',
        annotations: [
          { line: 1, note: 'Handles lakhs/crores grouping automatically for `en-IN`.' },
          { line: 2, note: 'Explicit `timeZone: "UTC"` stops Dec 15 turning into Dec 14 in western zones.' },
          { line: 3, note: '`numeric: "auto"` turns `-1` into `"yesterday"` automatically.' },
        ],
      },
      {
        id: 'EX-L05-07-B',
        label: 'Legacy Date Gotchas (0-Indexed Months & Mutation)',
        role: 'failure',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const d = new Date(Date.UTC(2026, 11, 15)); // 11 = DECEMBER (0-indexed!)
const same = d.setUTCDate(16); // mutates d in place & returns epoch ms!
console.log(d.getUTCMonth(), d.getUTCDate(), typeof same);`,
        expectedOutput: '11 16 number',
        caption: 'Avoid mutating a shared `Date` instance; clone it with `new Date(d.getTime())` when the previous value must be preserved.',
        annotations: [
          { line: 1, note: 'January is `0` and December is `11` — classic legacy Java copy-over quirk.' },
          { line: 2, note: '`.setUTCDate()` mutates `d` silently and returns a number, not a Date.' },
        ],
      },
    ],
    whenToUse: ['Epoch ms / UTC ISO strings for storage & math; `Intl.*` for all user-facing display.'],
    whenNotToUse: ['Do not assume `Temporal` works natively everywhere without checking target browser/runtime compatibility first (always verify support!).'],
    alternatives: [{ name: 'Lightweight immutable date helper / Temporal polyfill', tradeoffs: 'Helpful only when heavy calendar arithmetic (recurring DST rules) exceeds `Date`.' }],
    commonMistakes: ['Computing duration by decrementing a counter in `setInterval` instead of subtracting target timestamp minus `Date.now()`.', 'Assuming `1 day === 86_400_000 ms` across Daylight Saving Time transitions (some days are 23h or 25h!).'],
    edgeCases: ['Invalid `Date` objects report `NaN` from `getTime()`; validate before formatting or arithmetic.'],
    realWorldUse: 'Indian currency checkout totals (ST-03/ST-12), drift-free flash-sale countdowns (ST-12), and live ETA timestamps (ST-14).',
    revisionSummary: ['Store/send UTC instants; format at the UI edge with `Intl`.', 'Months are 0-indexed in `Date` (`0` = Jan, `11` = Dec) and setters mutate in place.', 'Check `timeZone: "UTC"` when rendering calendar-only dates.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-TC39', 'SRC-MDN'],
  },
  {
    id: 'LES-05-08',
    chapterId: 'CH05',
    order: 8,
    title: 'Choosing `Map`, `Set`, `WeakMap` & `WeakSet` in Practice',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262', 'ES2025'],
    prerequisites: ['LES-05-03'],
    openingProblem: {
      scenario: 'A code reviewer notices a developer storing arbitrary user-entered search terms as keys on a plain `{}` object cache (`cache[term] = results`). Entering `"toString"` or `"constructor"` crashes the cache check!',
      question: 'Why did checking `if (cache[term])` return a function for the word `"constructor"`?',
      reveal: 'Plain objects inherit `Object.prototype` properties! `"constructor"` and `"toString"` already exist on every `{}` unless you use `Map` (cleanest!), `Object.hasOwn()`, or `Object.create(null)`.',
    },
    whatItIs: '**`Map`** stores ordered key→value pairs with *any* key type (objects, numbers, strings), zero prototype collisions, and O(1) `.size`. **`Set`** stores unique values preserving insertion order with ES2025 math methods (`union`, `intersection`, `difference`). **`WeakMap` / `WeakSet`** hold *weak* references to object (or non-registered Symbol) keys so metadata automatically disappears with Garbage Collection when the key object becomes unreachable!',
    whyItExists: 'Plain objects conflate fixed record schemas (`{ name, age }`) with dynamic dictionaries (`userId → session`), inviting prototype bugs and sluggish `Object.keys().length` counts.',
    internals: '`Map` uses SameValueZero equality (`NaN` matches `NaN`, `+0` matches `-0`). `WeakMap` entries are deliberately non-iterable (`size` doesn’t exist!) because revealing when GC collected a key would expose non-deterministic engine memory internals.',
    examples: [
      {
        id: 'EX-L05-08-A',
        label: 'O(1) Bounded LRU Cache Built With Map Insertion Order',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function createLru(limit) {
  const map = new Map();
  return {
    set(k, v) {
      map.delete(k); // move key to newest tail
      map.set(k, v);
      if (map.size > limit) map.delete(map.keys().next().value);
    },
    get(k) {
      if (!map.has(k)) return undefined;
      const v = map.get(k);
      map.delete(k);
      map.set(k, v);
      return v;
    },
  };
}
const lru = createLru(2);
lru.set('a', 1); lru.set('b', 2); lru.get('a'); lru.set('c', 3);
console.log(lru.get('b'), lru.get('a'), lru.get('c'));`,
        expectedOutput: 'undefined 1 3',
        caption: '`Map` guarantees insertion order in ECMA-262, letting you build an exact O(1) LRU cache in 12 lines!',
        annotations: [
          { line: 5, note: 'Deleting before re-inserting pushes `k` to the most-recently-used tail.' },
          { line: 7, note: '`map.keys().next().value` reads the oldest least-recently-used head key in O(1)!' },
        ],
      },
      {
        id: 'EX-L05-08-B',
        label: 'Leak-Free DOM Element Metadata via WeakMap',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const clicksByCard = new WeakMap();
let card = { id: 'c1' };
clicksByCard.set(card, 3);
console.log(clicksByCard.get(card));
card = null; // metadata entry can now be garbage collected automatically!`,
        expectedOutput: '3',
        caption: 'Attaching per-element metadata in a `WeakMap` avoids strongly retaining each key; once no strong references remain, the entry becomes eligible for garbage collection (timing is not guaranteed).',
        annotations: [
          { line: 1, note: 'Keys must be objects (or non-registered symbols); primitives throw TypeError.' },
          { line: 5, note: 'Once `card` loses all strong refs, the entry becomes eligible for GC automatically.' },
        ],
      },
    ],
    whenToUse: ['`Map` for dynamic caches/lookups; `Set` for dedup/membership; `WeakMap` for per-object private/DOM metadata; `{}` for JSON payloads and static record shapes.'],
    whenNotToUse: ['`Map`/`Set` do not serialize straight via `JSON.stringify` (`{}` is produced!) — convert via `Object.fromEntries(map)` or `[...set]`.'],
    alternatives: [{ name: 'Object.create(null)', tradeoffs: 'Prototype-free plain dictionary compatible with JSON, though lacking `.size` and non-string keys.' }],
    commonMistakes: ['Passing a string key into `WeakMap.set("id", 1)` throws `TypeError`.', 'Expecting `JSON.stringify(new Map([["a", 1]]))` to keep entries (returns `"{}"`!).'],
    edgeCases: ['`new Set([NaN, NaN]).size === 1` thanks to SameValueZero equality.'],
    realWorldUse: 'Autocomplete LRU cache (ST-02), feed dedup `seenIds` Set (ST-11), SKU matrix Map (ST-12), and cooldown tracking Map (ST-18).',
    revisionSummary: ['`Map`/`Set` beat plain objects for dynamic keys, prototype safety, and O(1) `.size`.', '`WeakMap` prevents memory leaks on per-DOM-node metadata.', 'Convert `Map`/`Set` explicitly before `JSON.stringify`.'],
    linkedQuestionIds: [],
    sources: ['SRC-ECMA262', 'SRC-MDN'],
  },
];
