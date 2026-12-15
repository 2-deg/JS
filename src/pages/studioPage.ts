import { createCodeBlock } from '../components/codeBlock';
import { renderConceptDiagram } from '../components/conceptDiagram';
import { createDiagramViewer } from '../components/diagramViewer';
import { EXTRA_DIAGRAMS_BY_ID } from '../data/diagrams-extra';
import { STUDIO_SUMMARIES } from '../data/studios';
import type { EngineeringStudio, StudioHotspot } from '../types/schema';
import { h } from '../utils/dom';

function renderHotspotExplorer(hotspots: StudioHotspot[]): HTMLElement {
  let active = hotspots[0]!;
  const detail = h('div', { className: 'hotspot-detail', 'aria-live': 'polite' });
  const buttons: HTMLButtonElement[] = [];

  const drawDetail = () => {
    detail.replaceChildren(
      h('div', { className: 'row-between' }, h('h3', null, active.label), h('span', { className: 'badge badge-browser' }, active.region)),
      h('p', { className: 'lesson-prose' }, active.summary),
      h(
        'div',
        { className: 'hotspot-grid-meta' },
        h('div', { className: 'hotspot-kv' }, h('strong', null, 'JS & Web APIs'), h('span', null, active.jsApi)),
        h('div', { className: 'hotspot-kv' }, h('strong', null, 'DOM / Lifecycle Events'), h('span', null, active.events)),
        ...(active.network ? [h('div', { className: 'hotspot-kv' }, h('strong', null, 'Network / Sync'), h('span', null, active.network))] : []),
        h('div', { className: 'hotspot-kv' }, h('strong', null, 'Failure & Edge Handling'), h('span', null, active.failure)),
        h('div', { className: 'hotspot-kv' }, h('strong', null, 'Security & A11y'), h('span', null, active.security))
      ),
      ...(active.relatedLessons && active.relatedLessons.length > 0
        ? [h('div', { className: 'row-wrap' }, ...active.relatedLessons.map((lid) => h('a', { href: `/lessons/${lid.toLowerCase()}`, className: 'badge' }, lid)))]
        : [])
    );
    buttons.forEach((b, i) => {
      const isCur = hotspots[i]!.id === active.id;
      b.setAttribute('aria-pressed', String(isCur));
      b.classList.toggle('is-active', isCur);
    });
  };

  hotspots.forEach((hs) => {
    const btn = h(
      'button',
      {
        type: 'button',
        className: 'hotspot-btn',
        'aria-pressed': String(hs.id === active.id),
        onClick: () => {
          active = hs;
          drawDetail();
        },
      },
      h('span', { className: 'hotspot-region' }, hs.region),
      h('span', { className: 'hotspot-label' }, hs.label)
    );
    buttons.push(btn);
  });

  drawDetail();
  return h(
    'div',
    { className: 'hotspot-explorer' },
    h('div', { className: 'hotspot-wireframe', role: 'group', 'aria-label': 'Interactive UI regions' }, ...buttons),
    detail
  );
}

export function renderStudiosIndexPage(): HTMLElement {
  return h(
    'div',
    { className: 'page-enter' },
    h(
      'section',
      { className: 'page-hero' },
      h(
        'div',
        { className: 'page-hero-inner' },
        h('span', { className: 'eyebrow' }, 'TRACE 2.0 · Real-World Website Engineering Studios'),
        h('h1', null, 'How familiar web applications actually work end-to-end'),
        h(
          'p',
          { className: 'lead' },
          'Deep architectural walkthroughs tracing URL resolution, HTTP/WebSockets, DOM rendering, JavaScript state, failure recovery, accessibility, performance, and security boundaries.'
        ),
        h(
          'div',
          { className: 'callout callout-amber' },
          h('span', { className: 'callout-title' }, 'Epistemic transparency'),
          h('p', null, 'Every studio distinguishes public Web standards from hypothetical educational reconstructions. No proprietary source code or confidential internal architecture is claimed.')
        )
      )
    ),
    h(
      'div',
      { className: 'container section' },
      STUDIO_SUMMARIES.length > 0
        ? h(
            'div',
            { className: 'grid-2' },
            ...STUDIO_SUMMARIES.map((s) =>
              h(
                'article',
                { className: 'lesson-index-card' },
                h(
                  'div',
                  { className: 'row-between' },
                  h('div', { className: 'row-wrap' }, h('span', { className: 'badge badge-browser' }, s.id), h('span', { className: 'badge' }, s.category)),
                  h('span', { className: 'badge' }, `~${s.readingMinutes} min`)
                ),
                h('h2', { className: 'lesson-index-title' }, h('a', { href: `/studios/${s.slug}` }, s.title)),
                h('p', { className: 'lesson-index-desc' }, `${s.inspiredBy} · ${s.stageCount} end-to-end stages`),
                h('div', { className: 'row-between' }, h('span', { className: 'mono-meta' }, s.relatedChapters.join(' · ')), h('a', { href: `/studios/${s.slug}`, className: 'btn btn-sm' }, 'Enter studio →'))
              )
            )
          )
        : h(
            'div',
            { className: 'empty-state' },
            h('h2', null, 'Engineering Studios are in active authoring (Phase 8)'),
            h('p', null, 'Browse the existing 8 reconstructions and 20 interactive demos in the Engineering Lab meanwhile.'),
            h('a', { href: '/case-studies', className: 'btn btn-primary' }, 'Open Engineering Lab')
          )
    )
  );
}

