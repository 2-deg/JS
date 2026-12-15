import { CASE_STUDIES } from '../data/case-studies';
import { CHAPTERS } from '../data/chapters';
import { TRACE_CREW } from '../data/characters';
import { ENG_LAB_SPECS } from '../data/eng-lab';
import { GLOSSARY } from '../data/glossary';
import { LAB_SIMULATIONS } from '../data/lab-sims';
import { PROJECTS } from '../data/projects';
import { QUESTIONS } from '../data/questions';
import { SOURCES } from '../data/sources';
import { STUDIO_SUMMARIES } from '../data/studios/summaries';
import { loadLessonsForChapter, registerTextbookChapters } from '../data/textbook';
import { VISUALIZATIONS_META } from '../data/visualizations';
import type { SearchDocument } from '../types/schema';
import { h } from '../utils/dom';
import { closeAllDialogs } from '../utils/learningNav';
import { navigate } from '../utils/router';
import { searchDocuments } from '../utils/search';
import { iconClose, iconSearch } from './icons';

const GROUP_ORDER: SearchDocument['kind'][] = [
  'Chapter',
  'Lesson',
  'Studio',
  'Visualizer',
  'Glossary',
  'Project',
  'Question',
  'Case Study',
  'Character',
  'Source',
];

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

  for (const st of STUDIO_SUMMARIES) {
    docs.push({
      id: st.id,
      kind: 'Studio',
      title: `${st.id}: ${st.title}`,
      subtitle: `${st.category} · ${st.inspiredBy} · ${st.stageCount} stages`,
      keywords: `${st.relatedChapters.join(' ')} ${st.category} ${st.inspiredBy} studio architecture`,
      route: `/studios/${st.slug}`,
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
      keywords: `${viz.subtitle} stepper interactive diagram ${viz.chapterId}`,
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
      route: `/projects#${p.id}`,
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
  let lessonsLoaded = false;

  const ensureLessonsIndexed = async () => {
    if (lessonsLoaded) return;
    lessonsLoaded = true;
    const packs = await Promise.all(registerTextbookChapters().map((ch) => loadLessonsForChapter(ch)));
    for (const ls of packs) {
      for (const l of ls) {
        index.push({
          id: l.id,
          kind: 'Lesson',
          title: `${l.id}: ${l.title}`,
          subtitle: `${l.chapterId} · ${l.tier} · ~${l.readingMinutes} min`,
          keywords: `${l.chapterId} ${l.title} ${l.whatItIs} ${l.standardsTags.join(' ')}`,
          route: `/lessons/${l.id.toLowerCase()}`,
        });
      }
    }
    if (dialog.open) renderResults();
  };

  const input = h('input', {
    type: 'search',
    className: 'search-modal-input',
    placeholder: 'Search chapters, 94 lessons, 18 studios, concepts, glossary, projects…',
    'aria-label': 'Search entire JavaScript curriculum',
    autocomplete: 'off',
  }) as HTMLInputElement;

  const resultsHost = h('div', { className: 'search-results', role: 'listbox', 'aria-label': 'Search results' });
  let currentHits: SearchDocument[] = [];

  const renderResults = () => {
    currentHits = searchDocuments(index, input.value, 28);
    if (currentHits.length === 0) {
      resultsHost.replaceChildren(
        h(
          'div',
          { className: 'empty-state' },
          h('strong', null, 'No matches found'),
          h('p', null, 'Try "closure", "microtask", "YouTube", "CSP", "Map", "IndexedDB", or "P04".')
        )
      );
      return;
    }

    const grouped = new Map<SearchDocument['kind'], SearchDocument[]>();
    for (const doc of currentHits) {
      const list = grouped.get(doc.kind) ?? [];
      list.push(doc);
      grouped.set(doc.kind, list);
    }

    const nodes: HTMLElement[] = [];
    for (const kind of GROUP_ORDER) {
      const list = grouped.get(kind);
      if (!list || list.length === 0) continue;
      const plural = kind === 'Glossary' ? 'Glossary' : kind === 'Studio' ? 'Engineering Studios' : kind === 'Case Study' ? 'Case Studies' : `${kind}s`;
      nodes.push(h('div', { className: 'search-group-label', role: 'presentation' }, `${plural} (${list.length})`));
      for (const doc of list) {
        nodes.push(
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
            h('div', { className: 'stack-xs' }, h('strong', null, doc.title), h('span', { className: 'manifesto-desc' }, doc.subtitle)),
            h('span', { className: 'badge' }, doc.kind)
          )
        );
      }
    }
    resultsHost.replaceChildren(...nodes);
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
    closeAllDialogs(dialog);
    renderResults();
    if (!dialog.open) dialog.showModal();
    input.focus();
    input.select();
    void ensureLessonsIndexed();
  };

  return { element: dialog, open };
}
