import { createDiagramViewer, DIAGRAM_SPECS } from '../components/diagramViewer';
import { createVisualizationById } from '../components/stepperWidgets';
import { VISUALIZATIONS_META } from '../data/visualizations';
import type { DiagramId, VisualizationId } from '../types/schema';
import { h } from '../utils/dom';

export function renderAtlasPage(focusVizId?: string): HTMLElement {
  const activeVizIds = VISUALIZATIONS_META.map((v) => v.id);
  let selectedViz: VisualizationId =
    focusVizId && activeVizIds.includes(focusVizId as VisualizationId)
      ? (focusVizId as VisualizationId)
      : 'VIZ-LOOP-02';

  const tabBar = h('div', { className: 'tabs-bar', role: 'tablist', 'aria-label': 'Interactive steppers' });
  const vizHost = h('div', { className: 'stack-md' });

  const renderTabs = () => {
    const meta = VISUALIZATIONS_META.find((v) => v.id === selectedViz)!;
    tabBar.replaceChildren(
      ...VISUALIZATIONS_META.map((v) =>
        h(
          'button',
          {
            type: 'button',
            className: 'tab-btn',
            role: 'tab',
            'aria-selected': String(v.id === selectedViz),
            onClick: () => {
              selectedViz = v.id;
              renderTabs();
            },
          },
          `${v.chapterId} · ${v.title.replace(' Stepper', '').replace(' Walker', '').replace(' Lab', '').replace(' Comparator', '')}`
        )
      )
    );
    vizHost.replaceChildren(
      h(
        'div',
        { className: 'row-between' },
        h('p', null, meta.subtitle),
        h('a', { href: `/chapters/${meta.chapterId.toLowerCase()}`, className: 'btn btn-sm' }, `Read ${meta.chapterId} →`)
      ),
      createVisualizationById(selectedViz)
    );
  };

  renderTabs();

  const diagramIds = Object.keys(DIAGRAM_SPECS) as DiagramId[];

  return h(
    'div',
    { className: 'page-enter' },
    h(
      'section',
      { className: 'page-hero' },
      h(
        'div',
        { className: 'page-hero-inner' },
        h('span', { className: 'eyebrow' }, 'Visual Knowledge System · Predefined JSON Traces'),
        h('h1', null, 'Visual Concept Atlas'),
        h(
          'p',
          { className: 'lead' },
          'Five predefined interactive state steppers powered strictly by static JSON fixtures, plus 19 theme-aware vector diagrams with accessible text alternatives and click-to-zoom.'
        )
      )
    ),
    h(
      'section',
      { className: 'section-tight' },
      h(
        'div',
        { className: 'container stack-lg' },
        h(
          'div',
          { className: 'stack-sm' },
          h('h2', null, 'Predefined Interactive Steppers'),
          h('p', { className: 'manifesto-desc' }, 'No arbitrary code is ever parsed or executed — every step is a pre-verified runtime snapshot.'),
          tabBar,
          vizHost
        ),
        h(
          'div',
          { className: 'stack-md section-border section-tight' },
          h('h2', null, `All ${diagramIds.length} Concept Diagrams`),
          h('div', { className: 'stack-lg' }, ...diagramIds.map((id) => createDiagramViewer(id)))
        )
      )
    )
  );
}
