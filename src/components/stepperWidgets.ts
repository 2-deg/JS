import {
  VIZ_DOM_NODES,
  VIZ_LOOP_CODE,
  VIZ_LOOP_STEPS,
  VIZ_PROTO_NODES,
  VIZ_PROTO_PATHS,
  VIZ_RENDER_SCENARIOS,
  VIZ_STACK_CODE,
  VIZ_STACK_STEPS,
} from '../data/visualizations';
import type { VisualizationId } from '../types/schema';
import { h } from '../utils/dom';
import { createCodeBlock } from './codeBlock';

function chipsOrEmpty(items: string[], emptyText: string): HTMLElement {
  if (items.length === 0) return h('span', { className: 'lane-empty' }, emptyText);
  return h('div', { className: 'lane-chips' }, ...items.map((item) => h('span', { className: 'lane-chip' }, item)));
}

function renderCodeLines(lines: string[], activeLine: number): HTMLElement {
  return h(
    'div',
    { className: 'stepper-code', role: 'region', 'aria-label': 'Predefined inert code trace' },
    ...lines.map((line, idx) =>
      h(
        'div',
        { className: `stepper-line ${idx === activeLine ? 'stepper-line-active' : ''}` },
        h('span', { className: 'stepper-ln' }, String(idx + 1)),
        h('span', null, line)
      )
    )
  );
}

// 1. VIZ-LOOP-02 — Browser Event Loop Stepper (also featured compactly on Home!)
export function createEventLoopStepper(compact = false): HTMLElement {
  let stepIdx = 0;
  let timer: number | null = null;
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const bodyHost = h('div', { className: 'stepper-body' });
  const dotsHost = h('div', { className: 'step-dots' });
  const counterEl = h('span', { className: 'badge' });
  const playBtn = h('button', { type: 'button', className: 'btn btn-sm' }, 'Auto-step');

  const stopPlay = () => {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
    playBtn.textContent = 'Auto-step';
    playBtn.setAttribute('aria-pressed', 'false');
  };

  const render = () => {
    const step = VIZ_LOOP_STEPS[stepIdx]!;
    counterEl.textContent = `Step ${stepIdx + 1} / ${VIZ_LOOP_STEPS.length}`;

    bodyHost.replaceChildren(
      h(
        'div',
        { className: 'stepper-grid' },
        renderCodeLines(VIZ_LOOP_CODE, step.activeLine),
        h(
          'div',
          { className: 'runtime-lanes' },
          h(
            'div',
            { className: 'lane-box lane-box-stack' },
            h('span', { className: 'lane-title' }, 'Call Stack'),
            chipsOrEmpty(step.stack, 'empty')
          ),
          h(
            'div',
            { className: 'lane-box lane-box-micro' },
            h('span', { className: 'lane-title' }, 'Microtask Queue (VIP)'),
            chipsOrEmpty(step.microtasks, 'empty')
          ),
          h(
            'div',
            { className: 'lane-box' },
            h('span', { className: 'lane-title' }, 'Task Queue'),
            chipsOrEmpty(step.tasks, 'empty')
          ),
          h(
            'div',
            { className: `lane-box ${step.paintDue ? 'lane-box-paint' : ''}` },
            h('span', { className: 'lane-title' }, 'Render Checkpoint'),
            h('span', { className: step.paintDue ? 'inline-status' : 'lane-empty' }, step.paintDue ? 'Frame paint eligible!' : 'Waiting for empty microtasks')
          ),
          h(
            'div',
            { className: 'lane-box lane-box-full' },
            h('span', { className: 'lane-title' }, 'Console Output (Pre-verified)'),
            chipsOrEmpty(step.consoleOut, 'no output yet')
          )
        )
      ),
      h(
        'div',
        { className: 'stepper-explain', 'aria-live': 'polite' },
        h('strong', null, step.title),
        h('span', null, step.explanation)
      )
    );

    dotsHost.replaceChildren(
      ...VIZ_LOOP_STEPS.map((_, idx) =>
        h('button', {
          type: 'button',
          className: `step-dot ${idx === stepIdx ? 'step-dot-active' : ''}`,
          'aria-label': `Jump to step ${idx + 1}`,
          onClick: () => {
            stopPlay();
            stepIdx = idx;
            render();
          },
        })
      )
    );
  };

  playBtn.addEventListener('click', () => {
    if (timer !== null) {
      stopPlay();
      return;
    }
    if (reducedMotion) {
      stepIdx = (stepIdx + 1) % VIZ_LOOP_STEPS.length;
      render();
      return;
    }
    playBtn.textContent = 'Pause';
    playBtn.setAttribute('aria-pressed', 'true');
    timer = window.setInterval(() => {
      if (stepIdx < VIZ_LOOP_STEPS.length - 1) stepIdx++;
      else {
        stopPlay();
        return;
      }
      render();
    }, 1500);
  });

  render();

  return h(
    'section',
    { className: 'stepper-shell', 'aria-label': 'Interactive Event Loop Stepper' },
    h(
      'div',
      { className: 'stepper-header' },
      h(
        'div',
        { className: 'row-wrap' },
        h('span', { className: 'badge badge-verified' }, compact ? 'Inert Trace Preview' : 'VIZ-LOOP-02 · Predefined JSON'),
        h('strong', null, 'Browser Event Loop Stepper')
      ),
      counterEl
    ),
    bodyHost,
    h(
      'div',
      { className: 'stepper-controls' },
      h(
        'div',
        { className: 'row-wrap' },
        h(
          'button',
          {
            type: 'button',
            className: 'btn btn-sm',
            onClick: () => {
              stopPlay();
              stepIdx = Math.max(0, stepIdx - 1);
              render();
            },
          },
          '← Back'
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'btn btn-primary btn-sm',
            onClick: () => {
              stopPlay();
              stepIdx = Math.min(VIZ_LOOP_STEPS.length - 1, stepIdx + 1);
              render();
            },
          },
          'Step →'
        ),
        playBtn,
        h(
          'button',
          {
            type: 'button',
            className: 'btn btn-ghost btn-sm',
            onClick: () => {
              stopPlay();
              stepIdx = 0;
              render();
            },
          },
          'Reset'
        )
      ),
      dotsHost
    )
  );
}

