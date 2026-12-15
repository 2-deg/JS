import type { ConceptLesson } from '../../types/schema';

export const CH09B_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-09-03',
    chapterId: 'CH09',
    order: 3,
    title: 'Safe DOM Manipulation: Nodes vs Attributes, `DocumentFragment` & Zero `innerHTML`',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-09-01'],
    openingProblem: {
      scenario: 'Appending 500 list items inside a loop with `ul.innerHTML += "<li>" + name + "</li>"` both freezes the page (re-parsing HTML 500×!) AND lets a user named `<img src=x onerror=alert(1)>` hijack the site.',
      question: 'How do you insert 500 dynamic items both 100× faster AND immune to HTML injection?',
      reveal: 'Build nodes with **`createElement()` + `textContent`** inside a **`DocumentFragment`**, then call **`ul.append(frag)`** once — zero HTML re-parsing, single DOM insertion, and 100% XSS-safe!',
    },
    whatItIs: 'The **DOM** is a live tree of typed nodes (`Element`, `Text`, `Comment`, `DocumentFragment`). **HTML attributes** (`value="abc"` in markup) reflect *initial* values; **DOM properties** (`input.value`) hold *live* runtime state! Using `createElement` + `textContent` + `dataset` + `classList` + `replaceChildren()` treats data strictly as data, never executable markup.',
    whyItExists: 'HTML string concatenation blurs the line between code and untrusted user data, creating the #1 web vulnerability class (DOM XSS) while destroying attached event listeners.',
    internals: '`DocumentFragment` lives off-document: appending 500 children into it triggers zero reflow/layout calculations. Passing it to `parent.append(frag)` moves all 500 children in one atomic DOM mutation leaving the fragment empty.',
    examples: [
      {
        id: 'EX-L09-03-A',
        label: 'Safe Batched Rendering With DocumentFragment + textContent',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Browser DOM API (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `function renderItems(listEl, names) {
  const frag = document.createDocumentFragment();
  for (const name of names) {
    const li = document.createElement('li');
    li.textContent = name; // NEVER parses HTML tags!
    frag.append(li);
  }
  listEl.replaceChildren(frag); // Atomic swap, zero innerHTML!
}`,
        caption: '`replaceChildren(frag)` empties old children AND inserts all 500 safe `<li>` nodes in a single clean operation.',
        annotations: [
          { line: 2, note: 'Off-screen container avoids repeated layout work during loop construction.' },
          { line: 5, note: 'Even `"<script>evil()</script>"` renders harmlessly as literal text!' },
          { line: 8, note: 'Replaces legacy `el.innerHTML = ""` cleanly without invoking the HTML parser.' },
        ],
      },
      {
        id: 'EX-L09-03-B',
        label: 'Attribute vs Live Property Trap (input.value)',
        role: 'minimal',
        language: 'js',
        runtimeLabel: 'Browser DOM API (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `// User types "hello" into <input value="default">
input.getAttribute('value'); // "default" (initial HTML attr!)
input.value;                 // "hello"   (live JS property!)
// Always read input.value, input.checked, and set aria attrs with setAttribute.`,
        caption: 'Reading `getAttribute("value")` after typing returns the stale initial attribute — always read the `.value` property!',
        annotations: [
          { line: 2, note: 'Attributes describe serialized initial HTML; properties hold current UI state.' },
        ],
      },
    ],
    whenToUse: ['Every dynamic DOM update in vanilla JS or custom component libraries (`src/utils/dom.ts` in Trace!).'],
    whenNotToUse: ['Never use `innerHTML`, `outerHTML`, `insertAdjacentHTML`, or `document.write` with untrusted strings.'],
    alternatives: [{ name: 'Sanitized `DOMParser` / battle-tested allowlist sanitizer', tradeoffs: 'Reach for DOMPurify/Sanitizer API ONLY when genuinely required to display rich third-party HTML (e.g. webmail ST-09).' }],
    commonMistakes: ['Setting `el.innerHTML = ""` inside a loop or using `innerHTML +=` which wipes out child event listeners and focus!'],
    edgeCases: ['SVG elements require `document.createElementNS("http://www.w3.org/2000/svg", tag)` — plain `createElement("svg")` produces an inert unknown HTML tag!'],
    realWorldUse: 'Trace’s entire UI (`src/utils/dom.ts` helper `h()` and `svgEl()`) renders 100% safely without a single `innerHTML` anywhere.',
    revisionSummary: ['`createElement` + `textContent` + `DocumentFragment` + `replaceChildren` = fast & XSS-proof.', 'Use live properties (`input.value`, `checkbox.checked`), not `getAttribute`.', 'SVG elements require `createElementNS`.'],
    linkedQuestionIds: [],
    sources: ['SRC-WHATWG-DOM', 'SRC-OWASP-DOMXSS', 'SRC-MDN'],
  },
  {
    id: 'LES-09-04',
    chapterId: 'CH09',
    order: 4,
    title: 'Native `<dialog>`, Focus Management & Roving Tabindex',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-09-01'],
    openingProblem: {
      scenario: 'A hand-coded `<div>` modal lacks Escape-key dismissal, lets Tab focus wander behind the backdrop into invisible links, and leaves keyboard users lost at the top of the page when closed.',
      question: 'Which native HTML element ships top-layer rendering, backdrop, Escape handling, and focus restoration built in?',
      reveal: 'The native **`<dialog>`** element opened via **`.showModal()`** automatically promotes into the browser Top Layer, inerts the background page, closes on Escape, AND restores focus to the opening button!',
    },
    whatItIs: '**Focus management** guarantees keyboard and screen-reader users always know *where* they are inside dynamic interfaces: opening a modal moves focus inside; closing returns focus to the trigger; multi-item widgets (carousels, toolbars, tabs) use **roving tabindex** (one `tabIndex = 0` active item + Arrow keys moving focus smoothly).',
    whyItExists: 'Mouse-only `<div>` overlays exclude keyboard users, screen-reader users, power users, and anyone navigating with a broken trackpad.',
    internals: 'Calling `dialog.showModal()` places the element inside the CSS **top layer** (above *any* `z-index: 999999`!), applies `::backdrop`, blocks interaction outside via `inert`, and fires a cancellable `cancel` event on Escape.',
    examples: [
      {
        id: 'EX-L09-04-A',
        label: 'Native Modal Dialog With Safe Escape & Return Focus',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Browser DOM API (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `const dialog = document.querySelector('#preview-dialog');
const openBtn = document.querySelector('#open-btn');
openBtn.addEventListener('click', () => dialog.showModal());
dialog.addEventListener('close', () => {
  console.log('Closed via:', dialog.returnValue);
  openBtn.focus(); // Explicit guarantee across all browsers!
});`,
        caption: 'One `<dialog>` eliminates hundreds of lines of brittle focus-trap and `z-index` portal hacks!',
        annotations: [
          { line: 3, note: '`.showModal()` makes background inert and enables native Escape close (unlike `.show()`!).' },
          { line: 5, note: 'Forms with `<form method="dialog">` close automatically passing clicked button `value` as `returnValue`.' },
        ],
      },
      {
        id: 'EX-L09-04-B',
        label: 'Roving Tabindex Helper For Arrow-Key Lists',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Node v22',
        verification: 'verified_node_v22',
        code: `function nextRovingIndex(current, key, length) {
  if (length <= 0) return -1;
  if (key === 'ArrowRight' || key === 'ArrowDown') return (current + 1) % length;
  if (key === 'ArrowLeft' || key === 'ArrowUp') return (current - 1 + length) % length;
  if (key === 'Home') return 0;
  if (key === 'End') return length - 1;
  return current;
}
console.log(nextRovingIndex(0, 'ArrowLeft', 5), nextRovingIndex(4, 'ArrowRight', 5));`,
        expectedOutput: '4 0',
        caption: 'Pure modular index math wraps smoothly from first to last item and handles `Home`/`End` consistently.',
        annotations: [
          { line: 4, note: 'Adding `+ length` before `% length` avoids negative `-1` remainder in JS!' },
        ],
      },
    ],
    whenToUse: ['`<dialog>` for modals/confirmations; roving tabindex for tablists, horizontal media rows (ST-04), toolbars, and comboboxes.'],
    whenNotToUse: ['Never put `tabindex="5"` positive values (destroys natural document Tab order!). Only use `0` (natural) or `-1` (programmatic focus).'],
    alternatives: [{ name: 'HTML Popover API (`popover="auto"`)', tradeoffs: 'Light-dismiss non-modal menus/tooltips in the top layer without inerting the background page.' }],
    commonMistakes: ['Building clickable `<div onclick>` instead of native `<button>` (loses Enter/Space, role, and focus ring automatically!).'],
    edgeCases: ['Always verify `dialog.showModal()` is called only when closed (`if (!dialog.open)`) or it throws `InvalidStateError`.'],
    realWorldUse: 'Netflix detail modal (ST-04), Trace Search modal (`searchModal.ts`), and accessible multi-step error summaries (ST-08).',
    revisionSummary: ['Prefer native `<dialog>.showModal()` over `<div>` modal hacks.', 'Only use `tabindex="0"` or `"-1"` — never positive integers.', 'Restore focus to the triggering button when dialogs close.'],
    linkedQuestionIds: [],
    sources: ['SRC-WHATWG-HTML', 'SRC-W3C', 'SRC-MDN'],
  },
  {
    id: 'LES-09-05',
    chapterId: 'CH09',
    order: 5,
    title: 'Modern Observers (`Intersection`, `Resize`, `Mutation`) & Shadow DOM',
    tier: 'intermediate',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['W3C', 'WHATWG'],
    prerequisites: ['LES-09-03'],
    openingProblem: {
      scenario: 'Attaching a `window.addEventListener("scroll", ...)` handler that calls `getBoundingClientRect()` on 50 images on every scroll pixel drops mobile frame rates to 18 FPS.',
      question: 'How do modern web apps detect viewport visibility and element resizes cleanly off the hot scroll loop?',
      reveal: 'Use **`IntersectionObserver`** for viewport entry/exit (lazy loading, infinite sentinels) and **`ResizeObserver`** for container size changes — both run asynchronously without forcing synchronous scroll thrashing!',
    },
    whatItIs: 'The three native DOM observers replace brittle polling timers: **`IntersectionObserver`** (visibility vs viewport/scroll box + `rootMargin`), **`ResizeObserver`** (element box size changes independent of `window.resize`), and **`MutationObserver`** (DOM subtree/attribute edits). Meanwhile **Shadow DOM** encapsulates Web Component markup/CSS internally while projecting caller content through `<slot>`.',
    whyItExists: 'Observing declaratively lets browsers coalesce layout measurements natively once per frame instead of flooding JavaScript with 120 synchronous scroll callbacks per second.',
    internals: 'Every observer MUST be cleaned up with `.disconnect()` when the component unmounts — otherwise it retains strong references to observed DOM nodes preventing garbage collection!',
    examples: [
      {
        id: 'EX-L09-05-A',
        label: 'Lazy Image Observer With Clean Unobserve & Cleanup',
        role: 'reference',
        language: 'js',
        runtimeLabel: 'Browser Observer API (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `const io = new IntersectionObserver(
  (entries, obs) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const img = entry.target;
      img.src = img.dataset.src;
      obs.unobserve(img); // Stop watching once triggered!
    }
  },
  { rootMargin: '200px 0px' }
);`,
        caption: '`rootMargin: "200px 0px"` starts loading images 200px BEFORE they scroll on screen so users never wait on blanks.',
        annotations: [
          { line: 7, note: 'Unobserve immediately after loading to eliminate redundant callbacks forever.' },
          { line: 10, note: 'Positive vertical margin preloads seamlessly ahead of slow thumb scrolling.' },
        ],
      },
      {
        id: 'EX-L09-05-B',
        label: 'Custom Element Lifecycle Cleanup Pattern',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Browser Custom Elements (Illustrative)',
        verification: 'spec_reasoned_browser',
        code: `class StatusBadge extends HTMLElement {
  connectedCallback() {
    this._ac = new AbortController();
    this.addEventListener('click', () => this.toggleAttribute('active'), { signal: this._ac.signal });
  }
  disconnectedCallback() {
    this._ac?.abort(); // Removes listener cleanly on unmount!
  }
}`,
        caption: 'Pairing `AbortController` with `connectedCallback`/`disconnectedCallback` eliminates listener leaks completely.',
        annotations: [
          { line: 4, note: 'Passing `{ signal }` tears down every listener in one `.abort()` call.' },
        ],
      },
    ],
    whenToUse: ['`IntersectionObserver` for lazy loading / active TOC highlight / feed sentinels; `ResizeObserver` for responsive Canvas/charts; `MutationObserver` only when integrating third-party DOM you do not own.'],
    whenNotToUse: ['Never use `MutationObserver` to re-implement your own app’s state updates — drive UI directly from data state instead.'],
    alternatives: [{ name: 'Native `<img loading="lazy">`', tradeoffs: 'Zero JS required for standard below-the-fold images (never put it on the hero LCP image!).' }],
    commonMistakes: ['Forgetting `io.disconnect()` / `ro.disconnect()` during SPA route swaps.', 'Assuming Shadow DOM provides security isolation (it is **style encapsulation**, NOT a security sandbox — page JS can inspect `open` shadow roots!).'],
    edgeCases: ['Updating an element’s own size synchronously inside `ResizeObserver` can trigger a `"ResizeObserver loop completed"` warning — wrap layout changes in `requestAnimationFrame`.'],
    realWorldUse: 'Netflix horizontal carousels (ST-04), Instagram cursor sentinel (ST-11), Google Maps HiDPI canvas resize (ST-07).',
    revisionSummary: ['Use native observers instead of polling `scroll` / `setInterval`.', 'Always call `.disconnect()` / `.abort()` on teardown.', 'Shadow DOM encapsulates CSS/DOM — NOT security!'],
    linkedQuestionIds: [],
    sources: ['SRC-W3C', 'SRC-WHATWG-DOM', 'SRC-MDN'],
  },
];
