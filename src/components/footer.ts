import { h } from '../utils/dom';

export function createFooter(): HTMLElement {
  return h(
    'footer',
    { className: 'site-footer' },
    h(
      'div',
      { className: 'container' },
      h(
        'div',
        { className: 'footer-grid' },
        h(
          'div',
          { className: 'stack-sm' },
          h('h3', null, 'Trace'),
          h(
            'p',
            null,
            'A calm, textbook-grade JavaScript learning studio built around mental models, manual execution traces, and real web engineering — strictly zero learner code execution.'
          )
        ),
        h(
          'div',
          { className: 'stack-sm' },
          h('h4', null, 'Explore'),
          h(
            'ul',
            { className: 'footer-links' },
            h('li', null, h('a', { href: '/roadmap' }, 'Curriculum (18 Chapters · 94 Lessons)')),
            h('li', null, h('a', { href: '/atlas' }, 'Visual Atlas & Labs (62 · 132 Diagrams)')),
            h('li', null, h('a', { href: '/story' }, 'Trace Crew Stories (162 Panels)')),
            h('li', null, h('a', { href: '/studios' }, 'Engineering Studios (18)')),
            h('li', null, h('a', { href: '/case-studies' }, 'Before/After Demos (20 + 8)'))
          )
        ),
        h(
          'div',
          { className: 'stack-sm' },
          h('h4', null, 'Practice & Reference'),
          h(
            'ul',
            { className: 'footer-links' },
            h('li', null, h('a', { href: '/practice' }, 'Practice Bank (668 Items)')),
            h('li', null, h('a', { href: '/projects' }, 'Guided Projects (P01–P21)')),
            h('li', null, h('a', { href: '/revision' }, 'My Learning & Mastery')),
            h('li', null, h('a', { href: '/glossary' }, 'Glossary (266 Terms)')),
            h('li', null, h('a', { href: '/sources' }, 'Sources, Standards & Audit'))
          )
        )
      ),
      h(
        'div',
        { className: 'footer-bottom' },
        h('span', null, 'Zero accounts · Zero analytics · Progress stored locally in your browser · Zero eval / sandbox execution'),
        h('span', null, 'Original prose CC-BY-4.0 · Original code MIT · ECMAScript 2026 baseline')
      )
    )
  );
}
