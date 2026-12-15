import { iconArrowRight } from '../components/icons';
import { createEventLoopStepper } from '../components/stepperWidgets';
import { CASE_STUDIES } from '../data/case-studies';
import { CHAPTERS, TOTAL_STUDY_HOURS } from '../data/chapters';
import { PROJECTS } from '../data/projects';
import { QUESTIONS } from '../data/questions';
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

export function renderHomePage(): HTMLElement {
  const state = progressStore.getState();
  const completedCount = state.completedChapters.length;
  const dueCount = progressStore.getDueReviews().length;
  const mcqTotal = Object.keys(state.mcqAttempts).length;
  const mcqCorrect = Object.values(state.mcqAttempts).filter((a) => a.correct).length;

  return h(
    'div',
    { className: 'page-enter' },
    // Hero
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
              'An editorial learning studio built around mental models, explicit analogies, manual execution traces, and real website architecture — from web foundations to realms and ES2026.'
            ),
            h(
              'div',
              { className: 'row-wrap' },
              h('a', { href: '/roadmap', className: 'btn btn-primary' }, 'Explore 18-Chapter Roadmap', iconArrowRight(16)),
              h('a', { href: '/atlas', className: 'btn' }, 'Open Visual Atlas')
            ),
            h(
              'div',
              { className: 'row-wrap' },
              h('span', { className: 'badge badge-core' }, `${CHAPTERS.length} Chapters`),
              h('span', { className: 'badge badge-browser' }, `${TOTAL_STUDY_HOURS} Study Hours`),
              h('span', { className: 'badge badge-verified' }, `${QUESTIONS.length} Verified Items`),
              h('span', { className: 'badge' }, `${PROJECTS.length} Projects`)
            )
          ),
          createEventLoopStepper(true)
        )
      )
    ),
    // Manifesto Strip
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
            h('span', { className: 'manifesto-desc' }, 'No eval, no sandboxes, no trial-and-error guessing. Code is inert text — you build durable tracing skill.')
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
            h('span', { className: 'manifesto-label' }, '03 · Private, Local-Only Progress'),
            h('span', { className: 'manifesto-desc' }, 'Bookmarks, confidence ratings, notes, and spaced repetition live strictly inside your browser storage.')
          )
        )
      )
    ),
    // Progress Snapshot
    h(
      'section',
      { className: 'section-tight' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'stats-grid' },
          h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, `${completedCount}/${CHAPTERS.length}`), h('span', { className: 'stat-label' }, 'Chapters completed')),
          h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, mcqTotal ? `${mcqCorrect}/${mcqTotal}` : '0'), h('span', { className: 'stat-label' }, 'MCQs matched key')),
          h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, String(state.bookmarkedChapters.length)), h('span', { className: 'stat-label' }, 'Bookmarks saved')),
          h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, String(dueCount)), h('span', { className: 'stat-label' }, 'Spaced reviews due'))
        )
      )
    ),
    // Core Mental Models / Analogies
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
    // Case Studies Teaser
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
            h('span', { className: 'eyebrow' }, 'Real Websites as Architecture'),
            h('h2', null, 'How familiar interfaces map to Web APIs')
          ),
          h('a', { href: '/case-studies', className: 'btn' }, 'View all 8 case studies', iconArrowRight(15))
        ),
        h(
          'div',
          { className: 'grid-3' },
          ...CASE_STUDIES.slice(0, 3).map((cs) =>
            h(
              'article',
              { className: 'sheet stack-sm' },
              h('span', { className: 'badge badge-browser' }, `Case 0${cs.number}`),
              h('h3', null, cs.title),
              h('p', null, cs.familiarInterface),
              h('div', { className: 'row-wrap' }, ...cs.apis.slice(0, 2).map((api) => h('span', { className: 'badge' }, api)))
            )
          )
        )
      )
    ),
    // First Step CTA
    h(
      'section',
      { className: 'section section-border' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'sheet-flat row-between' },
          h(
            'div',
            { className: 'stack-sm' },
            h('h2', null, 'Ready to trace from the ground up?'),
            h('p', null, 'Start with CH01: Web Foundations & Browser Architecture, or jump straight into Closures (CH04) or the Event Loop (CH08).')
          ),
          h(
            'div',
            { className: 'row-wrap' },
            h('a', { href: '/chapters/ch01', className: 'btn btn-primary' }, 'Start CH01'),
            h('a', { href: '/practice', className: 'btn' }, 'Browse Practice Bank')
          )
        )
      )
    )
  );
}
