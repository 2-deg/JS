import type { ConceptLesson } from '../../types/schema';

export const CH09_LESSONS: ConceptLesson[] = [
  {
    id: 'LES-09-01',
    chapterId: 'CH09',
    order: 1,
    title: 'DOM Events, Propagation (Capture → Target → Bubble), Delegation & FormData',
    tier: 'beginner',
    classification: 'core',
    readingMinutes: 6,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-01-03', 'LES-04-03'],
    openingProblem: {
      scenario: 'A todo list with 500 items attaches 500 separate click listeners. When the user adds item #501 dynamically, clicking its Delete button does nothing — because the listener was only attached to the original 500 items!',
      question: 'How do you handle clicks on 500 (or 50,000!) current and future list items with ONE single listener?',
      reveal: 'Use **Event Delegation**! Listen once on the stable parent `<ul>`, wait for the click to **bubble** up, and match the nearest button with `event.target.closest("[data-delete]")`.',
    },
    whatItIs: 'DOM events travel through three phases: **1. Capturing** (`window → document → ... → parent`), **2. Target** (the clicked element itself), and **3. Bubbling** (back up `parent → ... → window`). **`event.target`** is the innermost clicked element (maybe an SVG icon inside a button!), while **`event.currentTarget`** is the element holding your listener. **Event Delegation** attaches one listener to a container to handle dynamic children efficiently. For HTML forms, the built-in **`FormData(form)`** API reads every named input, checkbox, select, and file upload cleanly in one line!',
    whyItExists: 'Delegation slashes listener memory, handles dynamically inserted rows automatically, and simplifies cleanup (`AbortController` aborts 1 listener instead of 500). `FormData` eliminates repetitive `querySelector("#field").value` boilerplate and respects native HTML form semantics.',
    internals: 'Note two subtle distinctions: **`event.preventDefault()`** cancels the browser’s *default action* (like link navigation or form page reload), whereas **`event.stopPropagation()`** stops further *bubbling/capturing* across ancestors (use sparingly — global analytics and accessibility Escape handlers depend on bubbling!). Also remember `focus`/`blur` do NOT bubble (use **`focusin`/`focusout`** when delegating!).',
    examples: [
      {
        id: 'EX-L09-01-A',
        label: 'Event Delegation With closest() + FormData Submission',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Browser DOM (WHATWG)',
        verification: 'spec_reasoned_browser',
        code: `const list = document.querySelector('#todo-list');
const form = document.querySelector('#todo-form');

// 1. One delegated listener handles ALL current & future delete buttons:
list.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-delete-id]');
  if (!btn || !list.contains(btn)) return; // ignore clicks elsewhere or nested shadow
  deleteItem(btn.dataset.deleteId);
});

// 2. FormData reads named fields without manual per-input selectors:
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const title = String(data.get('title') ?? '').trim();
  if (title) addItem(title);
});`,
        caption: 'Use e.target.closest(...) so clicking an icon inside a <button> still matches the button reliably.',
        annotations: [
          { line: 6, note: 'Walks upward from the exact clicked node (even an inner <svg> icon!) to find the button.' },
          { line: 7, note: 'Verifies a match occurred inside THIS list container.' },
          { line: 13, note: 'Stops full-page browser reload while keeping Enter-key submit semantics intact!' },
          { line: 14, note: 'Collects all named controls (<input name="title">) natively, including files.' },
        ],
      },
    ],
    whenToUse: [
      'Use `el.textContent` and `DocumentFragment` when inserting DOM nodes safely and in one batched reflow.',
      'Use Event Delegation on lists/tables/grids and `FormData` on every `<form>`.',
    ],
    whenNotToUse: [
      'Never insert untrusted text with `innerHTML` (XSS!) — always use `textContent` or `document.createElement`.',
      'Avoid `event.stopPropagation()` globally unless a nested widget genuinely owns the interaction.',
    ],
    alternatives: [
      { name: 'Batch DOM writes with DocumentFragment', tradeoffs: 'Build 200 rows off-DOM inside a fragment, then append ONCE to trigger a single Layout/Paint cycle.' },
    ],
    commonMistakes: [
      'Checking `e.target.tagName === "BUTTON"` — breaks instantly when the user clicks an icon/span inside the button!',
      'Using `e.target.value` on `focus` delegation (use `focusin`/`focusout`, which bubble).',
      'Interleaving layout reads (`el.offsetHeight`) and style writes inside a loop (**layout thrashing**).',
    ],
    edgeCases: [
      'Passive listeners (`{ passive: true }`) on `touchstart`/`wheel` let the compositor scroll immediately without waiting for JS to check `preventDefault()`.',
      'Unchecked checkboxes are omitted completely from `FormData`!',
    ],
    realWorldUse: 'Trace itself uses `textContent`-only DOM builders (`h()`), `closest()` delegation, `AbortController`-free page mounts, and batched rendering.',
    crossCutting: {
      security: 'Zero `innerHTML` eliminates DOM XSS sinks completely.',
      accessibility: 'Always use real `<button>`/`<a>`/`<form>` and manage keyboard focus when closing modals or deleting rows.',
    },
    linkedQuestionIds: ['MCQ-09-01', 'DEBUG-09-01', 'CONCEPT-09-01', 'QB-09-M01'],
    revisionSummary: [
      'Phases: Capture → Target → Bubble (`preventDefault` ≠ `stopPropagation`).',
      'Delegate dynamic lists with `e.target.closest(selector)` and read forms with `new FormData(form)`.',
      'Batch DOM inserts (`DocumentFragment`) and use `textContent` to eliminate reflow churn and XSS.',
    ],
    sources: ['SRC-WHATWG-DOM', 'SRC-MDN', 'SRC-OWASP-DOMXSS'],
  },
  {
    id: 'LES-09-02',
    chapterId: 'CH09',
    order: 2,
    title: 'Web Components: Custom Elements Lifecycle & Shadow DOM Encapsulation',
    tier: 'advanced',
    classification: 'core',
    readingMinutes: 5,
    standardsTags: ['WHATWG', 'W3C'],
    prerequisites: ['LES-06-02', 'LES-09-01'],
    openingProblem: {
      scenario: 'An embeddable "Share widget" script drops CSS rules like `.btn { color: red }` onto host customer websites. Half the customers’ own buttons suddenly turn red!',
      question: 'How does the browser natively encapsulate a reusable UI component’s markup AND CSS with zero framework?',
      reveal: 'With **Web Components** — specifically **Custom Elements** (`class X extends HTMLElement`) paired with **Shadow DOM** (`this.attachShadow({ mode: "open" })`) and `<template>`/`<slot>`!',
    },
    whatItIs: 'Web Components combine three standard browser specs: (1) **Custom Elements** register reusable hyphenated tags (`<trace-badge>`) with four lifecycle callbacks: **`constructor()`** (initialize state/shadow — NO DOM reads/children yet), **`connectedCallback()`** (inserted into document — attach listeners/fetch), **`disconnectedCallback()`** (removed — tear down listeners/timers!), and **`attributeChangedCallback(name, oldVal, newVal)`** (only for names listed in `static observedAttributes`). (2) **Shadow DOM** attaches a scoped DOM subtree whose styles do not leak out and external classes do not leak in (inheritable properties like `color`/`font-family` and CSS custom properties `--brand` DO pass through!). (3) **`<template>` + `<slot>`** define inert reusable markup with projected light-DOM slots.',
    whyItExists: 'Design systems shared across React, Vue, Angular, and plain HTML pages (like YouTube’s `<ytd-*>` elements or GitHub’s `<relative-time>`) run natively everywhere without forcing one framework.',
    internals: 'Note that Shadow DOM is **style/DOM encapsulation, NOT a security sandbox**: same-origin scripts can still traverse `el.shadowRoot` (when `mode: "open"`), and even `mode: "closed"` can be intercepted if an attacker runs first. Use `::part()` CSS hooks when intentionally letting callers theme internal controls.',
    examples: [
      {
        id: 'EX-L09-02-A',
        label: 'Minimal Accessible Custom Element With Lifecycle Cleanup',
        role: 'realistic',
        language: 'js',
        runtimeLabel: 'Browser (WHATWG Custom Elements)',
        verification: 'spec_reasoned_browser',
        code: `class StatusPill extends HTMLElement {
  static observedAttributes = ['label'];
  #shadow = this.attachShadow({ mode: 'open' });
  #badge = document.createElement('span');

  constructor() {
    super();
    this.#shadow.append(this.#badge);
  }
  connectedCallback() {
    this.#badge.textContent = this.getAttribute('label') ?? 'Ready';
  }
  attributeChangedCallback(name, _oldVal, newVal) {
    if (name === 'label') this.#badge.textContent = newVal ?? 'Ready';
  }
}
customElements.define('status-pill', StatusPill);`,
        caption: 'Custom element tag names MUST contain a hyphen (`status-pill`) so they never collide with future HTML elements.',
        annotations: [
          { line: 2, note: 'Declares which attributes trigger attributeChangedCallback when updated.' },
          { line: 3, note: 'Attaches scoped Shadow DOM isolated from host CSS collisions.' },
          { line: 10, note: 'connectedCallback runs each time the node enters the document (also pair disconnectedCallback for listeners).' },
          { line: 17, note: 'Registers the tag globally once per document (duplicate define throws NotSupportedError).' },
        ],
      },
    ],
    whenToUse: [
      'Use Web Components for framework-agnostic design-system primitives, embeddable widgets, and third-party micro-frontends.',
    ],
    whenNotToUse: [
      'Avoid Shadow DOM for tiny server-rendered pages needing simple global CSS — Declarative Shadow DOM adds boilerplate.',
    ],
    alternatives: [
      { name: 'Semantic HTML + scoped CSS classes / `@layer`', tradeoffs: 'Simpler SSR, zero JS upgrade flash, works cleanly for single-app codebases.' },
    ],
    commonMistakes: [
      'Omitting the hyphen in the element name (`customElements.define("pill", ...)` throws `SyntaxError`).',
      'Attaching `window` listeners in `connectedCallback` without removing them in `disconnectedCallback`.',
    ],
    edgeCases: [
      'Custom Elements can fire `connectedCallback` multiple times when moved around the DOM (use `AbortController` recreated in `connectedCallback` and aborted in `disconnectedCallback`).',
    ],
    realWorldUse: 'YouTube UI shell, GitHub `<relative-time>`, Adobe Spectrum, and Lit design systems.',
    crossCutting: {
      accessibility: 'ID references (`aria-labelledby="foo"`) do NOT cross Shadow DOM boundaries reliably — keep labels and inputs inside the same root or use ElementInternals.',
    },
    linkedQuestionIds: ['MCQ-09-02', 'CONCEPT-09-02', 'QB-09-M02'],
    revisionSummary: [
      'Lifecycle: `constructor` → `connectedCallback` → `attributeChangedCallback` → `disconnectedCallback`.',
      'Shadow DOM isolates CSS/IDs (NOT security!); tag names must contain a hyphen.',
      'CSS custom properties (`--var`) pierce Shadow DOM for clean theming.',
    ],
    sources: ['SRC-WHATWG-DOM', 'SRC-MDN', 'SRC-W3C'],
  },
];
