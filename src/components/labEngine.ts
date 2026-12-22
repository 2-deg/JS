import type { LabSimulation } from '../types/schema';
import { h } from '../utils/dom';
import { inlineProse } from '../utils/prose';
import { renderHighlightedCode } from '../utils/highlight';
import { closeAllDialogs } from '../utils/learningNav';
import { iconClose } from './icons';
import { renderCastAvatar } from './storyCast';

export function createLabPlayer(sim: LabSimulation, inDialog = false): HTMLElement {
  let index = 0;
  let timer: number | null = null;
  let speed = 1;
  let showCompare = false;
  let activeSim = sim;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const playBtn = h('button', { type: 'button', className: 'btn btn-primary btn-sm' }, '▶ Play');
  const prevBtn = h('button', { type: 'button', className: 'btn btn-sm' }, '← Prev');
  const nextBtn = h('button', { type: 'button', className: 'btn btn-sm' }, 'Next →');
  const resetBtn = h('button', { type: 'button', className: 'btn btn-sm' }, 'Reset');
  const speedSel = h(
    'select',
    { className: 'select select-compact', 'aria-label': 'Playback speed' },
    h('option', { value: '0.5' }, '0.5×'),
    h('option', { value: '1', selected: true }, '1×'),
    h('option', { value: '1.5' }, '1.5×'),
    h('option', { value: '2' }, '2×')
  ) as HTMLSelectElement;

  const scrubber = h('input', {
    type: 'range',
    className: 'lab-scrubber',
    min: 0,
    max: Math.max(0, sim.frames.length - 1),
    value: 0,
    'aria-label': `Step timeline for ${sim.title}`,
  }) as HTMLInputElement;

  const stepLabel = h('span', { className: 'badge badge-core' });
  const codeLinesHost = h('div', { className: 'lab-code', 'data-inert-code': 'true' });
  const narratorHost = h('div', { className: 'lab-narrator' });
  const inspectorHost = h('div', { className: 'lab-inspector' });
  const compareHost = h('div');
  const variantDescription = h('p', { className: 'manifesto-desc lab-variant-description' });
  const variantSelect = sim.variants && sim.variants.length > 0
    ? h(
        'select',
        {
          className: 'select select-compact lab-variant-select',
          'aria-label': `Predefined variations for ${sim.title}`,
          onChange: (event) => {
            const selected = (event.target as HTMLSelectElement).value;
            const variant = sim.variants?.find((item) => item.id === selected);
            activeSim = variant
              ? {
                  ...sim,
                  code: variant.code ?? sim.code,
                  frames: variant.frames,
                  compareLabel: variant.compareLabel ?? sim.compareLabel,
                  compareSummary: variant.compareSummary ?? sim.compareSummary,
                }
              : sim;
            index = 0;
            showCompare = false;
            stopPlay();
            variantDescription.replaceChildren(inlineProse(variant?.description ?? sim.subtitle));
            renderCode();
            renderFrame();
          },
        },
        h('option', { value: '' }, 'Original example'),
        ...sim.variants.map((variant) => h('option', { value: variant.id }, inlineProse(variant.label)))
      )
    : null;

  if (variantSelect) {
    variantDescription.textContent = 'Choose an authored variation, then predict what will change before stepping through it.';
  }

  const stopPlay = () => {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
    playBtn.textContent = '▶ Play';
  };

  const renderCode = (activeLine?: number) => {
    const lines = activeSim.code.split('\n');
    codeLinesHost.replaceChildren(
      ...lines.map((line, i) => {
        const lineNum = i + 1;
        return h(
          'div',
          { className: lineNum === activeLine ? 'lab-code-line lab-code-active' : 'lab-code-line' },
          h('span', { className: 'lab-line-num' }, String(lineNum)),
          renderHighlightedCode(line || ' ', sim.language)
        );
      })
    );
  };

  const renderFrame = () => {
    const frame = activeSim.frames[index];
    if (!frame) return;

    stepLabel.textContent = `Step ${index + 1} / ${activeSim.frames.length}`;
    scrubber.max = String(Math.max(0, activeSim.frames.length - 1));
    scrubber.value = String(index);
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index >= activeSim.frames.length - 1;

    renderCode(frame.activeLine);

    const narratorChildren: Array<Node | string> = [];
    if (frame.speaker) narratorChildren.push(renderCastAvatar(frame.speaker, 'aha', 50));
    narratorChildren.push(
      h(
        'div',
        { className: 'stack-xs' },
        h('strong', null, inlineProse(frame.label)),
        h('p', { className: 'lab-explain' }, inlineProse(frame.explanation))
      )
    );
    narratorHost.replaceChildren(...narratorChildren);

    const panels: HTMLElement[] = [];
    if (frame.callStack && frame.callStack.length > 0) {
      panels.push(
        h(
          'div',
          { className: 'lab-panel' },
          h('span', { className: 'outline-title' }, 'Call Stack (top first)'),
          h('ul', { className: 'lab-kv-list' }, ...[...frame.callStack].reverse().map((f) => h('li', null, h('code', null, f))))
        )
      );
    }
    if (frame.memory && frame.memory.length > 0) {
      panels.push(
        h(
          'div',
          { className: 'lab-panel' },
          h('span', { className: 'outline-title' }, 'Memory Inspector'),
          h(
            'ul',
            { className: 'lab-kv-list' },
            ...frame.memory.map((m) =>
              h(
                'li',
                { className: m.highlight ? 'lab-mem-hot' : undefined },
                h('code', null, m.slot),
                h('span', null, inlineProse(` → ${m.value}`))
              )
            )
          )
        )
      );
    }
    if (frame.queues && frame.queues.length > 0) {
      for (const q of frame.queues) {
        panels.push(
          h(
            'div',
            { className: 'lab-panel' },
            h('span', { className: 'outline-title' }, inlineProse(q.name)),
            h('ul', { className: 'lab-kv-list' }, ...q.items.map((it) => h('li', null, h('code', null, it))))
          )
        );
      }
    }
    if (frame.output && frame.output.length > 0) {
      panels.push(
        h(
          'div',
          { className: 'lab-panel' },
          h('span', { className: 'outline-title' }, 'Trace Output (Predefined)'),
          h('ul', { className: 'lab-kv-list' }, ...frame.output.map((o) => h('li', null, h('code', null, o))))
        )
      );
    }

    inspectorHost.replaceChildren(
      ...(panels.length > 0
        ? panels
        : [h('div', { className: 'lab-panel' }, h('span', { className: 'manifesto-desc' }, 'No extra heap or queue mutations in this step.'))])
    );

    compareHost.replaceChildren(
      ...(showCompare && activeSim.compareSummary
        ? [
            h(
              'div',
              { className: 'callout callout-teal' },
              h('span', { className: 'callout-title' }, inlineProse(activeSim.compareLabel ?? 'Alternative / Contrast')),
              h('p', null, inlineProse(activeSim.compareSummary))
            ),
          ]
        : [])
    );
  };

  prevBtn.addEventListener('click', () => {
    stopPlay();
    if (index > 0) { index--; renderFrame(); }
  });
  nextBtn.addEventListener('click', () => {
    stopPlay();
    if (index < activeSim.frames.length - 1) { index++; renderFrame(); }
  });
  resetBtn.addEventListener('click', () => {
    stopPlay();
    index = 0;
    renderFrame();
  });
  scrubber.addEventListener('input', () => {
    stopPlay();
    index = Number(scrubber.value);
    renderFrame();
  });
  speedSel.addEventListener('change', () => {
    speed = Number(speedSel.value) || 1;
    if (timer !== null) {
      stopPlay();
      startPlay();
    }
  });

  const startPlay = () => {
    if (index >= activeSim.frames.length - 1) index = 0;
    renderFrame();
    playBtn.textContent = '❚❚ Pause';
    const intervalMs = Math.round((prefersReduced ? 2200 : 1500) / speed);
    timer = window.setInterval(() => {
      if (index < activeSim.frames.length - 1) {
        index++;
        renderFrame();
      } else {
        stopPlay();
      }
    }, intervalMs);
  };

  playBtn.addEventListener('click', () => {
    if (timer !== null) stopPlay();
    else startPlay();
  });

  const compareBtn = sim.compareSummary || sim.variants?.some((variant) => variant.compareSummary)
    ? h(
        'button',
        {
          type: 'button',
          className: 'btn btn-sm',
          'aria-pressed': 'false',
          onClick: () => {
            showCompare = !showCompare;
            compareBtn?.setAttribute('aria-pressed', String(showCompare));
            renderFrame();
          },
        },
        'Compare'
      )
    : null;

  const fullscreenBtn = !inDialog
    ? h(
        'button',
        {
          type: 'button',
          className: 'btn btn-sm',
          onClick: () => {
            stopPlay();
            const dlg = h(
              'dialog',
              { className: 'modal-dialog lab-fullscreen-dialog', 'aria-label': `Fullscreen: ${sim.title}` },
              h(
                'div',
                { className: 'row-between' },
                h('strong', null, `${sim.id} · ${sim.title}`),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'icon-btn',
                    'aria-label': 'Close fullscreen',
                    onClick: () => dlg.close(),
                  },
                  iconClose(18)
                )
              ),
              createLabPlayer(activeSim, true)
            ) as HTMLDialogElement;
            dlg.addEventListener('close', () => dlg.remove());
            dlg.addEventListener('click', (ev) => {
              if (ev.target === dlg) dlg.close();
            });
            closeAllDialogs();
            document.body.appendChild(dlg);
            dlg.showModal();
          },
        },
        'Fullscreen'
      )
    : null;

  renderFrame();

  return h(
    'article',
    { className: 'sheet stack-md lab-player' },
    h(
      'div',
      { className: 'row-between' },
      h(
        'div',
        { className: 'stack-xs' },
        h(
          'div',
          { className: 'row-wrap' },
          h('span', { className: 'badge badge-browser' }, sim.id),
          h('a', { href: `/chapters/${sim.chapterId.toLowerCase()}`, className: 'badge badge-core' }, sim.chapterId),
          stepLabel
        ),
        h('h3', { className: 'lab-title' }, inlineProse(sim.title)),
        h('p', { className: 'manifesto-desc' }, inlineProse(sim.subtitle))
      ),
      h('div', { className: 'row-wrap' }, compareBtn, fullscreenBtn)
    ),
    variantSelect
      ? h(
          'div',
          { className: 'lab-variants' },
          h('span', { className: 'outline-title' }, 'Predefined variations'),
          variantSelect,
          variantDescription
        )
      : null,
    h(
      'div',
      { className: 'lab-controls' },
      playBtn,
      prevBtn,
      nextBtn,
      resetBtn,
      speedSel,
      scrubber
    ),
    h(
      'div',
      { className: 'lab-split' },
      codeLinesHost,
      h('div', { className: 'stack-sm' }, narratorHost, inspectorHost)
    ),
    compareHost
  );
}
