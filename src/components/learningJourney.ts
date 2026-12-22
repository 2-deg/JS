import type { ChapterContent, ConceptLesson } from '../types/schema';
import { h } from '../utils/dom';
import { inlineProse } from '../utils/prose';
import { renderLessonCard } from './lessonRenderer';

export interface JourneyLink {
  href: string;
  label: string;
}

export interface LessonConnectionOptions {
  lesson: ConceptLesson;
  nextLesson?: ConceptLesson | null;
  nextChapter?: ChapterContent | null;
  relatedProjects?: Array<{ id: string; title: string }>;
  relatedStudios?: Array<{ id: string; slug: string; title: string }>;
}

/**
 * A compact, accessible map built from existing chapter concepts and lessons.
 * It adds navigation only; it does not duplicate or reinterpret lesson content.
 */
export function renderChapterConceptMap(chapter: ChapterContent, lessons: ConceptLesson[]): HTMLElement {
  return h(
    'nav',
    { id: 'sec-map', className: 'container chapter-concept-map', 'aria-label': `${chapter.id} chapter index` },
    h(
      'div',
      { className: 'chapter-map-heading' },
      h('span', { className: 'eyebrow' }, 'Chapter index'),
      h('p', { className: 'manifesto-desc' }, 'Choose a part to develop the central idea. Each part opens a new question rather than repeating the chapter summary.')
    ),
    lessons.length > 0
      ? h('div', { className: 'chapter-index-grid' }, ...lessons.map((lesson, index) => renderLessonCard(lesson, index + 1)))
      : h('p', { className: 'manifesto-desc' }, 'Lesson parts are being prepared. The chapter investigation below is still available.'),
    chapter.theoryPoints.length > 0
      ? h('div', { className: 'chapter-map-thread' },
          h('span', { className: 'chapter-map-label' }, 'The chapter thread'),
          h('a', { href: '#sec-theory', className: 'chapter-map-link' }, 'Read the shared mental model and its limits')
        )
      : null
  );
}

/** Jump links for the existing lesson sections, including practice only when it is rendered. */
export function renderLessonJourneyNav(
  lesson: ConceptLesson,
  hasPractice: boolean,
  renderedSections?: Array<{ id: string; label: string }>
): HTMLElement {
  const items: JourneyLink[] = renderedSections?.length
    ? renderedSections.map((section) => ({ href: `#${section.id}`, label: section.label }))
    : [
        { href: '#lesson-problem', label: 'Begin' },
        { href: '#lesson-core', label: 'Understand' },
        ...(lesson.curiosity ? [{ href: '#lesson-curiosity', label: 'Investigate' }] : []),
        ...(lesson.analogy ? [{ href: '#lesson-analogy', label: 'Picture it' }] : []),
        ...(lesson.internals || lesson.diagramId ? [{ href: '#lesson-internals', label: 'Explain' }] : []),
        ...(lesson.examples.length > 1 || lesson.manualTrace ? [{ href: '#lesson-code', label: 'Trace' }] : []),
        ...(lesson.formalDefinition || lesson.historicalMotivation ? [{ href: '#lesson-deep', label: 'Go deeper' }] : []),
        ...(lesson.revisionSummary.length > 0 || lesson.sources.length > 0 ? [{ href: '#lesson-summary', label: 'Reflect' }] : []),
      ];
  if (hasPractice) items.push({ href: '#lesson-practice', label: 'Reason it through' });
  if (items.at(-1)?.href !== '#lesson-connections') {
    items.push({ href: '#lesson-connections', label: 'Continue' });
  }

  return h(
    'nav',
    { className: 'lesson-journey-nav', 'aria-label': 'Lesson reading path' },
    ...items.map((item) => h('a', { href: item.href, className: 'lesson-journey-link' }, item.label))
  );
}

/**
 * Connects a lesson to existing prerequisites, guided projects, explicit studio
 * links, practice, and the next lesson/chapter's existing curiosity prompt.
 */
