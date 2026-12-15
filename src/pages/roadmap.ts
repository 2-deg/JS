import { CHAPTERS, TOTAL_STUDY_HOURS } from '../data/chapters';
import type { DifficultyTier, LayerTag } from '../types/schema';
import { h, svgEl } from '../utils/dom';
import { navigate } from '../utils/router';
import { progressStore } from '../utils/storage';

// Clean hand-laid-out coordinates for the 18-chapter DAG (acyclic left -> right flow)
const DAG_POS: Record<string, { x: number; y: number }> = {
  CH01: { x: 20, y: 120 },
  CH02: { x: 145, y: 120 },
  CH03: { x: 270, y: 60 },
  CH05: { x: 270, y: 185 },
  CH04: { x: 395, y: 60 },
  CH06: { x: 520, y: 120 },
  CH07: { x: 520, y: 230 },
  CH08: { x: 645, y: 120 },
  CH09: { x: 395, y: 290 },
  CH10: { x: 645, y: 290 },
  CH11: { x: 770, y: 350 },
  CH12: { x: 770, y: 200 },
  CH13: { x: 770, y: 80 },
  CH14: { x: 770, y: 275 },
  CH15: { x: 895, y: 195 },
  CH16: { x: 1020, y: 120 },
  CH17: { x: 895, y: 60 },
  CH18: { x: 1020, y: 245 },
};

function buildRoadmapDagSvg(completed: Set<string>, highlightId: string | null): SVGSVGElement {
  const svg = svgEl('svg', {
    viewBox: '0 0 1140 420',
    role: 'img',
    'aria-label': 'Interactive 18-chapter prerequisite dependency graph',
  });

  // Edges
  for (const ch of CHAPTERS) {
    const to = DAG_POS[ch.id]!;
    for (const preId of ch.prerequisites) {
      const from = DAG_POS[preId];
      if (!from) continue;
      const isHi = highlightId === ch.id || highlightId === preId;
      svg.appendChild(
        svgEl('path', {
          d: `M${from.x + 92} ${from.y + 20} C${from.x + 120} ${from.y + 20}, ${to.x - 28} ${to.y + 20}, ${to.x} ${to.y + 20}`,
          className: isHi ? 'svg-line-accent' : 'svg-line',
        })
      );
    }
  }

  // Nodes
  for (const ch of CHAPTERS) {
    const pos = DAG_POS[ch.id]!;
    const done = completed.has(ch.id);
    const rectCls =
      highlightId === ch.id
        ? 'svg-box-amber'
        : done
          ? 'svg-box-teal'
          : ch.tier === 'beginner'
            ? 'svg-box-accent'
            : 'svg-box';

    const g = svgEl(
      'g',
      {
        className: 'dag-node',
        role: 'link',
        tabindex: 0,
        'aria-label': `${ch.id}: ${ch.title} (${ch.estHours}h)${done ? ' — completed' : ''}`,
        onClick: () => navigate(`/chapters/${ch.slug}`),
        onKeydown: (ev: Event) => {
          const ke = ev as KeyboardEvent;
          if (ke.key === 'Enter' || ke.key === ' ') {
            ke.preventDefault();
            navigate(`/chapters/${ch.slug}`);
          }
        },
      },
      svgEl('rect', { x: pos.x, y: pos.y, width: 92, height: 40, rx: 7, className: rectCls }),
      svgEl(
        'text',
        {
          x: pos.x + 46,
          y: pos.y + 17,
          'text-anchor': 'middle',
          'font-size': 10.5,
          'font-weight': 700,
          'font-family': 'JetBrains Mono Variable, monospace',
          className: done ? 'svg-text-teal' : 'svg-text-ink',
        },
        done ? `${ch.id} ✓` : ch.id
      ),
      svgEl(
        'text',
        {
          x: pos.x + 46,
          y: pos.y + 31,
          'text-anchor': 'middle',
          'font-size': 8.2,
          'font-family': 'Inter Variable, sans-serif',
          className: 'svg-text-muted',
        },
        ch.shortTitle.slice(0, 14)
      )
    );
    svg.appendChild(g);
  }

  return svg;
}

function layerBadgeClass(layer: LayerTag): string {
  switch (layer) {
    case 'CORE': return 'badge badge-core';
    case 'BROWSER': return 'badge badge-browser';
    case 'SERVER': return 'badge badge-server';
    case 'TOOLING': return 'badge badge-tooling';
    case 'FRAMEWORK': return 'badge badge-framework';
    default: return 'badge';
  }
}

