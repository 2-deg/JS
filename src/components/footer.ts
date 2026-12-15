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
          h('h3', null, 'Trace — JavaScript Learning Platform'),
          h(
            'p',
            null,
            'Built around mental models, manual execution traces, analogies with explicit limits, and real web engineering — strictly without executing learner-submitted code.'
          ),
          h(
            'div',
            { className: 'row-wrap' },
            h('span', { className: 'badge badge-verified' }, 'Zero Code Execution'),
            h('span', { className: 'badge' }, 'Local-Only Progress'),
            h('span', { className: 'badge' }, 'ECMAScript 2026 Spec')
          )
        ),
        h(
          'div',
          { className: 'stack-sm' },
          h('h4', null, 'Curriculum'),
          h(
            'ul',
            { className: 'footer-links' },
            h('li', null, h('a', { href: '/roadmap' }, '18-Chapter Roadmap')),
            h('li', null, h('a', { href: '/atlas' }, 'Visual Concept Atlas')),
            h('li', null, h('a', { href: '/case-studies' }, 'Real Website Case Studies')),
            h('li', null, h('a', { href: '/projects' }, 'Project Library (P01–P09)'))
          )
        ),
        h(
          'div',
          { className: 'stack-sm' },
          h('h4', null, 'Practice & Reference'),
          h(
            'ul',
            { className: 'footer-links' },
            h('li', null, h('a', { href: '/practice' }, 'Question & Solution Bank')),
            h('li', null, h('a', { href: '/revision' }, 'Revision Center')),
            h('li', null, h('a', { href: '/glossary' }, 'Glossary')),
            h('li', null, h('a', { href: '/sources' }, 'Sources, Standards & Audit'))
          )
        )
      ),
      h(
        'div',
        { className: 'footer-bottom' },
        h('span', null, 'Zero accounts, zero analytics, zero eval/Function/sandbox execution. Progress stays strictly in your browser localStorage.'),
        h('span', null, 'Original prose CC-BY-4.0 · Original code MIT · Research baseline Dec 2026')
      )
    )
  );
}
