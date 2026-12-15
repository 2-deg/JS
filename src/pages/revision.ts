import { CHAPTERS, getChapterById } from '../data/chapters';
import { QUESTIONS } from '../data/questions';
import type { ConfidenceLevel } from '../types/schema';
import { h } from '../utils/dom';
import { INTERVAL_DAYS, progressStore } from '../utils/storage';

export function renderRevisionPage(): HTMLElement {
  const containerHost = h('div', { className: 'container stack-lg' });
  const feedbackEl = h('p', { className: 'inline-status', 'aria-live': 'polite' });

  const render = () => {
    const st = progressStore.getState();
    const due = progressStore.getDueReviews();
    const upcoming = progressStore.getUpcomingReviews();
    const bookmarked = st.bookmarkedChapters.map((id) => getChapterById(id)).filter(Boolean);
    const notesEntries = Object.entries(st.chapterNotes);
    const mcqEntries = Object.values(st.mcqAttempts);
    const mcqCorrect = mcqEntries.filter((a) => a.correct).length;

    const fileInput = h('input', {
      type: 'file',
      accept: 'application/json,.json',
      className: 'sr-only',
      'aria-label': 'Import progress backup JSON',
      onChange: async () => {
        const file = (fileInput as HTMLInputElement).files?.[0];
        if (!file) return;
        const text = await file.text();
        const res = progressStore.importJson(text);
        if (res.ok) {
          feedbackEl.className = 'inline-status';
          feedbackEl.textContent = 'Backup imported and verified locally.';
          render();
        } else {
          feedbackEl.className = 'inline-error';
          feedbackEl.textContent = res.error ?? 'Import failed.';
        }
      },
    }) as HTMLInputElement;

    const exportBtn = h(
      'button',
      {
        type: 'button',
        className: 'btn btn-sm',
        onClick: () => {
          const blob = new Blob([progressStore.exportJson()], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `tracejs-progress-${new Date().toISOString().slice(0, 10)}.json`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
          feedbackEl.className = 'inline-status';
          feedbackEl.textContent = 'Exported local JSON backup.';
        },
      },
      'Export JSON Backup'
    );

    const resetBtn = h(
      'button',
      {
        type: 'button',
        className: 'btn btn-danger btn-sm',
        onClick: () => {
          if (window.confirm('Reset all local bookmarks, notes, MCQ attempts, and spaced-revision schedules?')) {
            progressStore.resetAll();
            feedbackEl.className = 'inline-status';
            feedbackEl.textContent = 'All local progress cleared.';
            render();
          }
        },
      },
      'Reset local data'
    );

    containerHost.replaceChildren(
      // Summary Stats
      h(
        'div',
        { className: 'stats-grid' },
        h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, `${st.completedChapters.length}/${CHAPTERS.length}`), h('span', { className: 'stat-label' }, 'Chapters completed')),
        h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, `${mcqCorrect}/${mcqEntries.length}`), h('span', { className: 'stat-label' }, `MCQs correct (${QUESTIONS.length} total)`)),
        h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, String(st.revealedSolutions.length)), h('span', { className: 'stat-label' }, 'Solutions revealed (not mastery)')),
        h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, String(due.length)), h('span', { className: 'stat-label' }, 'Reviews due now'))
      ),
      // Spaced Repetition Plan (1d/3d/7d/21d)
      h(
        'section',
        { className: 'sheet stack-md' },
        h('h2', null, 'Spaced-Repetition Queue (1d · 3d · 7d · 21d)'),
        h('p', null, 'Rate confidence inside any chapter to schedule it here. No streaks, no points, no accounts — just distributed retrieval practice.'),
        due.length === 0
          ? h('div', { className: 'empty-state' }, h('strong', null, 'Nothing overdue right now'), h('p', null, 'Mark a chapter complete or set its confidence level inside any chapter reader to schedule spaced review.'))
          : h(
              'div',
              { className: 'stack-sm' },
              h('h3', null, `Due now (${due.length})`),
              ...due.map((item) => {
                const ch = getChapterById(item.chapterId);
                return h(
                  'div',
                  { className: 'sheet-flat row-between' },
                  h(
                    'div',
                    { className: 'stack-sm' },
                    h('a', { href: `/chapters/${ch?.slug ?? item.chapterId.toLowerCase()}` }, h('strong', null, `${item.chapterId}: ${ch?.title ?? ''}`)),
                    h('span', { className: 'manifesto-desc' }, `Current interval: ${INTERVAL_DAYS[item.intervalStep] ?? 1}d · Confidence: ${item.confidence}`)
                  ),
                  h(
                    'div',
                    { className: 'row-wrap' },
                    ...(['low', 'medium', 'high'] as ConfidenceLevel[]).map((lvl) =>
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'pill',
                          onClick: () => {
                            progressStore.markReviewed(item.chapterId, lvl);
                            render();
                          },
                        },
                        lvl === 'low' ? 'Forgot (1d)' : lvl === 'medium' ? 'Okay (next)' : 'Easy (next)'
                      )
                    )
                  )
                );
              })
            ),
        upcoming.length > 0
          ? h(
              'div',
              { className: 'stack-sm' },
              h('h3', null, `Upcoming (${upcoming.length})`),
              h(
                'div',
                { className: 'table-wrap' },
                h(
                  'table',
                  { className: 'data-table' },
                  h('thead', null, h('tr', null, h('th', null, 'Chapter'), h('th', null, 'Confidence'), h('th', null, 'Interval'), h('th', null, 'Next review'))),
                  h(
                    'tbody',
                    null,
                    ...upcoming.map((u) => {
                      const ch = getChapterById(u.chapterId);
                      return h(
                        'tr',
                        null,
                        h('td', null, h('a', { href: `/chapters/${ch?.slug ?? u.chapterId.toLowerCase()}` }, `${u.chapterId}: ${ch?.shortTitle ?? ''}`)),
                        h('td', null, h('span', { className: 'badge' }, u.confidence)),
                        h('td', null, `${INTERVAL_DAYS[u.intervalStep] ?? 1} days`),
                        h('td', null, new Date(u.nextReviewAt).toLocaleDateString())
                      );
                    })
                  )
                )
              )
            )
          : null
      ),
      // Default Recommended Revision Cycle
      h(
        'section',
        { className: 'sheet stack-sm' },
        h('h2', null, 'Recommended Interleaved Review Cycle (CH18)'),
        h(
          'div',
          { className: 'grid-2' },
          h('div', { className: 'sheet-flat stack-sm' }, h('span', { className: 'badge badge-core' }, 'Day 1'), h('strong', null, 'Core Mental Models'), h('p', null, 'CH02 Coercion · CH04 Closures & this · CH08 Microtasks vs Tasks')),
          h('div', { className: 'sheet-flat stack-sm' }, h('span', { className: 'badge badge-browser' }, 'Day 3'), h('strong', null, 'Data & DOM'), h('p', null, 'CH05 Map / UTF-16 / IEEE-754 · CH06 Prototypes · CH09 Delegation')),
          h('div', { className: 'sheet-flat stack-sm' }, h('span', { className: 'badge badge-spec' }, 'Day 7'), h('strong', null, 'Resilience & Security'), h('p', null, 'CH10 fetch / CORS / AbortController · CH13 INP · CH14 XSS / CSP')),
          h('div', { className: 'sheet-flat stack-sm' }, h('span', { className: 'badge badge-verified' }, 'Day 21'), h('strong', null, 'Mixed Interleaved Review'), h('p', null, 'CH18 debugging scenarios + Capstone P09 architecture audit'))
        )
      ),
      // Bookmarks & Private Notes
      h(
        'div',
        { className: 'grid-2' },
        h(
          'section',
          { className: 'sheet stack-sm' },
          h('h3', null, `Bookmarked chapters (${bookmarked.length})`),
          bookmarked.length === 0
            ? h('p', null, 'Click Bookmark on any chapter to save it here.')
            : h('ul', null, ...bookmarked.map((ch) => (ch ? h('li', null, h('a', { href: `/chapters/${ch.slug}` }, `${ch.id}: ${ch.title}`)) : null)))
        ),
        h(
          'section',
          { className: 'sheet stack-sm' },
          h('h3', null, `Private notes (${notesEntries.length})`),
          notesEntries.length === 0
            ? h('p', null, 'Notes written at the bottom of any chapter appear here.')
            : h(
                'div',
                { className: 'stack-sm' },
                ...notesEntries.map(([cid, text]) => {
                  const ch = getChapterById(cid);
                  return h('div', { className: 'sheet-flat stack-sm' }, h('a', { href: `/chapters/${ch?.slug ?? cid.toLowerCase()}` }, h('strong', null, cid)), h('p', null, text));
                })
              )
        )
      ),
      // Backup & Privacy Controls
      h(
        'section',
        { className: 'sheet-flat stack-sm' },
        h('h3', null, 'Backup & Local Privacy Controls'),
        h('p', null, 'All progress is stored strictly inside this browser’s localStorage — nothing ever leaves your device. Export a JSON backup anytime to move between devices.'),
        h(
          'div',
          { className: 'row-wrap' },
          exportBtn,
          h('button', { type: 'button', className: 'btn btn-sm', onClick: () => fileInput.click() }, 'Import JSON Backup'),
          fileInput,
          resetBtn
        ),
        feedbackEl
      )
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
        h('span', { className: 'eyebrow' }, 'Spaced Practice & Local Progress'),
        h('h1', null, 'Revision Center'),
        h('p', { className: 'lead' }, 'Honest retrieval scheduling, bookmarks, personal chapter notes, and portable JSON backups — zero mandatory accounts or tracking.')
      )
    ),
    h('section', { className: 'section-tight' }, containerHost)
  );
}