// 2. VIZ-STACK-01 — Call Stack & Closure Heap Stepper
export function createStackClosureStepper(): HTMLElement {
  let stepIdx = 0;
  const bodyHost = h('div', { className: 'stepper-body' });
  const counterEl = h('span', { className: 'badge' });

  const render = () => {
    const step = VIZ_STACK_STEPS[stepIdx]!;
    counterEl.textContent = `Step ${stepIdx + 1} / ${VIZ_STACK_STEPS.length}`;
    bodyHost.replaceChildren(
      h(
        'div',
        { className: 'stepper-grid' },
        renderCodeLines(VIZ_STACK_CODE, step.activeLine),
        h(
          'div',
          { className: 'runtime-lanes' },
          h(
            'div',
            { className: 'lane-box lane-box-stack lane-box-full' },
            h('span', { className: 'lane-title' }, 'Call Stack (LIFO)'),
            chipsOrEmpty(step.stack, 'empty')
          ),
          h(
            'div',
            { className: 'lane-box lane-box-micro lane-box-full' },
            h('span', { className: 'lane-title' }, 'Heap Memory & [[Environment]]'),
            chipsOrEmpty(step.heap, 'empty')
          ),
          h(
            'div',
            { className: 'lane-box lane-box-full' },
            h('span', { className: 'lane-title' }, 'Output'),
            chipsOrEmpty(step.output, 'no output yet')
          )
        )
      ),
      h(
        'div',
        { className: 'stepper-explain', 'aria-live': 'polite' },
        h('strong', null, step.title),
        h('span', null, step.explanation)
      )
    );
  };

  render();

  return h(
    'section',
    { className: 'stepper-shell', 'aria-label': 'Call Stack and Closure Heap Stepper' },
    h(
      'div',
      { className: 'stepper-header' },
      h('div', { className: 'row-wrap' }, h('span', { className: 'badge badge-core' }, 'VIZ-STACK-01'), h('strong', null, 'Call Stack & Closure Heap Stepper')),
      counterEl
    ),
    bodyHost,
    h(
      'div',
      { className: 'stepper-controls' },
      h(
        'div',
        { className: 'row-wrap' },
        h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { stepIdx = Math.max(0, stepIdx - 1); render(); } }, '← Back'),
        h('button', { type: 'button', className: 'btn btn-primary btn-sm', onClick: () => { stepIdx = Math.min(VIZ_STACK_STEPS.length - 1, stepIdx + 1); render(); } }, 'Step →'),
        h('button', { type: 'button', className: 'btn btn-ghost btn-sm', onClick: () => { stepIdx = 0; render(); } }, 'Reset')
      )
    )
  );
}

