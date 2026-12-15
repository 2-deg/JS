import { GLOSSARY } from '../data/glossary';
import type { LayerTag } from '../types/schema';
import { h } from '../utils/dom';

export function renderGlossaryPage(): HTMLElement {
  let query = '';
  let layerFilter: 'ALL' | LayerTag = 'ALL';

  const input = h('input', {
    type: 'search',
    className: 'input',
    placeholder: 'Filter glossary terms (e.g. closure, CORS, TDZ, Trusted Types)…',
    'aria-label': 'Filter glossary terms',
  }) as HTMLInputElement;

  const filterBar = h('div', { className: 'filter-bar' });
  const listHost = h('div', { className: 'grid-2' });

  const render = () => {
    const q = query.trim().toLowerCase();
    const filtered = GLOSSARY.filter((entry) => {
      if (layerFilter !== 'ALL' && entry.layer !== layerFilter) return false;
      if (!q) return true;
      return entry.term.toLowerCase().includes(q) || entry.definition.toLowerCase().includes(q);
    });

    filterBar.replaceChildren(
      ...(['ALL', 'CORE', 'BROWSER', 'TOOLING'] as const).map((l) =>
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
          l === 'ALL' ? `All (${GLOSSARY.length})` : l
        )
      )
    );

    if (filtered.length === 0) {
      listHost.replaceChildren(
        h('div', { className: 'empty-state' }, h('strong', null, 'No matching terms'), h('p', null, 'Try clearing your filter.'))
      );
      return;
    }

    listHost.replaceChildren(
      ...filtered.map((entry) =>
        h(
          'article',
          { className: 'sheet stack-sm' },
          h(
            'div',
            { className: 'row-between' },
            h('h3', null, entry.term),
            h('span', { className: entry.layer === 'CORE' ? 'badge badge-core' : entry.layer === 'BROWSER' ? 'badge badge-browser' : 'badge badge-tooling' }, entry.layer)
          ),
          h('p', null, entry.definition),
          h(
            'div',
            { className: 'row-wrap' },
            ...entry.relatedChapters.map((c) => h('a', { href: `/chapters/${c.toLowerCase()}`, className: 'badge' }, c))
          )
        )
      )
    );
  };

  input.addEventListener('input', () => {
    query = input.value;
    render();
  });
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
        h('span', { className: 'eyebrow' }, 'Terminology Reference'),
        h('h1', null, 'Glossary'),
        h('p', { className: 'lead' }, `${GLOSSARY.length} core ECMAScript, browser, security, and web performance definitions linked back to their chapters.`)
      )
    ),
    h(
      'section',
      { className: 'section-tight' },
      h(
        'div',
        { className: 'container stack-lg' },
        h('div', { className: 'stack-sm' }, input, filterBar),
        listHost
      )
    )
  );
}
