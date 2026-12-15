import { iconArrowRight } from '../components/icons';
import { renderCastAvatar } from '../components/storyCast';
import { createEventLoopStepper } from '../components/stepperWidgets';
import { TRACE_CREW } from '../data/characters';
import { h } from '../utils/dom';
import { progressStore } from '../utils/storage';

const CORE_ANALOGIES = [
  {
    chapter: 'CH02',
    title: 'Lockers & Sticky-Notes',
    metaphor: 'A variable holds a sticky-note with a locker number. const laminates the note so you cannot rewrite the number — it does NOT padlock the locker door.',
    breakNote: 'Object identity checks (===) compare locker numbers, never matching contents.',
  },
  {
    chapter: 'CH04',
    title: 'Backpack of Walkie-Talkies',
    metaphor: 'A closure carries live walkie-talkies tuned to outer Lexical Environment bindings — NOT frozen photocopies of variable values.',
    breakNote: 'Engines may optimize out unreferenced outer bindings so GC can reclaim them.',
  },
  {
    chapter: 'CH08',
    title: 'Chef & VIP Garnish Tray',
    metaphor: 'One chef drains the entire VIP Microtask Queue before taking the next main Task ticket or painting a frame.',
    breakNote: 'Promises are NOT extra chefs (threads); new Promise(fn) executes fn synchronously.',
  },
  {
    chapter: 'CH09',
    title: 'Building Receptionist',
    metaphor: 'Station one listener in the lobby (<ul>) inspecting event.target.closest() rather than 1,000 guards at every door.',
    breakNote: 'focus, blur, scroll, and mouseenter do not bubble — use focusin or capture.',
  },
];

const FEATURE_LABS = [
  {
    tag: '42 Visualizers · 18/18 Ch',
    title: 'Interactive Concept Lab',
    desc: 'Play, scrub, inspect Stack/Heap frames, and compare execution models across 5 bespoke steppers and 37 JSON simulators covering every chapter.',
    href: '/atlas',
    cta: 'Open Concept Lab',
  },
  {
    tag: '18 Studios + 20 Demos',
    title: 'Real-World Engineering Studios',
    desc: 'End-to-end architecture walkthroughs (YouTube, Search, Checkout, Gmail, Trace LMS, AI Chat) with annotated code, failure matrices & live UI demos.',
    href: '/studios',
    cta: 'Open Engineering Studios',
  },
  {
    tag: '668 Unique Questions',
    title: 'Assessment & Practice Engine',
    desc: '208 MCQs with distinct option rationales, 90 open-ended conceptual, 98 predict-output, 99 coding rubrics, 61 debugging, 58 scenario & 54 interview items.',
    href: '/practice',
    cta: 'Start Practice',
  },
];

const TIER_BANDS = [
  { tier: 'Beginner · 7 Projects', range: 'CH01–CH05', desc: 'DOM semantics, bindings, closures, prototypes, and array pipelines — from Tip Calculator to Bookmark Manager.' },
  { tier: 'Intermediate · 7 Projects', range: 'CH06–CH12', desc: 'Async orchestration, AbortController search, Web Storage, Canvas, Accessibility, and event delegation architecture.' },
  { tier: 'Advanced · 7 Projects', range: 'CH13–CH18', desc: 'Realms, Workers, IndexedDB sync queues, CSP sanitizers, virtualization, and ES2026 spec-accurate systems.' },
];

