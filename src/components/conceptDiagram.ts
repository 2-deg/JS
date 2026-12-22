import type { ConceptDiagramSpec } from '../types/schema';
import { h, svgEl } from '../utils/dom';
import { inlineProse, plainProse } from '../utils/prose';
import { closeAllDialogs } from '../utils/learningNav';
import { createCodeBlock } from './codeBlock';
import { iconClose, iconZoom } from './icons';

const TONE_FILL: Record<string, string> = {
  core: 'var(--accent-soft)',
  browser: 'var(--teal-soft)',
  warn: 'var(--amber-soft)',
  teal: 'var(--teal-soft)',
  ink: 'var(--surface-sunk)',
};

const TONE_STROKE: Record<string, string> = {
  core: 'var(--accent)',
  browser: 'var(--teal)',
  warn: 'var(--amber)',
  teal: 'var(--teal)',
  ink: 'var(--border-strong)',
};

function buildFlowSvg(spec: ConceptDiagramSpec): SVGSVGElement {
  const cols = Math.min(4, Math.max(2, spec.nodes.length));
  const boxW = 166;
  const boxH = 58;
  const gapX = 36;
  const gapY = 34;
  const rows = Math.ceil(spec.nodes.length / cols);
  const w = cols * boxW + (cols - 1) * gapX + 40;
  const ht = rows * boxH + (rows - 1) * gapY + 40;

  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${ht}`, className: 'diagram-svg', role: 'img', 'aria-labelledby': `t-${spec.id} d-${spec.id}` });
  svg.append(svgEl('title', { id: `t-${spec.id}` }, plainProse(spec.title)));
  svg.append(svgEl('desc', { id: `d-${spec.id}` }, plainProse(spec.textFallback)));

  const coords = new Map<string, { x: number; y: number }>();
  spec.nodes.forEach((n, idx) => {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    const x = 20 + c * (boxW + gapX);
    const y = 20 + r * (boxH + gapY);
    coords.set(n.id, { x, y });
  });

  // Auto-chain sequential arrows when edges omitted
  const edges =
    spec.edges && spec.edges.length > 0
      ? spec.edges
      : spec.nodes.slice(0, -1).map((n, i) => ({ from: n.id, to: spec.nodes[i + 1]!.id, label: '' }));

  for (const e of edges) {
    const a = coords.get(e.from);
    const b = coords.get(e.to);
    if (!a || !b) continue;
    const sameRow = a.y === b.y;
    const x1 = sameRow ? a.x + boxW : a.x + boxW / 2;
    const y1 = sameRow ? a.y + boxH / 2 : a.y + boxH;
    const x2 = sameRow ? b.x : b.x + boxW / 2;
    const y2 = sameRow ? b.y + boxH / 2 : b.y;
    svg.append(svgEl('line', { x1, y1, x2, y2, stroke: 'var(--border-strong)', 'stroke-width': 2 }));
    svg.append(svgEl('circle', { cx: x2, cy: y2, r: 3.5, fill: 'var(--accent)' }));
    if (e.label) {
      svg.append(
        svgEl('text', { x: (x1 + x2) / 2, y: (y1 + y2) / 2 - 6, 'text-anchor': 'middle', className: 'diag-label-muted' }, plainProse(e.label))
      );
    }
  }

  for (const n of spec.nodes) {
    const pos = coords.get(n.id)!;
    const tone = n.tone ?? 'core';
    svg.append(
      svgEl('rect', {
        x: pos.x,
        y: pos.y,
        width: boxW,
        height: boxH,
        rx: 8,
        fill: TONE_FILL[tone] ?? TONE_FILL.ink,
        stroke: TONE_STROKE[tone] ?? TONE_STROKE.ink,
        'stroke-width': 1.5,
      })
    );
    svg.append(svgEl('text', { x: pos.x + boxW / 2, y: pos.y + (n.sub ? 25 : 34), 'text-anchor': 'middle', className: 'diag-label' }, plainProse(n.label)));
    if (n.sub) {
      svg.append(svgEl('text', { x: pos.x + boxW / 2, y: pos.y + 43, 'text-anchor': 'middle', className: 'diag-label-muted' }, plainProse(n.sub)));
    }
  }
  return svg;
}

function buildLayersSvg(spec: ConceptDiagramSpec): SVGSVGElement {
  const w = 680;
  const rowH = 48;
  const gap = 12;
  const ht = spec.nodes.length * (rowH + gap) + 32;
  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${ht}`, className: 'diagram-svg', role: 'img', 'aria-labelledby': `t-${spec.id} d-${spec.id}` });
  svg.append(svgEl('title', { id: `t-${spec.id}` }, plainProse(spec.title)));
  svg.append(svgEl('desc', { id: `d-${spec.id}` }, plainProse(spec.textFallback)));

  spec.nodes.forEach((n, i) => {
    const y = 16 + i * (rowH + gap);
    const tone = n.tone ?? (i % 2 === 0 ? 'core' : 'browser');
    svg.append(svgEl('rect', { x: 24, y, width: w - 48, height: rowH, rx: 8, fill: TONE_FILL[tone], stroke: TONE_STROKE[tone], 'stroke-width': 1.5 }));
    svg.append(svgEl('text', { x: 44, y: y + 29, className: 'diag-label' }, plainProse(`${i + 1}. ${n.label}`)));
    if (n.sub) {
      svg.append(svgEl('text', { x: w - 44, y: y + 29, 'text-anchor': 'end', className: 'diag-label-muted' }, plainProse(n.sub)));
    }
  });
  return svg;
}

