import type { ConceptLesson } from '../../types/schema';

export const CH05_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-05-01',
    chapterId: 'CH05',
    order: 1,
    title: 'Strings, UTF-16 Code Units, Unicode Graphemes, Template Literals & Intl',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['ECMA-262', 'W3C'],
    prerequisites: ['LES-02-03'],
    openingProblem: {
      scenario: 'A chat app limits usernames to 5 characters using name.length <= 5. When a user enters "😀😀😀" (3 emojis), name.length returns 6 and rejects it — and name.slice(0, 1) prints a broken half-emoji replacement character!',
      question: 'Why does JavaScript claim a single emoji has length 2 and break it when sliced at index 1?',
      reveal: 'JavaScript strings are sequences of **16-bit UTF-16 code units**, not visual characters (grapheme clusters). Characters above U+FFFF (most emojis) occupy a *surrogate pair* of two 16-bit units — so slicing at index 1 splits the emoji in half!',
    },
    whatItIs: 'Strings are immutable UTF-16 sequences with a rich built-in toolkit: `.trim()`, `.slice(start, end)`, `.includes()`, `.startsWith()`, `.endsWith()`, `.replaceAll()`, `.split()`, `.padStart()`, `.at(-1)` (ES2022), and template literals (`` `Hello ${name}` ``) including **tagged templates** (``tag`Hello` ``). For real human-language sorting, dates, numbers, lists, and visible character segmentation, JavaScript ships the built-in **`Intl`** namespace (`Intl.NumberFormat`, `Intl.DateTimeFormat`, `Intl.Collator`, `Intl.Segmenter`, `Intl.RelativeTimeFormat`).',
    whyItExists: 'Hard-coding `"$" + n.toFixed(2)` or English plural `"items"` breaks instantly for international audiences (`₹1,23,456.00` in `en-IN` vs `123.456,00 €` in `de-DE`). `Intl` applies official CLDR locale rules without shipping megabytes of formatting libraries.',
    internals: '`str.length` counts UTF-16 code units in O(1). `for (const ch of str)` iterates Unicode **code points** (keeping single emojis intact, though multi-code-point ZWJ family emojis like `👨‍👩‍👧‍👦` still split!). Only **`Intl.Segmenter(locale, { granularity: "grapheme" })`** segments true user-perceived visual characters correctly.',
    examples: [
      {
        id: 'EX-L05-01-A',
        label: 'UTF-16 length vs Intl.Segmenter & Locale Currency Formatting',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22 / Modern Browser',
        verification: 'verified_node_v22',
        code: `const msg = 'Hi 😀!';
console.log(msg.length); // 6 UTF-16 code units

const seg = new Intl.Segmenter('en', { granularity: 'grapheme' });
console.log([...seg.segment(msg)].length); // 5 visible characters!

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
console.log(inr.format(123456.5)); // ₹1,23,456.50`,
        expectedOutput: '6 | 5 | ₹1,23,456.50',
        caption: 'Use Intl.Segmenter for visible character counts and Intl.NumberFormat for locale-aware numbers and currencies.',
        annotations: [
          { line: 2, note: 'Emoji 😀 occupies 2 UTF-16 code units (surrogate pair): H, i, space, high, low, ! = 6.' },
          { line: 4, note: 'Intl.Segmenter applies Unicode grapheme cluster rules (handles skin tones & ZWJ sequences too!).' },
          { line: 5, note: 'Counts exactly 5 user-perceived characters.' },
          { line: 7, note: 'Uses Indian lakh/crore grouping rules automatically via en-IN locale.' },
        ],
      },
    ],
    whenToUse: [
      'Use `.slice()`, `.includes()`, `.replaceAll()`, `.at(-1)`, and template literals for everyday string work.',
      'Use `Intl.NumberFormat`, `Intl.DateTimeFormat`, `Intl.Collator`, and `Intl.Segmenter` for any user-visible text.',
    ],
    whenNotToUse: [
      'Never build HTML or SQL strings by interpolating untrusted values into template literals — use DOM `textContent` / parameterized queries (or safe escaping tags).',
    ],
    alternatives: [
      { name: 'Array.from(str)', tradeoffs: 'Splits by Unicode code points (better than `.split("")`), though `Intl.Segmenter` is strictly more accurate for ZWJ emojis and accented combining marks.' },
    ],
    commonMistakes: [
      'Using `.split("")` to reverse strings containing emojis (corrupts surrogate pairs!).',
      'Sorting human names with `.sort()` instead of `new Intl.Collator(locale).compare` (naive UTF-16 puts `"Z"` before `"a"`).',
    ],
    edgeCases: [
      'Canonical equivalence: `"é"` (U+00E9) !== `"e\\u0301"` (e + combining accent) unless normalized via `.normalize("NFC")`.',
      '`.replace(str, fn)` replaces only the *first* match; `.replaceAll()` (ES2021) replaces every literal match.',
    ],
    realWorldUse: 'Username length limits, Twitter/X grapheme counters, multi-currency checkouts, and localized timestamps rely on UTF-16 awareness and `Intl`.',
    crossCutting: {
      security: 'Normalize Unicode before equality/blocklist checks and never concatenate untrusted strings into `innerHTML` or SQL.',
    },
    linkedQuestionIds: ['QB-05-M01', 'QB-05-C01', 'CONCEPT-05-01'],
    revisionSummary: [
      'JS strings are immutable UTF-16 code units; `😀.length === 2`.',
      'Use `Intl.Segmenter` for visible characters, `.normalize("NFC")` for comparisons, and `Intl.*` for formatting.',
      'Use `.replaceAll()` instead of `.replace()` when replacing every literal substring.',
    ],
    sources: ['SRC-ECMA262', 'SRC-MDN', 'SRC-EXPLORING'],
  },
  {
    id: 'LES-05-02',
    chapterId: 'CH05',
    order: 2,
    title: 'Arrays, Mutating vs Non-Mutating Methods (ES2023) & Performance Complexity',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['ECMA-262'],
    prerequisites: ['LES-03-03'],
    openingProblem: {
      scenario: 'A leaderboard executes `[3, 20, 100].sort()` expecting `[3, 20, 100]`. Instead it renders `[100, 20, 3]` and permanently overwrites the original scores array!',
      question: 'Why did the default `.sort()` produce that order AND mutate the input array?',
      reveal: 'Without a comparator callback, `Array.prototype.sort()` converts elements to UTF-16 **strings** and sorts lexicographically — AND mutates the array in place! Use `(a, b) => a - b` for numeric order, and prefer ES2023 `.toSorted()` when preserving the original order.',
    },
    whatItIs: 'Arrays are ordered, zero-indexed collections optimized by engines when kept dense and single-typed. Separate **mutating methods** (`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`) from **non-mutating methods** (`map`, `filter`, `slice`, `concat`, `flat`, `flatMap`, plus ES2023 `.toSorted()`, `.toReversed()`, `.toSpliced()`, `.with(idx, val)`). Searching uses `.includes()` (handles `NaN`!), `.find()`, `.findLast()` (ES2023), `.some()`, `.every()`.',
    whyItExists: 'Picking the right method prevents accidental shared-state mutation and catastrophic `O(n²)` slowdowns (like calling `arr.shift()` in a loop over 100,000 items or `arr.includes()` inside `.filter()`).',
    internals: '`push`/`pop` operate at the end of the backing store in amortized **O(1)**. `shift`/`unshift` must slide every remaining index in memory (**O(n)**). `Array.prototype.sort()` has been guaranteed **stable** since ES2019 (equal items preserve original relative order). Avoid sparse arrays (`[1, , 3]` or `delete arr[1]`) — holes behave inconsistently across `.map()` (skips holes) vs `for...of` (yields `undefined`) and can deoptimize engine array storage.',
    examples: [
      {
        id: 'EX-L05-02-A',
        label: 'Safe Numeric Sort & ES2023 Non-Mutating Transforms',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const scores = [100, 20, 3, 20];
const asc = scores.toSorted((a, b) => a - b); // [3, 20, 20, 100]
const updated = scores.with(1, 25);           // [100, 25, 3, 20]
const lastSmall = scores.findLast((n) => n < 50); // 20 (scans from end)

console.log({ scores, asc, updated, lastSmall });`,
        expectedOutput: '{ scores: [100, 20, 3, 20], asc: [3, 20, 20, 100], updated: [100, 25, 3, 20], lastSmall: 20 }',
        caption: 'Use explicit numeric comparators and ES2023 copying methods (.toSorted, .toReversed, .toSpliced, .with) to prevent silent aliasing bugs.',
        annotations: [
          { line: 2, note: 'Comparator (a, b) => a - b sorts numerically; toSorted clones first so scores stays intact.' },
          { line: 3, note: '.with(1, 25) returns a fresh copy replacing index 1 — supports negative indices too (.with(-1, 9)).' },
          { line: 4, note: '.findLast() avoids reversing an array just to search from the tail.' },
        ],
      },
      {
        id: 'EX-L05-02-B',
        label: 'ES2024 Object.groupBy() Replacing Manual reduce() Boilerplate',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `const items = [
  { name: 'Pen', category: 'stationery' },
  { name: 'Tea', category: 'drink' },
  { name: 'Ink', category: 'stationery' },
];
const grouped = Object.groupBy(items, (item) => item.category);
console.log(grouped.stationery.map((i) => i.name));`,
        expectedOutput: "['Pen', 'Ink']",
        caption: 'Object.groupBy() returns a null-prototype object safe against prototype key collisions (use Map.groupBy() for non-string keys).',
        annotations: [
          { line: 6, note: 'ES2024 standard helper; creates a null-prototype dictionary mapping each key to its array bucket.' },
          { line: 7, note: 'Prints ["Pen", "Ink"] without writing a 6-line mutable reduce accumulator.' },
        ],
      },
    ],
    whenToUse: [
      'Use `Map`/`Set` instead of arrays whenever performing repeated membership checks (`.includes()`) or removals by ID.',
      'Use `.toSorted()`/`.toReversed()`/`.with()` whenever caller data must not mutate.',
    ],
    whenNotToUse: [
      'Never call `.sort()` on numbers without `(a, b) => a - b`.',
      'Never delete array elements with `delete arr[i]` (leaves sparse holes!). Use `.splice()` or `.filter()`.',
    ],
    alternatives: [
      { name: 'Head-index queue / ring buffer', tradeoffs: 'O(1) dequeue instead of O(n) `arr.shift()` for high-throughput queues.' },
    ],
    commonMistakes: [
      'Forgetting `.indexOf(NaN)` returns `-1`, while `.includes(NaN)` returns `true`.',
      'Chaining `.filter().map().slice()` when checking `arr.some(...)` suffices (short-circuits on first match!).',
    ],
    edgeCases: [
      '`.at(-1)` returns the last element cleanly without `arr[arr.length - 1]`.',
      '`structuredClone()` handles nested array cloning; `[...arr]` is shallow only.',
    ],
    realWorldUse: 'Pagination, table sorting, cart updates, and analytics grouping rely on non-mutating array transforms every day.',
    crossCutting: {
      performance: 'Replace `ids.includes(x)` inside loops with `new Set(ids).has(x)` — turns O(n²) into O(n) instantly!',
    },
    linkedQuestionIds: ['MCQ-05-01', 'PREDICT-05-01', 'CODING-05-01', 'QB-05-M02', 'QB-05-C02'],
    revisionSummary: [
      'Always pass `(a, b) => a - b` to numeric `.sort()` / `.toSorted()`.',
      'Prefer ES2023 non-mutating `.toSorted`/`.toReversed`/`.toSpliced`/`.with` and ES2024 `Object.groupBy`/`Map.groupBy`.',
      '`push`/`pop` are O(1); `shift`/`unshift` and repeated `.includes()` are O(n).',
    ],
    sources: ['SRC-ECMA262', 'SRC-MDN', 'SRC-EXPLORING'],
  },
  {
    id: 'LES-05-03',
    chapterId: 'CH05',
    order: 3,
    title: 'Map, Set, WeakMap, WeakSet, ES2025 Set Ops & ES2026 Upsert (getOrInsert)',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['ECMA-262', 'ES2025', 'ES2026'],
    prerequisites: ['LES-05-02'],
    openingProblem: {
      scenario: 'A developer stores user-supplied tags in a plain object `const counts = {}`. Looking up `counts["constructor"]` returns an inherited function instead of a missing count, and `counts["__proto__"]` has special prototype-setter behavior!',
      question: 'Which built-in collection accepts any key type safely, typically tracks .size in average O(1), and has zero inherited prototype keys?',
      reveal: 'Use **`Map`** (and **`Set`** for unique values)! `Map` has zero prototype-key collisions, accepts objects/functions/numbers as keys directly, preserves insertion order, and supports **ES2026 `getOrInsert()` / `getOrInsertComputed()`** (ratified June 2026; check runtime support).',
    },
    whatItIs: '`Map` stores arbitrary key→value pairs (including objects, DOM nodes, functions). `Set` stores unique values using `SameValueZero` equality (so `NaN` equals `NaN` inside a Set!). `WeakMap` and `WeakSet` hold **weak** references to object/non-registered-Symbol keys only — allowing garbage collection automatically once the key object becomes unreachable elsewhere. **ES2025** added native Set algebra (`union`, `intersection`, `difference`, `symmetricDifference`, `isSubsetOf`, `isSupersetOf`, `isDisjointFrom`). **ES2026** (ratified June 30, 2026) added **`Map`/`WeakMap.prototype.getOrInsert(key, defaultVal)`** and **`getOrInsertComputed(key, callback)`**.',
    whyItExists: 'Plain objects were built for fixed-shape records, not dynamic user dictionaries. `Map` avoids prototype-key traps and typically provides average O(1) lookup/insert/delete. `WeakMap` lets libraries attach metadata to DOM nodes or class instances without strongly retaining those keys.',
    internals: '`WeakMap`/`WeakSet` entries are not iterable and have **no `.size` property** because their keys are weakly held and collection timing is nondeterministic; exposing entries would reveal GC timing. Meanwhile, `map.getOrInsertComputed(key, (k) => expensiveBuild(k))` runs the factory callback only when the key is absent, providing the same upsert operation without a separate `has`/`set` sequence.',
    examples: [
      {
        id: 'EX-L05-03-A',
        label: 'Safe Dictionary Counting + ES2025 Set Algebra',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22 / ES2025',
        verification: 'verified_node_v22',
        code: `// Safe against "__proto__" and "constructor" keys!
const counts = new Map();
for (const tag of ['js', 'constructor', 'js']) {
  counts.set(tag, (counts.get(tag) ?? 0) + 1);
}
console.log(counts.get('js'), counts.get('constructor')); // 2 1

// ES2025 Set operations (supported in Node 22; check your browser targets)
const frontend = new Set(['js', 'css', 'html']);
const backend = new Set(['js', 'sql', 'http']);
console.log([...frontend.intersection(backend)]); // ['js']
console.log([...frontend.difference(backend)]);   // ['css', 'html']`,
        expectedOutput: "2 1 | ['js'] | ['css', 'html']",
        caption: 'Use Map for dynamic untrusted keys and native ES2025 Set methods for intersection/union/difference.',
        annotations: [
          { line: 2, note: 'Map does not inherit Object.prototype keys, so "constructor" and "toString" are ordinary keys.' },
          { line: 4, note: '?? 0 handles missing keys safely; Map updates take average O(1) time.' },
          { line: 11, note: 'ES2025 intersection() returns a new Set containing only elements in both sets.' },
          { line: 12, note: 'ES2025 difference() returns elements present in frontend but absent from backend.' },
        ],
      },
      {
        id: 'EX-L05-03-B',
        label: 'ES2026 Upsert: getOrInsertComputed (Check Baseline Before Shipping)',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'ES2026 specification; runtime support varies',
        verification: 'spec_reasoned_browser',
        code: `// ES2026 (ratified June 30, 2026) — feature-detect before using in production
const byTag = new Map();
function addPost(tag, postId) {
  const bucket = byTag.getOrInsertComputed(tag, () => []);
  bucket.push(postId);
}
addPost('async', 'p1');
addPost('async', 'p2');`,
        caption: 'getOrInsertComputed avoids allocating a throwaway [] on every cache hit — verify Node/browser Baseline targets or use has/set fallback for older hosts.',
        annotations: [
          { line: 4, note: 'Checks if tag exists: if yes, returns existing array WITHOUT invoking () => []; if no, inserts & returns it.' },
          { line: 5, note: 'Mutates the guaranteed-present bucket array in one clean step.' },
        ],
      },
    ],
    whenToUse: [
      'Use `Map` for dynamic dictionaries, caches, and non-string keys.',
      'Use `Set` for deduplication and O(1) membership checks.',
      'Use `WeakMap` for associating private metadata with DOM elements or objects you do not own.',
    ],
    whenNotToUse: [
      'Use plain objects when serializing straight to JSON (`JSON.stringify(new Map())` produces `"{}"` — convert via `Object.fromEntries(map)` or `[...map]` first!).',
    ],
    alternatives: [
      { name: 'Object.create(null)', tradeoffs: 'Null-prototype dictionary object: serializes directly with `JSON.stringify()` while staying safe against `__proto__` collisions.' },
    ],
    commonMistakes: [
      'Accessing `map[key]` instead of `map.get(key)` (bracket syntax writes onto the Map object wrapper, bypassing Map entries completely!).',
      'Passing a primitive string/number as a `WeakMap` key (throws `TypeError` — primitives aren’t GC-tracked objects; non-registered Symbols are allowed since ES2023).',
    ],
    edgeCases: [
      '`new Set([NaN, NaN]).size === 1` and `new Map([[ -0, "a" ]]).get(+0) === "a"` (`SameValueZero`).',
      'ES2026 `getOrInsert`/`getOrInsertComputed` require checking target browser/Node version (fallback: `if (!m.has(k)) m.set(k, fn())`).',
    ],
    realWorldUse: 'LRU caches, permission intersections (`userRoles.intersection(required)`), DOM component registries (`WeakMap<Element, Controller>`), and inverted search indexes.',
    crossCutting: {
      security: 'Using `Map` instead of `obj[userInput]` eliminates a major class of prototype-key confusion and `__proto__` bugs.',
      compatibility: 'ES2025 Set methods are available in Node 22, but ES2026 `getOrInsertComputed` is not available in the Node 22 runtime used for this course. Check current MDN/Node release notes and feature-detect or use a has/set fallback before shipping.',
    },
    linkedQuestionIds: ['QB-05-M03', 'QB-05-C03', 'CONCEPT-05-02', 'QB-05-S01'],
    revisionSummary: [
      '`Map` = arbitrary keys, zero prototype collisions, and typically average O(1) operations (use `.get`/`.set`, never `map[k]`).',
      '`WeakMap`/`WeakSet` hold weak object refs and are intentionally unenumerable.',
      'ES2025 added Set ops (`union`/`intersection`/`difference`); ES2026 added `getOrInsert`/`getOrInsertComputed`.',
    ],
    sources: ['SRC-ECMA262', 'SRC-TC39', 'SRC-MDN', 'SRC-CANIUSE'],
  },
  {
    id: 'LES-05-04',
    chapterId: 'CH05',
    order: 4,
    title: 'RegExp, Date vs Temporal (Stage 4 / Expected 2027), Binary Data & JSON ES2026',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['ECMA-262', 'ES2025', 'ES2026', 'Stage 4 (ES2027)'],
    prerequisites: ['LES-05-01'],
    openingProblem: {
      scenario: 'Three real-world bugs hit on one sprint: (1) a `/foo/g` regex alternates `true, false, true` across `.test()` calls, (2) rendering `new Date("2026-03-01")` in a US timezone can show February 28, and (3) `JSON.parse(\'{"id":9007199254740993}\')` rounds the last digit to `...992`!',
      question: 'Which approaches address all three traps, and which runtime-support checks are needed?',
      reveal: '(1) Stateful `/g` advances `regex.lastIndex` — drop `/g` for `.test()` and use **`RegExp.escape()`** (ES2025) where supported to make dynamic text literal. (2) `Date` mutates in place and conflates instants/dates — **`Temporal`** (Stage 4, expected ES2027) provides separate types where supported. (3) **ES2026 `JSON.parse` reviver `context.source`** can recover original primitive digits, while **`JSON.rawJSON()`** preserves validated primitive JSON during serialization; both need runtime checks.',
    },
    whatItIs: 'This lesson unifies four essential built-ins that textbooks often gloss over:\n- **`RegExp`**: Pattern matching using literals `/pattern/flags` (`i` case-insensitive, `g` global, `m` multiline, `u`/`v` Unicode), character classes, quantifiers, groups, and **ES2025 `RegExp.escape(text)`** where supported. Escaping makes text literal; it does not make an untrusted pattern immune to ReDoS.\n- **`Date` vs `Temporal`**: Legacy `Date` is a mutable millisecond epoch wrapper with zero-indexed months (`0 = Jan`!) and implementation-dependent string parsing for some non-ISO inputs. **`Temporal`** (Stage 4 in the current TC39 registry, expected ES2027) introduces immutable `PlainDate`, `PlainTime`, `ZonedDateTime`, `Instant`, and `Duration`.\n- **Binary Buffers**: `ArrayBuffer` holds raw bytes and can be resizable when created with `maxByteLength`; `TypedArray` (`Uint8Array`, `Float32Array`, `Float16Array` ES2025) and `DataView` interpret them. **ES2026** adds `Uint8Array.prototype.toBase64()` / `fromBase64()` / `toHex()` / `fromHex()` where supported.\n- **JSON (ES2026)**: `JSON.parse(str, (key, value, context) => ...)` can expose `context.source` for an unmodified primitive so a reviver can recover its original token. `JSON.rawJSON(text)` separately lets `JSON.stringify` emit validated primitive JSON text; neither API makes every number exact automatically!',
    whyItExists: 'Every real frontend touches regex validation, timestamps/timezones, image/audio/crypto bytes, and JSON APIs. Knowing these exact pitfalls (and ES2025/2026 standard fixes!) saves hours of baffling production debugging.',
    internals: 'A `RegExp` with `/g` or `/y` can mutate `.lastIndex` after each match — reusing the same regex across calls may resume mid-string! With vulnerable quantifiers like `(a+)+$`, crafted input can cause **catastrophic backtracking (ReDoS)** and block the main thread. `ArrayBuffer` holds raw bytes and may be resizable; multiple `TypedArray` views can overlay the same buffer with zero copying.',
    examples: [
      {
        id: 'EX-L05-04-A',
        label: 'Three Classic Bugs & Modern Fixes (RegExp, Date, JSON)',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Node v22 for the Date/JSON example; other newer APIs vary',
        verification: 'verified_node_v22',
        code: `// 1. Stateful /g trap: drop /g for single-match .test() checks!
const re = /trace/i;
console.log(re.test('Trace 2.0'), re.test('Trace 2.0')); // true true

// 2. Date quirk: month is 0-indexed (0 = Jan, 11 = Dec); prefer ISO strings + Intl
const d = new Date('2026-12-15T00:00:00Z');
console.log(new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC' }).format(d));

// 3. ES2026 JSON reviver context.source preserves exact 64-bit integer digits!
const payload = '{"orderId": 9007199254740993}';
const parsed = JSON.parse(payload, (key, value, ctx) =>
  key === 'orderId' && ctx?.source ? BigInt(ctx.source) : value
);
console.log(parsed.orderId); // 9007199254740993n (zero rounding!)

// 4. JSON.rawJSON preserves validated primitive JSON during serialization!
console.log(JSON.stringify({ orderId: JSON.rawJSON('9007199254740993') }));`,
        expectedOutput: 'true true | 15/12/2026 | 9007199254740993n | {"orderId":9007199254740993}',
        caption: 'Avoid /g on .test(), pin Date formatting explicitly, and use context.source for parsing or rawJSON for serialization. Node 22 verifies this example; RegExp.escape, Temporal, and other ES2026 APIs still need separate support checks.',
        annotations: [
          { line: 2, note: 'No g flag means this regex does not update lastIndex between these test calls.' },
          { line: 7, note: 'The explicit UTC timeZone makes the displayed date independent of the viewer’s local timezone.' },
          { line: 12, note: 'The ES2026 reviver’s third argument supplies the original JSON token for an unmodified primitive.' },
          { line: 12, note: 'Convert the original digits to BigInt instead of using the already-rounded Number value.' },
          { line: 16, note: 'rawJSON is for serialization; it accepts a validated JSON primitive, not an arbitrary object or array.' },
        ],
      },
    ],
    whenToUse: [
      'Use `RegExp` for compact pattern checks (always drop `/g` on `.test()`, escape literal user strings with `RegExp.escape()` where supported).',
      'Use `Intl.DateTimeFormat` with explicit `timeZone` on `Date` today; adopt `Temporal` as Baseline support matures (expected ES2027).',
      'Use `Uint8Array` + `TextEncoder`/`TextDecoder` for binary protocols, hashing, and Web Crypto.',
    ],
    whenNotToUse: [
      'Never parse nested HTML or full URLs with regex — use DOMParser / `new URL()`.',
      'Never run untrusted user-supplied regexes (ReDoS risk freezes the Main Thread).',
    ],
    alternatives: [
      { name: 'String methods (.includes, .startsWith, .endsWith)', tradeoffs: 'Zero backtracking risk and faster/clearer for literal substring checks.' },
    ],
    commonMistakes: [
      'Passing `new Date(2026, 12, 15)` expecting December (month 12 rolls over to **January 2027**!).',
      'Sharing one `const emailRe = /.../g` across React renders or loops.',
      'Assuming `JSON.stringify` preserves `undefined` values, functions, `Date` objects (turns into strings), or `BigInt` (throws!).',
    ],
    edgeCases: [
      '`RegExp.escape()` (ES2025) escapes regex syntax and other significant characters; use it instead of hand-written escaping where supported.',
      '`ArrayBuffer` cannot resize unless created with `{ maxByteLength }`; `Float16Array` (ES2025) halves memory for ML/WebGPU.',
    ],
    realWorldUse: 'Web Crypto hashes, WebSocket binary frames, payment timestamps across time zones, and preserving 64-bit SQL IDs in JSON APIs.',
    crossCutting: {
      security: 'Guard against ReDoS by avoiding nested quantifiers `(a+)+` and enforcing input max lengths.',
      compatibility: '`Temporal` is Stage 4 (expected ES2027, shipping progressively); `JSON.parse` `context.source`, `JSON.rawJSON`, and `Uint8Array` Base64/Hex are ES2026 (June 2026). Standardization does not imply support in every runtime.',
    },
    linkedQuestionIds: ['QB-05-M04', 'QB-05-D01', 'CONCEPT-05-03'],
    revisionSummary: [
      'Drop `/g` on `.test()`; use `RegExp.escape()` (ES2025) for literal user input; guard against ReDoS.',
      '`Date` is mutable & 0-month-indexed; `Temporal` (Stage 4 / exp. ES2027) fixes calendar/TZ semantics.',
      'ES2026 adds `JSON.parse` `context.source`/`JSON.rawJSON` and `Uint8Array` Base64/Hex helpers.',
    ],
    sources: ['SRC-ECMA262', 'SRC-TC39', 'SRC-MDN', 'SRC-CANIUSE'],
  },
];
