import { getChapterById } from '../data/chapters';
import { QUESTIONS } from '../data/questions';
import type { QuestionItem } from '../types/schema';
import { h } from '../utils/dom';
import { inlineProse, proseParagraph } from '../utils/prose';
import { INTERVAL_DAYS, progressStore, todayIsoDate } from '../utils/storage';

type RevisitFilter = 'all' | 'notes' | 'missed' | 'saved';

const questionById = new Map(QUESTIONS.map((question) => [question.id, question]));

function questionHref(question: QuestionItem): string {
  return `/practice?question=${encodeURIComponent(question.id)}`;
}

function chapterHref(chapterId: string): string {
  const chapter = getChapterById(chapterId);
  return chapter ? `/chapters/${chapter.slug}` : `/chapters/${chapterId.toLowerCase()}`;
}

/**
 * Revision is a place to explain, not a scoreboard. The old mastery matrix and
 * streak tiles were removed; local attempt data remains available for backups.
 */
export function renderRevisionPage(): HTMLElement {
  const container = h('div', { className: 'container stack-lg revision-page' });
  const feedback = h('p', { className: 'inline-status', 'aria-live': 'polite' });
  let filter: RevisitFilter = 'all';

  const filterBar = h('div', { className: 'tabs-bar', role: 'tablist', 'aria-label': 'Revision queues' });
  const queueHost = h('div', { className: 'stack-md' });
  const reviewHost = h('div', { className: 'stack-md' });
  const notesHost = h('div', { className: 'stack-md' });

  const renderQueue = () => {
    const state = progressStore.getState();
    const ids = new Set<string>();
    if (filter === 'all' || filter === 'notes') {
      for (const [id, note] of Object.entries(state.reasoningNotes)) if (note.trim()) ids.add(id);
    }
    if (filter === 'all' || filter === 'missed') {
      for (const id of state.incorrectQuestions) ids.add(id);
    }
    if (filter === 'all' || filter === 'saved') {
      for (const id of state.bookmarkedQuestions) ids.add(id);
    }

    const items = [...ids].flatMap((id) => {
      const question = questionById.get(id);
      return question ? [{ question, id }] : [];
    });

    filterBar.replaceChildren(
      ...([
        ['all', `Your revisit queue (${items.length})`],
        ['notes', `My reasoning (${Object.keys(state.reasoningNotes).length})`],
        ['missed', `Another look (${state.incorrectQuestions.length})`],
        ['saved', `Saved for later (${state.bookmarkedQuestions.length})`],
      ] as const).map(([value, label]) => h(
        'button',
        {
          type: 'button',
          className: 'tab-btn',
          role: 'tab',
          'aria-selected': String(filter === value),
          onClick: () => {
            filter = value;
            renderQueue();
          },
        },
        label
      ))
    );

    if (items.length === 0) {
      queueHost.replaceChildren(h('div', { className: 'empty-state' },
        h('h3', null, filter === 'notes' ? 'No saved explanations yet' : 'Your revisit queue is open'),
        proseParagraph('Choose a prompt in Practice, write what you expect and why, then save your reasoning. It will appear here for another look.')
      ));
      return;
    }

    queueHost.replaceChildren(...items.map(({ question, id }) => {
      const note = state.reasoningNotes[id]?.trim();
      const reasons: string[] = [];
      if (note) reasons.push('You saved a prediction or explanation.');
      if (state.incorrectQuestions.includes(id)) reasons.push('An answer check needs another look.');
      if (state.bookmarkedQuestions.includes(id)) reasons.push('You saved this prompt for later.');
      return h('article', { className: 'sheet-flat stack-sm revision-question' },
        h('div', { className: 'row-wrap' },
          h('span', { className: 'badge badge-core' }, id),
          h('span', { className: 'badge' }, question.chapterId),
          h('span', { className: 'badge badge-spec' }, question.type.replace('-', ' '))
        ),
        h('h3', null, inlineProse(question.prompt)),
        reasons.length > 0 ? proseParagraph(reasons.join(' '), 'manifesto-desc') : null,
        note ? h('div', { className: 'callout callout-teal' },
          h('span', { className: 'callout-title' }, 'Your reasoning'),
          proseParagraph(note)
        ) : null,
        h('div', { className: 'row-wrap' },
          h('a', { href: questionHref(question), className: 'btn btn-sm' }, 'Predict and explain →'),
          h('a', { href: chapterHref(question.chapterId), className: 'btn btn-sm' }, `Open ${question.chapterId}`)
        )
      );
    }));
  };

  const renderReviewChapters = () => {
    const state = progressStore.getState();
    const reviews = Object.values(state.reviewQueue).flatMap((review) => {
      const chapter = getChapterById(review.chapterId);
      return chapter ? [{ review, chapter }] : [];
    });
    if (reviews.length === 0) {
      reviewHost.replaceChildren(proseParagraph('When you mark a chapter for review, its next question will appear here. This is a reminder, not a grade.', 'manifesto-desc'));
      return;
    }
    reviewHost.replaceChildren(...reviews.map(({ review, chapter }) => {
      const due = new Date(review.nextReviewAt).getTime() <= Date.now();
      return h('article', { className: 'sheet-flat stack-sm' },
        h('div', { className: 'row-between' },
          h('div', null,
            h('span', { className: 'eyebrow' }, `${chapter.id} · ${due ? 'Ready to revisit' : 'Later review'}`),
            h('h3', null, inlineProse(chapter.shortTitle))
          ),
          h('span', { className: 'badge' }, `Confidence: ${review.confidence}`)
        ),
        proseParagraph(`A scheduled look at the chapter's central question. The interval is ${INTERVAL_DAYS[review.intervalStep] ?? 1} day${INTERVAL_DAYS[review.intervalStep] === 1 ? '' : 's'} at this step; it does not measure mastery.`, 'manifesto-desc'),
        h('a', { href: chapterHref(chapter.id), className: 'btn btn-sm' }, 'Return to the chapter index →')
      );
    }));
  };

  const renderChapterNotes = () => {
    const entries = Object.entries(progressStore.getState().chapterNotes).filter(([, note]) => note.trim());
    if (entries.length === 0) {
      notesHost.replaceChildren(proseParagraph('Chapter notes you write in the reader will be collected here, privately in this browser.', 'manifesto-desc'));
      return;
    }
    notesHost.replaceChildren(...entries.flatMap(([chapterId, note]) => {
      const chapter = getChapterById(chapterId);
      if (!chapter) return [];
      return [h('article', { className: 'sheet-flat stack-sm' },
        h('span', { className: 'eyebrow' }, chapter.id),
        proseParagraph(note),
        h('a', { href: chapterHref(chapterId), className: 'connection-link' }, 'Return to your notes →')
      )];
    }));
  };

  const renderLocalData = () => {
    const fileInput = h('input', {
      type: 'file',
      accept: 'application/json,.json',
      className: 'sr-only',
      'aria-label': 'Import progress backup JSON',
      onChange: async () => {
        const file = fileInput.files?.[0];
        if (!file) return;
        const result = progressStore.importJson(await file.text());
        feedback.className = result.ok ? 'inline-status' : 'inline-error';
        feedback.textContent = result.ok ? 'Backup imported and verified locally.' : result.error ?? 'Import failed.';
        renderQueue();
        renderReviewChapters();
        renderChapterNotes();
      },
    }) as HTMLInputElement;

    const exportButton = h('button', {
      type: 'button',
      className: 'btn btn-sm',
      onClick: () => {
        const blob = new Blob([progressStore.exportJson()], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `tracejs-reasoning-${todayIsoDate()}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        feedback.className = 'inline-status';
        feedback.textContent = 'Exported local JSON backup.';
      },
    }, 'Export JSON backup');

    const resetButton = h('button', {
      type: 'button',
      className: 'btn btn-danger btn-sm',
      onClick: () => {
        if (window.confirm('Reset all local bookmarks, notes, reasoning, answer checks, and review reminders?')) {
          progressStore.resetAll();
          feedback.className = 'inline-status';
          feedback.textContent = 'All local revision data cleared.';
          renderQueue();
          renderReviewChapters();
          renderChapterNotes();
        }
      },
    }, 'Reset local data');

    return h('details', { className: 'lesson-details local-data-details' },
      h('summary', null, 'Local data and backup'),
      h('div', { className: 'stack-sm' },
        proseParagraph('Notes and reasoning stay in this browser. Export a JSON backup if you want to move or protect them; no account or analytics service is involved.', 'manifesto-desc'),
        h('div', { className: 'row-wrap' }, exportButton, fileInput, resetButton),
        feedback
      )
    );
  };

  const render = () => {
    const state = progressStore.getState();
    const firstQuestion = Object.keys(state.reasoningNotes)[0] ?? state.incorrectQuestions[0] ?? state.bookmarkedQuestions[0];
    const first = firstQuestion ? questionById.get(firstQuestion) : undefined;
    const nextHref = first ? questionHref(first) : '/lessons/les-01-01';
    const nextLabel = first ? 'Continue your reasoning' : 'Begin with the first question';

    container.replaceChildren(
      h('section', { className: 'page-hero revision-hero' },
        h('div', { className: 'page-hero-inner' },
          h('span', { className: 'eyebrow' }, 'Revision notebook'),
          h('h1', null, 'Explain it again, in your own words'),
          proseParagraph('Trace is not asking you to chase a percentage. Return to a surprising result, write your prediction, and compare the mechanism when you are ready.', 'lead'),
          h('div', { className: 'row-wrap' },
            h('a', { href: nextHref, className: 'btn btn-primary' }, nextLabel),
            h('a', { href: '/practice', className: 'btn' }, 'Open the reasoning bank')
          ),
          h('div', { className: 'row-wrap' },
            h('span', { className: 'badge badge-core' }, `${Object.keys(state.reasoningNotes).length} saved explanations`),
            h('span', { className: 'badge' }, `${state.incorrectQuestions.length} prompts to revisit`),
            h('span', { className: 'badge' }, `${state.bookmarkedQuestions.length} saved for later`)
          )
        )
      ),
      h('section', { className: 'sheet stack-sm' },
        h('h2', null, 'A useful revision loop'),
        h('ol', { className: 'clean-list prose-list' },
          h('li', null, 'Predict what should happen and why.'),
          h('li', null, 'Explain the unexpected result or root cause in your own words.'),
          h('li', null, 'Check the reference explanation, then keep the question in your queue if you want another look.')
        )
      ),
      h('section', { className: 'stack-sm', id: 'revision-queue' },
        h('div', { className: 'row-between' },
          h('div', null, h('span', { className: 'eyebrow' }, 'Your reasoning'), h('h2', null, 'Questions to explain again')),
          h('span', { className: 'manifesto-desc' }, 'No score attached')
        ),
        filterBar,
        queueHost
      ),
      h('section', { className: 'stack-sm', id: 'chapter-reviews' },
        h('span', { className: 'eyebrow' }, 'Spaced reminders'), h('h2', null, 'Chapter questions to return to'), reviewHost
      ),
      h('section', { className: 'stack-sm', id: 'chapter-notes' },
        h('span', { className: 'eyebrow' }, 'Your margin notes'), h('h2', null, 'Chapter notes'), notesHost
      ),
      renderLocalData()
    );
    renderQueue();
    renderReviewChapters();
    renderChapterNotes();
  };

  render();
  return container;
}
