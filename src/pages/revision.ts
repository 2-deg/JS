import { CHAPTERS, getChapterById } from '../data/chapters';
import { QUESTIONS } from '../data/questions';
import type { ConfidenceLevel } from '../types/schema';
import { h } from '../utils/dom';
import { getContinueLearningTarget } from '../utils/learningNav';
import { INTERVAL_DAYS, progressStore, todayIsoDate } from '../utils/storage';

interface ChapterMasteryRow {
  chapterId: string;
  title: string;
  slug: string;
  completed: boolean;
  mcqAttempted: number;
  mcqCorrect: number;
  confidence: ConfidenceLevel | null;
  masteryPct: number;
  prereqs: string[];
}

function computeMasteryMatrix(): ChapterMasteryRow[] {
  const st = progressStore.getState();
  return CHAPTERS.map((ch) => {
    const completed = st.completedChapters.includes(ch.id);
    const chMcqs = QUESTIONS.filter((q) => q.chapterId === ch.id && st.mcqAttempts[q.id]);
    const mcqAttempted = chMcqs.length;
    const mcqCorrect = chMcqs.filter((q) => st.mcqAttempts[q.id]?.correct).length;
    const conf = st.chapterConfidence[ch.id] ?? null;

    const completionPart = completed ? 40 : 0;
    const mcqPart = mcqAttempted > 0 ? Math.round((mcqCorrect / mcqAttempted) * 40) : 0;
    const confPart = conf === 'high' ? 20 : conf === 'medium' ? 12 : conf === 'low' ? 4 : 0;
    return {
      chapterId: ch.id,
      title: ch.shortTitle,
      slug: ch.slug,
      completed,
      mcqAttempted,
      mcqCorrect,
      confidence: conf,
      masteryPct: completionPart + mcqPart + confPart,
      prereqs: ch.prerequisites,
    };
  });
}

