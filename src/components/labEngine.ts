import type { LabSimulation } from '../types/schema';
import { h } from '../utils/dom';
import { renderHighlightedCode } from '../utils/highlight';
import { closeAllDialogs } from '../utils/learningNav';
import { iconClose } from './icons';
import { renderCastAvatar } from './storyCast';

export function createLabPlayer(sim: LabSimulation, inDialog = false): HTMLElement {
  let index = 0;
  let timer: number | null = null;
  let speed = 1;
  let showCompare = false;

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

  const stopPlay = () => {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
    playBtn.textContent = '▶ Play';
  };

  const renderCode = (activeLine?: number) => {
    const lines = sim.code.split('\n');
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
    const frame = sim.frames[index];
    if (!frame) return;

    stepLabel.textContent = `Step ${index + 1} / ${sim.frames.length}`;
    scrubber.value = String(index);
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index >= sim.frames.length - 1;

    renderCode(frame.activeLine);

    const narratorChildren: Array<Node | string> = [];
    if (frame.speaker) narratorChildren.push(renderCastAvatar(frame.speaker, 'aha', 50));
    narratorChildren.push(
      h(
        'div',
        { className: 'stack-xs' },
        h('strong', null, frame.label),
        h('p', { className: 'lab-explain' }, frame.explanation)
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
                h('span', null, ` → ${m.value}`)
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
            h('span', { className: 'outline-title' }, q.name),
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
      ...(showCompare && sim.compareSummary
        ? [
            h(
              'div',
              { className: 'callout callout-teal' },
              h('span', { className: 'callout-title' }, sim.compareLabel ?? 'Alternative / Contrast'),
              h('p', null, sim.compareSummary)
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
    if (index < sim.frames.length - 1) { index++; renderFrame(); }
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
    if (index >= sim.frames.length - 1) index = 0;
    renderFrame();
    playBtn.textContent = '❚❚ Pause';
    const intervalMs = Math.round((prefersReduced ? 2200 : 1500) / speed);
    timer = window.setInterval(() => {
      if (index < sim.frames.length - 1) {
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

  const compareBtn = sim.compareSummary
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
              createLabPlayer(sim, true)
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
        h('h3', { className: 'lab-title' }, sim.title),
        h('p', { className: 'manifesto-desc' }, sim.subtitle)
      ),
      h('div', { className: 'row-wrap' }, compareBtn, fullscreenBtn)
    ),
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
