export interface AlternativeEntry {
  alternativeSolution: string;
  alternativeComparison: string;
}

/**
 * Verified bibliography references for all 61 legacy base questions
 * (questions-part1.ts, questions-part2.ts, questions-part3.ts).
 * Every ID is checked against src/data/sources.ts by scripts/validate-content.mjs.
 */
export const LEGACY_REFERENCES: Record<string, string[]> = {
  // CH01
  'MCQ-01-01': ['SRC-WHATWG-SCRIPTING', 'SRC-MDN'],
  'MCQ-01-02': ['SRC-ECMA262', 'SRC-WHATWG-SCRIPTING', 'SRC-MDN'],
  'PREDICT-01-01': ['SRC-WHATWG-SCRIPTING', 'SRC-MDN'],
  'DEBUG-01-01': ['SRC-WHATWG-HTML', 'SRC-W3C', 'SRC-W3C-KEYBOARD'],
  // CH02
  'MCQ-02-01': ['SRC-ECMA262', 'SRC-JSINFO'],
  'MCQ-02-02': ['SRC-ECMA262', 'SRC-MDN'],
  'PREDICT-02-01': ['SRC-ECMA262', 'SRC-JSINFO'],
  'CODING-02-01': ['SRC-ECMA262', 'SRC-MDN'],
  // CH03
  'MCQ-03-01': ['SRC-ECMA262', 'SRC-YDKJSY'],
  'MCQ-03-02': ['SRC-ECMA262', 'SRC-MDN'],
  'CODING-03-01': ['SRC-ECMA262', 'SRC-ELOQUENT'],
  'CONCEPT-03-01': ['SRC-ECMA262', 'SRC-CANIUSE'],
  // CH04
  'MCQ-04-01': ['SRC-ECMA262', 'SRC-YDKJSY'],
  'MCQ-04-02': ['SRC-ECMA262', 'SRC-YDKJSY'],
  'CODING-04-01': ['SRC-ECMA262', 'SRC-ELOQUENT'],
  'PREDICT-04-01': ['SRC-ECMA262', 'SRC-YDKJSY'],
  // CH05
  'MCQ-05-01': ['SRC-ECMA262', 'SRC-MDN'],
  'PREDICT-05-01': ['SRC-ECMA262', 'SRC-MDN'],
  'CODING-05-01': ['SRC-MDN', 'SRC-ECMA262'],
  // CH06
  'MCQ-06-01': ['SRC-ECMA262', 'SRC-YDKJSY'],
  'CODING-06-01': ['SRC-ECMA262', 'SRC-MDN'],
  'CONCEPT-06-01': ['SRC-WHATWG-HTML', 'SRC-MDN'],
  // CH07
  'MCQ-07-01': ['SRC-ECMA262', 'SRC-EXPLORING'],
  'CODING-07-01': ['SRC-ECMA262', 'SRC-EXPLORING'],
  'PREDICT-07-01': ['SRC-ECMA262', 'SRC-MDN'],
  // CH08
  'MCQ-08-01': ['SRC-WHATWG-HTML', 'SRC-MDN'],
  'MCQ-08-02': ['SRC-ECMA262', 'SRC-MDN'],
  'PREDICT-08-01': ['SRC-WHATWG-HTML', 'SRC-JSINFO'],
  'CODING-08-01': ['SRC-WHATWG-FETCH', 'SRC-MDN'],
  // CH09
  'MCQ-09-01': ['SRC-WHATWG-DOM', 'SRC-MDN'],
  'MCQ-09-02': ['SRC-WHATWG-DOM', 'SRC-W3C'],
  'DEBUG-09-01': ['SRC-WHATWG-DOM', 'SRC-MDN'],
  // CH10
  'MCQ-10-01': ['SRC-WHATWG-FETCH', 'SRC-MDN'],
  'DEBUG-10-01': ['SRC-WHATWG-FETCH', 'SRC-MDN'],
  'DESIGN-10-01': ['SRC-WHATWG-FETCH', 'SRC-WEBDEV'],
  // CH11
  'MCQ-11-01': ['SRC-MDN', 'SRC-OWASP-DOMXSS'],
  'DESIGN-11-01': ['SRC-WEBDEV', 'SRC-MDN'],
  'DEBUG-11-01': ['SRC-MDN', 'SRC-EFFECTIVE'],
  // CH12
  'MCQ-12-01': ['SRC-EFFECTIVE', 'SRC-WPT'],
  'MCQ-12-02': ['SRC-ECMA262', 'SRC-MDN'],
  'CONCEPT-12-01': ['SRC-WPT', 'SRC-TEST262'],
  // CH13
  'MCQ-13-01': ['SRC-WEBDEV', 'SRC-MDN'],
  'CODING-13-01': ['SRC-WEBDEV', 'SRC-MDN'],
  'DEBUG-13-01': ['SRC-WEBDEV', 'SRC-MDN'],
  'PREDICT-13-01': ['SRC-WEBDEV', 'SRC-MDN'],
  // CH14
  'MCQ-14-01': ['SRC-OWASP-DOMXSS', 'SRC-MDN'],
  'MCQ-14-02': ['SRC-OWASP-DOMXSS', 'SRC-W3C'],
  'DEBUG-14-01': ['SRC-OWASP-DOMXSS', 'SRC-MDN'],
  'CONCEPT-14-01': ['SRC-OWASP-DOMXSS', 'SRC-MDN'],
  // CH15
  'MCQ-15-01': ['SRC-WHATWG-HTML', 'SRC-MDN'],
  'DESIGN-15-01': ['SRC-EFFECTIVE', 'SRC-ELOQUENT'],
  'CODING-15-01': ['SRC-EFFECTIVE', 'SRC-ELOQUENT'],
  // CH16
  'MCQ-16-01': ['SRC-NODE-REL', 'SRC-ECMA262'],
  'MCQ-16-02': ['SRC-CANIUSE', 'SRC-MDN'],
  'CONCEPT-16-01': ['SRC-MDN', 'SRC-CANIUSE'],
  // CH17
  'MCQ-17-01': ['SRC-V8-MAGLEV', 'SRC-ECMA262'],
  'MCQ-17-02': ['SRC-V8-MAGLEV', 'SRC-ECMA262'],
  'PREDICT-17-01': ['SRC-TC39', 'SRC-TEST262'],
  // CH18
  'MCQ-18-01': ['SRC-ROEDIGER', 'SRC-PASHLER'],
  'DESIGN-18-01': ['SRC-EFFECTIVE', 'SRC-OWASP-DOMXSS'],
  'DEBUG-18-01': ['SRC-OWASP-DOMXSS', 'SRC-EFFECTIVE'],
};