// 3. VIZ-PROTO-03 — Prototype Chain Lookup Walker
export function createPrototypeWalker(): HTMLElement {
  let selectedProp = VIZ_PROTO_PATHS[1]!.prop;
  const bodyHost = h('div', { className: 'stepper-body' });
  const btnHost = h('div', { className: 'filter-bar' });

  const render = () => {
    const path = VIZ_PROTO_PATHS.find((p) => p.prop === selectedProp)!;
    btnHost.replaceChildren(
      ...VIZ_PROTO_PATHS.map((p) =>
        h(
          'button',
          {
            type: 'button',
            className: 'pill',
            'aria-pressed': String(p.prop === selectedProp),
            onClick: () => {
              selectedProp = p.prop;
              render();
            },
          },
          `acct.${p.prop}`
        )
      )
    );

    const stepMap = new Map(path.steps.map((s) => [s.node, s]));

    bodyHost.replaceChildren(
      h(
        'div',
        { className: 'grid-2' },
        ...VIZ_PROTO_NODES.map((node) => {
          const hit = stepMap.get(node.id);
          const boxCls = hit?.found
            ? 'lane-box lane-box-paint'
            : hit
              ? 'lane-box lane-box-micro'
              : 'lane-box';
          return h(
            'div',
            { className: boxCls },
            h('div', { className: 'row-between' }, h('strong', null, node.title), hit ? h('span', { className: hit.found ? 'badge badge-verified' : 'badge badge-spec' }, hit.found ? 'Found!' : 'Checked') : null),
            h('div', { className: 'lane-chips' }, ...node.props.map((pr) => h('span', { className: 'lane-chip' }, pr))),
            hit ? h('p', null, hit.note) : null
          );
        })
      ),
      h(
        'div',
        { className: 'stepper-explain', 'aria-live': 'polite' },
        h('strong', null, `Result of acct.${path.prop}: ${path.result}`),
        h('span', null, `Traversed ${path.steps.length} link(s) along [[Prototype]].`)
      )
    );
  };

  render();

  return h(
    'section',
    { className: 'stepper-shell', 'aria-label': 'Prototype Chain Lookup Walker' },
    h(
      'div',
      { className: 'stepper-header' },
      h('div', { className: 'row-wrap' }, h('span', { className: 'badge badge-core' }, 'VIZ-PROTO-03'), h('strong', null, '[[Prototype]] Lookup Walker')),
      btnHost
    ),
    bodyHost
  );
}

// 4. VIZ-DOM-04 — DOM Propagation & Delegation Lab
export function createDomPropagationLab(): HTMLElement {
  let capture = false;
  let stopBubble = false;
  const outputHost = h('div', { className: 'stepper-body' });
  const captureBtn = h('button', { type: 'button', className: 'pill', 'aria-pressed': 'false' }, 'Use capture: true');
  const stopBtn = h('button', { type: 'button', className: 'pill', 'aria-pressed': 'false' }, 'stopPropagation() at button');

  const render = () => {
    captureBtn.setAttribute('aria-pressed', String(capture));
    stopBtn.setAttribute('aria-pressed', String(stopBubble));

    const events: string[] = [];
    if (capture) {
      events.push('1. CAPTURE: window -> document -> ul#task-list (delegated fires EARLY!) -> button -> svg');
    } else {
      events.push('1. CAPTURE: window -> document -> ul#task-list -> button -> svg (no capture listeners)');
    }
    events.push('2. TARGET: svg.icon (event.target === svg)');
    if (stopBubble) {
      events.push('3. BUBBLE: button.delete runs stopPropagation() -> STOPPED! Bubbling listener on ul#task-list never fires!');
    } else {
      events.push('3. BUBBLE: button.delete -> ul#task-list (event.currentTarget === ul; closest("button") matches!) -> document -> window');
    }

    outputHost.replaceChildren(
      h(
        'div',
        { className: 'grid-3' },
        ...VIZ_DOM_NODES.map((n) =>
          h(
            'div',
            { className: n.id === 'ul#task-list' ? 'lane-box lane-box-paint' : n.id === 'svg.icon' ? 'lane-box lane-box-micro' : 'lane-box' },
            h('strong', null, n.label),
            h('span', { className: 'lane-empty' }, n.phaseNote)
          )
        )
      ),
      h(
        'ol',
        { className: 'trace-list', 'aria-live': 'polite' },
        ...events.map((line, i) =>
          h(
            'li',
            { className: 'trace-item' },
            h('span', { className: 'trace-step-num' }, String(i + 1)),
            h('span', null, line)
          )
        )
      )
    );
  };

  captureBtn.addEventListener('click', () => {
    capture = !capture;
    render();
  });
  stopBtn.addEventListener('click', () => {
    stopBubble = !stopBubble;
    render();
  });

  render();

  return h(
    'section',
    { className: 'stepper-shell', 'aria-label': 'DOM Propagation Lab' },
    h(
      'div',
      { className: 'stepper-header' },
      h('div', { className: 'row-wrap' }, h('span', { className: 'badge badge-browser' }, 'VIZ-DOM-04'), h('strong', null, 'DOM Propagation & Delegation Lab')),
      h('div', { className: 'filter-bar' }, captureBtn, stopBtn)
    ),
    outputHost
  );
}

