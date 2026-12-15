import { CASE_STUDIES } from '../data/case-studies';
import { CHAPTERS } from '../data/chapters';
import { TRACE_CREW } from '../data/characters';
import { ENG_LAB_SPECS } from '../data/eng-lab';
import { GLOSSARY } from '../data/glossary';
import { LAB_SIMULATIONS } from '../data/lab-sims';
import { PROJECTS } from '../data/projects';
import { QUESTIONS } from '../data/questions';
import { SOURCES } from '../data/sources';
import { VISUALIZATIONS_META } from '../data/visualizations';
import type { SearchDocument } from '../types/schema';
import { h } from '../utils/dom';
import { navigate } from '../utils/router';
import { searchDocuments } from '../utils/search';
import { iconClose, iconSearch } from './icons';

export function buildSearchIndex(): SearchDocument[] {
  const docs: SearchDocument[] = [];

  for (const ch of CHAPTERS) {
    docs.push({
      id: ch.id,
      kind: 'Chapter',
      title: `${ch.id}: ${ch.title}`,
      subtitle: `${ch.tierLabel} · ${ch.estHours}h · ${ch.layers.join(', ')}`,
      keywords: [ch.intuition, ...ch.revisionNotes, ...ch.theoryPoints.map((t) => t.term)].join(' '),
      route: `/chapters/${ch.slug}`,
    });
  }

  for (const actor of TRACE_CREW) {
    docs.push({
      id: `CAST-${actor.id}`,
      kind: 'Character',
      title: `${actor.name} — ${actor.role}`,
      subtitle: actor.tagline,
      keywords: `${actor.personality} ${actor.metaphor} ${actor.introducedIn}`,
      route: '/story',
    });
  }

  for (const viz of VISUALIZATIONS_META) {
    docs.push({
      id: viz.id,
      kind: 'Visualizer',
      title: viz.title,
      subtitle: `${viz.id} · ${viz.chapterId} · ${viz.subtitle}`,
      keywords: viz.subtitle + ' stepper interactive diagram ' + viz.chapterId,
      route: `/atlas?viz=${viz.id}`,
    });
  }

  for (const sim of LAB_SIMULATIONS) {
    docs.push({
      id: sim.id,
      kind: 'Visualizer',
      title: sim.title,
      subtitle: `${sim.id} · ${sim.chapterId} · ${sim.subtitle}`,
      keywords: `${sim.domain} ${sim.subtitle} lab simulation interactive`,
      route: '/atlas',
    });
  }

  for (const demo of ENG_LAB_SPECS) {
    docs.push({
      id: demo.id,
      kind: 'Case Study',
      title: demo.title,
      subtitle: `${demo.id} · ${demo.relatedChapters.join(', ')} · ${demo.category}`,
      keywords: `${demo.whatUserSees} ${demo.behindTheInterface} ${demo.category} engineering lab demo before after`,
      route: '/case-studies',
    });
  }

  for (const cs of CASE_STUDIES) {
    docs.push({
      id: cs.id,
      kind: 'Case Study',
      title: cs.title,
      subtitle: cs.familiarInterface,
      keywords: [cs.apis.join(' '), cs.userAction, cs.stateTransition].join(' '),
      route: '/case-studies',
    });
  }

  for (const p of PROJECTS) {
    docs.push({
      id: p.id,
      kind: 'Project',
      title: `${p.id}: ${p.title}`,
      subtitle: p.summary,
      keywords: p.coreConcepts.join(' '),
      route: '/projects',
    });
  }

  for (const q of QUESTIONS) {
    docs.push({
      id: q.id,
      kind: 'Question',
      title: `${q.id} (${q.type})`,
      subtitle: q.prompt,
      keywords: [q.chapterId, q.difficulty, ...q.tags].join(' '),
      route: `/practice?chapter=${q.chapterId}`,
    });
  }

  for (const g of GLOSSARY) {
    docs.push({
      id: `gloss-${g.term}`,
      kind: 'Glossary',
      title: g.term,
      subtitle: g.definition,
      keywords: `${g.layer} ${g.relatedChapters.join(' ')}`,
      route: '/glossary',
    });
  }

  for (const s of SOURCES) {
    docs.push({
      id: s.id,
      kind: 'Source',
      title: s.title,
      subtitle: `${s.authors} · ${s.category}`,
      keywords: `${s.id} ${s.notes}`,
      route: '/sources',
    });
  }

  return docs;
}

export function createSearchModal(): { element: HTMLDialogElement; open: () => void } {
  const index = buildSearchIndex();
  const input = h('input', {
    type: 'search',
    className: 'search-modal-input',
    placeholder: 'Search chapters, closures, Event Loop, AbortController, CORS, projects…',
    'aria-label': 'Search entire JavaScript curriculum',
    autocomplete: 'off',
  }) as HTMLInputElement;

  const resultsHost = h('div', { className: 'search-results', role: 'listbox', 'aria-label': 'Search results' });
  let currentHits: SearchDocument[] = [];

  const renderResults = () => {
    currentHits = searchDocuments(index, input.value, 18);
    if (currentHits.length === 0) {
      resultsHost.replaceChildren(
        h('div', { className: 'empty-state' }, h('strong', null, 'No matches found'), h('p', null, 'Try "closure", "microtask", "Map", "CORS", "XSS", or "P04".'))
      );
      return;
    }

    resultsHost.replaceChildren(
      ...currentHits.map((doc) =>
        h(
          'a',
          {
            href: doc.route,
            className: 'search-result-item',
            role: 'option',
            onClick: (ev: Event) => {
              ev.preventDefault();
              dialog.close();
              navigate(doc.route);
            },
          },
          h(
            'div',
            { className: 'stack-sm' },
            h('strong', null, doc.title),
            h('span', { className: 'manifesto-desc' }, doc.subtitle)
          ),
          h('span', { className: 'badge' }, doc.kind)
        )
      )
    );
  };

  input.addEventListener('input', renderResults);
  input.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' && currentHits[0]) {
      ev.preventDefault();
      const first = currentHits[0];
      dialog.close();
      navigate(first.route);
    }
  });

  const dialog = h(
    'dialog',
    { className: 'search-dialog', 'aria-label': 'Global curriculum search' },
    h(
      'div',
      { className: 'search-modal-head' },
      iconSearch(18),
      input,
      h(
        'button',
        {
          type: 'button',
          className: 'icon-btn',
          'aria-label': 'Close search',
          onClick: () => dialog.close(),
        },
        iconClose(16)
      )
    ),
    resultsHost
  ) as HTMLDialogElement;

  dialog.addEventListener('click', (ev) => {
    if (ev.target === dialog) dialog.close();
  });

  const open = () => {
    renderResults();
    if (!dialog.open) dialog.showModal();
    input.focus();
    input.select();
  };

  return { element: dialog, open };
}