/**
 * Genuine alternative implementations (all 9 legacy coding items + 32 substantive
 * qbank coding items across CH01–CH18 = 41 total). Trivial 1-line getters are
 * intentionally omitted rather than padded with fabricated rewrites.
 */
export const CODING_ALTERNATIVES: Record<string, AlternativeEntry> = {
  // === All 9 legacy coding questions ===
  'CODING-02-01': {
    alternativeSolution: `function parseNonNegativeInt(input) {\n  if (typeof input === 'string') {\n    const trimmed = input.trim();\n    if (trimmed === '') return null;\n    input = Number(trimmed);\n  }\n  return typeof input === 'number' && Number.isSafeInteger(input) && input >= 0\n    ? input\n    : null;\n}`,
    alternativeComparison: 'Numeric coercion vs regex: this drops the regex (avoiding trailing-newline/regex maintenance) but watch out — Number("0x10") parses hex to 16 and Number("1e3") parses scientific notation to 1000, whereas /^\\d+$/ strictly allows base-10 digits. Same O(n) string scan, O(1) space; prefer the regex when strict decimal form validation is required.',
  },
  'CODING-03-01': {
    alternativeSolution: `function partial(fn, ...presetArgs) {\n  return fn.bind(undefined, ...presetArgs);\n}`,
    alternativeComparison: 'Wait — notice the subtle difference! `fn.bind(undefined, ...presetArgs)` is 1 line and native, BUT permanently locks `this` to `undefined` (failing the method-call test case `obj.f(6)`!). Use the regular wrapper with `fn.apply(this, ...)` whenever dynamic receiver binding matters; use `bind` only when binding a known fixed context.',
  },
  'CODING-04-01': {
    alternativeSolution: `function once(fn) {\n  let pending = fn;\n  let result;\n  return function (...args) {\n    if (pending) {\n      const target = pending;\n      pending = null;\n      result = target.apply(this, args);\n    }\n    return result;\n  };\n}`,
    alternativeComparison: 'Memory release: dropping the reference `pending = null` before invoking `fn` allows GC to reclaim `fn` and anything `fn` closed over once executed (helpful for heavy initialization callbacks) AND guarantees re-entrant calls inside `fn` do not recurse. Trade-off: slightly less obvious at a glance than a boolean `called` flag.',
  },
  'CODING-05-01': {
    alternativeSolution: `const formatterCache = new Map();\nfunction formatMoneyFromCents(cents, currency = 'USD', locale = 'en-US') {\n  if (!Number.isSafeInteger(cents)) throw new TypeError('cents must be a safe integer');\n  const key = \`\${locale}|\${currency}\`;\n  let fmt = formatterCache.get(key);\n  if (!fmt) {\n    fmt = new Intl.NumberFormat(locale, { style: 'currency', currency });\n    formatterCache.set(key, fmt);\n  }\n  return fmt.format(cents / 100);\n}`,
    alternativeComparison: 'Performance vs simplicity: constructing `new Intl.NumberFormat()` inside hot loops (e.g., 5,000 table rows) is noticeably slow. Caching formatters by `locale|currency` reuses heavy ICU locale tables in O(1) lookup with bounded memory (add an eviction cap if arbitrary locales arrive from user input).',
  },
  'CODING-06-01': {
    alternativeSolution: `function createPositiveSchemaProxy(target, rules = {}) {\n  return new Proxy(target, {\n    set(obj, prop, value, receiver) {\n      const check = Object.hasOwn(rules, prop) ? rules[prop] : (v) => typeof v !== 'number' || (!Number.isNaN(v) && v >= 0);\n      if (!check(value)) throw new RangeError(\`Invalid value for "\${String(prop)}"\`);\n      return Reflect.set(obj, prop, value, receiver);\n    },\n  });\n}`,
    alternativeComparison: 'Extensibility: parameterizing per-property validators scales cleanly from one numeric rule to multi-field schemas while preserving `Reflect.set` receiver semantics. Trade-off: slightly more setup and still carries Proxy trap overhead vs plain class setters in ultra-hot loops.',
  },
  'CODING-07-01': {
    alternativeSolution: `async function fetchAllPages(fetchPage, maxPages = 100) {\n  const all = [];\n  let cursor = null;\n  for (let i = 0; i < maxPages; i++) {\n    const { items, nextCursor } = await fetchPage(cursor);\n    all.push(...items);\n    if (nextCursor == null) break;\n    cursor = nextCursor;\n  }\n  return all;\n}`,
    alternativeComparison: 'Lazy async generator vs eager array collector: `async function* fetchPages` uses O(pageSize) peak memory and lets consumers `break` early or stream rows immediately to UI. The eager collector buffers O(totalItems) in memory before returning — simpler for callers needing `.length` or sorting all rows, with `maxPages` guarding against runaway cursors.',
  },
  'CODING-08-01': {
    alternativeSolution: `function createLatestFetcher(fetchImpl = fetch) {\n  let latestId = 0;\n  return async function load(url) {\n    const id = ++latestId;\n    const res = await fetchImpl(url);\n    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n    const data = await res.json();\n    return id === latestId ? data : null;\n  };\n}`,
    alternativeComparison: 'Sequence token vs AbortController: the monotonic `latestId` pattern works on ANY async source (even APIs that do not accept an AbortSignal) and prevents stale overwrites. However, it lets superseded HTTP requests finish downloading in the background — prefer `AbortController` when network cancellation and bandwidth savings matter.',
  },
  'CODING-13-01': {
    alternativeSolution: `function debounce(fn, delayMs, { leading = false } = {}) {\n  let timerId = null;\n  function debounced(...args) {\n    const callNow = leading && timerId === null;\n    clearTimeout(timerId);\n    timerId = setTimeout(() => {\n      timerId = null;\n      if (!leading) fn.apply(this, args);\n    }, delayMs);\n    if (callNow) fn.apply(this, args);\n  }\n  debounced.cancel = () => { clearTimeout(timerId); timerId = null; };\n  return debounced;\n}`,
    alternativeComparison: 'Trailing vs leading edge: trailing debounce waits for silence (best for search/autosave), whereas `{ leading: true }` fires immediately on the first click and suppresses duplicates during the cooldown (best for preventing double-submit clicks). Same O(1) time/space per event.',
  },
  'CODING-15-01': {
    alternativeSolution: `function taskReducer(state, action) {\n  const handlers = {\n    ADD: () => [...state, { id: action.id, title: action.title, done: false }],\n    TOGGLE: () => state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t)),\n  };\n  return Object.hasOwn(handlers, action.type) ? handlers[action.type]() : state;\n}`,
    alternativeComparison: 'Handler lookup table vs switch: `Object.hasOwn` lookup maps cleanly when actions grow large and can be composed modularly; `switch` stays easier for TypeScript discriminated-union exhaustiveness checking (`never` branch) and avoids allocating a fresh object map per dispatch unless hoisted outside.',
  },

  // === 32 substantive qbank coding items across CH01–CH18 ===
  'QB-01-C05': {
    alternativeSolution: `function isSameOrigin(a, b) {\n  try {\n    const ua = new URL(a);\n    const ub = new URL(b);\n    if (ua.origin === 'null' || ub.origin === 'null') return false;\n    return ua.protocol === ub.protocol && ua.host === ub.host;\n  } catch { return false; }\n}`,
    alternativeComparison: 'Comparing `protocol` + `host` handles normalized default ports for HTTP(S), but opaque origins such as `file:` and `data:` must be rejected explicitly. The primary `.origin` comparison is shorter; both approaches need the opaque-origin guard for strict security checks.',
  },
  'QB-02-C01': {
    alternativeSolution: `const BOOL_MAP = new Map([['yes', true], ['true', true], ['no', false], ['false', false]]);\nfunction parseYesNo(raw) {\n  return typeof raw === 'string' ? (BOOL_MAP.get(raw.trim().toLowerCase()) ?? null) : null;\n}`,
    alternativeComparison: 'Table-driven `Map` lookup scales effortlessly when supporting more synonyms (`"y"`, `"n"`, `"1"`, `"0"`) in O(1) without growing `if/else` chains, while keeping prototype-key safety (`constructor` returns `null`).',
  },
  'QB-02-C04': {
    alternativeSolution: `function sumBigIds(strings) {\n  return strings.reduce((total, raw) => {\n    if (typeof raw !== 'string') return total;\n    const s = raw.trim();\n    return /^\\d+$/.test(s) ? total + BigInt(s) : total;\n  }, 0n);\n}`,
    alternativeComparison: 'Declarative `reduce` vs `for...of`: identical O(n) runtime and O(1) auxiliary space. The `for...of` loop is easier for beginners to debug with breakpoints; `reduce` works cleanly when chaining with array pipelines.',
  },
  'QB-03-C02': {
    alternativeSolution: `function pipe(...fns) {\n  return (initial) => {\n    let acc = initial;\n    for (const fn of fns) acc = fn(acc);\n    return acc;\n  };\n}`,
    alternativeComparison: 'Iterative `for...of` vs `fns.reduce`: produces cleaner stack traces when a stage throws and avoids a callback invocation per step. Identical O(k) time over `k` functions and O(1) extra space.',
  },
  'QB-03-C03': {
    alternativeSolution: `function memoize(fn, maxEntries = 256) {\n  const cache = new Map();\n  return (arg) => {\n    if (cache.has(arg)) return cache.get(arg);\n    const val = fn(arg);\n    if (cache.size >= maxEntries) cache.delete(cache.keys().next().value);\n    cache.set(arg, val);\n    return val;\n  };\n}`,
    alternativeComparison: 'Bounded vs unbounded cache: an unbounded `Map` grows forever in long-lived server/SPA sessions. Capping `maxEntries` with FIFO eviction bounds memory to O(maxEntries) — pick unbounded only for tiny fixed input domains.',
  },
  'QB-03-C05': {
    alternativeSolution: `function sumTree(root) {\n  if (!root) return 0;\n  let total = root.value;\n  if (root.children) for (const c of root.children) total += sumTree(c);\n  return total;\n}`,
    alternativeComparison: 'Recursive vs iterative stack: recursion is shorter and matches tree definitions naturally, BUT overflows the JS Call Stack (~10k+ depth) because V8/SpiderMonkey omit Proper Tail Calls. Prefer the iterative explicit stack for untrusted or arbitrary-depth trees; recursion only for bounded depth (e.g. small UI menus).',
  },
  'QB-04-C01': {
    alternativeSolution: `class Counter {\n  #count;\n  constructor(start = 0) { this.#count = start; }\n  inc() { return ++this.#count; }\n  dec() { return --this.#count; }\n  value() { return this.#count; }\n}`,
    alternativeComparison: 'Class with `#private` field vs closure factory: closures allocate fresh method objects per instance (fine for dozens), whereas `class` shares methods on `Counter.prototype` (lower memory for thousands of instances) and supports `instanceof`. Note: class methods require care if detached as callbacks (`const { inc } = counter`).',
  },
  'QB-04-C05': {
    alternativeSolution: `function createEmitter() {\n  const listeners = new Map();\n  return {\n    on(ev, fn, { signal } = {}) {\n      if (signal?.aborted) return () => {};\n      if (!listeners.has(ev)) listeners.set(ev, new Set());\n      listeners.get(ev).add(fn);\n      const off = () => listeners.get(ev)?.delete(fn);\n      signal?.addEventListener('abort', off, { once: true });\n      return off;\n    },\n    emit(ev, data) {\n      for (const fn of [...(listeners.get(ev) ?? [])]) fn(data);\n    },\n  };\n}`,
    alternativeComparison: 'AbortSignal integration vs plain unsubscribe: accepting an optional `{ signal }` aligns with modern DOM APIs (`addEventListener`, `fetch`), letting one controller tear down dozens of listeners cleanly during component unmount. Trade-off: small extra code path.',
  },
  'QB-05-C01': {
    alternativeSolution: `function unique(arr) {\n  const seen = new Set();\n  const out = [];\n  for (const item of arr) {\n    if (!seen.has(item)) { seen.add(item); out.push(item); }\n  }\n  return out;\n}`,
    alternativeComparison: 'Explicit loop vs `[...new Set(arr)]`: both are O(n) time and O(n) space preserving insertion order. Prefer `[...new Set(arr)]` for concise readability; use the explicit loop when you need to deduplicate by a derived key (e.g. `item.id`) or transform items in the same single pass.',
  },
  'QB-05-C02': {
    alternativeSolution: `function countWords(words) {\n  const out = Object.create(null);\n  for (const w of words) out[w] = (out[w] ?? 0) + 1;\n  return out;\n}`,
    alternativeComparison: '`Map` vs null-prototype object: both are safe against `"__proto__"`/`"toString"` collisions in O(n) time. Prefer `Map` for `.size`, guaranteed insertion order, and non-string keys; use `Object.create(null)` only when downstream code expects a plain record or direct `JSON.stringify()`.',
  },
  'QB-05-C03': {
    alternativeSolution: `function groupByKey(items, keyFn) {\n  if (typeof Map.groupBy === 'function') return Map.groupBy(items, keyFn);\n  const out = new Map();\n  for (const item of items) {\n    const k = keyFn(item);\n    const list = out.get(k);\n    if (list) list.push(item); else out.set(k, [item]);\n  }\n  return out;\n}`,
    alternativeComparison: 'ES2024 `Map.groupBy` vs manual loop: `Map.groupBy` communicates intent in one standard call with engine-level optimization; keep the fallback if targeting browsers released before 2024 (check Baseline/caniuse).',
  },
  'QB-05-C04': {
    alternativeSolution: `function* chunkGen(arr, size) {\n  if (!Number.isInteger(size) || size <= 0) throw new RangeError('size must be positive int');\n  for (let i = 0; i < arr.length; i += size) yield arr.slice(i, i + size);\n}`,
    alternativeComparison: 'Lazy generator vs eager array of slices: identical O(n) total work if fully consumed, EXCEPT the generator emits one batch at a time (ideal for streaming/batched uploads or early `break`) whereas `chunk()` returns an indexable Array supporting `.length`.',
  },
  'QB-05-C05': {
    alternativeSolution: `class LruCache {\n  #cap; #map = new Map();\n  constructor(capacity) {\n    if (capacity < 1) throw new RangeError('capacity must be >= 1');\n    this.#cap = capacity;\n  }\n  get(k) {\n    if (!this.#map.has(k)) return undefined;\n    const v = this.#map.get(k); this.#map.delete(k); this.#map.set(k, v); return v;\n  }\n  set(k, v) {\n    if (this.#map.has(k)) this.#map.delete(k);\n    this.#map.set(k, v);\n    if (this.#map.size > this.#cap) this.#map.delete(this.#map.keys().next().value);\n  }\n}`,
    alternativeComparison: 'Class vs factory closure: both achieve O(1) amortized `get`/`set` via `Map` insertion ordering. The class adds an explicit `capacity >= 1` guard, `#private` encapsulation, and shared prototype methods across many cache instances.',
  },
  'QB-06-C01': {
    alternativeSolution: `function getPrototypeChainNames(obj, acc = []) {\n  const proto = Object.getPrototypeOf(obj);\n  if (proto === null) return acc;\n  acc.push(proto.constructor?.name ?? 'anonymous');\n  return getPrototypeChainNames(proto, acc);\n}`,
    alternativeComparison: 'Recursive vs `while` loop: prototype chains are shallow in practice (< 10 links), so recursion is safe here — though the `while` loop uses strictly O(1) stack space and avoids extra frame allocations.',
  },
  'QB-06-C04': {
    alternativeSolution: `function myNew(Ctor, ...args) {\n  return Reflect.construct(Ctor, args);\n}`,
    alternativeComparison: 'Manual `Object.create` simulation vs `Reflect.construct`: `Reflect.construct` invokes the exact native `[[Construct]]` internal algorithm — making it even work with ES6 `class` constructors and built-ins (unlike `Ctor.apply`, which throws `TypeError: Class constructor cannot be invoked without new`). Keep the manual version for learning internals; use `Reflect.construct` in real meta-programming.',
  },
  'QB-07-C01': {
    alternativeSolution: `function rangeArray(start, end, step = 1) {\n  if (step <= 0) throw new RangeError('step must be > 0');\n  const len = Math.max(0, Math.ceil((end - start) / step));\n  return Array.from({ length: len }, (_, i) => start + i * step);\n}`,
    alternativeComparison: 'Lazy `function* range` vs eager `Array.from`: the generator takes O(1) memory even for `range(0, 1e9)` stopped early; `Array.from` allocates O(n) upfront but returns a real Array supporting random indexing, `.map()`, and `.length`.',
  },
  'QB-07-C05': {
    alternativeSolution: `function zipArrays(a, b) {\n  const len = Math.min(a.length, b.length);\n  const out = new Array(len);\n  for (let i = 0; i < len; i++) out[i] = [a[i], b[i]];\n  return out;\n}`,
    alternativeComparison: 'Generic iterable generator vs pre-allocated array loop: `zip` works on ANY iterable (Sets, Maps, Strings, lazy generators) with O(1) memory, while `zipArrays` only works on indexed arrays but runs faster with zero iterator-result `{ value, done }` allocations per step.',
  },
  'QB-08-C02': {
    alternativeSolution: `async function retry(fn, attempts = 3, baseMs = 100, shouldRetry = () => true) {\n  let lastErr;\n  for (let i = 0; i < attempts; i++) {\n    try { return await fn(i); }\n    catch (err) {\n      lastErr = err;\n      if (i === attempts - 1 || !shouldRetry(err)) break;\n      const jitter = Math.random() * baseMs * 0.25;\n      await new Promise((r) => setTimeout(r, baseMs * 2 ** i + jitter));\n    }\n  }\n  throw lastErr;\n}`,
    alternativeComparison: 'Production hardening: adding `shouldRetry` prevents wasting retries on deterministic 4xx client errors, and random jitter spreads concurrent clients to prevent thundering-herd spikes on a recovering backend.',
  },
  'QB-08-C05': {
    alternativeSolution: `async function partitionSettled(promises) {\n  const settled = await Promise.allSettled(promises);\n  const fulfilled = [], rejected = [];\n  for (const s of settled) {\n    if (s.status === 'fulfilled') fulfilled.push(s.value);\n    else rejected.push(s.reason);\n  }\n  return { fulfilled, rejected };\n}`,
    alternativeComparison: 'Single-pass `for...of` vs double `.filter().map()`: performs 1 pass and 0 intermediate arrays instead of 4 passes/allocations, AND preserves exact TypeScript narrowing cleanly inside the `if/else` branch.',
  },
  'QB-09-C01': {
    alternativeSolution: `function renderNames(ul, names) {\n  const frag = document.createDocumentFragment();\n  for (const name of names) {\n    const li = document.createElement('li');\n    li.textContent = name;\n    frag.appendChild(li);\n  }\n  ul.replaceChildren(frag);\n}`,
    alternativeComparison: '`DocumentFragment` vs `replaceChildren(...items)`: both trigger a single DOM insertion with zero HTML parsing (XSS-safe). `DocumentFragment` also avoids spreading 50,000+ arguments onto the JS Call Stack (which can throw `RangeError: Maximum call stack size exceeded` with `...items`!).',
  },
  'QB-10-C02': {
    alternativeSolution: `function buildSearchUrl(base, q, page = 1) {\n  const params = new URLSearchParams({ q: q.trim(), page: String(Math.max(1, Math.trunc(page))) });\n  const u = new URL(base);\n  u.search = params.toString();\n  return u.href;\n}`,
    alternativeComparison: 'Replacing `u.search` vs mutating `u.searchParams.set`: `u.searchParams.set()` preserves any existing unrelated query parameters on `base` (like `?lang=en`), while assigning `u.search` resets them cleanly. Pick deliberately based on whether old params should survive.',
  },
  'QB-11-C03': {
    alternativeSolution: `function stripDangerousKeys(obj) {\n  const out = Object.create(null);\n  for (const k of Object.keys(obj)) {\n    if (k !== '__proto__' && k !== 'constructor' && k !== 'prototype') out[k] = obj[k];\n  }\n  return out;\n}`,
    alternativeComparison: 'Null-prototype output vs plain `{}`: returning `Object.create(null)` eliminates the entire `Object.prototype` lookup chain on the result too (extra defense-in-depth). Caveat: `out.hasOwnProperty` is absent, so use `Object.hasOwn(out, k)`.',
  },
  'QB-12-C04': {
    alternativeSolution: `function shallowEqual(a, b) {\n  if (Object.is(a, b)) return true;\n  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;\n  const ka = Object.keys(a);\n  if (ka.length !== Object.keys(b).length) return false;\n  for (const k of ka) {\n    if (!Object.hasOwn(b, k) || !Object.is(a[k], b[k])) return false;\n  }\n  return true;\n}`,
    alternativeComparison: 'Imperative `for...of` vs `.every()`: avoids allocating an arrow closure per comparison and exits immediately on the first mismatch. Identical O(k) worst-case time and `Object.is` semantics for `NaN`/`-0`.',
  },
  'QB-13-C03': {
    alternativeSolution: `async function processInChunks(items, size, fn) {\n  const yieldTask = globalThis.scheduler?.yield\n    ? () => globalThis.scheduler.yield()\n    : () => new Promise((r) => setTimeout(r, 0));\n  for (let i = 0; i < items.length; i += size) {\n    const end = Math.min(i + size, items.length);\n    for (let j = i; j < end; j++) fn(items[j], j);\n    await yieldTask();\n  }\n}`,
    alternativeComparison: '`scheduler.yield()` vs `setTimeout(0)`: Chromium’s `scheduler.yield()` prioritizes returning to your continuation ahead of low-priority background tasks while still letting user clicks/paints slip through cleanly, falling back gracefully to `setTimeout(0)` elsewhere.',
  },
  'QB-14-C02': {
    alternativeSolution: `const HTML_ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };\nfunction escapeHtml(str) {\n  return String(str).replace(/[&<>"']/g, (ch) => HTML_ENTITIES[ch] ?? ch);\n}`,
    alternativeComparison: 'Hoisted lookup map vs inline literal: hoisting `HTML_ENTITIES` avoids allocating a fresh 5-key object on every matched character, noticeably reducing GC churn when escaping large strings. Best practice remains avoiding HTML strings altogether via `textContent`.',
  },
  'QB-14-C05': {
    alternativeSolution: `function safeMergeFlat(base, untrusted, allowedKeys) {\n  const out = { ...base };\n  if (typeof untrusted !== 'object' || untrusted === null) return out;\n  const allow = new Set(allowedKeys);\n  for (const [k, v] of Object.entries(untrusted)) {\n    if (allow.has(k)) out[k] = v;\n  }\n  return out;\n}`,
    alternativeComparison: 'Allowlist vs denylist: blocking `__proto__`/`constructor`/`prototype` is reactive (denylist), whereas an explicit `allowedKeys` allowlist also stops attackers from overwriting unexpected domain fields like `role` or `isAdmin`. Prefer allowlists at untrusted API boundaries.',
  },
  'QB-15-C02': {
    alternativeSolution: `function createHistory(initial, maxDepth = 50) {\n  const stack = [initial];\n  let index = 0;\n  return {\n    current: () => stack[index],\n    push(next) {\n      stack.length = index + 1;\n      stack.push(next);\n      if (stack.length > maxDepth) stack.shift(); else index++;\n    },\n    undo() { if (index > 0) index--; return stack[index]; },\n    redo() { if (index < stack.length - 1) index++; return stack[index]; },\n  };\n}`,
    alternativeComparison: 'Single cursor array + `maxDepth` vs `past`/`present`/`future`: keeps one contiguous array with bounded history memory (preventing runaway undo stacks in long editor sessions), trading a small `shift()` cost only when hitting `maxDepth`.',
  },
  'QB-16-C01': {
    alternativeSolution: `function parsePort(raw) {\n  if (typeof raw === 'number') {\n    if (!Number.isInteger(raw) || raw < 1 || raw > 65535) throw new RangeError('Invalid port');\n    return raw;\n  }\n  if (typeof raw !== 'string') throw new TypeError('Port must be string or number');\n  const s = raw.trim();\n  if (!/^[1-9]\\d{0,4}$/.test(s)) throw new RangeError('Invalid port format');\n  const n = Number(s);\n  if (n > 65535) throw new RangeError('Port out of range');\n  return n;\n}`,
    alternativeComparison: 'Strict leading-digit regex vs `/^\\d+$/`: rejects ambiguous inputs like `"0080"` or `"-0"` immediately and avoids converting numbers to strings and back, keeping types and error classes (`TypeError` vs `RangeError`) crisp.',
  },
  'QB-17-C02': {
    alternativeSolution: `function setDiff(a, b) {\n  return new Set([...a].filter((x) => !b.has(x)));\n}`,
    alternativeComparison: 'Spread + filter vs `Set.prototype.difference` / loop: concise 1-liner readable to any JS developer, BUT allocates an intermediate array copy of `a` (`O(|a|)` extra memory). Use `a.difference(b)` when supported (ES2025/Baseline 2024) or the `for...of` loop to avoid extra allocations.',
  },
  'QB-17-C03': {
    alternativeSolution: `function replaceAt(arr, index, value) {\n  const norm = index < 0 ? arr.length + index : index;\n  if (!Number.isInteger(norm) || norm < 0 || norm >= arr.length) throw new RangeError('Index out of bounds');\n  return [...arr.slice(0, norm), value, ...arr.slice(norm + 1)];\n}`,
    alternativeComparison: 'Slice-spread vs `.with()`: works cleanly across every ES2015+ runtime and validates non-integer indices explicitly, while creating two temporary slices before merging. Prefer native `arr.with()` on modern targets for zero extra intermediate arrays.',
  },
  'QB-18-C03': {
    alternativeSolution: `function findWeakChapters(attempts, minAttempts = 2) {\n  const stats = Object.create(null);\n  for (const a of attempts) {\n    const s = (stats[a.chapterId] ??= { ok: 0, n: 0 });\n    s.n++; if (a.correct) s.ok++;\n  }\n  return Object.entries(stats)\n    .filter(([, s]) => s.n >= minAttempts && s.ok / s.n < 0.7)\n    .sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n)\n    .map(([id]) => id);\n}`,
    alternativeComparison: 'Null-prototype object vs `Map`: both run in O(n + c log c) time and stay safe from prototype collisions. `Map` avoids converting chapter IDs to strings and feels cleaner when IDs aren’t guaranteed strings.',
  },
  'QB-18-C05': {
    alternativeSolution: `const CONFIDENCE_WEIGHT = { high: 15, medium: 10, low: 4 };\nfunction computeChapterMastery({ completed, mcqAccuracy, confidence }) {\n  const base = completed ? 40 : 0;\n  const quiz = typeof mcqAccuracy === 'number' && Number.isFinite(mcqAccuracy)\n    ? Math.max(0, Math.min(45, Math.round(mcqAccuracy * 45)))\n    : 0;\n  const conf = Object.hasOwn(CONFIDENCE_WEIGHT, confidence) ? CONFIDENCE_WEIGHT[confidence] : 0;\n  return base + quiz + conf;\n}`,
    alternativeComparison: 'Clamped + table-driven vs chained ternary: guards against `NaN` or negative `mcqAccuracy` pushing mastery negative or above 100, and makes weights easy to inspect/tune in one constant map.',
  },
};