export function renderRoadmapPage(): HTMLElement {
  let tierFilter: 'all' | DifficultyTier = 'all';
  let layerFilter: 'all' | LayerTag = 'all';
  let highlightId: string | null = null;

  const dagHost = h('div', { className: 'dag-svg-wrap' });
  const listHost = h('div', { className: 'chapter-list' });
  const progressText = h('span', { className: 'badge badge-verified' });
  const progressBar = h('progress', { className: 'trace-progress', max: CHAPTERS.length, value: 0 }) as HTMLProgressElement;
  const tierBar = h('div', { className: 'filter-bar' });
  const layerBar = h('div', { className: 'filter-bar' });

  const render = () => {
    const state = progressStore.getState();
    const completed = new Set(state.completedChapters);
    progressBar.value = completed.size;
    progressText.textContent = `${completed.size} / ${CHAPTERS.length} completed · ${TOTAL_STUDY_HOURS} total hrs`;

    dagHost.replaceChildren(buildRoadmapDagSvg(completed, highlightId));

    const filtered = CHAPTERS.filter((ch) => {
      if (tierFilter !== 'all' && ch.tier !== tierFilter) return false;
      if (layerFilter !== 'all' && !ch.layers.includes(layerFilter) && !ch.layers.includes('ALL')) return false;
      return true;
    });

    tierBar.replaceChildren(
      h('span', { className: 'manifesto-desc' }, 'Tier:'),
      ...(['all', 'beginner', 'intermediate', 'advanced'] as const).map((t) =>
        h(
          'button',
          {
            type: 'button',
            className: 'pill',
            'aria-pressed': String(tierFilter === t),
            onClick: () => {
              tierFilter = t;
              render();
            },
          },
          t === 'all' ? 'All tiers' : t[0]!.toUpperCase() + t.slice(1)
        )
      )
    );

    layerBar.replaceChildren(
      h('span', { className: 'manifesto-desc' }, 'Layer:'),
      ...(['all', 'CORE', 'BROWSER', 'SERVER', 'TOOLING', 'FRAMEWORK'] as const).map((l) =>
        h(
          'button',
          {
            type: 'button',
            className: 'pill',
            'aria-pressed': String(layerFilter === l),
            onClick: () => {
              layerFilter = l;
              render();
            },
          },
          l === 'all' ? 'All layers' : l
        )
      )
    );

    if (filtered.length === 0) {
      listHost.replaceChildren(
        h('div', { className: 'empty-state' }, h('strong', null, 'No chapters match these filters'), h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { tierFilter = 'all'; layerFilter = 'all'; render(); } }, 'Reset filters'))
      );
      return;
    }

    listHost.replaceChildren(
      ...filtered.map((ch) => {
        const isDone = completed.has(ch.id);
        const isBookmarked = state.bookmarkedChapters.includes(ch.id);
        return h(
          'a',
          {
            href: `/chapters/${ch.slug}`,
            className: 'chapter-row',
            onMouseenter: () => {
              highlightId = ch.id;
              dagHost.replaceChildren(buildRoadmapDagSvg(completed, highlightId));
            },
            onMouseleave: () => {
              highlightId = null;
              dagHost.replaceChildren(buildRoadmapDagSvg(completed, highlightId));
            },
          },
          h('div', { className: 'chapter-num' }, ch.id),
          h(
            'div',
            null,
            h('div', { className: 'chapter-row-title' }, ch.title),
            h('p', null, ch.learningOutcomes[0]),
            h(
              'div',
              { className: 'chapter-row-meta' },
              ...ch.layers.map((l) => h('span', { className: layerBadgeClass(l) }, l)),
              h('span', { className: 'badge' }, ch.tierLabel),
              ch.prerequisites.length > 0 ? h('span', { className: 'manifesto-desc' }, `Requires: ${ch.prerequisites.join(', ')}`) : h('span', { className: 'manifesto-desc' }, 'Entry point'),
              isBookmarked ? h('span', { className: 'badge badge-spec' }, 'Bookmarked') : null
            )
          ),
          h(
            'div',
            { className: 'chapter-row-right' },
            h('span', null, `${ch.estHours}h`),
            isDone ? h('span', { className: 'badge badge-verified' }, 'Done') : h('span', { className: 'badge' }, ch.classification)
          )
        );
      })
    );
  };

  render();

  return h(
    'div',
    { className: 'page-enter' },
    h(
      'section',
      { className: 'page-hero' },
      h(
        'div',
        { className: 'page-hero-inner' },
        h('span', { className: 'eyebrow' }, 'Curriculum Map · Acyclic Dependency Graph'),
        h('h1', null, '18-Chapter JavaScript Roadmap'),
        h(
          'p',
          { className: 'lead' },
          'Every concept separates core ECMAScript semantics from browser Web APIs, server runtimes, and tooling. Jump freely or follow prerequisites left to right.'
        ),
        h('div', { className: 'row-between' }, progressText),
        progressBar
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
          h('h2', null, 'Prerequisite Graph (click any chapter)'),
          dagHost,
          h('p', { className: 'manifesto-desc' }, 'Teal = completed · Indigo = beginner entry · Hover a chapter below to highlight its links. Zero circular dependencies verified automatically.')
        ),
        h('div', { className: 'stack-sm' }, tierBar, layerBar),
        listHost
      )
    )
  );
}