// 5. VIZ-RENDER-05 — Layout Thrashing Comparator
export function createRenderThrashComparator(): HTMLElement {
  let mode: 'thrash' | 'batched' = 'thrash';
  const bodyHost = h('div', { className: 'stepper-body' });
  const toggleHost = h('div', { className: 'filter-bar' });

  const render = () => {
    const scenario = VIZ_RENDER_SCENARIOS.find((s) => s.id === mode)!;
    toggleHost.replaceChildren(
      ...VIZ_RENDER_SCENARIOS.map((s) =>
        h(
          'button',
          {
            type: 'button',
            className: 'pill',
            'aria-pressed': String(s.id === mode),
            onClick: () => {
              mode = s.id;
              render();
            },
          },
          s.id === 'thrash' ? 'Interleaved (Thrash)' : 'Batched (60fps)'
        )
      )
    );

    bodyHost.replaceChildren(
      h(
        'div',
        { className: 'row-between' },
        h('strong', null, scenario.label),
        h('span', { className: mode === 'thrash' ? 'badge badge-danger' : 'badge badge-verified' }, scenario.totalMs)
      ),
      h('p', null, scenario.summary),
      h(
        'div',
        { className: 'timeline-track', role: 'img', 'aria-label': `${scenario.label}: ${scenario.totalMs}` },
        ...scenario.bars.map((bar) =>
          h(
            'div',
            { className: 'timeline-row' },
            h('span', null, bar.label),
            h(
              'div',
              { className: 'timeline-bar-wrap' },
              ...bar.segments.map((seg) =>
                h('div', {
                  className: `timeline-seg-${seg.kind} ${seg.widthClass}`,
                  title: seg.kind.toUpperCase(),
                })
              )
            ),
            h('span', null, bar.duration)
          )
        )
      ),
      h(
        'div',
        { className: 'row-wrap' },
        h('span', { className: 'badge badge-core' }, 'Blue: JS'),
        h('span', { className: 'badge badge-danger' }, 'Red: Forced Layout'),
        h('span', { className: 'badge badge-spec' }, 'Amber: Paint'),
        h('span', { className: 'badge badge-verified' }, 'Teal: GPU Composite')
      ),
      createCodeBlock({
        code: scenario.code,
        language: 'js',
        label: mode === 'thrash' ? 'Interleaved Read/Write' : 'Batched Read -> Write',
        role: mode === 'thrash' ? 'failure' : 'fix',
      })
    );
  };

  render();

  return h(
    'section',
    { className: 'stepper-shell', 'aria-label': 'Layout Thrashing Comparator' },
    h(
      'div',
      { className: 'stepper-header' },
      h('div', { className: 'row-wrap' }, h('span', { className: 'badge badge-browser' }, 'VIZ-RENDER-05'), h('strong', null, 'Layout Thrashing Comparator')),
      toggleHost
    ),
    bodyHost
  );
}

export function createVisualizationById(id: VisualizationId): HTMLElement {
  switch (id) {
    case 'VIZ-STACK-01':
      return createStackClosureStepper();
    case 'VIZ-LOOP-02':
      return createEventLoopStepper(false);
    case 'VIZ-PROTO-03':
      return createPrototypeWalker();
    case 'VIZ-DOM-04':
      return createDomPropagationLab();
    case 'VIZ-RENDER-05':
      return createRenderThrashComparator();
  }
}