export function renderHomePage(): HTMLElement {
  const state = progressStore.getState();
  const completedCount = state.completedChapters.length;
  const dueCount = progressStore.getDueReviews().length;
  const mcqTotal = Object.keys(state.mcqAttempts).length;
  const mcqCorrect = Object.values(state.mcqAttempts).filter((a) => a.correct).length;
  const streak = progressStore.getStreakDays();

  return h(
    'div',
    { className: 'page-enter' },
    // 1. Editorial Hero + Live Inert Event Loop Preview
    h(
      'section',
      { className: 'home-hero' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'home-hero-grid' },
          h(
            'div',
            { className: 'stack-md' },
            h('span', { className: 'eyebrow' }, 'ECMAScript 2026 · Zero Code Execution Platform'),
            h('h1', null, 'Stop guessing. Trace how JavaScript actually works.'),
            h(
              'p',
              { className: 'lead' },
              'An editorial learning studio built around mental models, recurring visual characters, inert execution simulators, and real website architecture — from web foundations to realms and ES2026.'
            ),
            h(
              'div',
              { className: 'row-wrap' },
              h('a', { href: '/roadmap', className: 'btn btn-primary' }, 'Explore 18-Chapter Roadmap', iconArrowRight(16)),
              h('a', { href: '/atlas', className: 'btn' }, 'Open Concept Lab')
            ),
            h(
              'div',
              { className: 'row-wrap' },
              h('span', { className: 'badge badge-core' }, '18 Chapters · 94 Lessons'),
              h('span', { className: 'badge badge-browser' }, '62 Visualizers · 101 SVGs'),
              h('span', { className: 'badge badge-verified' }, '668 Questions'),
              h('span', { className: 'badge' }, '18 Studios · 21 Projects')
            )
          ),
          createEventLoopStepper(true)
        )
      )
    ),
    // 2. Manifesto Strip (Learning Philosophy)
    h(
      'section',
      { className: 'manifesto-strip', 'aria-label': 'Learning philosophy' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'manifesto-items' },
          h(
            'div',
            { className: 'manifesto-item' },
            h('span', { className: 'manifesto-label' }, '01 · Zero Learner Code Execution'),
            h('span', { className: 'manifesto-desc' }, 'No eval, no sandboxes, no trial-and-error guessing. Code is inert tokenized text so you master tracing.')
          ),
          h(
            'div',
            { className: 'manifesto-item' },
            h('span', { className: 'manifesto-label' }, '02 · Predict Before Explanation'),
            h('span', { className: 'manifesto-desc' }, 'Every chapter opens with a recognizable web bug and asks for a hypothesis before revealing the spec.')
          ),
          h(
            'div',
            { className: 'manifesto-item' },
            h('span', { className: 'manifesto-label' }, '03 · Private, Local-Only Mastery'),
            h('span', { className: 'manifesto-desc' }, 'Mastery math, streaks, goals, notes, and spaced repetition stay strictly inside your browser storage.')
          )
        )
      )
    ),
    // 3. Honest Local Progress Snapshot
    h(
      'section',
      { className: 'section-tight' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'stats-grid' },
          h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, `${completedCount}/18`), h('span', { className: 'stat-label' }, 'Chapters completed')),
          h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, mcqTotal ? `${mcqCorrect}/${mcqTotal}` : '0'), h('span', { className: 'stat-label' }, 'MCQs matched key')),
          h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, `${streak}d`), h('span', { className: 'stat-label' }, 'Honest local streak')),
          h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, String(dueCount)), h('span', { className: 'stat-label' }, 'Spaced reviews due'))
        )
      )
    ),
    // 4. Visual Labs Showcase (Concept Lab, Engineering Lab, Practice Engine)
    h(
      'section',
      { className: 'section section-border' },
      h(
        'div',
        { className: 'container stack-lg' },
        h(
          'div',
          { className: 'stack-sm' },
          h('span', { className: 'eyebrow' }, 'Three Hands-On Studios'),
          h('h2', null, 'See every layer before you write a line'),
          h('p', { className: 'lead' }, 'Built with predefined JSON state machines and pure semantic DOM — zero opaque magic.')
        ),
        h(
          'div',
          { className: 'grid-3' },
          ...FEATURE_LABS.map((lab) =>
            h(
              'article',
              { className: 'sheet stack-sm' },
              h('span', { className: 'badge badge-browser' }, lab.tag),
              h('h3', null, lab.title),
              h('p', null, lab.desc),
              h('a', { href: lab.href, className: 'btn btn-sm' }, lab.cta, iconArrowRight(14))
            )
          )
        )
      )
    ),
    // 5. Meet the Trace Crew (Storytelling Cast)
    h(
      'section',
      { className: 'section section-border' },
      h(
        'div',
        { className: 'container stack-lg' },
        h(
          'div',
          { className: 'row-between' },
          h(
            'div',
            { className: 'stack-sm' },
            h('span', { className: 'eyebrow' }, 'Visual Storytelling Cast'),
            h('h2', null, 'Ten recurring characters demystify runtime internals')
          ),
          h('a', { href: '/story', className: 'btn' }, 'Meet all 10 characters', iconArrowRight(15))
        ),
        h(
          'div',
          { className: 'grid-3' },
          ...TRACE_CREW.slice(0, 3).map((member) =>
            h(
              'article',
              { className: 'sheet stack-sm' },
              h('div', { className: 'row-wrap' }, renderCastAvatar(member.id, 'calm', 56), h('div', { className: 'stack-sm' }, h('h3', null, member.name), h('span', { className: 'badge badge-core' }, member.role))),
              h('p', { className: 'manifesto-desc' }, member.tagline)
            )
          )
        )
      )
    ),
    // 6. Core Mental Models / Analogies with Explicit Boundaries
    h(
      'section',
      { className: 'section section-border' },
      h(
        'div',
        { className: 'container stack-lg' },
        h(
          'div',
          { className: 'stack-sm' },
          h('span', { className: 'eyebrow' }, 'Nontraditional Teaching System'),
          h('h2', null, 'Analogies with explicit boundaries'),
          h('p', { className: 'lead' }, 'Every analogy accelerates understanding — and every analogy breaks somewhere. We always state where so myths never stick.')
        ),
        h(
          'div',
          { className: 'grid-2' },
          ...CORE_ANALOGIES.map((a) =>
            h(
              'article',
              { className: 'sheet stack-sm' },
              h(
                'div',
                { className: 'row-between' },
                h('h3', null, a.title),
                h('a', { href: `/chapters/${a.chapter.toLowerCase()}`, className: 'badge badge-core' }, a.chapter)
              ),
              h('p', null, a.metaphor),
              h(
                'div',
                { className: 'callout callout-amber' },
                h('span', { className: 'callout-title' }, 'Where it breaks'),
                h('p', null, a.breakNote)
              )
            )
          )
        )
      )
    ),
    // 7. Progressive Path & Launch CTA
    h(
      'section',
      { className: 'section section-border' },
      h(
        'div',
        { className: 'container stack-lg' },
        h(
          'div',
          { className: 'grid-3' },
          ...TIER_BANDS.map((b) =>
            h(
              'article',
              { className: 'sheet-flat stack-sm' },
              h('span', { className: 'badge badge-core' }, b.range),
              h('h3', null, b.tier),
              h('p', { className: 'manifesto-desc' }, b.desc)
            )
          )
        ),
        h(
          'div',
          { className: 'sheet row-between' },
          h(
            'div',
            { className: 'stack-sm' },
            h('h2', null, 'Ready to trace from the ground up?'),
            h('p', null, 'Start with CH01: Web Foundations & Browser Architecture, check your local mastery dashboard, or jump straight into Closures (CH04) or Event Loop (CH08).')
          ),
          h(
            'div',
            { className: 'row-wrap' },
            h('a', { href: '/chapters/ch01', className: 'btn btn-primary' }, 'Start CH01'),
            h('a', { href: '/projects', className: 'btn' }, 'Explore 21 Projects'),
            h('a', { href: '/revision', className: 'btn' }, 'Mastery Dashboard')
          )
        )
      )
    )
  );
}
