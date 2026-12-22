import { iconArrowRight } from '../components/icons';
import { h } from '../utils/dom';
import { getContinueLearningTarget } from '../utils/learningNav';

const FIRST_LESSON_HREF = '/lessons/les-01-01';

function renderHeroVisual(): HTMLElement {
  return h(
    'figure',
    { className: 'hero-visual', 'aria-label': 'Inert example: input const number = 2, trace number + 3, result 5' },
    h(
      'figcaption',
      { className: 'hero-visual-head' },
      h('span', { className: 'hero-visual-title' }, 'Input → Trace → Result'),
      h('span', { className: 'hero-visual-note' }, 'Inert display · nothing runs')
    ),
    h(
      'div',
      { className: 'hero-trace-flow' },
      h(
        'div',
        { className: 'hero-trace-step hero-trace-input' },
        h('span', { className: 'hero-trace-label' }, 'Input'),
        h('code', { 'data-inert-code': 'true' }, 'const number = 2;')
      ),
      h('span', { className: 'hero-trace-arrow', 'aria-hidden': 'true' }, '→'),
      h(
        'div',
        { className: 'hero-trace-step hero-trace-op' },
        h('span', { className: 'hero-trace-label' }, 'Trace'),
        h('code', { 'data-inert-code': 'true' }, 'number + 3')
      ),
      h('span', { className: 'hero-trace-arrow', 'aria-hidden': 'true' }, '→'),
      h(
        'div',
        { className: 'hero-trace-step hero-trace-result' },
        h('span', { className: 'hero-trace-label' }, 'Result'),
        h('code', { 'data-inert-code': 'true' }, '5')
      )
    ),
    h(
      'p',
      { className: 'hero-visual-caption' },
      'An inert preview of the step-by-step thinking behind Trace — predict the result before you see it.'
    )
  );
}

export function renderHomePage(): HTMLElement {
  const next = getContinueLearningTarget();

  return h(
    'div',
    { className: 'page-enter' },
    // 1. Hero — one clear next step
    h(
      'section',
      { className: 'home-hero', 'aria-labelledby': 'home-hero-title' },
      h(
        'div',
        { className: 'container home-hero-grid' },
        h(
          'div',
          { className: 'stack-md' },
          h('span', { className: 'eyebrow' }, 'TRACE · JAVASCRIPT, VISUALLY'),
          h('h1', { id: 'home-hero-title' }, 'See how JavaScript actually works.'),
          h(
            'p',
            { className: 'lead' },
            'Learn through stories, diagrams, interactive simulations, and real-world projects—from web foundations to modern JavaScript.'
          ),
          h(
            'div',
            { className: 'row-wrap hero-actions' },
            h(
              'a',
              { href: FIRST_LESSON_HREF, className: 'btn btn-primary btn-lg' },
              'Start with web foundations',
              iconArrowRight(16)
            ),
            h('a', { href: '/projects', className: 'btn btn-lg' }, 'Explore projects')
          ),
          h(
            'p',
            { className: 'hero-hint' },
            'Begin with how the web works, then build up step by step — at your own pace, in your browser.'
          )
        ),
        renderHeroVisual()
      )
    ),

    // 2. Returning learners — pick up where you left off (only when progress exists)
    next.isReturning
      ? h(
          'section',
          { className: 'home-continue', 'aria-labelledby': 'home-continue-title' },
          h(
            'div',
            { className: 'container' },
            h(
              'div',
              { className: 'continue-card' },
              h(
                'div',
                { className: 'stack-xs' },
                h('span', { className: 'eyebrow' }, 'Welcome back'),
                h('h2', { id: 'home-continue-title' }, `Pick up where you left off`),
                h('p', { className: 'manifesto-desc' }, `${next.sublabel}`)
              ),
              h(
                'div',
                { className: 'row-wrap' },
                h('a', { href: next.href, className: 'btn btn-primary' }, `${next.label} →`),
                h('a', { href: '/revision', className: 'btn' }, 'My Progress')
              ),
              h('progress', {
                className: 'trace-progress',
                max: next.totalChapters,
                value: next.completedCount,
                'aria-label': 'Overall chapter completion progress',
              })
            )
          )
        )
      : null,

    // 3. Value proposition — See it / Practice it / Build it
    h(
      'section',
      { className: 'section', 'aria-labelledby': 'home-value-title' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'home-section-head' },
          h(
            'div',
            { className: 'stack-xs' },
            h('span', { className: 'eyebrow' }, 'How Trace works'),
            h('h2', { id: 'home-value-title' }, 'Learn by seeing, practicing, and building')
          )
        ),
        h(
          'div',
          { className: 'home-card-grid' },
          h(
            'article',
            { className: 'value-card value-card-see' },
            h('h3', null, 'See it'),
            h('p', null, 'Understand JavaScript through diagrams, stories, and visual simulations.')
          ),
          h(
            'article',
            { className: 'value-card value-card-practice' },
            h('h3', null, 'Practice it'),
            h('p', null, 'Reinforce each concept with questions, quizzes, and guided exercises.')
          ),
          h(
            'article',
            { className: 'value-card value-card-build' },
            h('h3', null, 'Build it'),
            h('p', null, 'Apply your knowledge through progressive projects and real-world studios.')
          )
        )
      )
    ),

    // 4. Learning paths — three real routes
    h(
      'section',
      { className: 'section section-border', 'aria-labelledby': 'home-paths-title' },
      h(
        'div',
        { className: 'container' },
        h(
          'div',
          { className: 'home-section-head' },
          h(
            'div',
            { className: 'stack-xs' },
            h('span', { className: 'eyebrow' }, 'Choose your path'),
            h('h2', { id: 'home-paths-title' }, 'Start learning, explore, or build')
          )
        ),
        h(
          'div',
          { className: 'home-card-grid' },
          h(
            'a',
            { href: '/roadmap', className: 'card-interactive path-card' },
            h('span', { className: 'badge badge-core' }, 'Curriculum'),
            h('h3', null, 'Start learning'),
            h('p', null, 'Begin with web foundations and JavaScript basics.'),
            h('span', { className: 'path-cta' }, 'View the curriculum →')
          ),
          h(
            'a',
            { href: '/atlas', className: 'card-interactive path-card' },
            h('span', { className: 'badge badge-browser' }, 'Interactive Labs'),
            h('h3', null, 'Explore the labs'),
            h('p', null, 'Trace code visually and experiment with predefined simulations.'),
            h('span', { className: 'path-cta' }, 'Open the labs →')
          ),
          h(
            'a',
            { href: '/projects', className: 'card-interactive path-card' },
            h('span', { className: 'badge badge-verified' }, 'Projects'),
            h('h3', null, 'Build projects'),
            h('p', null, 'Turn your knowledge into working project ideas.'),
            h('span', { className: 'path-cta' }, 'Browse projects →')
          )
        )
      )
    ),

    // 5. Final call to action
    h(
      'section',
      { className: 'final-cta', 'aria-labelledby': 'home-cta-title' },
      h(
        'div',
        { className: 'container final-cta-inner' },
        h('h2', { id: 'home-cta-title' }, 'Stop guessing. Start tracing.'),
        h(
          'p',
          { className: 'final-cta-lead' },
          'Your first lesson takes just a few minutes — and shows you exactly how the web works.'
        ),
        h(
          'a',
          { href: FIRST_LESSON_HREF, className: 'btn btn-primary btn-lg final-cta-btn' },
          'Begin your first lesson',
          iconArrowRight(16)
        )
      )
    )
  );
}
