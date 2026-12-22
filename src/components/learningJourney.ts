import type { ChapterContent, ConceptLesson } from '../types/schema';
import { h } from '../utils/dom';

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
  const lessonLinks = lessons.map((lesson) =>
    h(
      'a',
      { href: `/lessons/${lesson.id.toLowerCase()}`, className: 'chapter-map-link' },
      h('span', { className: 'chapter-map-id' }, lesson.id),
      h('span', null, lesson.title)
    )
  );
  const conceptLinks = chapter.theoryPoints.map((point) =>
    h('a', { href: '#sec-theory', className: 'chapter-map-link chapter-map-concept' }, point.term)
  );

  return h(
    'nav',
    { id: 'sec-map', className: 'container chapter-concept-map', 'aria-label': `${chapter.id} concept map` },
    h(
      'div',
      { className: 'chapter-map-heading' },
      h('span', { className: 'eyebrow' }, 'Chapter map'),
      h('p', { className: 'manifesto-desc' }, 'Follow the lesson sequence or jump to a core concept.')
    ),
    h(
      'div',
      { className: 'chapter-map-groups' },
      lessonLinks.length > 0
        ? h(
            'div',
            { className: 'chapter-map-group' },
            h('span', { className: 'chapter-map-label' }, 'Lesson sequence'),
            h('div', { className: 'chapter-map-links' }, ...lessonLinks)
          )
        : null,
      conceptLinks.length > 0
        ? h(
            'div',
            { className: 'chapter-map-group' },
            h('span', { className: 'chapter-map-label' }, 'Core concepts'),
            h('div', { className: 'chapter-map-links' }, ...conceptLinks)
          )
        : null
    )
  );
}

/** Jump links for the existing lesson sections, including practice only when it is rendered. */
export function renderLessonJourneyNav(lesson: ConceptLesson, hasPractice: boolean): HTMLElement {
  const items: JourneyLink[] = [
    { href: '#lesson-problem', label: 'Ignite' },
    { href: '#lesson-core', label: 'Understand' },
    { href: lesson.analogy ? '#lesson-analogy' : '#lesson-internals', label: 'Mental model' },
    { href: '#lesson-engineering', label: 'Investigate' },
    { href: '#lesson-connections', label: 'Connect' },
  ];
  if (lesson.curiosity) items.splice(1, 0, { href: '#lesson-curiosity', label: 'Explore' });
  if (hasPractice) items.splice(4, 0, { href: '#lesson-practice', label: 'Practise' });

  return h(
    'nav',
    { className: 'lesson-journey-nav', 'aria-label': 'Lesson learning journey' },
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
      href: '/projects',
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
          h('p', null, next.question),
          h('a', { href: next.href, className: 'btn btn-sm' }, `Continue to ${next.label}`)
        )
      : null,
    links.length > 0
      ? h(
          'nav',
          { className: 'connection-links', 'aria-label': 'Related lessons and applications' },
          ...links.map((link) => h('a', { href: link.href, className: 'connection-link' }, link.label))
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
          h('ul', null, ...chapter.revisionNotes.map((note) => h('li', null, note)))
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
        h('p', null, prompt),
        h('a', { href: promptHref, className: 'btn btn-sm' }, promptLabel)
      )
    )
  );
}
