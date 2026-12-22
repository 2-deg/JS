import { createCodeBlock } from '../components/codeBlock';
import { createDiagramViewer } from '../components/diagramViewer';
import { journeyIncludesDiagram, renderCuriosityJourney } from '../components/curiosityJourney';
import { renderChapterConceptMap, renderChapterSynthesis } from '../components/learningJourney';
import { iconBookmark, iconCheck } from '../components/icons';
import { renderLessonCard } from '../components/lessonRenderer';
import { createQuestionCard } from '../components/questionCard';
import { createVisualizationById } from '../components/stepperWidgets';
import { createComicStrip, renderCastAvatar } from '../components/storyCast';
import { CHAPTER_STORYBOARDS, CAST_BY_ID } from '../data/characters';
import { CHAPTERS, getChapterBySlug } from '../data/chapters';
import { CURRICULUM_DEPTH } from '../data/curriculum-depth';
import { loadQuestionsForChapter } from '../data/questionsLoader';
import { SOURCES } from '../data/sources';
import type { ConceptLesson, ConfidenceLevel, DifficultyTier, QuestionItem } from '../types/schema';
import { h } from '../utils/dom';
import { renderBreadcrumbs } from '../utils/learningNav';
import { progressStore } from '../utils/storage';

export function renderChapterReaderPage(
  slug: string,
  preloadedQuestions?: QuestionItem[],
  preloadedLessons: ConceptLesson[] = []
): HTMLElement {
  const ch = getChapterBySlug(slug);
  if (!ch) {
    return h(
      'div',
      { className: 'container section' },
      h(
        'div',
        { className: 'empty-state' },
        h('h1', null, 'Chapter not found'),
        h('p', null, `No chapter matches "${slug}".`),
        h('a', { href: '/roadmap', className: 'btn btn-primary' }, 'Back to 18-Chapter Roadmap')
      )
    );
  }

  const chapterIdx = CHAPTERS.findIndex((c) => c.id === ch.id);
  const prevCh = chapterIdx > 0 ? CHAPTERS[chapterIdx - 1] : undefined;
  const nextCh = chapterIdx < CHAPTERS.length - 1 ? CHAPTERS[chapterIdx + 1] : undefined;
  const chapterQuestions = preloadedQuestions ?? [];
  const storyboard = CHAPTER_STORYBOARDS[ch.id];
  const depth = CURRICULUM_DEPTH[ch.id];

  // Focus Mode + Reading Progress (<progress> avoids inline styles under strict CSP)
  const readProgress = h('progress', {
    className: 'reading-progress',
    max: 100,
    value: 0,
    'aria-label': 'Chapter reading progress',
  }) as HTMLProgressElement;

  const focusBtn = h('button', { type: 'button', className: 'btn btn-sm', 'aria-pressed': 'false' }, 'Focus mode');
  let focusMode = false;
  const pageRoot = h('div', { className: 'page-enter' });

  focusBtn.addEventListener('click', () => {
    focusMode = !focusMode;
    focusBtn.setAttribute('aria-pressed', String(focusMode));
    focusBtn.textContent = focusMode ? 'Exit focus' : 'Focus mode';
    pageRoot.classList.toggle('focus-mode', focusMode);
  });

  if (typeof window !== 'undefined') {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      readProgress.value = scrollable > 0 ? Math.min(100, Math.round((window.scrollY / scrollable) * 100)) : 100;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // Interactive Beginner / Intermediate / Advanced Depth Switcher
  let activeTier: DifficultyTier = 'beginner';
  const tierTabs = h('div', { className: 'tabs-bar', role: 'tablist', 'aria-label': 'Explanation depth level' });
  const tierPanel = h('div', { className: 'sheet-flat stack-sm', role: 'tabpanel' });

  const renderDepthPanel = () => {
    if (!depth) return;
    tierTabs.replaceChildren(
      ...(['beginner', 'intermediate', 'advanced'] as DifficultyTier[]).map((t) =>
        h(
          'button',
          {
            type: 'button',
            className: 'tab-btn',
            role: 'tab',
            'aria-selected': String(activeTier === t),
            onClick: () => {
              activeTier = t;
              renderDepthPanel();
            },
          },
          t === 'beginner' ? 'Beginner' : t === 'intermediate' ? 'Intermediate' : 'Advanced Spec'
        )
      )
    );
    const body =
      activeTier === 'beginner'
        ? depth.beginnerSummary
        : activeTier === 'intermediate'
          ? depth.intermediateSummary
          : depth.advancedSummary;
    tierPanel.replaceChildren(
      h('p', null, body),
      h(
        'div',
        { className: 'row-wrap' },
        ...depth.subtopics.map((st) => h('span', { className: 'badge' }, st))
      )
    );
  };
  renderDepthPanel();

  // Interactive progress controls
  const completeBtn = h('button', { type: 'button', className: 'btn btn-sm' });
  const bookmarkBtn = h('button', { type: 'button', className: 'btn btn-sm' });
  const confHost = h('div', { className: 'filter-bar' });
  const noteStatus = h('span', { className: 'inline-status', 'aria-live': 'polite' });

  const renderControls = () => {
    const st = progressStore.getState();
    const isDone = st.completedChapters.includes(ch.id);
    const isBm = st.bookmarkedChapters.includes(ch.id);
    const conf = st.chapterConfidence[ch.id];

    completeBtn.setAttribute('aria-pressed', String(isDone));
    completeBtn.replaceChildren(iconCheck(14), isDone ? 'Completed' : 'Mark complete');

    bookmarkBtn.setAttribute('aria-pressed', String(isBm));
    bookmarkBtn.replaceChildren(iconBookmark(isBm, 14), isBm ? 'Bookmarked' : 'Bookmark');

    confHost.replaceChildren(
      ...(['low', 'medium', 'high'] as ConfidenceLevel[]).map((lvl) =>
        h(
          'button',
          {
            type: 'button',
            className: 'pill',
            'aria-pressed': String(conf === lvl),
            onClick: () => {
              progressStore.setChapterConfidence(ch.id, lvl);
              noteStatus.textContent = `Scheduled for spaced review (${lvl} confidence).`;
              renderControls();
            },
          },
          lvl === 'low' ? 'Low (1d)' : lvl === 'medium' ? 'Med (3d)' : 'High (7d+)'
        )
      )
    );
  };

  completeBtn.addEventListener('click', () => {
    progressStore.toggleCompletedChapter(ch.id);
    renderControls();
  });
  bookmarkBtn.addEventListener('click', () => {
    progressStore.toggleBookmark(ch.id);
    renderControls();
  });
  renderControls();

  const noteArea = h('textarea', {
    id: `note-${ch.id}`,
    className: 'textarea',
    placeholder: 'Write personal takeaways, questions, or tricky edge cases (saved strictly in your browser localStorage)…',
    'aria-label': `Personal notes for ${ch.id}`,
  }) as HTMLTextAreaElement;
  noteArea.value = progressStore.getState().chapterNotes[ch.id] ?? '';
  let noteTimer: number | null = null;
  noteArea.addEventListener('input', () => {
    if (noteTimer) window.clearTimeout(noteTimer);
    noteTimer = window.setTimeout(() => {
      progressStore.setChapterNote(ch.id, noteArea.value);
      noteStatus.textContent = 'Saved locally.';
    }, 350);
  });

  const outlineItems = [
    { href: '#sec-problem', label: '1. Problem & Prediction' },
    { href: '#sec-analogy', label: '2. Intuition & Analogy' },
    { href: '#sec-theory', label: '3. Theory & Spec' },
    { href: '#sec-visual', label: '4. Visual Model & Curiosity Arc' },
    { href: '#sec-examples', label: '5. Examples & Trace' },
    { href: '#sec-tradeoffs', label: '6. Trade-offs & Myths' },
    { href: '#sec-debug', label: '7. Debugging' },
    { href: '#sec-practice', label: `8. Practice (${chapterQuestions.length})` },
    { href: '#sec-notes', label: '9. Project, Notes & Citations' },
    { href: '#sec-synthesis', label: '10. Synthesis & Transition' },
  ];

  const sourceObjects = ch.sources.map((sid) => SOURCES.find((s) => s.id === sid)).filter(Boolean);

  pageRoot.append(
    readProgress,
    h(
      'section',
      { className: 'page-hero' },
      h(
        'div',
        { className: 'page-hero-inner' },
        h(
          'div',
          { className: 'row-between' },
          renderBreadcrumbs([
            { label: 'Home', href: '/' },
            { label: 'Learn', href: '/roadmap' },
            { label: `${ch.id}: ${ch.shortTitle}` },
          ]),
          h('div', { className: 'row-wrap' }, focusBtn, completeBtn, bookmarkBtn)
        ),
        h(
          'div',
          { className: 'row-wrap' },
          h('span', { className: 'badge badge-core' }, ch.id),
          ...ch.layers.map((l) => h('span', { className: 'badge' }, l)),
          h('span', { className: 'badge' }, ch.tierLabel),
          h('span', { className: 'badge' }, `${ch.estHours}h est.`)
        ),
        storyboard
          ? h(
              'div',
              { className: 'chapter-cast-banner' },
              renderCastAvatar(storyboard.leadCast, 'aha', 56),
              h(
                'div',
                { className: 'stack-xs' },
                h('span', { className: 'eyebrow' }, `Hosted by ${CAST_BY_ID[storyboard.leadCast].name} · ${CAST_BY_ID[storyboard.leadCast].role}`),
                h('h1', null, ch.title)
              )
            )
          : h('h1', null, ch.title),
        ch.prerequisites.length > 0
          ? h(
              'div',
              { className: 'row-wrap' },
              h('span', { className: 'manifesto-desc' }, 'Prerequisites:'),
              ...ch.prerequisites.map((pre) =>
                h('a', { href: `/chapters/${pre.toLowerCase()}`, className: 'badge badge-browser' }, pre)
              )
            )
          : h('span', { className: 'manifesto-desc' }, 'Entry chapter — no prior chapters required.'),
        h(
          'div',
          { className: 'sheet-flat stack-sm' },
          h('span', { className: 'outline-title' }, 'Learning outcomes'),
          h('ul', null, ...ch.learningOutcomes.map((o) => h('li', null, o)))
        )
      )
    ),
    renderChapterConceptMap(ch, preloadedLessons),
    h(
      'div',
      { className: 'reading-shell' },
      // Collapsible chapter contents panel (compact on mobile, cleanly toggleable on desktop)
      h(
        'aside',
        { className: 'reading-aside' },
        h(
          'details',
          {
            className: 'outline-panel',
            open: typeof window !== 'undefined' && window.innerWidth > 1080 ? true : undefined,
          },
          h('summary', null, 'Chapter contents'),
          h(
            'nav',
            { className: 'outline-nav', 'aria-label': 'Chapter sections' },
            ...outlineItems.map((it) => h('a', { href: it.href, className: 'outline-link' }, it.label))
          )
        ),
        h(
          'div',
          { className: 'sheet-flat stack-sm' },
          h('span', { className: 'outline-title' }, 'Confidence / Review'),
          confHost,
          noteStatus
        )
      ),
      // Main 10-step learning arc article
      h(
        'article',
        { className: 'reading-article stack-lg' },
        // 1. Opening Problem & Prediction
        h(
          'section',
          { className: 'chapter-section', id: 'sec-problem' },
          h('span', { className: 'section-index' }, 'Step 01 · Problem & Prediction'),
          h('h2', null, 'Start with the bug'),
          h('p', null, ch.openingProblem.scenario),
          h(
            'div',
            { className: 'callout callout-amber' },
            h('span', { className: 'callout-title' }, 'Predict before reading'),
            h('p', null, h('strong', null, ch.openingProblem.predictionPrompt))
          ),
          h(
            'details',
            { className: 'disclosure' },
            h('summary', null, 'Reveal explanation'),
            h('div', { className: 'disclosure-body' }, h('p', null, ch.openingProblem.predictionReveal))
          )
        ),
        // 2. Intuition, Visual Storyboard & Analogy
        h(
          'section',
          { className: 'chapter-section', id: 'sec-analogy' },
          h('span', { className: 'section-index' }, 'Step 02 · Visual Story, Depth & Analogy'),
          storyboard ? createComicStrip(storyboard) : null,
          h('h2', null, ch.analogy.title),
          h('p', null, ch.intuition),
          h('p', null, h('strong', null, 'Why this feature exists: '), ch.whyItExists),
          depth
            ? h(
                'div',
                { className: 'stack-sm' },
                h('h3', null, 'Choose your explanation depth'),
                tierTabs,
                tierPanel,
                h(
                  'details',
                  { className: 'disclosure' },
                  h('summary', null, 'Deep Dive: History, Engine Internals, Security, Performance & Interview Lens'),
                  h(
                    'div',
                    { className: 'disclosure-body stack-sm' },
                    h('p', null, h('strong', null, 'Historical motivation: '), depth.historicalMotivation),
                    h('p', null, h('strong', null, 'Inside the engine / host: '), depth.whatHappensInternally),
                    h('p', null, h('strong', null, 'Security implications: '), depth.securityNotes),
                    h('p', null, h('strong', null, 'Performance implications: '), depth.performanceNotes),
                    h('p', null, h('strong', null, 'Interview angle: '), depth.interviewAngle),
                    h('p', { className: 'callout callout-teal' }, h('strong', null, 'Authoritative spec vs community advice: '), depth.communityVsSpecNote)
                  )
                )
              )
            : null,
          h('div', { className: 'callout' }, h('span', { className: 'callout-title' }, 'Real-life analogy'), h('p', null, ch.analogy.summary)),
          h(
            'div',
            { className: 'table-wrap' },
            h(
              'table',
              { className: 'data-table' },
              h('caption', null, 'Analogy Mapping'),
              h('thead', null, h('tr', null, h('th', null, 'Analogy part'), h('th', null, 'Technical concept'))),
              h('tbody', null, ...ch.analogy.mappings.map((m) => h('tr', null, h('td', null, m.analogyPart), h('td', null, m.technicalConcept))))
            )
          ),
          h(
            'div',
            { className: 'table-wrap' },
            h(
              'table',
              { className: 'data-table' },
              h('caption', null, 'Where this analogy breaks (avoid misconceptions)'),
              h('thead', null, h('tr', null, h('th', null, 'Analogy limit'), h('th', null, 'Actual JavaScript / Web reality'))),
              h('tbody', null, ...ch.analogy.breaks.map((b) => h('tr', null, h('td', null, b.analogyAspect), h('td', null, b.actualReality))))
            )
          )
        ),
        // 3. Theory & Spec
        h(
          'section',
          { className: 'chapter-section', id: 'sec-theory' },
          h('span', { className: 'section-index' }, 'Step 03 · Precise Technical Theory'),
          h('h2', null, 'Core terminology & spec rules'),
          preloadedLessons.length > 0
            ? h(
                'div',
                { className: 'stack-md', id: 'sec-lessons' },
                h(
                  'div',
                  { className: 'row-between' },
                  h('h3', null, `Deep Textbook Lessons (${preloadedLessons.length})`),
                  h('span', { className: 'badge badge-verified' }, `~${preloadedLessons.reduce((a, l) => a + l.readingMinutes, 0)} min reading`)
                ),
                h('div', { className: 'stack-sm' }, ...preloadedLessons.map((lesson) => renderLessonCard(lesson)))
              )
            : null,
          h(
            'div',
            { className: 'stack-sm' },
            ...ch.theoryPoints.map((pt) =>
              h('div', { className: 'sheet-flat stack-sm' }, h('h4', null, pt.term), h('p', null, pt.explanation))
            )
          ),
          ch.comparisonTable
            ? h(
                'div',
                { className: 'table-wrap' },
                h(
                  'table',
                  { className: 'data-table' },
                  h('caption', null, ch.comparisonTable.caption),
                  h('thead', null, h('tr', null, ...ch.comparisonTable.headers.map((hd) => h('th', null, hd)))),
                  h('tbody', null, ...ch.comparisonTable.rows.map((r) => h('tr', null, ...r.map((cell) => h('td', null, cell)))))
                )
              )
            : null
        ),
        // 4. Visual Model + Interactive Stepper
        h(
          'section',
          { className: 'chapter-section', id: 'sec-visual' },
          h('span', { className: 'section-index' }, 'Step 04 · Visual Model'),
          h('h2', null, 'See the structure'),
          ch.diagramId && !journeyIncludesDiagram(ch.curiosity, ch.diagramId)
            ? createDiagramViewer(ch.diagramId)
            : null,
          ch.linkedVisualizationId ? createVisualizationById(ch.linkedVisualizationId) : null,
          ch.curiosity ? renderCuriosityJourney(ch.curiosity, 'chapter') : null
        ),
        // 5. Annotated Examples & Manual Trace
        h(
          'section',
          { className: 'chapter-section', id: 'sec-examples' },
          h('span', { className: 'section-index' }, 'Step 05 · Inert Examples & Manual Trace'),
          h('h2', null, 'Read & trace before touching an editor'),
          ...ch.examples.map((ex) =>
            createCodeBlock({
              code: ex.code,
              language: ex.language,
              label: ex.label,
              role: ex.role,
              runtimeLabel: ex.runtimeLabel,
              verification: ex.verification,
              caption: ex.caption,
            })
          ),
          ch.manualTrace
            ? h(
                'div',
                { className: 'stack-sm' },
                h('h3', null, ch.manualTrace.title),
                h('p', { className: 'manifesto-desc' }, ch.manualTrace.runtimeNote),
                h(
                  'ol',
                  { className: 'trace-list' },
                  ...ch.manualTrace.steps.map((st) =>
                    h(
                      'li',
                      { className: 'trace-item' },
                      h('span', { className: 'trace-step-num' }, String(st.step)),
                      h(
                        'div',
                        { className: 'stack-sm' },
                        h('strong', null, st.label),
                        h('span', null, st.detail),
                        st.stateSnapshot ? h('code', null, st.stateSnapshot) : null
                      )
                    )
                  )
                )
              )
            : null
        ),
        // 6. Trade-offs & Misconceptions
        h(
          'section',
          { className: 'chapter-section', id: 'sec-tradeoffs' },
          h('span', { className: 'section-index' }, 'Step 06 · Trade-offs & Misconceptions'),
          h('h2', null, 'When to use, avoid, and unlearn'),
          h(
            'div',
            { className: 'grid-2' },
            h('div', { className: 'callout callout-teal' }, h('span', { className: 'callout-title' }, 'When to use'), h('ul', null, ...ch.tradeoffs.whenToUse.map((x) => h('li', null, x)))),
            h('div', { className: 'callout callout-amber' }, h('span', { className: 'callout-title' }, 'When not to use'), h('ul', null, ...ch.tradeoffs.whenNotToUse.map((x) => h('li', null, x))))
          ),
          h('p', null, h('strong', null, 'What breaks if removed: '), ch.tradeoffs.whatBreaksIfRemoved),
          ch.tradeoffs.crossCuttingNotes.length > 0
            ? h('div', { className: 'sheet-flat stack-sm' }, h('h4', null, 'Accessibility, security & performance notes'), h('ul', null, ...ch.tradeoffs.crossCuttingNotes.map((n) => h('li', null, n))))
            : null,
          h('h3', null, 'Common misconceptions repaired'),
          ...ch.misconceptions.map((m) =>
            h(
              'div',
              { className: 'sheet stack-sm' },
              h('p', null, h('span', { className: 'badge badge-danger' }, 'Myth'), ' ', h('strong', null, m.myth)),
              h('p', null, h('strong', null, 'Counterexample: '), m.counterexample),
              h('p', null, h('span', { className: 'badge badge-verified' }, 'Accurate model'), ' ', m.accurateModel)
            )
          )
        ),
        // 7. Debugging Examples
        h(
          'section',
          { className: 'chapter-section', id: 'sec-debug' },
          h('span', { className: 'section-index' }, 'Step 07 · Debugging Clinic'),
          h('h2', null, 'Diagnose real failure cases'),
          ...ch.debuggingExamples.map((dbg) =>
            h(
              'div',
              { className: 'stack-md sheet' },
              h('h3', null, dbg.title),
              createCodeBlock({ code: dbg.brokenCode, language: dbg.language ?? 'js', label: 'Broken', role: 'failure' }),
              h('p', null, h('strong', null, 'Symptom: '), dbg.symptom),
              h('p', null, h('strong', null, 'Root cause: '), dbg.rootCause),
              h(
                'details',
                { className: 'disclosure' },
                h('summary', null, 'Reveal fix & prevention'),
                h(
                  'div',
                  { className: 'disclosure-body' },
                  createCodeBlock({ code: dbg.fixCode, language: dbg.language ?? 'js', label: 'Fixed', role: 'fix' }),
                  h('p', null, h('strong', null, 'Prevention: '), dbg.prevention)
                )
              )
            )
          )
        ),
        // 8. Practice Bank for this chapter
        (() => {
          const practiceCardsHost = h(
            'div',
            { className: 'stack-md' },
            ...(preloadedQuestions
              ? chapterQuestions.map((q) => createQuestionCard(q))
              : [h('p', { className: 'manifesto-desc' }, 'Loading chapter practice items…')])
          );
          if (!preloadedQuestions) {
            void loadQuestionsForChapter(ch.id).then((qs) => {
              practiceCardsHost.replaceChildren(...qs.map((q) => createQuestionCard(q)));
            });
          }
          return h(
            'section',
            { className: 'chapter-section', id: 'sec-practice' },
            h('span', { className: 'section-index' }, 'Step 08 · Retrieval & Transfer Practice'),
            h('div', { className: 'row-between' }, h('h2', null, `${ch.id} Practice Bank`), h('a', { href: `/practice?chapter=${ch.id}`, className: 'btn btn-sm' }, 'Open full bank')),
            practiceCardsHost
          );
        })(),
        // 9. Mini-Project, Revision Notes, Personal Notes & Citations
        h(
          'section',
          { className: 'chapter-section', id: 'sec-notes' },
          h('span', { className: 'section-index' }, 'Step 09 · Mini-Project, Notes & Citations'),
          h(
            'div',
            { className: 'sheet stack-sm' },
            h('span', { className: 'badge badge-browser' }, 'Build locally in your own editor'),
            h('h3', null, ch.miniProject.title),
            h('p', null, ch.miniProject.brief),
            h('ul', null, ...ch.miniProject.checklist.map((item) => h('li', null, item)))
          ),
          h(
            'div',
            { className: 'stack-sm' },
            h('label', { for: `note-${ch.id}` }, h('strong', null, 'Your private chapter notes (stored locally only)')),
            noteArea
          ),
          h(
            'div',
            { className: 'stack-sm' },
            h('h4', null, 'Sources & further reading'),
            h(
              'ul',
              null,
              ...sourceObjects.map((s) =>
                s
                  ? h(
                      'li',
                      null,
                      s.url
                        ? h('a', { href: s.url, target: '_blank', rel: 'noopener noreferrer' }, `${s.authors} — ${s.title}`)
                        : h('span', null, `${s.authors} — ${s.title}`),
                      ` [${s.id}]`
                    )
                  : null
              )
            )
          )
        ),
        renderChapterSynthesis({ chapter: ch, nextChapter: nextCh }),
        // Prev / Next
        h(
          'nav',
          { className: 'prev-next-grid', 'aria-label': 'Adjacent chapters' },
          prevCh
            ? h('a', { href: `/chapters/${prevCh.slug}`, className: 'prev-next-card' }, h('span', { className: 'manifesto-desc' }, '← Previous'), h('strong', null, `${prevCh.id}: ${prevCh.shortTitle}`))
            : h('a', { href: '/roadmap', className: 'prev-next-card' }, h('span', { className: 'manifesto-desc' }, '← Back'), h('strong', null, '18-Chapter Roadmap')),
          nextCh
            ? h('a', { href: `/chapters/${nextCh.slug}`, className: 'prev-next-card prev-next-right' }, h('span', { className: 'manifesto-desc' }, 'Next →'), h('strong', null, `${nextCh.id}: ${nextCh.shortTitle}`))
            : h('a', { href: '/projects', className: 'prev-next-card prev-next-right' }, h('span', { className: 'manifesto-desc' }, 'Finish →'), h('strong', null, 'Project Library'))
        )
      )
    )
  );

  // Honest local study duration tracker (logs 15s chunks only while chapter is mounted and tab visible)
  const studyTimer = window.setInterval(() => {
    if (!pageRoot.isConnected) {
      window.clearInterval(studyTimer);
      return;
    }
    if (!document.hidden) progressStore.addStudySeconds(15);
  }, 15_000);

  return pageRoot;
}
