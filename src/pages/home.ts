import { iconArrowRight } from '../components/icons';
import { createEventLoopStepper } from '../components/stepperWidgets';
import { renderCastAvatar } from '../components/storyCast';
import { CHAPTER_META } from '../data/chapter-meta';
import { STUDIO_SUMMARIES } from '../data/studios/summaries';
import { h } from '../utils/dom';
import { getContinueLearningTarget } from '../utils/learningNav';
import { progressStore } from '../utils/storage';

const ROADMAP_TIERS = [
  {
    tier: 'Foundations',
    range: 'CH01 – CH06',
    href: '/chapters/ch01',
    desc: 'Web architecture, values & coercion, functions, closures, collections, and prototypes.',
  },
  {
    tier: 'Browser & Async',
    range: 'CH07 – CH12',
    href: '/chapters/ch07',
    desc: 'Modules, iterators, the Event Loop, DOM, networking, offline storage, and dev tooling.',
  },
  {
    tier: 'Systems & Spec',
    range: 'CH13 – CH18',
    href: '/chapters/ch13',
    desc: 'Testing, web security, Core Web Vitals, architecture, Node/TS, and ECMAScript 2026.',
  },
];

const FEATURED_STUDIO_SLUGS = ['youtube', 'checkout', 'trace-lms'];

