import { renderConceptLessonBody } from '../components/lessonRenderer';
import { createQuestionCard } from '../components/questionCard';
import { CHAPTERS } from '../data/chapters';
import { estimateLessonWords } from '../data/textbook';
import type { ConceptLesson, QuestionItem } from '../types/schema';
import { h } from '../utils/dom';

export function renderLessonPage(
  lesson: ConceptLesson | null,
  siblings: ConceptLesson[],
  linkedQuestions: QuestionItem[],
  requestedId: string
): HTMLElement {
  if (!lesson) {
    return h(
      'div',
      { className: 'container section page-enter' },
      h(
        'div',
        { className: 'empty-state' },
        h('span', { className: 'eyebrow' }, 'Lesson not found'),
        h('h1', null, `No textbook lesson for "${requestedId}"`),
        h('p', null, 'Return to the chapter roadmap to browse all published TRACE 2.0 lessons.'),
        h('a', { href: '/roadmap', className: 'btn btn-primary' }, 'Open Roadmap')
      )
    );
  }

  const chapter = CHAPTERS.find((c) => c.id === lesson.chapterId);
  const idx = siblings.findIndex((s) => s.id === lesson.id);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;
  const wordCount = estimateLessonWords(lesson);
  const practiceMin = linkedQuestions.reduce((a, q) => a + q.estMinutes, 0);

  return h(
    'div',
    { className: 'page-enter' },
    h(
      'section',
      { className: 'page-hero' },
      h(
        'div',
        { className: 'page-hero-inner' },
        h(
          'div',
          { className: 'row-wrap' },
          chapter ? h('a', { href: `/chapters/${chapter.slug}`, className: 'nav-link' }, `← ${chapter.id}: ${chapter.shortTitle}`) : h('a', { href: '/roadmap', className: 'nav-link' }, '← Roadmap'),
          h('span', { className: 'badge badge-core' }, lesson.id),
          h('span', { className: 'badge' }, lesson.tier),
          ...lesson.standardsTags.map((t) => h('span', { className: 'badge badge-spec' }, t))
        ),
        h('h1', null, lesson.title),
        h(
          'div',
          { className: 'row-wrap' },
          h('span', { className: 'badge' }, `~${lesson.readingMinutes} min read (${wordCount}w)`),
          linkedQuestions.length > 0 ? h('span', { className: 'badge' }, `~${practiceMin} min practice (${linkedQuestions.length} Qs)`) : null,
          lesson.prerequisites.length > 0
            ? h(
                'span',
                { className: 'mono-meta' },
                'Prereqs: ',
                ...lesson.prerequisites.map((pid, i) =>
                  h('span', null, i > 0 ? ', ' : '', h('a', { href: `/lessons/${pid.toLowerCase()}` }, pid))
                )
              )
            : h('span', { className: 'mono-meta' }, 'No prior JS required')
        )
      )
    ),
    h(
      'div',
      { className: 'container section stack-lg' },
      renderConceptLessonBody(lesson),
      linkedQuestions.length > 0
        ? h(
            'section',
            { className: 'chapter-section', id: 'lesson-practice' },
            h('span', { className: 'section-index' }, 'Connected Retrieval Practice'),
            h('div', { className: 'row-between' }, h('h2', null, `Practice for ${lesson.id}`), h('a', { href: `/practice?chapter=${lesson.chapterId}`, className: 'btn btn-sm' }, 'Full chapter bank')),
            h('div', { className: 'stack-md' }, ...linkedQuestions.map((q) => createQuestionCard(q)))
          )
        : null,
      h(
        'nav',
        { className: 'prev-next-grid', 'aria-label': 'Adjacent lessons' },
        prev
          ? h('a', { href: `/lessons/${prev.id.toLowerCase()}`, className: 'prev-next-card' }, h('span', { className: 'eyebrow' }, `← Previous (${prev.id})`), h('strong', null, prev.title))
          : h('div'),
        next
          ? h('a', { href: `/lessons/${next.id.toLowerCase()}`, className: 'prev-next-card prev-next-right' }, h('span', { className: 'eyebrow' }, `Next (${next.id}) →`), h('strong', null, next.title))
          : chapter
            ? h('a', { href: `/chapters/${chapter.slug}`, className: 'prev-next-card prev-next-right' }, h('span', { className: 'eyebrow' }, 'Back to Chapter →'), h('strong', null, chapter.title))
            : h('div')
      )
    )
  );
}
