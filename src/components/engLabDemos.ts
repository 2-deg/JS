import { ENG_LAB_SPECS } from '../data/eng-lab';
import type { EngLabDemoSpec } from '../types/schema';
import { h } from '../utils/dom';

function buildInteractiveWidget(id: string): HTMLElement {
  switch (id) {
    case 'ENG-01': {
      // Shopping Cart (integer cents!)
      const items = [
        { name: 'JS Mental Models Book', cents: 2450, qty: 1 },
        { name: 'Tracing Notebook', cents: 899, qty: 2 },
      ];
      const fmtOpts: Intl.NumberFormatOptions = { currency: 'USD' };
      fmtOpts.style = 'currency';
      const fmt = new Intl.NumberFormat('en-US', fmtOpts);
      const host = h('div', { className: 'stack-sm' });
      const draw = () => {
        const total = items.reduce((s, x) => s + x.cents * x.qty, 0);
        host.replaceChildren(
          ...items.map((it) =>
            h(
              'div',
              { className: 'row-between demo-row' },
              h('span', null, `${it.name} (${fmt.format(it.cents / 100)})`),
              h(
                'div',
                { className: 'row-wrap' },
                h('button', { type: 'button', className: 'btn btn-sm', 'aria-label': `Decrease ${it.name}`, onClick: () => { it.qty = Math.max(0, it.qty - 1); draw(); } }, '−'),
                h('strong', null, String(it.qty)),
                h('button', { type: 'button', className: 'btn btn-sm', 'aria-label': `Increase ${it.name}`, onClick: () => { it.qty = Math.min(20, it.qty + 1); draw(); } }, '+')
              )
            )
          ),
          h('div', { className: 'row-between demo-total', 'aria-live': 'polite' }, h('span', null, 'Subtotal (integer cents)'), h('strong', null, fmt.format(total / 100)))
        );
      };
      draw();
      return host;
    }
    case 'ENG-02': {
      const catalog = [
        { name: 'Closure Guide', cat: 'Core', price: 15 },
        { name: 'DOM Handbook', cat: 'Browser', price: 22 },
        { name: 'Async Field Manual', cat: 'Core', price: 18 },
        { name: 'CSP Pocket Card', cat: 'Security', price: 9 },
      ];
      let cat = 'All';
      let sort = 'asc';
      const host = h('div', { className: 'stack-sm' });
      const draw = () => {
        const view = catalog
          .filter((c) => cat === 'All' || c.cat === cat)
          .slice()
          .sort((a, b) => (sort === 'asc' ? a.price - b.price : b.price - a.price));
        host.replaceChildren(
          h(
            'div',
            { className: 'row-wrap' },
            ...['All', 'Core', 'Browser', 'Security'].map((c) =>
              h('button', { type: 'button', className: 'pill', 'aria-pressed': String(cat === c), onClick: () => { cat = c; draw(); } }, c)
            ),
            h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { sort = sort === 'asc' ? 'desc' : 'asc'; draw(); } }, sort === 'asc' ? 'Price ↑' : 'Price ↓')
          ),
          h('ul', { className: 'demo-list' }, ...view.map((x) => h('li', null, `${x.name} · ${x.cat} · $${x.price}`)))
        );
      };
      draw();
      return host;
    }
    case 'ENG-03': {
      const pool = ['closure', 'coercion', 'CORS', 'AbortController', 'event loop', 'microtask', 'prototype', 'WeakMap', 'structuredClone', 'Trusted Types'];
      let reqId = 0;
      const input = h('input', { type: 'search', className: 'input', placeholder: 'Type e.g. "co" or "ab"…', 'aria-label': 'Demo search autocomplete' }) as HTMLInputElement;
      const status = h('span', { className: 'manifesto-desc', 'aria-live': 'polite' }, 'Debounced 220ms · ready');
      const list = h('ul', { className: 'demo-list' });
      let timer: number | null = null;
      input.addEventListener('input', () => {
        if (timer !== null) window.clearTimeout(timer);
        const myId = ++reqId;
        const q = input.value.trim().toLowerCase();
        status.textContent = `Pending request #${myId} (previous aborted)…`;
        timer = window.setTimeout(() => {
          if (myId !== reqId) return;
          const hits = q ? pool.filter((p) => p.toLowerCase().includes(q)) : pool.slice(0, 4);
          status.textContent = `Rendered #${myId}: ${hits.length} match(es)`;
          list.replaceChildren(...hits.map((x) => h('li', null, x)));
        }, 220);
      });
      list.replaceChildren(...pool.slice(0, 4).map((x) => h('li', null, x)));
      return h('div', { className: 'stack-sm' }, input, status, list);
    }
    case 'ENG-04': {
      let state: 'paused' | 'playing' | 'ended' = 'paused';
      let pct = 20;
      let rate = 1;
      const host = h('div', { className: 'stack-sm' });
      const draw = () => {
        host.replaceChildren(
          h('progress', { className: 'reading-progress-inline', max: 100, value: pct, 'aria-label': 'Simulated playback position' }),
          h(
            'div',
            { className: 'row-wrap' },
            h('button', { type: 'button', className: 'btn btn-primary btn-sm', onClick: () => { state = state === 'playing' ? 'paused' : 'playing'; if (pct >= 100) pct = 0; draw(); } }, state === 'playing' ? 'Pause' : 'Play'),
            h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { pct = Math.min(100, pct + 25); if (pct === 100) state = 'ended'; draw(); } }, '+25%'),
            h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { rate = rate === 1 ? 1.5 : rate === 1.5 ? 2 : 1; draw(); } }, `${rate}×`),
            h('span', { className: 'badge' }, `state: ${state} · ${pct}%`)
          )
        );
      };
      draw();
      return host;
    }
    case 'ENG-05': {
      const slides = ['01 · Parse HTML → DOM', '02 · Parse CSS → CSSOM', '03 · Merge Render Tree', '04 · Layout & Paint'];
      let idx = 0;
      const host = h('div', { className: 'stack-sm' });
      const draw = () => {
        host.replaceChildren(
          h('div', { className: 'sheet-flat', 'aria-live': 'polite' }, h('strong', null, slides[idx])),
          h(
            'div',
            { className: 'row-wrap' },
            h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { idx = (idx - 1 + slides.length) % slides.length; draw(); } }, '← Prev slide'),
            h('span', { className: 'badge' }, `${idx + 1} / ${slides.length}`),
            h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { idx = (idx + 1) % slides.length; draw(); } }, 'Next slide →')
          )
        );
      };
      draw();
      return host;
    }
    case 'ENG-06': {
      const total = 9;
      let shown = 3;
      const host = h('div', { className: 'stack-sm' });
      const draw = () => {
        host.replaceChildren(
          h('ul', { className: 'demo-list' }, ...Array.from({ length: shown }, (_, i) => h('li', null, `Feed item #${i + 1} (cursor batch)`))),
          h(
            'div',
            { className: 'row-wrap' },
            h('button', { type: 'button', className: 'btn btn-sm', disabled: shown >= total, onClick: () => { shown = Math.min(total, shown + 3); draw(); } }, shown >= total ? 'End of feed' : 'Load 3 more'),
            h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { shown = 3; draw(); } }, 'Reset')
          )
        );
      };
      draw();
      return host;
    }
    case 'ENG-07': {
      const msgs = [{ text: 'Welcome! Try sending <img src=x onerror=alert(1)> safely.', status: 'sent' }];
      const input = h('input', { type: 'text', className: 'input', placeholder: 'Write a message (escaped as plain text)…', 'aria-label': 'Demo message input' }) as HTMLInputElement;
      const log = h('ul', { className: 'demo-list', role: 'log', 'aria-live': 'polite' });
      const draw = () => {
        log.replaceChildren(...msgs.map((m) => h('li', null, `${m.text} [${m.status}]`)));
      };
      const send = () => {
        const t = input.value.trim();
        if (!t) return;
        const entry = { text: t, status: 'sending' };
        msgs.push(entry);
        input.value = '';
        draw();
        window.setTimeout(() => { entry.status = 'sent'; draw(); }, 300);
      };
      draw();
      return h('div', { className: 'stack-sm' }, log, h('div', { className: 'row-wrap' }, input, h('button', { type: 'button', className: 'btn btn-primary btn-sm', onClick: send }, 'Send')));
    }
    case 'ENG-08': {
      const toasts: Array<{ id: number; text: string }> = [];
      let nextId = 1;
      const host = h('div', { className: 'stack-sm' });
      const draw = () => {
        host.replaceChildren(
          h('div', { className: 'row-wrap' },
            h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { const id = nextId++; toasts.unshift({ id, text: `Toast #${id}: Saved locally.` }); if (toasts.length > 3) toasts.pop(); draw(); } }, 'Push Toast'),
            h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { toasts.length = 0; draw(); } }, 'Clear all')
          ),
          ...toasts.map((t) =>
            h('div', { className: 'row-between demo-row', role: 'status' }, h('span', null, t.text), h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { const i = toasts.findIndex((x) => x.id === t.id); if (i >= 0) toasts.splice(i, 1); draw(); } }, '×'))
          )
        );
      };
      draw();
      return host;
    }
    case 'ENG-09': {
      let authState: 'signed-out' | 'validating' | 'signed-in' | 'error' = 'signed-out';
      const host = h('div', { className: 'stack-sm' });
      const draw = () => {
        host.replaceChildren(
          h('div', { className: 'row-wrap' },
            h('span', { className: authState === 'signed-in' ? 'badge badge-verified' : authState === 'error' ? 'badge badge-danger' : 'badge' }, `State: ${authState}`),
            h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { authState = 'validating'; draw(); window.setTimeout(() => { authState = 'signed-in'; draw(); }, 250); } }, 'Simulate Sign In'),
            h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { authState = 'error'; draw(); } }, 'Simulate 401'),
            h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { authState = 'signed-out'; draw(); } }, 'Sign Out')
          )
        );
      };
      draw();
      return host;
    }
    case 'ENG-10': {
      const email = h('input', { type: 'text', className: 'input', placeholder: 'Enter email…', 'aria-label': 'Demo email validation' }) as HTMLInputElement;
      const err = h('span', { className: 'manifesto-desc', 'aria-live': 'polite' }, 'Type an email to validate.');
      email.addEventListener('input', () => {
        const v = email.value.trim();
        if (!v) err.textContent = 'Email is required.';
        else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) err.textContent = 'Include "@" and a domain (e.g. ada@example.com).';
        else err.textContent = 'Looks valid (server must still verify!).';
      });
      return h('div', { className: 'stack-sm' }, email, err);
    }
    case 'ENG-11': {
      const pins = [
        { name: 'Engine Core', info: 'ECMA-262 language rules (Vee).' },
        { name: 'DOM & Layout', info: 'Live tree & painting (Browsera).' },
        { name: 'Event Loop', info: 'Microtasks before tasks (Looper).' },
      ];
      let sel = 0;
      const host = h('div', { className: 'stack-sm' });
      const draw = () => {
        host.replaceChildren(
          h('div', { className: 'row-wrap' }, ...pins.map((p, i) => h('button', { type: 'button', className: 'pill', 'aria-pressed': String(sel === i), onClick: () => { sel = i; draw(); } }, `📍 ${p.name}`))),
          h('p', { className: 'sheet-flat' }, pins[sel]!.info)
        );
      };
      draw();
      return host;
    }
    case 'ENG-12': {
      const cols = ['To Do', 'Doing', 'Done'] as const;
      const cards = [
        { id: 'A', title: 'Write unit tests', col: 0 },
        { id: 'B', title: 'Audit CSP headers', col: 1 },
      ];
      const host = h('div', { className: 'grid-3-compact' });
      const draw = () => {
        host.replaceChildren(
          ...cols.map((colName, cIdx) =>
            h(
              'div',
              { className: 'sheet-flat stack-xs' },
              h('strong', null, colName),
              ...cards
                .filter((k) => k.col === cIdx)
                .map((k) =>
                  h(
                    'div',
                    { className: 'demo-row row-between' },
                    h('span', null, k.title),
                    h('div', { className: 'row-wrap' },
                      k.col > 0 ? h('button', { type: 'button', className: 'btn btn-sm', 'aria-label': `Move ${k.title} left`, onClick: () => { k.col--; draw(); } }, '←') : null,
                      k.col < 2 ? h('button', { type: 'button', className: 'btn btn-sm', 'aria-label': `Move ${k.title} right`, onClick: () => { k.col++; draw(); } }, '→') : null
                    )
                  )
                )
            )
          )
        );
      };
      draw();
      return host;
    }
    case 'ENG-13': {
      let dark = false;
      const box = h('div', { className: 'demo-theme-box' });
      const draw = () => {
        box.className = dark ? 'demo-theme-box demo-theme-dark' : 'demo-theme-box';
        box.replaceChildren(
          h('strong', null, dark ? 'Obsidian Dark Tokens' : 'Warm Paper Light Tokens'),
          h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { dark = !dark; draw(); } }, 'Toggle Preview')
        );
      };
      draw();
      return box;
    }
    case 'ENG-14': {
      const windows: Record<string, number[]> = { '7d': [40, 75, 60], '30d': [85, 55, 90], '90d': [65, 95, 70] };
      let win = '7d';
      const host = h('div', { className: 'stack-sm' });
      const draw = () => {
        const vals = windows[win]!;
        host.replaceChildren(
          h('div', { className: 'row-wrap' }, ...['7d', '30d', '90d'].map((w) => h('button', { type: 'button', className: 'pill', 'aria-pressed': String(win === w), onClick: () => { win = w; draw(); } }, w))),
          ...vals.map((v, i) => h('div', { className: 'stack-xs' }, h('span', { className: 'manifesto-desc' }, `Metric ${i + 1}: ${v}%`), h('progress', { className: 'reading-progress-inline', max: 100, value: v })))
        );
      };
      draw();
      return host;
    }
    case 'ENG-15': {
      const key = 'tracejs:demo:note';
      const input = h('input', { type: 'text', className: 'input', placeholder: 'Save demo value in sessionStorage…', 'aria-label': 'Session storage demo value' }) as HTMLInputElement;
      const out = h('span', { className: 'manifesto-desc' });
      const readVal = () => {
        try { out.textContent = `Stored: ${sessionStorage.getItem(key) ?? '(empty)'}`; } catch { out.textContent = 'Storage blocked.'; }
      };
      readVal();
      return h('div', { className: 'stack-sm' }, input, h('div', { className: 'row-wrap' },
        h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { try { sessionStorage.setItem(key, input.value); } catch { /* noop */ } readVal(); } }, 'Save'),
        h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { try { sessionStorage.removeItem(key); } catch { /* noop */ } readVal(); } }, 'Clear'),
        out
      ));
    }
    case 'ENG-16': {
      let offline = true;
      const outbox: string[] = [];
      let n = 1;
      const host = h('div', { className: 'stack-sm' });
      const draw = () => {
        host.replaceChildren(
          h('div', { className: 'row-wrap' },
            h('button', { type: 'button', className: 'pill', 'aria-pressed': String(offline), onClick: () => { offline = !offline; if (!offline) outbox.length = 0; draw(); } }, offline ? 'Status: Offline' : 'Status: Online (Synced)'),
            h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { if (offline) outbox.push(`Draft #${n++}`); draw(); } }, 'Add Edit')
          ),
          h('span', { className: 'manifesto-desc' }, offline ? `Queued offline: ${outbox.length} (${outbox.join(', ') || 'none'})` : 'Connected — all edits flushed cleanly.')
        );
      };
      draw();
      return host;
    }
    case 'ENG-17': {
      const items = Array.from({ length: 12 }, (_, i) => `Record #${i + 1}`);
      let page = 1;
      const size = 4;
      const pages = 3;
      const host = h('div', { className: 'stack-sm' });
      const draw = () => {
        const slice = items.slice((page - 1) * size, page * size);
        host.replaceChildren(
          h('ul', { className: 'demo-list' }, ...slice.map((s) => h('li', null, s))),
          h('div', { className: 'row-wrap' },
            h('button', { type: 'button', className: 'btn btn-sm', disabled: page === 1, onClick: () => { page--; draw(); } }, '← Prev'),
            h('span', { className: 'badge' }, `Page ${page} of ${pages}`),
            h('button', { type: 'button', className: 'btn btn-sm', disabled: page === pages, onClick: () => { page++; draw(); } }, 'Next →')
          )
        );
      };
      draw();
      return host;
    }
    case 'ENG-18': {
      let raw = 0;
      let debounced = 0;
      let throttled = 0;
      let dTimer: number | null = null;
      let lastT = 0;
      const readout = h('span', { className: 'badge', 'aria-live': 'polite' }, 'Raw: 0 · Debounced: 0 · Throttled: 0');
      const update = () => { readout.textContent = `Raw: ${raw} · Debounced: ${debounced} · Throttled: ${throttled}`; };
      const fire = () => {
        raw++;
        if (dTimer !== null) window.clearTimeout(dTimer);
        dTimer = window.setTimeout(() => { debounced++; update(); }, 400);
        const now = Date.now();
        if (now - lastT >= 400) { throttled++; lastT = now; }
        update();
      };
      return h('div', { className: 'row-wrap' },
        h('button', { type: 'button', className: 'btn btn-primary btn-sm', onClick: fire }, 'Click Rapidly!'),
        readout
      );
    }
    case 'ENG-19': {
      let running = false;
      let timer: number | null = null;
      let tick = 0;
      const out = h('span', { className: 'badge' }, 'Paused · tick 0');
      const btn = h('button', { type: 'button', className: 'btn btn-sm' }, 'Start Polling');
      btn.addEventListener('click', () => {
        if (running) {
          running = false;
          if (timer !== null) window.clearInterval(timer);
          btn.textContent = 'Start Polling';
        } else {
          running = true;
          btn.textContent = 'Pause Polling';
          timer = window.setInterval(() => { tick++; out.textContent = `Polling · tick ${tick}`; }, 800);
        }
      });
      return h('div', { className: 'row-wrap' }, btn, out);
    }
    case 'ENG-20':
    default: {
      let liked = false;
      let count = 42;
      let failNext = true;
      const msg = h('span', { className: 'manifesto-desc', 'aria-live': 'polite' }, 'Try toggling Star with simulated failure ON.');
      const host = h('div', { className: 'stack-sm' });
      const draw = () => {
        host.replaceChildren(
          h('div', { className: 'row-wrap' },
            h('button', {
              type: 'button',
              className: liked ? 'btn btn-primary btn-sm' : 'btn btn-sm',
              'aria-pressed': String(liked),
              onClick: () => {
                const prevL = liked; const prevC = count;
                liked = !liked; count += liked ? 1 : -1;
                msg.textContent = 'Optimistically updated…';
                draw();
                window.setTimeout(() => {
                  if (failNext) {
                    liked = prevL; count = prevC;
                    msg.textContent = 'Server 500 — rolled back cleanly!';
                  } else {
                    msg.textContent = 'Confirmed by server ✓';
                  }
                  draw();
                }, 350);
              },
            }, `${liked ? '★' : '☆'} Star (${count})`),
            h('button', { type: 'button', className: 'pill', 'aria-pressed': String(failNext), onClick: () => { failNext = !failNext; draw(); } }, `Simulate 500: ${failNext ? 'ON' : 'OFF'}`)
          ),
          msg
        );
      };
      draw();
      return host;
    }
  }
}