function buildSequenceSvg(spec: ConceptDiagramSpec): SVGSVGElement {
  const actors = spec.nodes;
  const msgs = spec.edges ?? [];
  const laneW = Math.max(125, Math.floor(680 / Math.max(2, actors.length)));
  const w = actors.length * laneW + 40;
  const ht = 92 + msgs.length * 42;
  const svg = svgEl('svg', { viewBox: `0 0 ${w} ${ht}`, className: 'diagram-svg', role: 'img', 'aria-labelledby': `t-${spec.id} d-${spec.id}` });
  svg.append(svgEl('title', { id: `t-${spec.id}` }, plainProse(spec.title)));
  svg.append(svgEl('desc', { id: `d-${spec.id}` }, plainProse(spec.textFallback)));

  const xById = new Map<string, number>();
  actors.forEach((a, i) => {
    const cx = 20 + i * laneW + laneW / 2;
    xById.set(a.id, cx);
    const tone = a.tone ?? 'ink';
    svg.append(svgEl('rect', { x: cx - 54, y: 14, width: 108, height: 34, rx: 6, fill: TONE_FILL[tone], stroke: TONE_STROKE[tone], 'stroke-width': 1.5 }));
    svg.append(svgEl('text', { x: cx, y: 36, 'text-anchor': 'middle', className: 'diag-label' }, plainProse(a.label)));
    svg.append(svgEl('line', { x1: cx, y1: 48, x2: cx, y2: ht - 18, stroke: 'var(--border)', 'stroke-dasharray': '4 4', 'stroke-width': 1.5 }));
  });

  msgs.forEach((m, i) => {
    const x1 = xById.get(m.from);
    const x2 = xById.get(m.to);
    if (x1 === undefined || x2 === undefined) return;
    const y = 76 + i * 42;
    svg.append(svgEl('line', { x1, y1: y, x2: x2, y2: y, stroke: 'var(--accent)', 'stroke-width': 2 }));
    svg.append(svgEl('circle', { cx: x2, cy: y, r: 3.5, fill: 'var(--accent)' }));
    if (m.label) {
      svg.append(svgEl('text', { x: (x1 + x2) / 2, y: y - 7, 'text-anchor': 'middle', className: 'diag-label-muted' }, plainProse(`${i + 1}. ${m.label}`)));
    }
  });
  return svg;
}

export function renderConceptDiagram(spec: ConceptDiagramSpec): HTMLElement {
  const buildSvg = () =>
    spec.layout === 'layers'
      ? buildLayersSvg(spec)
      : spec.layout === 'sequence'
        ? buildSequenceSvg(spec)
        : buildFlowSvg(spec);

  const openFullscreen = () => {
    closeAllDialogs();
    const dlg = h(
      'dialog',
      { className: 'zoom-dialog', 'aria-label': `${spec.title} fullscreen view` },
      h(
        'div',
        { className: 'zoom-dialog-inner' },
        h(
          'div',
          { className: 'row-between' },
          h('div', { className: 'stack-xs' }, h('h3', null, inlineProse(spec.title)), h('span', { className: 'mono-meta' }, inlineProse(spec.objective))),
          h('button', { type: 'button', className: 'icon-btn', 'aria-label': 'Close fullscreen diagram', onClick: () => dlg.close() }, iconClose(18))
        ),
        h('div', { className: 'diagram-canvas' }, buildSvg()),
        h('p', { className: 'diagram-fallback-text' }, h('strong', null, 'Accessible summary: '), inlineProse(spec.textFallback))
      )
    ) as HTMLDialogElement;
    dlg.addEventListener('click', (ev) => {
      if (ev.target === dlg) dlg.close();
    });
    dlg.addEventListener('close', () => dlg.remove());
    document.body.appendChild(dlg);
    dlg.showModal();
  };

  return h(
    'figure',
    { className: 'concept-diagram-card', 'data-diagram-id': spec.id },
    h(
      'div',
      { className: 'row-between' },
      h('div', { className: 'stack-xs' }, h('strong', null, inlineProse(spec.title)), h('span', { className: 'mono-meta' }, inlineProse(spec.objective))),
      h(
        'div',
        { className: 'row-wrap' },
        h('span', { className: 'badge' }, `${spec.chapterId} · ${spec.layout}`),
        h(
          'button',
          { type: 'button', className: 'btn btn-sm btn-ghost', 'aria-label': `Expand ${spec.title} fullscreen`, onClick: openFullscreen },
          iconZoom(14),
          'Expand'
        )
      )
    ),
    h('div', { className: 'diagram-canvas' }, buildSvg()),
    h('figcaption', { className: 'diagram-fallback-text' }, h('strong', null, 'Accessible summary: '), inlineProse(spec.textFallback)),
    h(
      'details',
      { className: 'lesson-details' },
      h('summary', null, 'View Mermaid source'),
      createCodeBlock({ code: spec.mermaidSource, language: 'text', label: `${spec.id} Mermaid` })
    )
  );
}
