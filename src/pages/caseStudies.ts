import { createCodeBlock } from '../components/codeBlock';
import { createDiagramViewer } from '../components/diagramViewer';
import { createEngLabCard } from '../components/engLabDemos';
import { CASE_STUDIES, IDIOM_COMPARISONS, LAYER_COMPARISONS } from '../data/case-studies';
import { ENG_LAB_SPECS } from '../data/eng-lab';
import { h } from '../utils/dom';

export function renderCaseStudiesPage(): HTMLElement {
  const categories = ['All', ...new Set(ENG_LAB_SPECS.map((s) => s.category))];
  let activeCat = 'All';
  const catBar = h('div', { className: 'filter-bar' });
  const demoGrid = h('div', { className: 'grid-2' });

  const renderDemos = () => {
    catBar.replaceChildren(
      ...categories.map((cat) =>
        h(
          'button',
          {
            type: 'button',
            className: 'pill',
            'aria-pressed': String(activeCat === cat),
            onClick: () => {
              activeCat = cat;
              renderDemos();
            },
          },
          cat === 'All' ? `All (${ENG_LAB_SPECS.length})` : cat
        )
      )
    );
    const list = activeCat === 'All' ? ENG_LAB_SPECS : ENG_LAB_SPECS.filter((s) => s.category === activeCat);
    demoGrid.replaceChildren(...list.map((s) => createEngLabCard(s)));
  };
  renderDemos();

  return h(
    'div',
    { className: 'page-enter' },
    h(
      'section',
      { className: 'page-hero' },
      h(
        'div',
        { className: 'page-hero-inner' },
        h('span', { className: 'eyebrow' }, 'Real-World Website Engineering Laboratory'),
        h('h1', null, 'Familiar interfaces, decoded & rebuilt'),
        h(
          'p',
          { className: 'lead' },
          '20 interactive first-party UI demos comparing Before (HTML/CSS only) vs After (+ JavaScript), plus 8 detailed hypothetical architectural reconstructions grounded in public WHATWG and W3C standards.'
        ),
        h(
          'div',
          { className: 'callout callout-amber' },
          h('span', { className: 'callout-title' }, 'Epistemic transparency label'),
          h('p', null, 'Every demo and snippet below is an original educational reconstruction showing how standard Web APIs solve the interaction — not proprietary source code from YouTube, Amazon, Google, WhatsApp, GitHub, Notion, or Netflix.')
        ),
        h('div', { className: 'row-wrap' }, h('a', { href: '/studios', className: 'btn btn-primary btn-sm' }, 'Open Full Website Engineering Studios →'))
      )
    ),
    h(
      'section',
      { className: 'section-tight' },
      h(
        'div',
        { className: 'container stack-lg' },
        // Phase 6: 20 Interactive Before/After Demos
        h(
          'section',
          { className: 'stack-md' },
          h('h2', null, `Interactive Engineering Lab (${ENG_LAB_SPECS.length} Before/After Demos)`),
          catBar,
          demoGrid
        ),
        h('h2', { className: 'section-border section-tight' }, '8 Deep Architectural Reconstructions'),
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
