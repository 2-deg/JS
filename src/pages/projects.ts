import { createCodeBlock } from '../components/codeBlock';
import { PROJECT_GUIDES } from '../data/project-guides';
import { PROJECTS } from '../data/projects';
import type { DifficultyTier } from '../types/schema';
import { h } from '../utils/dom';
import { inlineProse } from '../utils/prose';
import { progressStore } from '../utils/storage';

export function renderProjectsPage(): HTMLElement {
  let tierFilter: 'all' | DifficultyTier = 'all';
  const filterBar = h('div', { className: 'filter-bar' });
  const listHost = h('div', { className: 'stack-lg' });

  const render = () => {
    const filtered = tierFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.tier === tierFilter);
    const totalChecks = PROJECTS.reduce((acc, p) => acc + p.checklist.length, 0);
    const doneChecks = Object.values(progressStore.getState().projectChecks).reduce((acc, arr) => acc + arr.length, 0);

    filterBar.replaceChildren(
      ...(['all', 'beginner', 'intermediate', 'advanced'] as const).map((tier) => {
        const count = tier === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.tier === tier).length;
        return h(
          'button',
          {
            type: 'button',
            className: 'pill',
            'aria-pressed': String(tierFilter === tier),
            onClick: () => {
              tierFilter = tier;
              render();
            },
          },
          `${tier === 'all' ? 'All Projects' : tier[0]!.toUpperCase() + tier.slice(1)} (${count})`
        );
      }),
      h('span', { className: 'badge badge-verified' }, `${doneChecks} / ${totalChecks} checkpoints verified`)
    );

    listHost.replaceChildren(
      ...filtered.map((proj) => {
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
              return h('li', null, h('label', { className: `check-label ${isChecked ? 'check-label-done' : ''}` }, input, h('span', null, inlineProse(item))));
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
              ...proj.unlockedAfter.map((ch) => h('a', { href: `/chapters/${ch.toLowerCase()}`, className: 'badge badge-browser' }, ch)),
              ...(proj.dependsOnProjects ?? []).map((pid) => h('a', { href: `#${pid}`, className: 'badge' }, `After ${pid}`))
            ),
            badgeEl
          ),
          h('h2', null, proj.title),
          h('p', null, inlineProse(proj.summary)),
          proj.problemStatement ? h('p', { className: 'manifesto-desc' }, h('strong', null, 'Problem: '), inlineProse(proj.problemStatement)) : null,
          h(
            'div',
            { className: 'grid-2' },
            h('div', { className: 'sheet-flat stack-sm' }, h('h4', null, 'Data Model'), h('code', null, proj.dataModel)),
            h('div', { className: 'sheet-flat stack-sm' }, h('h4', null, 'Architecture Modules'), h('ul', null, ...proj.architectureModules.map((m) => h('li', null, inlineProse(m)))))
          ),
          h('div', { className: 'row-wrap' }, h('strong', null, 'Core concepts: '), ...proj.coreConcepts.map((c) => h('span', { className: 'badge' }, c))),
          h(
            'details',
            { className: 'disclosure' },
            h('summary', null, 'Roadmap, manual tests, common mistakes, extensions & a11y/security'),
            h(
              'div',
              { className: 'disclosure-body' },
              proj.learningObjectives ? h('div', null, h('h4', null, 'Learning objectives'), h('ul', null, ...proj.learningObjectives.map((t) => h('li', null, inlineProse(t))))) : null,
              h('h4', null, 'Incremental milestones'),
              h('ol', null, ...proj.incrementalTasks.map((t) => h('li', null, inlineProse(t)))),
              proj.manualTests ? h('div', null, h('h4', null, 'Manual test cases'), h('ul', null, ...proj.manualTests.map((t) => h('li', null, inlineProse(t))))) : null,
              h('h4', null, 'Edge cases'),
              h('ul', null, ...proj.edgeCases.map((e) => h('li', null, inlineProse(e)))),
              proj.commonMistakes ? h('div', null, h('h4', null, 'Common mistakes'), h('ul', null, ...proj.commonMistakes.map((m) => h('li', null, inlineProse(m))))) : null,
              proj.extensionChallenges ? h('div', null, h('h4', null, 'Extension challenges'), h('ul', null, ...proj.extensionChallenges.map((e) => h('li', null, inlineProse(e))))) : null,
              h('h4', null, 'Accessibility, security & performance'),
              h('ul', null, ...proj.a11ySecurityPerf.map((s) => h('li', null, inlineProse(s))))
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
          (() => {
            const guide = PROJECT_GUIDES[proj.id];
            if (!guide) return null;
            return h(
              'details',
              { className: 'lesson-details' },
              h('summary', null, `Guided Build Clinic · Debugging, Testing & Rubric (${proj.id})`),
              h(
                'div',
                { className: 'stack-md' },
                h(
                  'div',
                  { className: 'row-wrap' },
                  h('span', { className: 'manifesto-desc' }, 'Core lessons: '),
                  ...guide.relatedLessons.map((lid) => h('a', { href: `/lessons/${lid.toLowerCase()}`, className: 'badge badge-core' }, lid))
                ),
                h(
                  'div',
                  { className: 'stack-xs' },
                  h('h4', null, 'Debugging clinic'),
                  ...guide.debuggingClinic.map((d) =>
                    h('p', { className: 'callout callout-amber' }, h('strong', null, inlineProse(d.symptom)), ' — Cause: ', inlineProse(d.cause), ' Fix: ', inlineProse(d.fix))
                  )
                ),
                h(
                  'div',
                  { className: 'two-col' },
                  h('div', null, h('h4', null, 'Verification / test plan'), h('ul', null, ...guide.testingPlan.map((t) => h('li', null, inlineProse(t))))),
                  h('div', null, h('h4', null, 'Completion rubric'), h('ul', null, ...guide.completionRubric.map((r) => h('li', null, inlineProse(r)))))
                )
              )
            );
          })(),
          h('div', { className: 'stack-sm' }, h('h4', null, 'Manual verification checklist'), checkListHost)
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
        h('span', { className: 'eyebrow' }, 'Project-Based Learning Ecosystem'),
        h('h1', null, `Project Library (P01–P${PROJECTS.length})`),
        h(
          'p',
          { className: 'lead' },
          `${PROJECTS.length} progressively linked projects across Beginner, Intermediate, and Advanced tiers — built locally in your own editor with zero embedded code execution.`
        ),
        filterBar
      )
    ),
    h('section', { className: 'section-tight' }, h('div', { className: 'container' }, listHost))
  );
}
