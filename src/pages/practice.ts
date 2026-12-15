import { createCodeBlock } from '../components/codeBlock';
import { createQuestionCard } from '../components/questionCard';
import { CHAPTERS } from '../data/chapters';
import { getCategoryCounts, getQuestionCategory, QUESTIONS } from '../data/questions';
import type { DifficultyTier, QuestionCategory, QuestionItem } from '../types/schema';
import { h } from '../utils/dom';
import { progressStore } from '../utils/storage';

type PracticeMode = 'browse' | 'mistakes' | 'bookmarked' | 'weak' | 'interview' | 'history';

const PAGE_SIZE = 15;

export function renderPracticePage(initialChapterId?: string): HTMLElement {
  const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const modeParam = params.get('mode');
  const validModes: PracticeMode[] = ['browse', 'mistakes', 'bookmarked', 'weak', 'interview', 'history'];
  let mode: PracticeMode = validModes.includes(modeParam as PracticeMode) ? (modeParam as PracticeMode) : 'browse';
  let chapterFilter = initialChapterId
    ? initialChapterId.toUpperCase()
    : params.get('chapter')?.toUpperCase() || 'ALL';
  let categoryFilter: 'ALL' | QuestionCategory | 'open-conceptual' = 'ALL';
  let diffFilter: 'ALL' | DifficultyTier = 'ALL';
  let query = '';
  let page = 1;

  // Timed / Untimed Quiz Runner State
  let quizActive = false;
  let quizTimed = false;
  let quizTimer: number | null = null;
  let quizSecondsLeft = 0;
  let quizStartMs = 0;
  let quizItems: QuestionItem[] = [];
  let quizIdx = 0;
  let quizAnswers: Record<string, string> = {};

  const modeBar = h('div', { className: 'tabs-bar', role: 'tablist', 'aria-label': 'Practice modes' });
  const summaryHost = h('div', { className: 'row-wrap' });
  const mainHost = h('div', { className: 'stack-md' });

  const chSelect = h(
    'select',
    { className: 'select', 'aria-label': 'Filter by chapter' },
    h('option', { value: 'ALL' }, 'All chapters (CH01–CH18)'),
    ...CHAPTERS.map((c) => h('option', { value: c.id, selected: c.id === chapterFilter ? true : undefined }, `${c.id}: ${c.shortTitle}`))
  ) as HTMLSelectElement;

  const catSelect = h(
    'select',
    { className: 'select', 'aria-label': 'Filter by category' },
    h('option', { value: 'ALL' }, 'All 6 categories'),
    h('option', { value: 'conceptual' }, 'Conceptual (MCQ + open-ended)'),
    h('option', { value: 'open-conceptual' }, 'Open-ended conceptual (self-check)'),
    h('option', { value: 'predict' }, 'Predict the output'),
    h('option', { value: 'coding' }, 'Coding problems (manual rubric)'),
    h('option', { value: 'debugging' }, 'Debugging exercises'),
    h('option', { value: 'scenario' }, 'Scenario-based'),
    h('option', { value: 'interview' }, 'Interview prep')
  ) as HTMLSelectElement;

  const diffSelect = h(
    'select',
    { className: 'select', 'aria-label': 'Filter by difficulty' },
    h('option', { value: 'ALL' }, 'All levels'),
    h('option', { value: 'beginner' }, 'Beginner'),
    h('option', { value: 'intermediate' }, 'Intermediate'),
    h('option', { value: 'advanced' }, 'Advanced')
  ) as HTMLSelectElement;

  const searchInput = h('input', {
    type: 'search',
    className: 'input',
    placeholder: 'Search topic, subtopic, or keyword (e.g. AbortController, TDZ, WeakMap)…',
    'aria-label': 'Search question bank',
  }) as HTMLInputElement;

  const stopQuizTimer = () => {
    if (quizTimer !== null) {
      window.clearInterval(quizTimer);
      quizTimer = null;
    }
  };

  const getWeakChapterIds = (): Set<string> => {
    const st = progressStore.getState();
    const map = new Map<string, { ok: number; n: number }>();
    for (const [qid, att] of Object.entries(st.mcqAttempts)) {
      const q = QUESTIONS.find((x) => x.id === qid);
      if (!q) continue;
      const cur = map.get(q.chapterId) ?? { ok: 0, n: 0 };
      cur.n++;
      if (att.correct) cur.ok++;
      map.set(q.chapterId, cur);
    }
    const weak = new Set<string>();
    for (const [cid, s] of map.entries()) {
      if (s.n >= 1 && s.ok / s.n < 0.7) weak.add(cid);
    }
    return weak;
  };

  const startAssessment = (timed: boolean, count = 10) => {
    stopQuizTimer();
    const pool = QUESTIONS.filter((q) => q.type === 'mcq-single' && q.options && q.options.length > 0);
    const filtered = chapterFilter === 'ALL' ? pool : pool.filter((q) => q.chapterId === chapterFilter);
    const chosen = (filtered.length > 0 ? filtered : pool).slice();
    // Deterministic Fisher-Yates shuffle
    for (let i = chosen.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chosen[i], chosen[j]] = [chosen[j]!, chosen[i]!];
    }
    quizItems = chosen.slice(0, Math.min(count, chosen.length));
    quizIdx = 0;
    quizAnswers = {};
    quizTimed = timed;
    quizSecondsLeft = quizItems.length * 45;
    quizStartMs = Date.now();
    quizActive = true;
    render();
  };

  const renderQuizRunner = () => {
    const item = quizItems[quizIdx];
    if (!item || !item.options) {
      quizActive = false;
      render();
      return;
    }

    const timerBadge = h('span', { className: 'badge badge-spec' }, quizTimed ? `Time left: ${Math.floor(quizSecondsLeft / 60)}:${String(quizSecondsLeft % 60).padStart(2, '0')}` : 'Untimed mode');

    if (quizTimed && quizTimer === null) {
      quizTimer = window.setInterval(() => {
        quizSecondsLeft = Math.max(0, quizSecondsLeft - 1);
        timerBadge.textContent = `Time left: ${Math.floor(quizSecondsLeft / 60)}:${String(quizSecondsLeft % 60).padStart(2, '0')}`;
        if (quizSecondsLeft === 0) finishQuiz();
      }, 1000);
    }

    const finishQuiz = () => {
      stopQuizTimer();
      let correct = 0;
      const weakTags = new Set<string>();
      for (const q of quizItems) {
        const picked = quizAnswers[q.id];
        const ok = Boolean(q.options?.find((o) => o.id === picked)?.correct);
        if (ok) correct++;
        else weakTags.add(q.chapterId);
        if (picked) progressStore.recordMcqAttempt(q.id, [picked], ok);
      }
      const durationSec = Math.max(1, Math.round((Date.now() - quizStartMs) / 1000));
      progressStore.recordAssessment({
        title: chapterFilter === 'ALL' ? 'Mixed-Topic Assessment' : `${chapterFilter} Assessment`,
        mode: quizTimed ? 'timed' : 'untimed',
        total: quizItems.length,
        correct,
        durationSeconds: durationSec,
        weakTags: [...weakTags],
      });
      progressStore.addStudySeconds(durationSec);
      quizActive = false;
      mode = 'history';
      render();
    };

    const picked = quizAnswers[item.id];
    mainHost.replaceChildren(
      h(
        'section',
        { className: 'sheet stack-md' },
        h(
          'div',
          { className: 'row-between' },
          h('div', { className: 'row-wrap' }, h('span', { className: 'badge badge-core' }, `Question ${quizIdx + 1} / ${quizItems.length}`), h('span', { className: 'badge' }, item.chapterId), timerBadge),
          h('button', { type: 'button', className: 'btn btn-sm', onClick: () => { stopQuizTimer(); quizActive = false; render(); } }, 'Cancel')
        ),
        h('progress', { className: 'reading-progress-inline', max: quizItems.length, value: quizIdx + 1 }),
        h('h3', null, item.prompt),
        item.runtimeContext
          ? h('p', { className: 'manifesto-desc' }, h('strong', null, 'Runtime context: '), item.runtimeContext)
          : null,
        item.code
          ? createCodeBlock({
              code: item.code,
              language: item.language ?? 'js',
              label: 'Quiz Snippet',
              verification: item.verification,
            })
          : null,
        h(
          'div',
          { className: 'mcq-options', role: 'radiogroup', 'aria-label': item.prompt },
          ...item.options.map((opt) =>
            h(
              'button',
              {
                type: 'button',
                className: picked === opt.id ? 'mcq-option mcq-option-selected' : 'mcq-option',
                'aria-pressed': String(picked === opt.id),
                onClick: () => {
                  quizAnswers[item.id] = opt.id;
                  renderQuizRunner();
                },
              },
              h('div', { className: 'mcq-option-row' }, h('span', { className: 'mcq-letter' }, opt.id), h('span', null, opt.text))
            )
          )
        ),
        h(
          'div',
          { className: 'row-between' },
          h('button', { type: 'button', className: 'btn btn-sm', disabled: quizIdx === 0, onClick: () => { quizIdx--; renderQuizRunner(); } }, '← Previous'),
          quizIdx < quizItems.length - 1
            ? h('button', { type: 'button', className: 'btn btn-primary btn-sm', onClick: () => { quizIdx++; renderQuizRunner(); } }, 'Next →')
            : h('button', { type: 'button', className: 'btn btn-primary btn-sm', onClick: finishQuiz }, 'Submit Assessment')
        )
      )
    );
  };

  const render = () => {
    const st = progressStore.getState();
    const counts = getCategoryCounts();
    const mcqsAttempted = Object.keys(st.mcqAttempts).length;
    const mcqsCorrect = Object.values(st.mcqAttempts).filter((a) => a.correct).length;
    const weakSet = getWeakChapterIds();

    summaryHost.replaceChildren(
      h('span', { className: 'badge badge-core' }, `${QUESTIONS.length} total unique items`),
      h('span', { className: 'badge' }, `MCQ ${counts.conceptual} · Predict ${counts.predict} · Coding ${counts.coding} · Debug ${counts.debugging} · Scenario ${counts.scenario} · Interview ${counts.interview}`),
      h('span', { className: 'badge badge-verified' }, `${mcqsCorrect}/${mcqsAttempted} MCQs matched key`)
    );

    modeBar.replaceChildren(
      ...([
        ['browse', `Bank (${QUESTIONS.length})`],
        ['interview', `Interview Prep (${counts.interview})`],
        ['mistakes', `Mistakes (${st.incorrectQuestions.length})`],
        ['bookmarked', `Bookmarked (${st.bookmarkedQuestions.length})`],
        ['weak', `Weak Topics (${weakSet.size} ch)`],
        ['history', `History (${st.assessmentHistory.length})`],
      ] as const).map(([m, label]) =>
        h(
          'button',
          {
            type: 'button',
            className: 'tab-btn',
            role: 'tab',
            'aria-selected': String(mode === m && !quizActive),
            onClick: () => {
              stopQuizTimer();
              quizActive = false;
              mode = m;
              page = 1;
              render();
            },
          },
          label
        )
      )
    );

    if (quizActive) {
      renderQuizRunner();
      return;
    }

    if (mode === 'history') {
      if (st.assessmentHistory.length === 0) {
        mainHost.replaceChildren(
          h('div', { className: 'empty-state' }, h('strong', null, 'No assessments completed yet'), h('p', null, 'Launch a Mixed Timed or Untimed quiz above to record your honest score history locally.'))
        );
        return;
      }
      mainHost.replaceChildren(
        h(
          'div',
          { className: 'table-wrap' },
          h(
            'table',
            { className: 'data-table' },
            h('thead', null, h('tr', null, h('th', null, 'Assessment'), h('th', null, 'Mode'), h('th', null, 'Score'), h('th', null, 'Duration'), h('th', null, 'Review Chapters'), h('th', null, 'Date'))),
            h(
              'tbody',
              null,
              ...st.assessmentHistory.map((hEntry) =>
                h(
                  'tr',
                  null,
                  h('td', null, h('strong', null, hEntry.title)),
                  h('td', null, h('span', { className: 'badge' }, hEntry.mode)),
                  h('td', null, `${hEntry.correct} / ${hEntry.total} (${Math.round((hEntry.correct / Math.max(1, hEntry.total)) * 100)}%)`),
                  h('td', null, `${hEntry.durationSeconds}s`),
                  h('td', null, hEntry.weakTags.length > 0 ? hEntry.weakTags.join(', ') : 'All matched!'),
                  h('td', null, new Date(hEntry.completedAt).toLocaleDateString())
                )
              )
            )
          )
        )
      );
      return;
    }

    const qText = query.trim().toLowerCase();
    const filtered = QUESTIONS.filter((q) => {
      if (mode === 'interview' && getQuestionCategory(q) !== 'interview') return false;
      if (mode === 'mistakes' && !st.incorrectQuestions.includes(q.id)) return false;
      if (mode === 'bookmarked' && !st.bookmarkedQuestions.includes(q.id)) return false;
      if (mode === 'weak' && !weakSet.has(q.chapterId)) return false;
      if (chapterFilter !== 'ALL' && q.chapterId !== chapterFilter) return false;
      if (categoryFilter === 'open-conceptual' && q.type !== 'conceptual') return false;
      if (categoryFilter !== 'ALL' && categoryFilter !== 'open-conceptual' && getQuestionCategory(q) !== categoryFilter) return false;
      if (diffFilter !== 'ALL' && q.difficulty !== diffFilter) return false;
      if (qText && !`${q.id} ${q.prompt} ${q.subtopic ?? ''} ${q.tags.join(' ')}`.toLowerCase().includes(qText)) return false;
      return true;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    page = Math.min(page, totalPages);
    const slice = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    if (slice.length === 0) {
      mainHost.replaceChildren(
        h(
          'div',
          { className: 'empty-state' },
          h('strong', null, mode === 'mistakes' ? 'Zero recorded mistakes right now!' : mode === 'bookmarked' ? 'No bookmarked questions yet' : 'No questions match those filters'),
          h('p', null, mode === 'weak' ? 'Attempt a few MCQs first so Trace can identify chapters below 70% accuracy.' : 'Adjust filters or switch back to the full Bank.')
        )
      );
      return;
    }

    const pager = h(
      'div',
      { className: 'row-between' },
      h('span', { className: 'manifesto-desc' }, `Showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, filtered.length)} of ${filtered.length} matching questions`),
      h(
        'div',
        { className: 'row-wrap' },
        h('button', { type: 'button', className: 'btn btn-sm', disabled: page <= 1, onClick: () => { page--; render(); window.scrollTo({ top: 0 }); } }, '← Prev'),
        h('span', { className: 'badge' }, `Page ${page} / ${totalPages}`),
        h('button', { type: 'button', className: 'btn btn-sm', disabled: page >= totalPages, onClick: () => { page++; render(); window.scrollTo({ top: 0 }); } }, 'Next →')
      )
    );

    mainHost.replaceChildren(pager, ...slice.map((q) => createQuestionCard(q)));
    if (totalPages > 1) {
      mainHost.replaceChildren(
        h(
          'div',
          { className: 'row-between' },
          h('span', { className: 'manifesto-desc' }, `Showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, filtered.length)} of ${filtered.length}`),
          h('div', { className: 'row-wrap' },
            h('button', { type: 'button', className: 'btn btn-sm', disabled: page <= 1, onClick: () => { page--; render(); } }, '← Prev'),
            h('span', { className: 'badge' }, `Page ${page} / ${totalPages}`),
            h('button', { type: 'button', className: 'btn btn-sm', disabled: page >= totalPages, onClick: () => { page++; render(); } }, 'Next →')
          )
        ),
        ...slice.map((q) => createQuestionCard(q)),
        h(
          'div',
          { className: 'row-between' },
          h('span', { className: 'manifesto-desc' }, `Page ${page} of ${totalPages}`),
          h('div', { className: 'row-wrap' },
            h('button', { type: 'button', className: 'btn btn-sm', disabled: page <= 1, onClick: () => { page--; render(); window.scrollTo({ top: 0 }); } }, '← Prev'),
            h('button', { type: 'button', className: 'btn btn-sm', disabled: page >= totalPages, onClick: () => { page++; render(); window.scrollTo({ top: 0 }); } }, 'Next →')
          )
        )
      );
    }
  };

  chSelect.addEventListener('change', () => { chapterFilter = chSelect.value; page = 1; render(); });
  catSelect.addEventListener('change', () => { categoryFilter = catSelect.value as 'ALL' | QuestionCategory | 'open-conceptual'; page = 1; render(); });
  diffSelect.addEventListener('change', () => { diffFilter = diffSelect.value as 'ALL' | DifficultyTier; page = 1; render(); });
  searchInput.addEventListener('input', () => { query = searchInput.value; page = 1; render(); });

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
        h('span', { className: 'eyebrow' }, 'Assessment & Retrieval Practice Engine'),
        h('h1', null, `Practice Bank (${QUESTIONS.length} Questions)`),
        h(
          'p',
          { className: 'lead' },
          'MCQs grade locally against static answer keys with full rationales. Coding, debugging, scenario, and interview items use progressive hints, manual test tables, and honest self-assessment — strictly zero learner code execution.'
        ),
        summaryHost,
        h(
          'div',
          { className: 'row-wrap' },
          h('button', { type: 'button', className: 'btn btn-primary btn-sm', onClick: () => startAssessment(false, 10) }, 'Start 10-Q Untimed Test'),
          h('button', { type: 'button', className: 'btn btn-sm', onClick: () => startAssessment(true, 10) }, 'Start Timed Test (7.5 min)')
        )
      )
    ),
    h(
      'section',
      { className: 'section-tight' },
      h(
        'div',
        { className: 'container stack-lg' },
        modeBar,
        h('div', { className: 'stack-sm' }, searchInput, h('div', { className: 'row-wrap' }, chSelect, catSelect, diffSelect)),
        mainHost
      )
    )
  );
}