export function renderRevisionPage(): HTMLElement {
  const containerHost = h('div', { className: 'container stack-lg' });
  const feedbackEl = h('p', { className: 'inline-status', 'aria-live': 'polite' });

  const render = () => {
    const st = progressStore.getState();
    const due = progressStore.getDueReviews();
    const upcoming = progressStore.getUpcomingReviews();
    const bookmarked = st.bookmarkedChapters.map((id) => getChapterById(id)).filter(Boolean);
    const bookmarkedQs = st.bookmarkedQuestions.map((id) => QUESTIONS.find((q) => q.id === id)).filter(Boolean);
    const notesEntries = Object.entries(st.chapterNotes);
    const mcqEntries = Object.values(st.mcqAttempts);
    const mcqCorrect = mcqEntries.filter((a) => a.correct).length;
    const streak = progressStore.getStreakDays();
    const todayKey = todayIsoDate();
    const todayMins = Math.round((st.studySecondsByDay[todayKey] ?? 0) / 60);
    const totalStudyMins = Math.round(Object.values(st.studySecondsByDay).reduce((a, b) => a + b, 0) / 60);
    const matrix = computeMasteryMatrix();
    const avgMastery = Math.round(matrix.reduce((a, r) => a + r.masteryPct, 0) / matrix.length);
    const weakRows = matrix.filter((r) => r.mcqAttempted > 0 && r.mcqCorrect / r.mcqAttempted < 0.7);
    const completedSet = new Set(st.completedChapters);
    const nextSuggested = matrix.find((r) => !r.completed && r.prereqs.every((p) => completedSet.has(p)));

    // Transparent Next-Step Recommendations
    const recommendations: Array<{ title: string; reason: string; href: string; cta: string }> = [];
    if (due.length > 0) {
      const first = due[0]!;
      const ch = getChapterById(first.chapterId);
      recommendations.push({
        title: `Review ${first.chapterId}: ${ch?.shortTitle ?? ''}`,
        reason: `Spaced-repetition interval overdue (${INTERVAL_DAYS[first.intervalStep] ?? 1}d step, confidence: ${first.confidence}).`,
        href: `/chapters/${ch?.slug ?? first.chapterId.toLowerCase()}`,
        cta: 'Open chapter',
      });
    }
    if (weakRows.length > 0) {
      const w = weakRows[0]!;
      recommendations.push({
        title: `Strengthen ${w.chapterId}: ${w.title}`,
        reason: `MCQ accuracy is ${Math.round((w.mcqCorrect / w.mcqAttempted) * 100)}% (${w.mcqCorrect}/${w.mcqAttempted}), below the 70% threshold.`,
        href: '/practice?mode=weak',
        cta: 'Review weak topics',
      });
    }
    if (nextSuggested) {
      recommendations.push({
        title: `Start ${nextSuggested.chapterId}: ${nextSuggested.title}`,
        reason:
          nextSuggested.prereqs.length === 0
            ? 'Root foundation chapter — no prerequisites required.'
            : `All prerequisites satisfied (${nextSuggested.prereqs.join(', ')}).`,
        href: `/chapters/${nextSuggested.slug}`,
        cta: 'Begin lesson',
      });
    }

    const dailyInput = h('input', {
      type: 'number',
      min: 5,
      max: 240,
      value: String(st.dailyGoalMinutes),
      className: 'input input-sm',
      'aria-label': 'Daily study goal in minutes',
    }) as HTMLInputElement;

    const weeklyInput = h('input', {
      type: 'number',
      min: 1,
      max: 18,
      value: String(st.weeklyGoalChapters),
      className: 'input input-sm',
      'aria-label': 'Weekly chapter completion goal',
    }) as HTMLInputElement;

    const saveGoalBtn = h(
      'button',
      {
        type: 'button',
        className: 'btn btn-primary btn-sm',
        onClick: () => {
          progressStore.setGoals(Number(dailyInput.value) || 25, Number(weeklyInput.value) || 2);
          feedbackEl.className = 'inline-status';
          feedbackEl.textContent = 'Local study goals saved.';
          render();
        },
      },
      'Save Goals'
    );

    const fileInput = h('input', {
      type: 'file',
      accept: 'application/json,.json',
      className: 'sr-only',
      'aria-label': 'Import progress backup JSON',
      onChange: async () => {
        const file = fileInput.files?.[0];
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
          a.download = `tracejs-progress-${todayIsoDate()}.json`;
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
          if (window.confirm('Reset all local bookmarks, notes, goals, streaks, MCQ attempts, and spaced-revision schedules?')) {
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
      // Honest Summary Metrics
      h(
        'div',
        { className: 'stats-grid' },
        h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, `${avgMastery}%`), h('span', { className: 'stat-label' }, 'Weighted mastery index')),
        h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, `${st.completedChapters.length}/${CHAPTERS.length}`), h('span', { className: 'stat-label' }, 'Chapters completed')),
        h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, `${mcqCorrect}/${mcqEntries.length}`), h('span', { className: 'stat-label' }, `MCQs matched (${QUESTIONS.length} bank)`)),
        h('div', { className: 'stat-tile' }, h('span', { className: 'stat-value' }, `${streak}d`), h('span', { className: 'stat-label' }, `Active streak · ${totalStudyMins}m logged`))
      ),
      // Transparent Mastery Formula & Study Goals
      h(
        'section',
        { className: 'sheet grid-2' },
        h(
          'div',
          { className: 'stack-sm' },
          h('h2', null, 'How Mastery Is Computed'),
          h('p', null, 'No hidden scores or fake analytics. Every chapter starts at 0% until you take recorded local actions:'),
          h(
            'ul',
            null,
            h('li', null, h('strong', null, '40 pts: '), 'Chapter explicitly marked complete'),
            h('li', null, h('strong', null, '40 pts: '), 'Share of attempted MCQs matching static answer keys'),
            h('li', null, h('strong', null, '20 pts: '), 'Self-rated confidence (low 4 · medium 12 · high 20)')
          ),
          h('p', { className: 'manifesto-desc' }, 'Revealing coding solutions is counted separately and never boosts mastery automatically.')
        ),
        h(
          'div',
          { className: 'stack-sm' },
          h('h2', null, 'Daily & Weekly Goals'),
          h('p', { className: 'manifesto-desc' }, `Today logged: ${todayMins} / ${st.dailyGoalMinutes} min · Completed total: ${st.completedChapters.length} (target ${st.weeklyGoalChapters}/week)`),
          h('progress', { className: 'reading-progress-inline', max: st.dailyGoalMinutes, value: Math.min(todayMins, st.dailyGoalMinutes) }),
          h(
            'div',
            { className: 'row-wrap' },
            h('label', { className: 'stack-sm' }, h('span', { className: 'manifesto-desc' }, 'Min/day'), dailyInput),
            h('label', { className: 'stack-sm' }, h('span', { className: 'manifesto-desc' }, 'Chapters/week'), weeklyInput),
            saveGoalBtn
          )
        )
      ),
      // Transparent Next-Step Recommendations
      h(
        'section',
        { className: 'sheet stack-md' },
        h('h2', null, 'Recommended Next Steps'),
        recommendations.length === 0
          ? h('p', null, 'All 18 chapters completed with no overdue reviews or weak spots right now. Try an advanced project or timed interview assessment.')
          : h(
              'div',
              { className: 'grid-3-compact' },
              ...recommendations.map((rec) =>
                h(
                  'article',
                  { className: 'sheet-flat stack-sm' },
                  h('strong', null, rec.title),
                  h('p', { className: 'manifesto-desc' }, rec.reason),
                  h('a', { href: rec.href, className: 'btn btn-sm' }, `${rec.cta} →`)
                )
              )
            )
      ),
      // Spaced Repetition Queue
      h(
        'section',
        { className: 'sheet stack-md' },
        h('h2', null, 'Spaced-Repetition Queue (1d · 3d · 7d · 21d)'),
        h('p', null, 'Rate confidence inside any chapter to schedule it here. Zero nag notifications — just honest local intervals.'),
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
                    h('span', { className: 'manifesto-desc' }, `Interval: ${INTERVAL_DAYS[item.intervalStep] ?? 1}d · Confidence: ${item.confidence}`)
                  ),
                  h(
                    'div',
                    { className: 'row-wrap' },
                    ...(['low', 'medium', 'high'] as ConfidenceLevel[]).map((lvl) =>
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'btn btn-sm',
                          onClick: () => {
                            progressStore.markReviewed(item.chapterId, lvl);
                            feedbackEl.textContent = `Rescheduled ${item.chapterId} (${lvl}).`;
                            render();
                          },
                        },
                        `Reviewed: ${lvl}`
                      )
                    )
                  )
                );
              })
            ),
        upcoming.length > 0
          ? h(
              'details',
              { className: 'disclosure' },
              h('summary', null, `Upcoming reviews (${upcoming.length})`),
              h(
                'div',
                { className: 'disclosure-body' },
                h('ul', null, ...upcoming.map((u) => h('li', null, `${u.chapterId} — due ${new Date(u.nextReviewAt).toLocaleDateString()} (${INTERVAL_DAYS[u.intervalStep] ?? 1}d interval)`)))
              )
            )
          : null
      ),
      // 18-Chapter Mastery Matrix
      h(
        'section',
        { className: 'sheet stack-md' },
        h('h2', null, '18-Chapter Mastery Matrix'),
        h(
          'div',
          { className: 'table-wrap' },
          h(
            'table',
            { className: 'data-table' },
            h('thead', null, h('tr', null, h('th', null, 'Chapter'), h('th', null, 'Complete'), h('th', null, 'MCQ Score'), h('th', null, 'Confidence'), h('th', null, 'Mastery'))),
            h(
              'tbody',
              null,
              ...matrix.map((row) =>
                h(
                  'tr',
                  null,
                  h('td', null, h('a', { href: `/chapters/${row.slug}` }, `${row.chapterId}: ${row.title}`)),
                  h('td', null, row.completed ? 'Yes' : '—'),
                  h('td', null, row.mcqAttempted > 0 ? `${row.mcqCorrect}/${row.mcqAttempted}` : '0 attempts'),
                  h('td', null, row.confidence ?? 'unrated'),
                  h('td', null, h('div', { className: 'row-wrap' }, h('progress', { className: 'reading-progress-inline', max: 100, value: row.masteryPct }), h('span', null, `${row.masteryPct}%`)))
                )
              )
            )
          )
        )
      ),
      // Bookmarks & Notes
      h(
        'div',
        { className: 'grid-2' },
        h(
          'section',
          { className: 'sheet stack-sm' },
          h('h2', null, `Bookmarked Chapters (${bookmarked.length}) & Questions (${bookmarkedQs.length})`),
          bookmarked.length === 0 && bookmarkedQs.length === 0
            ? h('p', { className: 'manifesto-desc' }, 'Bookmark any chapter or practice question to keep it pinned here.')
            : h(
                'ul',
                null,
                ...bookmarked.map((ch) => (ch ? h('li', null, h('a', { href: `/chapters/${ch.slug}` }, `${ch.id}: ${ch.title}`)) : null)),
                ...bookmarkedQs.map((q) => (q ? h('li', null, h('a', { href: '/practice' }, `[${q.id}] ${q.prompt.slice(0, 72)}…`)) : null))
              )
        ),
        h(
          'section',
          { className: 'sheet stack-sm' },
          h('h2', null, `Personal Notes (${notesEntries.length})`),
          notesEntries.length === 0
            ? h('p', { className: 'manifesto-desc' }, 'Write private notes at the bottom of any chapter reader. Stored strictly in your browser.')
            : h('ul', null, ...notesEntries.map(([cid, text]) => h('li', null, h('strong', null, `${cid}: `), text.slice(0, 120))))
        )
      ),
      // Recent Real Activity & Backup Controls
      h(
        'div',
        { className: 'grid-2' },
        h(
          'section',
          { className: 'sheet stack-sm' },
          h('h2', null, 'Recent Activity Log'),
          st.activityLog.length === 0
            ? h('p', { className: 'manifesto-desc' }, 'No recorded actions yet. Complete a chapter, check an MCQ, or verify a project milestone to start your honest log.')
            : h(
                'ul',
                null,
                ...st.activityLog.slice(0, 12).map((act) =>
                  h('li', null, h('span', { className: 'badge' }, act.kind), ' ', act.label, act.detail ? ` — ${act.detail}` : '', ' ', h('span', { className: 'manifesto-desc' }, `(${new Date(act.at).toLocaleDateString()})`))
                )
              )
        ),
        h(
          'section',
          { className: 'sheet stack-sm' },
          h('h2', null, 'Local Backup & Privacy'),
          h('p', null, 'All data stays in localStorage (`tracejs:progress:v1`). Exports are sanitized against prototype pollution on import.'),
          h(
            'div',
            { className: 'row-wrap' },
            exportBtn,
            h('label', { className: 'btn btn-sm' }, 'Import JSON Backup', fileInput),
            resetBtn
          ),
          feedbackEl
        )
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
        h('span', { className: 'eyebrow' }, 'My Learning · Local-First Progress'),
        h('h1', null, 'Mastery, Goals & Revision'),
        h(
          'p',
          { className: 'lead' },
          'Transparent mastery math, honest activity streaks, editable study goals, weak-topic detection, spaced-repetition scheduling, notes, and JSON backups — 100% private in your browser.'
        ),
        (() => {
          const next = getContinueLearningTarget();
          return h(
            'div',
            { className: 'row-wrap' },
            h('a', { href: next.href, className: 'btn btn-primary' }, `${next.label} →`),
            h('span', { className: 'manifesto-desc' }, next.sublabel)
          );
        })()
      )
    ),
    h('section', { className: 'section-tight' }, containerHost)
  );
}
