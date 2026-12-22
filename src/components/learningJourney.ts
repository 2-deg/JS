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
    { className: 'container chapter-concept-map', 'aria-label': `${chapter.id} concept map` },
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
