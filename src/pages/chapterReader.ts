import { createCodeBlock } from '../components/codeBlock';
import { createDiagramViewer } from '../components/diagramViewer';
import { renderConceptDiagram } from '../components/conceptDiagram';
import { journeyIncludesDiagram, renderCuriosityJourney } from '../components/curiosityJourney';
import { renderChapterConceptMap, renderChapterSynthesis } from '../components/learningJourney';
import { iconBookmark } from '../components/icons';
import { createQuestionCard } from '../components/questionCard';
import { createVisualizationById } from '../components/stepperWidgets';
import { createComicStrip, renderCastAvatar } from '../components/storyCast';
import { CHAPTER_STORYBOARDS, CAST_BY_ID } from '../data/characters';
import { EXTRA_DIAGRAMS } from '../data/diagrams-extra';
import { CHAPTERS, getChapterBySlug } from '../data/chapters';
import { CURRICULUM_DEPTH } from '../data/curriculum-depth';
import { loadQuestionsForChapter } from '../data/questionsLoader';
import { SOURCES } from '../data/sources';
import type { ConceptLesson, ConfidenceLevel, DifficultyTier, QuestionItem } from '../types/schema';
import { h, type DomChild } from '../utils/dom';
import { renderBreadcrumbs } from '../utils/learningNav';
import { inlineProse, proseList, proseParagraph } from '../utils/prose';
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
      h('div', { className: 'empty-state' },
        h('h1', null, 'Chapter not found'),
        h('p', null, `No chapter matches "${slug}".`),
        h('a', { href: '/roadmap', className: 'btn btn-primary' }, 'Back to 18-Chapter Roadmap'))
    );
  }

  const chapterIdx = CHAPTERS.findIndex((chapter) => chapter.id === ch.id);
  const prevCh = chapterIdx > 0 ? CHAPTERS[chapterIdx - 1] : undefined;
  const nextCh = chapterIdx < CHAPTERS.length - 1 ? CHAPTERS[chapterIdx + 1] : undefined;
  const storyboard = CHAPTER_STORYBOARDS[ch.id];
  const depth = CURRICULUM_DEPTH[ch.id];
  const sourceObjects = ch.sources.map((id) => SOURCES.find((source) => source.id === id)).filter(Boolean);

  const pageRoot = h('div', { className: 'page-enter' });
  const readProgress = h('progress', {
    className: 'reading-progress', max: 100, value: 0, 'aria-label': 'Chapter reading progress',
  }) as HTMLProgressElement;
  const updateReadProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    readProgress.value = scrollable > 0 ? Math.min(100, Math.round((window.scrollY / scrollable) * 100)) : 100;
  };
  const onScroll = () => {
    if (!pageRoot.isConnected) {
      window.removeEventListener('scroll', onScroll);
      return;
    }
    updateReadProgress();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  updateReadProgress();
  let focusMode = false;
  const focusBtn = h('button', { type: 'button', className: 'btn btn-sm', 'aria-pressed': 'false' }, 'Focus mode');
  focusBtn.addEventListener('click', () => {
    focusMode = !focusMode;
    focusBtn.setAttribute('aria-pressed', String(focusMode));
    focusBtn.textContent = focusMode ? 'Exit focus' : 'Focus mode';
    pageRoot.classList.toggle('focus-mode', focusMode);
  });

  const bookmarkBtn = h('button', { type: 'button', className: 'btn btn-sm' });
  const bookmarkStatus = h('span', { className: 'inline-status', 'aria-live': 'polite' });
  const renderBookmark = () => {
    const saved = progressStore.getState().bookmarkedChapters.includes(ch.id);
    bookmarkBtn.setAttribute('aria-pressed', String(saved));
    bookmarkBtn.replaceChildren(iconBookmark(saved, 14), saved ? 'Saved chapter' : 'Save chapter');
  };
  bookmarkBtn.addEventListener('click', () => {
    progressStore.toggleBookmark(ch.id);
    bookmarkStatus.textContent = 'Saved locally for another visit.';
    renderBookmark();
  });
  renderBookmark();

  const noteArea = h('textarea', {
    id: `note-${ch.id}`,
    className: 'textarea',
    placeholder: 'Write a question, an observation, or a connection you want to remember…',
    'aria-label': `Personal notes for ${ch.id}`,
  }) as HTMLTextAreaElement;
  noteArea.value = progressStore.getState().chapterNotes[ch.id] ?? '';
  const noteStatus = h('span', { className: 'inline-status', 'aria-live': 'polite' });
  let noteTimer: number | null = null;
  noteArea.addEventListener('input', () => {
    if (noteTimer) window.clearTimeout(noteTimer);
    noteTimer = window.setTimeout(() => {
      progressStore.setChapterNote(ch.id, noteArea.value);
      noteStatus.textContent = 'Saved locally.';
    }, 350);
  });

  const confidenceHost = h('div', { className: 'filter-bar' });
  const renderConfidence = () => {
    const current = progressStore.getState().chapterConfidence[ch.id];
    confidenceHost.replaceChildren(
      ...(['low', 'medium', 'high'] as ConfidenceLevel[]).map((level) =>
        h(
          'button',
          {
            type: 'button',
            className: 'pill',
            'aria-pressed': String(current === level),
            onClick: () => {
              progressStore.setChapterConfidence(ch.id, level);
              noteStatus.textContent = 'Reflection reminder saved locally.';
              renderConfidence();
            },
          },
          level === 'low' ? 'Revisit soon' : level === 'medium' ? 'Keep exploring' : 'Can explain it'
        )
      )
    );
  };
  renderConfidence();

  // Chapter-wide context remains available without making beginners read it all.
  let activeTier: DifficultyTier = 'beginner';
  const tierTabs = h('div', { className: 'tabs-bar', role: 'tablist', 'aria-label': 'Chapter explanation depth' });
  const tierPanel = h('div', { className: 'sheet-flat stack-sm', role: 'tabpanel' });
  const renderDepthPanel = () => {
    if (!depth) return;
    tierTabs.replaceChildren(
      ...(['beginner', 'intermediate', 'advanced'] as DifficultyTier[]).map((tier) =>
        h(
          'button',
          {
            type: 'button',
            className: 'tab-btn',
            role: 'tab',
            'aria-selected': String(activeTier === tier),
            onClick: () => {
              activeTier = tier;
              renderDepthPanel();
            },
          },
          tier === 'beginner' ? 'Beginner' : tier === 'intermediate' ? 'Intermediate' : 'Advanced spec'
        )
      )
    );
    const body = activeTier === 'beginner'
      ? depth.beginnerSummary
      : activeTier === 'intermediate'
        ? depth.intermediateSummary
        : depth.advancedSummary;
    tierPanel.replaceChildren(
      proseParagraph(body),
      h('div', { className: 'row-wrap' }, ...depth.subtopics.map((topic) => h('span', { className: 'badge' }, inlineProse(topic))))
    );
  };
  renderDepthPanel();

  const outlineItems = [
    { href: '#sec-problem', label: 'The central question' },
    { href: '#sec-theory', label: 'The thread and deeper context' },
    { href: '#sec-curiosity', label: 'Chapter investigation' },
    { href: '#sec-visual', label: 'Visual model' },
    { href: '#sec-examples', label: 'Shared example and failure' },
    { href: '#sec-practice', label: 'Practice as you read' },
    { href: '#sec-notes', label: 'Project, notes, and sources' },
    { href: '#sec-synthesis', label: 'Carry it forward' },
  ];

  const practiceCount = h('span', { className: 'badge' }, preloadedQuestions ? `${preloadedQuestions.length} prompts` : 'Loading prompts…');
  const practiceCardsHost = h('div', { className: 'stack-md' });
  const renderPracticeCards = (questions: QuestionItem[]) => {
    practiceCount.textContent = `${questions.length} prompts`;
    practiceCardsHost.replaceChildren(...questions.map((question) => createQuestionCard(question)));
  };
  if (preloadedQuestions) renderPracticeCards(preloadedQuestions);
  else void loadQuestionsForChapter(ch.id).then(renderPracticeCards);

  const sharedExample = ch.examples[0];
  const sharedDebug = ch.debuggingExamples[0];
  const chapterVisual = ch.diagramId && !journeyIncludesDiagram(ch.curiosity, ch.diagramId)
    ? createDiagramViewer(ch.diagramId)
    : null;

  const section = (id: string, index: string, title: string, ...children: DomChild[]): HTMLElement =>
    h('section', { className: 'chapter-section', id }, h('span', { className: 'section-index' }, index), h('h2', null, title), ...children);
  const disclosure = (summary: string, ...children: DomChild[]): HTMLElement =>
    h('details', { className: 'disclosure' }, h('summary', null, summary), h('div', { className: 'disclosure-body stack-sm' }, ...children));

  const problemSection = section(
    'sec-problem',
    'The central question',
    'What brings these parts together?',
    proseParagraph(ch.openingProblem.scenario),
    h('div', { className: 'callout callout-amber' },
      h('span', { className: 'callout-title' }, 'Predict before reading'),
      proseParagraph(ch.openingProblem.predictionPrompt)),
    disclosure('Reveal the chapter explanation', proseParagraph(ch.openingProblem.predictionReveal))
  );

  const analogyTable = h('div', { className: 'table-wrap' },
    h('table', { className: 'data-table' },
      h('caption', null, 'Where this analogy breaks'),
      h('thead', null, h('tr', null, h('th', null, 'Analogy limit'), h('th', null, 'Actual JavaScript / Web reality'))),
      h('tbody', null, ...ch.analogy.breaks.map((item) =>
        h('tr', null, h('td', null, inlineProse(item.analogyAspect)), h('td', null, inlineProse(item.actualReality)))
      ))
    )
  );

  const analogyMappingTable = h('div', { className: 'table-wrap' },
    h('table', { className: 'data-table' },
      h('caption', null, 'Analogy mapping'),
      h('thead', null, h('tr', null, h('th', null, 'Analogy part'), h('th', null, 'Technical concept'))),
      h('tbody', null, ...ch.analogy.mappings.map((item) =>
        h('tr', null, h('td', null, inlineProse(item.analogyPart)), h('td', null, inlineProse(item.technicalConcept)))
      ))
    )
  );

  const misconceptionCards = ch.misconceptions.map((item) => h('div', { className: 'sheet-flat stack-sm' },
    proseParagraph(`Myth: ${item.myth}`),
    proseParagraph(`Counterexample: ${item.counterexample}`),
    proseParagraph(`Accurate model: ${item.accurateModel}`)
  ));

  const mentalModel = h('details', { className: 'lesson-details' },
    h('summary', null, 'The chapter mental model and its limits'),
    h('div', { className: 'stack-md' },
      h('div', { className: 'callout' },
        h('span', { className: 'callout-title' }, inlineProse(ch.analogy.title)),
        proseParagraph(ch.analogy.summary)
      ),
      analogyMappingTable,
      analogyTable,
      h('div', { className: 'grid-2' },
        h('div', { className: 'callout callout-teal' }, h('span', { className: 'callout-title' }, 'When to use'), proseList(ch.tradeoffs.whenToUse)),
        h('div', { className: 'callout callout-amber' }, h('span', { className: 'callout-title' }, 'When not to use'), proseList(ch.tradeoffs.whenNotToUse))
      ),
      misconceptionCards.length > 0
        ? h('div', { className: 'stack-sm' }, h('h3', null, 'Misconceptions to carry between parts'), ...misconceptionCards)
        : null
    )
  );

  let depthSection: HTMLElement | null = null;
  if (depth) {
    depthSection = h('details', { className: 'lesson-details chapter-depth' },
      h('summary', null, 'Chapter-wide context: choose your explanation depth'),
      h('div', { className: 'stack-sm' },
        tierTabs,
        tierPanel,
        disclosure('Deep dive: history, internals, security, performance, and interview lens',
          proseParagraph(depth.historicalMotivation),
          proseParagraph(depth.whatHappensInternally),
          proseParagraph(depth.securityNotes),
          proseParagraph(depth.performanceNotes),
          proseParagraph(depth.interviewAngle),
          proseParagraph(depth.communityVsSpecNote)
        )
      )
    );
  }

  const comparisonTable = ch.comparisonTable
    ? h('div', { className: 'table-wrap' },
        h('table', { className: 'data-table' },
          h('caption', null, inlineProse(ch.comparisonTable.caption)),
          h('thead', null, h('tr', null, ...ch.comparisonTable.headers.map((header) => h('th', null, inlineProse(header))))),
          h('tbody', null, ...ch.comparisonTable.rows.map((row) =>
            h('tr', null, ...row.map((cell) => h('td', null, inlineProse(cell))))
          ))
        )
      )
    : null;
  const referenceDetails = h('details', { className: 'lesson-details chapter-reference-archive' },
    h('summary', null, 'Chapter reference notes: terminology, comparisons, and trade-offs'),
    h('div', { className: 'stack-md' },
      ...ch.theoryPoints.map((point) => h('div', { className: 'sheet-flat stack-sm' },
        h('h3', null, inlineProse(point.term)), proseParagraph(point.explanation)
      )),
      comparisonTable,
      proseParagraph(`What breaks if removed: ${ch.tradeoffs.whatBreaksIfRemoved}`),
      ch.tradeoffs.alternatives.length > 0
        ? h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'Alternatives'), proseList(ch.tradeoffs.alternatives))
        : null,
      ch.tradeoffs.crossCuttingNotes.length > 0
        ? h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'Accessibility, security, and performance notes'), proseList(ch.tradeoffs.crossCuttingNotes))
        : null
    )
  );

  const theorySection = section(
    'sec-theory',
    'The thread through the parts',
    'One idea, developed one question at a time',
    proseParagraph(ch.intuition),
    proseParagraph(ch.whyItExists),
    h('div', { className: 'row-wrap chapter-term-index' }, ...ch.theoryPoints.map((point) =>
      h('span', { className: 'badge' }, inlineProse(point.term))
    )),
    mentalModel,
    depthSection,
    referenceDetails
  );

  const chapterDiagramArchive = EXTRA_DIAGRAMS.filter((diagram) =>
    diagram.chapterId === ch.id &&
    diagram.id !== ch.diagramId &&
    !diagram.id.startsWith('DIAG-ST') &&
    !journeyIncludesDiagram(ch.curiosity, diagram.id)
  ).map((diagram) => renderConceptDiagram(diagram));
  const visualSection = chapterVisual || ch.linkedVisualizationId || chapterDiagramArchive.length > 0
    ? section('sec-visual', 'See the structure', 'A visual model for the whole chapter', chapterVisual,
        ch.linkedVisualizationId ? createVisualizationById(ch.linkedVisualizationId) : null,
        chapterDiagramArchive.length > 0
          ? h('details', { className: 'lesson-details chapter-visual-archive' },
              h('summary', null, `More chapter visual models (${chapterDiagramArchive.length})`),
              h('div', { className: 'stack-md' }, ...chapterDiagramArchive)
            )
          : null)
    : null;

  const additionalExamples = ch.examples.slice(1).map((example) => createCodeBlock({
    code: example.code,
    language: example.language,
    label: example.label,
    role: example.role,
    runtimeLabel: example.runtimeLabel,
    verification: example.verification,
    caption: example.caption,
    annotations: example.annotations,
    expectedOutput: example.expectedOutput,
    stateTable: example.stateTable,
  }));
  const additionalDebugging = ch.debuggingExamples.slice(1).map((debugging) => h('div', { className: 'sheet-flat stack-sm' },
    h('h3', null, inlineProse(debugging.title)),
    createCodeBlock({ code: debugging.brokenCode, language: debugging.language ?? 'js', label: 'Broken', role: 'failure' }),
    proseParagraph(`Symptom: ${debugging.symptom}`),
    proseParagraph(`Root cause: ${debugging.rootCause}`),
    disclosure('Reveal the fix and prevention',
      createCodeBlock({ code: debugging.fixCode, language: debugging.language ?? 'js', label: 'Fixed', role: 'fix' }),
      proseParagraph(`Prevention: ${debugging.prevention}`)
    )
  ));
  const exampleArchive = additionalExamples.length > 0 || additionalDebugging.length > 0
    ? h('details', { className: 'lesson-details chapter-example-archive' },
        h('summary', null, `More chapter examples and failure cases (${additionalExamples.length + additionalDebugging.length})`),
        h('div', { className: 'stack-md' }, ...additionalExamples, ...additionalDebugging)
      )
    : null;

  const exampleChildren: DomChild[] = [
    h('p', { className: 'manifesto-desc' }, 'The individual parts add their own examples. Revisit this case when the pieces need to come together.'),
    h('details', { className: 'lesson-details' },
      h('summary', null, 'Open the shared worked example and debugging case'),
      h('div', { className: 'stack-md' },
        sharedExample ? createCodeBlock({
          code: sharedExample.code,
          language: sharedExample.language,
          label: sharedExample.label,
          role: sharedExample.role,
          runtimeLabel: sharedExample.runtimeLabel,
          verification: sharedExample.verification,
          caption: sharedExample.caption,
          annotations: sharedExample.annotations,
          expectedOutput: sharedExample.expectedOutput,
          stateTable: sharedExample.stateTable,
        }) : null,
        ch.manualTrace ? h('div', { className: 'stack-sm' },
          h('h3', null, inlineProse(ch.manualTrace.title)),
          proseParagraph(ch.manualTrace.runtimeNote),
          proseList(ch.manualTrace.steps.map((step) =>
            `${step.step}. ${step.label}: ${step.detail}${step.stateSnapshot ? ` ${step.stateSnapshot}` : ''}`
          ))
        ) : null,
        sharedDebug ? h('div', { className: 'sheet-flat stack-sm' },
          h('h3', null, inlineProse(sharedDebug.title)),
          createCodeBlock({ code: sharedDebug.brokenCode, language: sharedDebug.language ?? 'js', label: 'Broken', role: 'failure' }),
          proseParagraph(`Symptom: ${sharedDebug.symptom}`),
          proseParagraph(`Root cause: ${sharedDebug.rootCause}`),
          disclosure('Reveal the fix and prevention',
            createCodeBlock({ code: sharedDebug.fixCode, language: sharedDebug.language ?? 'js', label: 'Fixed', role: 'fix' }),
            proseParagraph(`Prevention: ${sharedDebug.prevention}`)
          )
        ) : null
      )
    ),
    exampleArchive
  ];
  const examplesSection = section('sec-examples', 'A shared investigation', 'Return to one example and one failure', ...exampleChildren);

  const practiceSection = section('sec-practice', 'Practice as you read', 'Predict, explain, then check',
    h('p', { className: 'manifesto-desc' }, 'Each part has its own reasoning prompts. Use the full bank when you want to revisit a topic.'),
    h('div', { className: 'row-wrap' }, practiceCount, h('a', { href: `/practice?chapter=${ch.id}`, className: 'btn btn-sm' }, 'Open reasoning practice →')),
    h('details', { className: 'lesson-details chapter-practice-bank' },
      h('summary', null, 'Open the inline chapter practice bank'),
      practiceCardsHost
    )
  );

  const sourcesList = h('ul', null, ...sourceObjects.map((source) => source ? h('li', null,
    source.url
      ? h('a', { href: source.url, target: '_blank', rel: 'noopener noreferrer' }, inlineProse(`${source.authors} — ${source.title}`))
      : h('a', { href: `/sources#${encodeURIComponent(source.id)}` }, inlineProse(`${source.authors} — ${source.title}`)),
    ` [${source.id}]`
  ) : null));
  const notesSection = section('sec-notes', 'Apply, reflect, and cite', 'Make the chapter your own',
    h('div', { className: 'sheet stack-sm' },
      h('span', { className: 'badge badge-browser' }, 'Build locally in your own editor'),
      h('h3', null, inlineProse(ch.miniProject.title)),
      proseParagraph(ch.miniProject.brief),
      proseList(ch.miniProject.checklist)
    ),
    h('div', { className: 'stack-sm' }, h('h4', null, 'Sources & further reading'), sourcesList)
  );

  const previousLink = prevCh
    ? h('a', { href: `/chapters/${prevCh.slug}`, className: 'prev-next-card' },
        h('span', { className: 'manifesto-desc' }, '← Previous'), h('strong', null, `${prevCh.id}: ${prevCh.shortTitle}`))
    : h('a', { href: '/roadmap', className: 'prev-next-card' },
        h('span', { className: 'manifesto-desc' }, '← Back'), h('strong', null, '18-Chapter Roadmap'));
  const nextLink = nextCh
    ? h('a', { href: `/chapters/${nextCh.slug}`, className: 'prev-next-card prev-next-right' },
        h('span', { className: 'manifesto-desc' }, 'Next →'), h('strong', null, `${nextCh.id}: ${nextCh.shortTitle}`))
    : h('a', { href: '/projects', className: 'prev-next-card prev-next-right' },
        h('span', { className: 'manifesto-desc' }, 'Finish →'), h('strong', null, 'Project Library'));

  const articleChildren: DomChild[] = [
    storyboard ? h('details', { className: 'lesson-details chapter-prologue' },
      h('summary', null, 'Open the illustrated prologue'), createComicStrip(storyboard)) : null,
    problemSection,
    theorySection,
    ch.curiosity ? renderCuriosityJourney(ch.curiosity, 'chapter') : null,
    visualSection,
    examplesSection,
    practiceSection,
    notesSection,
    renderChapterSynthesis({ chapter: ch, nextChapter: nextCh }),
    h('nav', { className: 'prev-next-grid', 'aria-label': 'Adjacent chapters' }, previousLink, nextLink)
  ];

  const aside = h('aside', { className: 'reading-aside' },
    h('details', { className: 'outline-panel', open: typeof window !== 'undefined' && window.innerWidth > 1080 },
      h('summary', null, 'In this chapter'),
      h('nav', { className: 'outline-nav', 'aria-label': 'Chapter sections' }, ...outlineItems.map((item) =>
        h('a', { href: item.href, className: 'outline-link' }, item.label)
      ))
    ),
    h('div', { className: 'sheet-flat stack-sm' },
      h('span', { className: 'outline-title' }, 'When should you revisit this?'),
      confidenceHost,
      noteStatus,
      h('label', { for: `note-${ch.id}` }, h('strong', null, 'Your private chapter notes')),
      noteArea
    )
  );

  pageRoot.append(
    readProgress,
    h('section', { className: 'page-hero' },
      h('div', { className: 'page-hero-inner' },
        h('div', { className: 'row-between' },
          renderBreadcrumbs([
            { label: 'Home', href: '/' },
            { label: 'Learn', href: '/roadmap' },
            { label: `${ch.id}: ${ch.shortTitle}` },
          ]),
          h('div', { className: 'row-wrap' }, focusBtn, bookmarkBtn, bookmarkStatus)
        ),
        h('div', { className: 'row-wrap' },
          h('span', { className: 'badge badge-core' }, ch.id),
          h('span', { className: 'badge badge-spec' }, 'Chapter index'),
          ...ch.layers.map((layer) => h('span', { className: 'badge' }, layer)),
          h('span', { className: 'badge' }, ch.tierLabel)
        ),
        storyboard ? h('div', { className: 'chapter-cast-banner' },
          renderCastAvatar(storyboard.leadCast, 'aha', 56),
          h('div', { className: 'stack-xs' },
            h('span', { className: 'eyebrow' }, `Hosted by ${CAST_BY_ID[storyboard.leadCast].name} · ${CAST_BY_ID[storyboard.leadCast].role}`),
            h('h1', null, inlineProse(ch.title))
          )
        ) : h('h1', null, inlineProse(ch.title)),
        ch.prerequisites.length > 0
          ? h('div', { className: 'row-wrap' }, h('span', { className: 'manifesto-desc' }, 'Before this chapter:'),
              ...ch.prerequisites.map((pre) => h('a', { href: `/chapters/${pre.toLowerCase()}`, className: 'badge badge-browser' }, pre)))
          : h('span', { className: 'manifesto-desc' }, 'An entry point into the curriculum.'),
        h('div', { className: 'sheet-flat stack-sm' },
          h('span', { className: 'outline-title' }, 'What this chapter will help you notice'),
          proseList(ch.learningOutcomes)
        )
      )
    ),
    renderChapterConceptMap(ch, preloadedLessons),
    h('div', { className: 'reading-shell' }, aside, h('article', { className: 'reading-article stack-lg' }, ...articleChildren))
  );

  const studyTimer = window.setInterval(() => {
    if (!pageRoot.isConnected) {
      window.clearInterval(studyTimer);
      return;
    }
    if (!document.hidden) progressStore.addStudySeconds(15);
  }, 15_000);

  return pageRoot;
}
