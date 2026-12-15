import { renderConceptDiagram } from '../components/conceptDiagram';
import { createDiagramViewer, DIAGRAM_SPECS } from '../components/diagramViewer';
import { createLabPlayer } from '../components/labEngine';
import { createVisualizationById } from '../components/stepperWidgets';
import { EXTRA_DIAGRAMS } from '../data/diagrams-extra';
import { LAB_DOMAIN_LABELS, LAB_SIMULATIONS } from '../data/lab-sims';
import { VISUALIZATIONS_META } from '../data/visualizations';
import type { DiagramId, LabDomain, VisualizationId } from '../types/schema';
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

  // Phase 5 + TRACE 2.0 Phase 9: 37 Predefined JSON Concept Lab Simulations (total 42 interactive visualizers, 18/18 chapters!)
  let domainFilter: 'all' | LabDomain = 'all';
  let labQuery = '';
  let activeSimId = LAB_SIMULATIONS[0]?.id ?? '';

  const filterBar = h('div', { className: 'filter-bar' });
  const searchInput = h('input', {
    type: 'search',
    className: 'input',
    placeholder: `Search ${LAB_SIMULATIONS.length} concept simulations (e.g. closure, WeakMap, AbortController, CORS, Ring Buffer)…`,
    'aria-label': 'Search concept laboratory simulations',
  }) as HTMLInputElement;
  const simGrid = h('div', { className: 'lab-picker-grid' });
  const playerHost = h('div', { className: 'stack-md' });

  const renderLab = () => {
    const q = labQuery.trim().toLowerCase();
    const list = LAB_SIMULATIONS.filter((s) => {
      if (domainFilter !== 'all' && s.domain !== domainFilter) return false;
      if (!q) return true;
      return `${s.title} ${s.subtitle} ${s.chapterId} ${s.id}`.toLowerCase().includes(q);
    });

    if (list.length > 0 && !list.some((s) => s.id === activeSimId)) {
      activeSimId = list[0]!.id;
    }

    filterBar.replaceChildren(
      ...(['all', 'fundamentals', 'functions', 'objects', 'async-browser'] as const).map((d) =>
        h(
          'button',
          {
            type: 'button',
            className: 'pill',
            'aria-pressed': String(domainFilter === d),
            onClick: () => {
              domainFilter = d;
              renderLab();
            },
          },
          d === 'all'
            ? `All Sims (${LAB_SIMULATIONS.length})`
            : `${LAB_DOMAIN_LABELS[d]} (${LAB_SIMULATIONS.filter((x) => x.domain === d).length})`
        )
      )
    );

    simGrid.replaceChildren(
      ...(list.length > 0
        ? list.map((s) =>
            h(
              'button',
              {
                type: 'button',
                className: s.id === activeSimId ? 'lab-pick-card lab-pick-active' : 'lab-pick-card',
                onClick: () => {
                  activeSimId = s.id;
                  renderLab();
                },
              },
              h('span', { className: 'badge' }, s.chapterId),
              h('strong', null, s.title),
              h('span', { className: 'manifesto-desc' }, s.subtitle)
            )
          )
        : [h('div', { className: 'empty-state' }, h('strong', null, 'No matching simulations'))])
    );

    const active = list.find((s) => s.id === activeSimId);
    playerHost.replaceChildren(
      ...(active ? [createLabPlayer(active)] : [])
    );
  };

  searchInput.addEventListener('input', () => {
    labQuery = searchInput.value;
    renderLab();
  });
  renderLab();

  const diagramIds = Object.keys(DIAGRAM_SPECS) as DiagramId[];
  const totalDiagrams = diagramIds.length + EXTRA_DIAGRAMS.length;
  const totalViz = VISUALIZATIONS_META.length + LAB_SIMULATIONS.length;

  // Chapter filter for the 82 extended semantic SVG diagrams (progressive disclosure: show selected chapter or first 6)
  let diagCh = 'ALL';
  const diagChList = ['ALL', ...Array.from(new Set(EXTRA_DIAGRAMS.map((d) => d.chapterId))).sort()];
  const diagFilterBar = h('div', { className: 'filter-bar' });
  const diagGrid = h('div', { className: 'stack-lg' });
  const renderExtraDiagrams = () => {
    diagFilterBar.replaceChildren(
      ...diagChList.map((ch) =>
        h(
          'button',
          {
            type: 'button',
            className: 'pill',
            'aria-pressed': String(diagCh === ch),
            onClick: () => {
              diagCh = ch;
              renderExtraDiagrams();
            },
          },
          ch === 'ALL' ? `All Extended (${EXTRA_DIAGRAMS.length})` : `${ch} (${EXTRA_DIAGRAMS.filter((x) => x.chapterId === ch).length})`
        )
      )
    );
    const matches = diagCh === 'ALL' ? EXTRA_DIAGRAMS : EXTRA_DIAGRAMS.filter((d) => d.chapterId === diagCh);
    diagGrid.replaceChildren(...matches.map((d) => renderConceptDiagram(d)));
  };
  renderExtraDiagrams();

  return h(
    'div',
    { className: 'page-enter' },
    h(
      'section',
      { className: 'page-hero' },
      h(
        'div',
        { className: 'page-hero-inner' },
        h('span', { className: 'eyebrow' }, `Concept Laboratory · ${totalViz} Interactive Visualizers · ${totalDiagrams} Semantic Diagrams`),
        h('h1', null, 'Interactive Concept Lab'),
        h(
          'p',
          { className: 'lead' },
          'Step through predefined, verified runtime traces with Play/Pause, playback speed, timeline scrubbing, live memory/queue inspection, comparison mode, and fullscreen view. Zero arbitrary code execution.'
        )
      )
    ),
    h(
      'section',
      { className: 'section-tight' },
      h(
        'div',
        { className: 'container stack-lg' },
        // Universal Lab Player across all JSON scenarios
        h(
          'div',
          { className: 'stack-md' },
          h('h2', null, `Concept Simulation Laboratory (${LAB_SIMULATIONS.length} Scenarios)`),
          h('div', { className: 'stack-sm' }, searchInput, filterBar),
          playerHost,
          simGrid
        ),
        // 5 Original Bespoke Architecture Steppers
        h(
          'div',
          { className: 'stack-sm section-border section-tight' },
          h('h2', null, 'Bespoke Architecture Steppers (5)'),
          h('p', { className: 'manifesto-desc' }, 'Deep visualizers for Call Stack, Event Loop, Prototype Walk, DOM Delegation, and Render Pipeline.'),
          tabBar,
          vizHost
        ),
        // 82 Extended Semantic Concept & Studio Diagrams
        h(
          'div',
          { className: 'stack-md section-border section-tight' },
          h('h2', null, `Extended Semantic Concept & Studio Diagrams (${EXTRA_DIAGRAMS.length})`),
          h('p', { className: 'manifesto-desc' }, 'Filter by chapter to inspect flow, sequence, and architecture diagrams with accessible text summaries and Mermaid source.'),
          diagFilterBar,
          diagGrid
        ),
        // All 19 Core Concept Vector Diagrams
        h(
          'div',
          { className: 'stack-md section-border section-tight' },
          h('h2', null, `Core Architecture Vector Diagrams (${diagramIds.length})`),
          h('div', { className: 'stack-lg' }, ...diagramIds.map((id) => createDiagramViewer(id)))
        )
      )
    )
  );
}