export function renderStudioDetailPage(studio: EngineeringStudio | null, slug: string): HTMLElement {
  if (!studio) {
    return h(
      'div',
      { className: 'container section page-enter' },
      h(
        'div',
        { className: 'empty-state' },
        h('span', { className: 'eyebrow' }, 'Studio not found'),
        h('h1', null, `No engineering studio for "${slug}"`),
        h('a', { href: '/studios', className: 'btn btn-primary' }, 'All Engineering Studios')
      )
    );
  }

  return h(
    'div',
    { className: 'page-enter' },
    h(
      'section',
      { className: 'page-hero' },
      h(
        'div',
        { className: 'page-hero-inner' },
        h(
          'div',
          { className: 'row-wrap' },
          h('a', { href: '/studios', className: 'nav-link' }, '← All Studios'),
          h('span', { className: 'badge badge-browser' }, studio.id),
          h('span', { className: 'badge' }, studio.category),
          h('span', { className: 'badge' }, `~${studio.readingMinutes} min read`)
        ),
        h('h1', null, studio.title),
        h('p', { className: 'lead' }, studio.overview),
        h('div', { className: 'callout callout-amber' }, h('span', { className: 'callout-title' }, 'Epistemic label'), h('p', null, studio.epistemicLabel))
      )
    ),
    h(
      'div',
      { className: 'container section stack-lg' },
      studio.diagramId ? h('section', { className: 'chapter-section' }, h('span', { className: 'section-index' }, 'Architecture Diagram'), createDiagramViewer(studio.diagramId)) : null,
      ...(studio.extraDiagramIds ?? [])
        .map((id) => EXTRA_DIAGRAMS_BY_ID[id])
        .filter((d): d is NonNullable<typeof d> => Boolean(d))
        .map((d) => h('section', { className: 'chapter-section' }, h('span', { className: 'section-index' }, 'Studio Architecture & Sequence Diagram'), renderConceptDiagram(d))),
      studio.hotspots && studio.hotspots.length > 0
        ? h(
            'section',
            { className: 'chapter-section' },
            h('span', { className: 'section-index' }, 'Interactive Website Feature Explorer'),
            h('h2', null, 'Inspect how each visible UI region works'),
            h('p', { className: 'lesson-prose muted' }, 'Select any region below to reveal the JavaScript APIs, events, network calls, failure recovery, and security boundary behind it (hypothetical reconstruction).'),
            renderHotspotExplorer(studio.hotspots)
          )
        : null,
      h(
        'section',
        { className: 'chapter-section' },
        h('span', { className: 'section-index' }, 'End-to-End Request-to-Pixel Journey'),
        h('h2', null, `${studio.stages.length} connected engineering stages`),
        h(
          'ol',
          { className: 'studio-timeline' },
          ...studio.stages.map((st) =>
            h(
              'li',
              { className: 'studio-stage-card' },
              h(
                'div',
                { className: 'row-between' },
                h('h3', null, `${st.order}. ${st.title}`),
                h('span', { className: 'badge badge-core' }, st.actor)
              ),
              h('p', { className: 'lesson-prose' }, st.summary),
              h('p', { className: 'mono-meta' }, h('strong', null, 'JavaScript & Web mechanics: '), st.jsConcepts),
              st.relatedLessons && st.relatedLessons.length > 0
                ? h('div', { className: 'row-wrap' }, ...st.relatedLessons.map((lid) => h('a', { href: `/lessons/${lid.toLowerCase()}`, className: 'badge' }, lid)))
                : null
            )
          )
        )
      ),
      h(
        'section',
        { className: 'chapter-section' },
        h('span', { className: 'section-index' }, 'Annotated Reference Implementations'),
        ...studio.examples.map((ex) => createCodeBlock(ex))
      ),
      h(
        'section',
        { className: 'chapter-section' },
        h('span', { className: 'section-index' }, 'Failure Modes & Recovery'),
        h(
          'div',
          { className: 'table-wrap' },
          h(
            'table',
            { className: 'data-table' },
            h('thead', null, h('tr', null, h('th', null, 'Failure scenario'), h('th', null, 'User impact'), h('th', null, 'Engineering recovery'))),
            h('tbody', null, ...studio.failureModes.map((f) => h('tr', null, h('td', null, f.scenario), h('td', null, f.impact), h('td', null, f.recovery))))
          )
        )
      ),
      h(
        'section',
        { className: 'chapter-section grid-3' },
        h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'Accessibility'), h('ul', null, ...studio.accessibilityNotes.map((x) => h('li', null, x)))),
        h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'Performance'), h('ul', null, ...studio.performanceNotes.map((x) => h('li', null, x)))),
        h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'Security'), h('ul', null, ...studio.securityNotes.map((x) => h('li', null, x))))
      ),
      h(
        'section',
        { className: 'chapter-section grid-2' },
        h('div', { className: 'callout callout-teal' }, h('span', { className: 'callout-title' }, 'Alternatives & baselines'), h('ul', null, ...studio.alternatives.map((x) => h('li', null, x)))),
        h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'Transfer exercises'), h('ul', null, ...studio.exercises.map((x) => h('li', null, x))))
      )
    )
  );
}
