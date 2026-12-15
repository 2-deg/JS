import { createCodeBlock } from '../components/codeBlock';
import { PROJECTS } from '../data/projects';
import { h } from '../utils/dom';
import { progressStore } from '../utils/storage';

export function renderProjectsPage(): HTMLElement {
  return h(
    'div',
    { className: 'page-enter' },
    h(
      'section',
      { className: 'page-hero' },
      h(
        'div',
        { className: 'page-hero-inner' },
        h('span', { className: 'eyebrow' }, 'Transfer & External Implementation'),
        h('h1', null, 'Project Library (P01–P09)'),
        h(
          'p',
          { className: 'lead' },
          'Build these nine progressively connected projects in your own local editor and browser DevTools. Use the checklists below to track manual verification locally.'
        )
      )
    ),
    h(
      'section',
      { className: 'section-tight' },
      h(
        'div',
        { className: 'container stack-lg' },
        ...PROJECTS.map((proj) => {
          const checkListHost = h('ul', { className: 'checklist' });
          const badgeEl = h('span', { className: 'badge badge-verified' });

          const renderChecks = () => {
            const checkedSet = new Set(progressStore.getState().projectChecks[proj.id] ?? []);
            badgeEl.textContent = `${checkedSet.size} / ${proj.checklist.length} verified`;

            checkListHost.replaceChildren(
              ...proj.checklist.map((item, idx) => {
                const isChecked = checkedSet.has(idx);
                const input = h('input', {
                  type: 'checkbox',
                  checked: isChecked ? true : undefined,
                  onChange: () => {
                    progressStore.toggleProjectCheck(proj.id, idx);
                    renderChecks();
                  },
                });
                return h('li', null, h('label', { className: `check-label ${isChecked ? 'check-label-done' : ''}` }, input, h('span', null, item)));
              })
            );
          };

          renderChecks();

          return h(
            'article',
            { className: 'sheet stack-md', id: proj.id },
            h(
              'div',
              { className: 'row-between' },
              h(
                'div',
                { className: 'row-wrap' },
                h('span', { className: 'badge badge-core' }, proj.id),
                h('span', { className: 'badge' }, proj.tier),
                ...proj.unlockedAfter.map((ch) => h('a', { href: `/chapters/${ch.toLowerCase()}`, className: 'badge badge-browser' }, ch))
              ),
              badgeEl
            ),
            h('h2', null, proj.title),
            h('p', null, proj.summary),
            h(
              'div',
              { className: 'grid-2' },
              h('div', { className: 'sheet-flat stack-sm' }, h('h4', null, 'Data Model'), h('code', null, proj.dataModel)),
              h('div', { className: 'sheet-flat stack-sm' }, h('h4', null, 'Architecture Modules'), h('ul', null, ...proj.architectureModules.map((m) => h('li', null, m))))
            ),
            h('div', { className: 'row-wrap' }, h('strong', null, 'Core concepts: '), ...proj.coreConcepts.map((c) => h('span', { className: 'badge' }, c))),
            h(
              'details',
              { className: 'disclosure' },
              h('summary', null, 'Incremental build steps, edge cases & security/a11y notes'),
              h(
                'div',
                { className: 'disclosure-body' },
                h('h4', null, 'Incremental tasks'),
                h('ol', null, ...proj.incrementalTasks.map((t) => h('li', null, t))),
                h('h4', null, 'Edge cases'),
                h('ul', null, ...proj.edgeCases.map((e) => h('li', null, e))),
                h('h4', null, 'Accessibility, security & performance'),
                h('ul', null, ...proj.a11ySecurityPerf.map((s) => h('li', null, s)))
              )
            ),
            createCodeBlock({
              code: proj.referenceSnippet,
              language: 'js',
              label: `Reference Snippet · ${proj.id}`,
              role: 'reference',
              verification: 'illustrative_pattern',
              caption: proj.referenceCaption,
            }),
            h('div', { className: 'stack-sm' }, h('h4', null, 'Manual verification checklist'), checkListHost)
          );
        })
      )
    )
  );
}