export function renderHomePage(): HTMLElement {
  const next = getContinueLearningTarget();
  const state = progressStore.getState();
  const completedSet = new Set(state.completedChapters);
  const completedPct = Math.round((next.completedCount / next.totalChapters) * 100);
  const attemptedQs = Object.keys(state.mcqAttempts).length;
  const projectChecksDone = Object.values(state.projectChecks).reduce((sum, arr) => sum + arr.length, 0);
  const featuredStudios = STUDIO_SUMMARIES.filter((s) => FEATURED_STUDIO_SLUGS.includes(s.slug));

  return h(
    'div',
    { className: 'page-enter' },
    // 1. Hero Section
    h(
      'section',
      { className: 'home-hero' },
      h(
        'div',
        { className: 'container home-hero-grid' },
        h(
          'div',
          { className: 'stack-md' },
          h('span', { className: 'eyebrow' }, 'Digital JavaScript Textbook & Lab'),
          h('h1', null, 'Stop guessing. Trace how JavaScript actually works.'),
          h(
            'p',
            { className: 'lead' },
            'A calm, structured curriculum from URL resolution to ECMAScript 2026 — taught through mental models, annotated code, real website reconstructions, and zero learner code execution.'
          ),
          h(
            'div',
            { className: 'row-wrap' },
            h(
              'a',
              { href: next.href, className: 'btn btn-primary' },
              next.isReturning ? next.label : 'Start Learning',
              iconArrowRight(16)
            ),
            h('a', { href: next.isReturning ? '/roadmap' : '/studios', className: 'btn' }, next.isReturning ? 'Browse Roadmap' : 'Explore Studios')
          ),
          next.isReturning
            ? h('p', { className: 'manifesto-desc' }, `Next up: ${next.sublabel}`)
            : h('p', { className: 'manifesto-desc' }, '18 chapters · 94 lessons · 18 studios · progress stays local in your browser.')
        ),
        createEventLoopStepper(true)
      )
    ),

    // 2. Beginner-to-Advanced Learning Roadmap
    h(
      'section',
      { className: 'section' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'home-section-head' },
          h(
            'div',
            { className: 'stack-xs' },
            h('span', { className: 'eyebrow' }, 'Structured Path'),
            h('h2', null, 'Beginner to advanced roadmap')
          ),
          h('a', { href: '/roadmap', className: 'nav-link' }, 'View all 18 chapters →')
        ),
        h(
          'div',
          { className: 'grid-3' },
          ...ROADMAP_TIERS.map((stage, i) => {
            const chIds = i === 0 ? CHAPTER_META.slice(0, 6) : i === 1 ? CHAPTER_META.slice(6, 12) : CHAPTER_META.slice(12, 18);
            const doneInTier = chIds.filter((c) => completedSet.has(c.id)).length;
            return h(
              'a',
              { href: stage.href, className: 'card-interactive' },
              h(
                'div',
                { className: 'row-between' },
                h('span', { className: 'badge badge-core' }, stage.range),
                doneInTier > 0 ? h('span', { className: 'mono-meta' }, `${doneInTier}/${chIds.length} done`) : null
              ),
              h('h3', null, `${i + 1}. ${stage.tier}`),
              h('p', null, stage.desc)
            );
          })
        )
      )
    ),

    // 3. Featured Engineering Studios
    h(
      'section',
      { className: 'section section-border' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'home-section-head' },
          h(
            'div',
            { className: 'stack-xs' },
            h('span', { className: 'eyebrow' }, 'Real-World Architecture'),
            h('h2', null, 'Featured engineering studios')
          ),
          h('a', { href: '/studios', className: 'nav-link' }, 'All 18 studios →')
        ),
        h(
          'div',
          { className: 'grid-3' },
          ...featuredStudios.map((studio) =>
            h(
              'a',
              { href: `/studios/${studio.slug}`, className: 'card-interactive' },
              h('span', { className: 'badge badge-browser' }, studio.category),
              h('h3', null, studio.title),
              h('p', null, `${studio.inspiredBy} · ${studio.stageCount} stages · ~${studio.readingMinutes} min`)
            )
          )
        )
      )
    ),

    // 4. Selected Interactive Experiences
    h(
      'section',
      { className: 'section section-border' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'home-section-head' },
          h(
            'div',
            { className: 'stack-xs' },
            h('span', { className: 'eyebrow' }, 'Interactive Laboratory'),
            h('h2', null, 'See every concept in motion')
          )
        ),
        h(
          'div',
          { className: 'grid-3' },
          h(
            'a',
            { href: '/atlas', className: 'card-interactive' },
            h('span', { className: 'badge badge-core' }, 'Atlas & Labs'),
            h('h3', null, 'Visual Concept Lab'),
            h('p', null, 'Step through 62 deterministic visualizers and 101 semantic SVG diagrams without running untrusted code.')
          ),
          h(
            'a',
            { href: '/story', className: 'card-interactive' },
            h(
              'div',
              { className: 'row-wrap' },
              renderCastAvatar('pip', 'curious', 36),
              renderCastAvatar('vee', 'aha', 36),
              h('span', { className: 'badge' }, 'Trace Crew')
            ),
            h('h3', null, 'Illustrated Storyboards'),
            h('p', null, '54 short comic strips showing engine internals alongside explicit notes on where each metaphor stops.')
          ),
          h(
            'a',
            { href: '/practice', className: 'card-interactive' },
            h('span', { className: 'badge badge-verified' }, 'Retrieval Practice'),
            h('h3', null, 'Practice & Projects'),
            h('p', null, '668 diagnostic questions with option-level rationales plus 21 guided build clinics with rubrics.')
          )
        )
      )
    ),

    // 5. Learning Progress Preview
    h(
      'section',
      { className: 'section section-border' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'sheet stack-md' },
          h(
            'div',
            { className: 'row-between' },
            h(
              'div',
              { className: 'stack-xs' },
              h('span', { className: 'eyebrow' }, 'Your Local Progress'),
              h('h2', null, next.isReturning ? `${completedPct}% of curriculum completed` : 'Track your mastery privately')
            ),
            h('a', { href: '/revision', className: 'btn' }, 'Open My Learning')
          ),
          h('progress', {
            className: 'trace-progress',
            max: next.totalChapters,
            value: next.completedCount,
            'aria-label': 'Overall chapter completion progress',
          }),
          h(
            'div',
            { className: 'row-between' },
            h(
              'span',
              { className: 'manifesto-desc' },
              `${next.completedCount} / ${next.totalChapters} chapters · ${attemptedQs} MCQs checked · ${projectChecksDone} project checkpoints`
            ),
            h('a', { href: next.href, className: 'nav-link' }, `${next.label} →`)
          )
        )
      )
    )
  );
}