export function createEngLabCard(spec: EngLabDemoSpec): HTMLElement {
  let mode: 'after' | 'before' = 'after';
  const stage = h('div', { className: 'stack-sm' });
  const beforeBtn = h('button', { type: 'button', className: 'pill', 'aria-pressed': 'false' }, 'Before (HTML/CSS only)');
  const afterBtn = h('button', { type: 'button', className: 'pill', 'aria-pressed': 'true' }, 'After (+ JavaScript)');
  const modeBar = h('div', { className: 'row-wrap' }, beforeBtn, afterBtn);

  const draw = () => {
    beforeBtn.setAttribute('aria-pressed', String(mode === 'before'));
    afterBtn.setAttribute('aria-pressed', String(mode === 'after'));
    if (mode === 'before') {
      stage.replaceChildren(
        h('div', { className: 'callout callout-amber' }, h('strong', null, 'Without JS: '), spec.beforeSummary)
      );
    } else {
      stage.replaceChildren(
        h('p', { className: 'manifesto-desc' }, spec.afterSummary),
        buildInteractiveWidget(spec.id)
      );
    }
  };
  beforeBtn.addEventListener('click', () => { mode = 'before'; draw(); });
  afterBtn.addEventListener('click', () => { mode = 'after'; draw(); });
  draw();

  return h(
    'article',
    { className: 'sheet stack-sm', id: spec.id },
    h(
      'div',
      { className: 'row-between' },
      h(
        'div',
        { className: 'row-wrap' },
        h('span', { className: 'badge badge-browser' }, spec.id),
        h('span', { className: 'badge' }, spec.category),
        ...spec.relatedChapters.map((c) => h('a', { href: `/chapters/${c.toLowerCase()}`, className: 'badge badge-core' }, c))
      ),
      modeBar
    ),
    h('h3', { className: 'lab-title' }, spec.title),
    h('p', { className: 'manifesto-desc' }, spec.inspiredBy),
    stage,
    h(
      'details',
      { className: 'disclosure' },
      h('summary', null, 'Behind the interface, HTML/CSS verdict, perf, a11y & security'),
      h(
        'div',
        { className: 'disclosure-body stack-xs' },
        h('p', null, h('strong', null, 'What user sees: '), spec.whatUserSees),
        h('p', null, h('strong', null, 'Behind the interface: '), spec.behindTheInterface),
        h('p', null, h('strong', null, 'HTML/CSS alone enough? '), spec.htmlCssOnlyVerdict),
        h('p', null, h('strong', null, 'Alternatives: '), spec.alternatives.join(' · ')),
        h('p', null, h('strong', null, 'Performance: '), spec.perfNotes),
        h('p', null, h('strong', null, 'Accessibility: '), spec.a11yNotes),
        h('p', null, h('strong', null, 'Security: '), spec.securityNotes),
        h('p', null, h('strong', null, 'Common mistakes: '), spec.commonMistakes.join(' · '))
      )
    )
  );
}

export function getAllEngLabCards(): HTMLElement[] {
  return ENG_LAB_SPECS.map((s) => createEngLabCard(s));
}
