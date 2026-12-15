import { createCodeBlock } from '../components/codeBlock';
import { createDiagramViewer } from '../components/diagramViewer';
import { CASE_STUDIES, IDIOM_COMPARISONS, LAYER_COMPARISONS } from '../data/case-studies';
import { h } from '../utils/dom';

export function renderCaseStudiesPage(): HTMLElement {
  return h(
    'div',
    { className: 'page-enter' },
    h(
      'section',
      { className: 'page-hero' },
      h(
        'div',
        { className: 'page-hero-inner' },
        h('span', { className: 'eyebrow' }, 'Real Websites as Architectural Case Studies'),
        h('h1', null, 'Familiar interfaces, decoded'),
        h(
          'p',
          { className: 'lead' },
          'Eight hypothetical educational reconstructions grounded in public WHATWG and W3C standards. No proprietary source code is ever inferred or claimed.'
        ),
        h(
          'div',
          { className: 'callout callout-amber' },
          h('span', { className: 'callout-title' }, 'Epistemic transparency label'),
          h('p', null, 'Every snippet below is an original illustrative reconstruction showing how standard Web APIs solve the interaction — not proprietary code from YouTube, Amazon, Google, WhatsApp, GitHub, or Netflix.')
        )
      )
    ),
    h(
      'section',
      { className: 'section-tight' },
      h(
        'div',
        { className: 'container stack-lg' },
        ...CASE_STUDIES.map((cs) =>
          h(
            'article',
            { className: 'sheet stack-md', id: cs.id },
            h(
              'div',
              { className: 'row-between' },
              h(
                'div',
                { className: 'stack-sm' },
                h('div', { className: 'row-wrap' }, h('span', { className: 'badge badge-browser' }, `Case 0${cs.number}`), ...cs.relatedChapters.map((c) => h('a', { href: `/chapters/${c.toLowerCase()}`, className: 'badge badge-core' }, c))),
                h('h2', null, cs.title),
                h('p', null, cs.familiarInterface)
              )
            ),
            h('p', { className: 'manifesto-desc' }, cs.epistemicLabel),
            h(
              'div',
              { className: 'grid-2' },
              h('div', { className: 'sheet-flat stack-sm' }, h('h4', null, 'User Action -> Browser Event'), h('p', null, `${cs.userAction} -> ${cs.browserEvent}`)),
              h('div', { className: 'sheet-flat stack-sm' }, h('h4', null, 'State Transition'), h('p', null, cs.stateTransition)),
              h('div', { className: 'sheet-flat stack-sm' }, h('h4', null, 'UI Update'), h('p', null, cs.uiUpdate)),
              h('div', { className: 'sheet-flat stack-sm' }, h('h4', null, 'Failure Handling'), h('p', null, cs.failureHandling))
            ),
            h('div', { className: 'row-wrap' }, h('strong', null, 'Key APIs: '), ...cs.apis.map((api) => h('span', { className: 'badge' }, api))),
            cs.diagramId ? createDiagramViewer(cs.diagramId) : null,
            createCodeBlock({
              code: cs.snippet,
              language: 'js',
              label: `Illustrative Reconstruction · ${cs.id}`,
              verification: 'illustrative_pattern',
              caption: `Alternative: ${cs.alternatives.join(' ')}`,
            })
          )
        ),
        // Layer comparisons
        h(
          'section',
          { className: 'stack-md section-border section-tight' },
          h('h2', null, 'When NOT to use JavaScript: Layer Comparison'),
          h(
            'div',
            { className: 'table-wrap' },
            h(
              'table',
              { className: 'data-table' },
              h('caption', null, 'Choosing the right web platform layer'),
              h('thead', null, h('tr', null, h('th', null, 'Layer'), h('th', null, 'Support'), h('th', null, 'Interactivity'), h('th', null, 'Perf & A11y'), h('th', null, 'Best Fit'), h('th', null, 'Inappropriate Fit'))),
              h(
                'tbody',
                null,
                ...LAYER_COMPARISONS.map((r) =>
                  h('tr', null, h('td', null, h('strong', null, r.layer)), h('td', null, r.browserSupport), h('td', null, r.interactivity), h('td', null, r.performanceA11y), h('td', null, r.bestFit), h('td', null, r.inappropriateFit))
                )
              )
            )
          )
        ),
        // Idiom comparisons
        h(
          'section',
          { className: 'stack-md section-border section-tight' },
          h('h2', null, 'Core JavaScript Idiom Comparisons'),
          h(
            'div',
            { className: 'table-wrap' },
            h(
              'table',
              { className: 'data-table' },
              h('caption', null, 'Default engineering recommendations & trade-offs'),
              h('thead', null, h('tr', null, h('th', null, 'Comparison'), h('th', null, 'Recommended Default'), h('th', null, 'Alternative'), h('th', null, 'Trade-offs'), h('th', null, 'Chapter'))),
              h(
                'tbody',
                null,
                ...IDIOM_COMPARISONS.map((r) =>
                  h(
                    'tr',
                    null,
                    h('td', null, h('strong', null, r.topic)),
                    h('td', null, r.recommended),
                    h('td', null, r.alternative),
                    h('td', null, r.tradeoffs),
                    h('td', null, h('a', { href: `/chapters/${r.relatedChapter.toLowerCase()}`, className: 'badge badge-core' }, r.relatedChapter))
                  )
                )
              )
            )
          )
        )
      )
    )
  );
}