export function renderLessonConnections({
  lesson,
  nextLesson = null,
  nextChapter = null,
  relatedProjects = [],
  relatedStudios = [],
}: LessonConnectionOptions): HTMLElement {
  const next: { href: string; label: string; question: string } | null = nextLesson
    ? {
        href: `/lessons/${nextLesson.id.toLowerCase()}`,
        label: `${nextLesson.id} · ${nextLesson.title}`,
        question: nextLesson.openingProblem.question,
      }
    : nextChapter
      ? {
          href: `/chapters/${nextChapter.slug}`,
          label: `${nextChapter.id} · ${nextChapter.shortTitle}`,
          question: nextChapter.openingProblem.predictionPrompt,
        }
      : null;

  const links: JourneyLink[] = [
    ...lesson.prerequisites.map((id) => ({
      href: `/lessons/${id.toLowerCase()}`,
      label: `Revisit ${id}`,
    })),
    ...relatedProjects.map((project) => ({
      href: `/projects#${project.id}`,
      label: `${project.id} · ${project.title}`,
    })),
    ...relatedStudios.map((studio) => ({
      href: `/studios/${studio.slug}`,
      label: `${studio.id} · ${studio.title}`,
    })),
    { href: `/practice?chapter=${lesson.chapterId}`, label: 'Practise and investigate' },
  ];

  return h(
    'section',
    { className: 'chapter-section lesson-connections', id: 'lesson-connections' },
    h('span', { className: 'section-index' }, 'Connect & continue'),
    h('h2', null, 'Carry the question forward'),
    next
      ? h(
          'div',
          { className: 'next-question' },
          h('p', null, inlineProse(next.question)),
          h('a', { href: next.href, className: 'btn btn-sm' }, inlineProse(`Continue to ${next.label}`))
        )
      : null,
    links.length > 0
      ? h(
          'nav',
          { className: 'connection-links', 'aria-label': 'Related lessons and applications' },
          ...links.map((link) => h('a', { href: link.href, className: 'connection-link' }, inlineProse(link.label)))
        )
      : null
  );
}

export interface ChapterSynthesisOptions {
  chapter: ChapterContent;
  nextChapter?: ChapterContent | null;
}

/** Concludes a chapter with its existing revision model and a real next investigation. */
export function renderChapterSynthesis({
  chapter,
  nextChapter = null,
}: ChapterSynthesisOptions): HTMLElement {
  const prompt = nextChapter
    ? nextChapter.openingProblem.predictionPrompt
    : chapter.openingProblem.predictionPrompt;
  const promptHref = nextChapter ? `/chapters/${nextChapter.slug}` : '#sec-problem';
  const promptLabel = nextChapter ? `Continue to ${nextChapter.id}` : 'Revisit the opening question';

  return h(
    'section',
    { className: 'chapter-section chapter-synthesis', id: 'sec-synthesis' },
    h('span', { className: 'section-index' }, 'Chapter synthesis'),
    h('h2', null, 'Carry the chapter forward'),
    chapter.revisionNotes.length > 0
      ? h(
          'div',
          { className: 'callout callout-teal' },
          h('span', { className: 'callout-title' }, 'Mental models to carry forward'),
          h('ul', null, ...chapter.revisionNotes.map((note) => h('li', null, inlineProse(note))))
        )
      : null,
    h(
      'div',
      { className: 'synthesis-grid' },
      h(
        'div',
        { className: 'sheet-flat stack-sm' },
        h('h3', null, 'Connections'),
        h(
          'nav',
          { className: 'connection-links', 'aria-label': 'Chapter connections' },
          ...chapter.prerequisites.map((id) =>
            h('a', { href: `/chapters/${id.toLowerCase()}`, className: 'connection-link' }, `Revisit ${id}`)
          ),
          h('a', { href: '#sec-map', className: 'connection-link' }, 'Review chapter map'),
          h('a', { href: '/projects', className: 'connection-link' }, 'Apply in the project library')
        )
      ),
      h(
        'div',
        { className: 'next-question' },
        h('span', { className: 'callout-title' }, nextChapter ? 'Next chapter question' : 'Opening question to revisit'),
        h('p', null, inlineProse(prompt)),
        h('a', { href: promptHref, className: 'btn btn-sm' }, promptLabel)
      )
    )
  );
}
