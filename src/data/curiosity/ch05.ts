import { makeExperience } from './experience';
import type { CuriosityJourney } from '../../types/schema';

export const CH05_CURIOSITY: Record<string, CuriosityJourney> = {
  'LES-05-01': makeExperience(
    'The Emoji With Two Suitcases',
    'Three smileys look like three characters, but the string reports six. Open the representation layers before measuring or slicing text.',
    'gallery',
    [
      ['Exhibit A · code units', 'A visible character can occupy two units', 'JavaScript strings store UTF-16 code units. An astral character such as an emoji is represented by a surrogate pair, so .length can count two for one visible symbol.', 'length measures code units, not user-perceived graphemes.', 'Slicing between the surrogates can produce a lone surrogate and a replacement glyph.', 'arbor', 'DIAG-UNICODE-LAYERS'],
      ['Exhibit B · code points', 'Iteration can keep a pair together', 'for...of over a string iterates Unicode code points, so a single astral character stays intact. A family emoji made from several code points joined by zero-width joiners can still be split.', 'Code-point iteration is better for some characters, but it is not a complete grapheme solution.', 'Do not assume every emoji is one code point.', 'pip', 'DIAG-UNICODE-LAYERS'],
      ['Exhibit C · segmentation', 'Ask the locale-aware segmenter', 'Intl.Segmenter with grapheme granularity segments user-perceived characters and can also segment words or sentences for a locale.', 'Choose the granularity that matches the UI task, such as limiting visible characters or counting words.', 'A code-unit limit and a grapheme limit answer different product questions.', 'courier', 'DIAG-UNICODE-LAYERS'],
    ],
    ['Storage units versus visible characters', 'UTF-16 code units are the string’s low-level representation.', 'Grapheme clusters are the user-visible segmentation units.', 'Use Intl.Segmenter when the interface cares about what a person sees.'],
    ['Measure three emoji with length and iteration', 'Split one surrogate pair and inspect the result.', 'Segment a family emoji with Intl.Segmenter.', 'Choose a limit based on code units, code points, or graphemes and explain the difference.'],
    ['DIAG-UNICODE-LAYERS'],
    'LAB-UNICODE',
  ),

  'LES-05-02': makeExperience(
    'The Leaderboard That Sorted Itself into Alphabetical Order',
    'Scores [100, 20, 3] do not behave like numbers without a comparator. The original array changes too, so inspect both ordering and ownership.',
    'comparison',
    [
      ['Rule 1 · the default comparator', 'sort without a callback compares strings', 'Array.prototype.sort converts elements to strings and compares them lexicographically when no comparator is supplied. Numeric values can therefore produce surprising order.', 'A numeric comparator such as (a, b) => a - b states the intended ordering.', 'toSorted has the same default string-ordering rule unless given a comparator.', 'vault', 'DIAG-ARRAY-SPARSE'],
      ['Rule 2 · the original shelf', 'sort mutates; toSorted copies', 'sort rearranges the original array in place. The ES2023 copying methods return a new array and leave the input order intact.', 'Mutation and comparison are separate decisions: choose both deliberately.', 'A shallow copy can preserve outer order while nested objects remain shared.', 'heap', 'DIAG-ARRAY-SPARSE'],
      ['Rule 3 · the cost model', 'Different operations move data differently', 'push and pop work at the end with amortized constant-time behavior; shift and unshift can require moving every remaining element. Sort is stable since ES2019, but stability does not make it non-mutating.', 'Complexity describes work, not whether a method changes its receiver.', 'Sparse arrays and holes can make map and for...of observations differ.', 'arbor', 'DIAG-ARRAY-SPARSE'],
    ],
    ['Comparison versus mutation', 'A comparator defines numeric or lexical order.', 'sort changes the receiver; toSorted returns a sorted copy.', 'Specify the comparator and choose the copying method when the original order matters.'],
    ['Sort [100, 20, 3] with and without a comparator', 'Inspect the original after sort and toSorted.', 'Compare shift with push on a larger array.', 'Create a sparse array and compare map with for...of.'],
    ['DIAG-ARRAY-SPARSE'],
    'LAB-ARR',
  ),

  'LES-05-03': makeExperience(
    'The Key Called constructor',
    'A tag cache built on a plain object inherits a function named constructor. A Map gives user-controlled keys a clean cabinet of their own.',
    'investigation',
    [
      ['Clue 1 · inherited names', 'An object is not an empty key set', 'Reading counts[\"constructor\"] on a normal object can find Object.prototype.constructor instead of an absent user entry. Incrementing it can fail or produce the wrong result.', 'Use Map for arbitrary keys, or explicitly guard own properties and prototype-safe objects.', '__proto__ and constructor are useful adversarial cases, not exotic trivia.', 'vault', 'DIAG-MAP-OBJ'],
      ['Clue 2 · key identity', 'Map keys have their own equality rules', 'Map accepts strings, objects, functions, and other values as keys, preserves insertion order, and uses SameValueZero equality. Object keys compare by identity, not by structural equality.', 'Set stores unique values using the same SameValueZero rule.', 'Two separately created objects with the same shape are not the same Map key.', 'arbor', 'DIAG-MAP-OBJ'],
      ['Clue 3 · newer upsert', 'Compute only on a miss', 'Newer Map getOrInsert and getOrInsertComputed APIs can return an existing value or insert a default. The computed variant invokes its callback only when insertion is needed, but runtime support must be checked.', 'Do not assume a newly proposed or newly shipped method exists in every engine.', 'A get-or-insert API does not make weak collections iterable or give them a size.', 'pip', 'DIAG-MAP-OBJ'],
    ],
    ['Own keys versus inherited keys', 'A plain object can expose Object.prototype names as lookups.', 'Map has no inherited prototype keys and supports a broader key domain.', 'Treat untrusted labels as data, not as permission to skip collection semantics.'],
    ['Use constructor and __proto__ as cache keys', 'Compare a plain object with Map.', 'Use two distinct object keys and inspect identity equality.', 'Check whether your runtime supports getOrInsertComputed before using it.'],
    ['DIAG-MAP-OBJ'],
  ),

  'LES-05-04': makeExperience(
    'Three Traps in One Sprint',
    'A stateful regular expression, a date-only string, and a large JSON integer each fail for a different reason. Follow the representation, not the symptom.',
    'timeline',
    [
      ['Trap 1 · the moving regex', 'global changes the next search position', 'A /g or /y regular expression updates lastIndex during test or match operations. Reusing it can make identical tests alternate between true and false.', 'Use a non-global regex for a one-shot test, or reset and manage lastIndex deliberately for repeated global searches.', 'RegExp.escape can make user-provided text literal when building a dynamic pattern.', 'vault', 'DIAG-REGEX-STATE'],
      ['Trap 2 · the date hat', 'An instant and a calendar date are different things', 'Date can represent an instant in milliseconds, but date-only ISO text is interpreted as UTC midnight while date-time text without Z is local. That creates timezone-dependent calendar surprises.', 'Transport instants explicitly with UTC or epoch values and format dates at the display boundary.', 'Temporal offers separate plain-date, wall-clock, instant, and zoned types where supported.', 'arbor', 'DIAG-UNICODE-LAYERS'],
      ['Trap 3 · the rounded integer', 'Parsing can lose digits before a reviver runs', 'JSON numbers become JavaScript numbers, so a large integer can already be rounded. A reviver’s context.source can expose the original primitive JSON text for deliberate conversion; JSON.rawJSON preserves raw primitive JSON text during serialization.', 'Use strings or BigInt-aware conversion for identifiers and exact integers, and check feature support.', 'rawJSON is not a magic way to make every parsed number exact.', 'heap', 'DIAG-JSON-CLONE'],
    ],
    ['Representation versus presentation', 'Regex state, date interpretation, and JSON number representation each have their own rules.', 'Explicit conversion, non-stateful matching, and timezone-aware formatting make behavior predictable.', 'Identify which layer lost information before choosing a library or newer API.'],
    ['Call a global regex twice on the same string', 'Parse a date-only value in two timezones.', 'Inspect a large JSON number before and after a source-aware reviver.', 'Compare JSON.rawJSON serialization with ordinary number serialization.'],
    ['DIAG-REGEX-STATE', 'DIAG-JSON-CLONE'],
  ),

  'LES-05-05': makeExperience(
    'The Array With Holes in Its Shoes',
    'new Array(3) has a length of three but no indexed values. The callback in map never runs because there are no present elements to visit.',
    'gallery',
    [
      ['Exhibit A · holes', 'Length is not a list of values', 'A sparse array can have length 3 while indices 0, 1, and 2 are absent. map, filter, and forEach skip holes instead of invoking the callback for undefined.', 'for...of yields undefined for a hole, so the same array can look different under different iteration APIs.', 'toSorted treats empty slots as undefined for sorting, another useful distinction.', 'arbor', 'DIAG-ARRAY-SPARSE'],
      ['Exhibit B · bytes', 'One buffer can wear several views', 'An ArrayBuffer is raw bytes. Uint8Array and Float64Array views can overlay the same buffer, allowing different interpretations without copying the underlying bytes.', 'DataView can specify byte order explicitly; typed-array multibyte reads depend on platform endianness.', 'Resizing or detaching a buffer can invalidate assumptions about a view.', 'heap', 'DIAG-ARRAY-SPARSE'],
      ['Exhibit C · the fix', 'Materialize the values you mean', 'Use Array.from({ length: 3 }, () => \"x\") or fill when every slot should contain a value. Choose the representation based on whether holes are meaningful.', 'A hole and an explicit undefined are observably different in several array operations.', 'Do not use delete to create a hole when you actually want a value.', 'pip', 'DIAG-ARRAY-SPARSE'],
    ],
    ['Sparse array versus typed view', 'A sparse array has indexed length with missing entries.', 'A typed array is a fixed-type view over raw buffer bytes.', 'Inspect the representation before predicting iteration or memory behavior.'],
    ['Create a sparse array and inspect its keys', 'Compare map with for...of.', 'Overlay Uint8Array and Float64Array views on one buffer.', 'Materialize holes with Array.from and compare the result.'],
    ['DIAG-ARRAY-SPARSE'],
    'LAB-ARR',
  ),

  'LES-05-06': makeExperience(
    'The Regex That Forgot Which Match Came First',
    'The same test returns true and then false on identical input. The pattern has a memory, and adversarial patterns can also make the main thread work far too hard.',
    'investigation',
    [
      ['Clue 1 · lastIndex', 'global and sticky patterns are stateful', 'A /g or /y regex advances lastIndex after a match. The next test can resume from that position instead of starting at zero.', 'A non-global regex is usually the right tool for a simple one-shot test.', 'Resetting lastIndex manually can fix one example but makes stateful intent easy to miss.', 'vault', 'DIAG-REGEX-STATE'],
      ['Clue 2 · lookaround', 'A zero-width assertion still examines context', 'Lookbehind and lookahead can inspect what is before or after a match without consuming those characters. They are useful for precise validation but increase the cost of reasoning about a pattern.', 'Test the pattern against boundaries, partial input, and Unicode text where relevant.', 'A lookaround is not a substitute for input validation or a security boundary.', 'arbor', 'DIAG-REGEX-STATE'],
      ['Clue 3 · backtracking', 'Nested quantifiers can explode on failure', 'A pattern such as (a+)+$ can try many ways to partition a long run of a characters before discovering that the final character does not match.', 'Bound input size, simplify patterns, and test adversarial near-miss strings to reduce ReDoS risk.', 'Escaping user input with RegExp.escape addresses literal matching, not algorithmic complexity by itself.', 'stack', 'DIAG-LONG-TASK'],
    ],
    ['A pattern versus a stateful matcher', 'The pattern describes what to find.', 'Global and sticky flags add a lastIndex cursor to the operation.', 'Choose stateless matching when no cursor is intended, and test hostile inputs for backtracking.'],
    ['Run the same global test twice', 'Inspect lastIndex after each call.', 'Try a lookaround at the start and end of a string.', 'Measure a nested-quantifier pattern against a long near-miss input.'],
    ['DIAG-REGEX-STATE', 'DIAG-LONG-TASK'],
    'LAB-REGEX',
  ),

  'LES-05-07': makeExperience(
    'The Booking That Became Yesterday',
    'A calendar date has no timezone, but Date often treats it as an instant. Follow the value from storage to the user’s clock.',
    'timeline',
    [
      ['Stop 1 · transport', 'Keep an instant explicit', 'An API timestamp should identify an instant with a UTC ISO string or epoch milliseconds. A date-only booking value needs a calendar model rather than an accidental midnight conversion.', 'Date can represent an instant, but it does not provide a general timezone-free calendar-date type.', 'Parsing date-only and date-time strings with different rules can shift the visible day.', 'courier', 'DIAG-UNICODE-LAYERS'],
      ['Stop 2 · display', 'The user’s zone changes the picture', 'Intl formatting can present an instant in a specified timezone. A booking date should be formatted as a calendar date when no time is intended, not converted through the viewer’s local midnight.', 'Explicit timeZone options make display deterministic across regions.', 'A local Date getter can hide the timezone decision inside an apparently simple call.', 'arbor', 'DIAG-UNICODE-LAYERS'],
      ['Stop 3 · Temporal', 'Separate the meanings', 'Temporal provides PlainDate, PlainDateTime, Instant, and ZonedDateTime types for different meanings. Support and stage status vary, so check the target runtimes before adopting it.', 'A plain date and an instant should not be forced into the same value.', 'Date remains widely used; a migration needs an explicit compatibility plan.', 'pip', 'DIAG-TC39-STAGES'],
    ],
    ['Instant versus calendar date', 'An instant identifies a point on the timeline.', 'A plain calendar date identifies a day without prescribing a timezone.', 'Choose the type and formatting boundary that match the product rule.'],
    ['Parse the same date in two timezones', 'Transport an explicit UTC timestamp.', 'Format a calendar date without converting it to local midnight.', 'Inspect Temporal support in the runtimes you target.'],
    ['DIAG-UNICODE-LAYERS', 'DIAG-TC39-STAGES'],
  ),

  'LES-05-08': makeExperience(
    'The Cache Door Marked toString',
    'A search cache built on {} finds inherited methods instead of empty entries. Choose a collection by key lifecycle and mutability, not by convenience.',
    'comparison',
    [
      ['Choice 1 · Map and Set', 'Strong keys can be inspected', 'Map and Set are iterable and have size. Map supports arbitrary keys with SameValueZero equality, making them useful for user labels, object identity, and NaN lookups.', 'A plain object is better suited to named properties than arbitrary untrusted keys.', 'Object.hasOwn can help with a specific object, but Map makes the collection contract clearer.', 'arbor', 'DIAG-MAP-OBJ'],
      ['Choice 2 · weak collections', 'Weak keys are not a public inventory', 'WeakMap and WeakSet do not expose iteration or size because key collection timing depends on garbage collection. They are useful for associating metadata with objects without keeping those objects alive.', 'A weak collection cannot answer “how many entries are there?” or “list every key.”', 'Do not use weak collections when you need a searchable cache inventory.', 'heap', 'DIAG-MAP-OBJ'],
      ['Choice 3 · lifecycle', 'Strong and weak are ownership decisions', 'A strong Map can keep its keys and values reachable; a weak collection allows unreachable keys to be collected. The choice affects memory and observability, not just syntax.', 'Prefer the simplest strong collection until a concrete weak-reference use case justifies the complexity.', 'Prototype-safe objects can solve a naming problem, but they do not add weak-key semantics.', 'vault', 'DIAG-MAP-OBJ'],
    ],
    ['Strong inventory versus weak association', 'Map and Set can be iterated and measured.', 'WeakMap and WeakSet deliberately hide entry enumeration and size.', 'Choose strong collections for caches and weak collections for object-associated metadata.'],
    ['Use constructor and toString as search terms', 'Compare plain object, Map, and null-prototype object caches.', 'Try NaN and two distinct object keys in Map.', 'Explain why a weak collection cannot provide size.'],
    ['DIAG-MAP-OBJ'],
    'LAB-WEAKMAP',
  ),
};
