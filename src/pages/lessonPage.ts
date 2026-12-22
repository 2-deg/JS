import { renderLessonConnections, renderLessonJourneyNav } from '../components/learningJourney';
import { renderConceptLessonBody } from '../components/lessonRenderer';
import { createQuestionCard } from '../components/questionCard';
import { CHAPTERS } from '../data/chapters';
import { PROJECT_GUIDES } from '../data/project-guides';
import { PROJECTS } from '../data/projects';
import { STUDIO_SUMMARIES } from '../data/studios/summaries';
import { estimateLessonWords } from '../data/textbook';
import type { ConceptLesson, QuestionItem } from '../types/schema';
import { h } from '../utils/dom';
import { renderBreadcrumbs } from '../utils/learningNav';
import { inlineProse } from '../utils/prose';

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
        h('p', null, 'Return to the curriculum roadmap to browse all published lessons.'),
        h('a', { href: '/roadmap', className: 'btn btn-primary' }, 'Open Curriculum')
      )
    );
  }

  const chapterIdx = CHAPTERS.findIndex((c) => c.id === lesson.chapterId);
  const chapter = chapterIdx >= 0 ? CHAPTERS[chapterIdx] : undefined;
  const nextChapter = chapterIdx >= 0 && chapterIdx < CHAPTERS.length - 1 ? CHAPTERS[chapterIdx + 1] : undefined;
  const idx = siblings.findIndex((s) => s.id === lesson.id);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;
  const wordCount = estimateLessonWords(lesson);
  const practiceMin = linkedQuestions.reduce((a, q) => a + q.estMinutes, 0);
  const relatedProjects = PROJECTS.filter((project) =>
    PROJECT_GUIDES[project.id]?.relatedLessons.includes(lesson.id)
  ).map((project) => ({ id: project.id, title: project.title }));
  const relatedStudios = (lesson.linkedStudioIds ?? []).flatMap((id) => {
    const studio = STUDIO_SUMMARIES.find((item) => item.id === id);
    return studio ? [{ id: studio.id, slug: studio.slug, title: studio.title }] : [];
  });

  const lessonBody = renderConceptLessonBody(lesson);
  const readingSections = Array.from(
    lessonBody.querySelectorAll<HTMLElement>('[data-reading-section]')
  ).map((section) => ({
    id: section.dataset.readingSection ?? section.id,
    label: section.dataset.readingLabel ?? 'Continue',
  }));

  const pageRoot = h('div', { className: 'page-enter' });
  let focusMode = false;
  const focusBtn = h('button', { type: 'button', className: 'btn btn-sm', 'aria-pressed': 'false' }, 'Focus mode');
  focusBtn.addEventListener('click', () => {
    focusMode = !focusMode;
    focusBtn.setAttribute('aria-pressed', String(focusMode));
    focusBtn.textContent = focusMode ? 'Exit focus' : 'Focus mode';
    pageRoot.classList.toggle('focus-mode', focusMode);
  });

  pageRoot.append(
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
            ...(chapter ? [{ label: `${chapter.id}: ${chapter.shortTitle}`, href: `/chapters/${chapter.slug}` }] : []),
            { label: lesson.id },
          ]),
          focusBtn
        ),
        h(
          'div',
          { className: 'row-wrap' },
          h('span', { className: 'badge badge-core' }, lesson.id),
          h('span', { className: 'badge' }, `Lesson ${idx + 1} of ${siblings.length}`),
          h('span', { className: 'badge' }, lesson.tier),
          ...lesson.standardsTags.map((t) => h('span', { className: 'badge badge-spec' }, t))
        ),
        h('h1', null, inlineProse(lesson.title)),
        h(
          'div',
          { className: 'row-wrap' },
          h('span', { className: 'mono-meta' }, `~${lesson.readingMinutes} min read (${wordCount}w)`),
          linkedQuestions.length > 0
            ? h('span', { className: 'mono-meta' }, `· ~${practiceMin} min practice (${linkedQuestions.length} Qs)`)
            : null,
          lesson.prerequisites.length > 0
            ? h(
                'span',
                { className: 'mono-meta' },
                '· Prereqs: ',
                ...lesson.prerequisites.map((pid, i) =>
                  h('span', null, i > 0 ? ', ' : '', h('a', { href: `/lessons/${pid.toLowerCase()}` }, pid))
                )
              )
            : h('span', { className: 'mono-meta' }, '· No prior JS required')
        )
      )
    ),
    h(
      'div',
      { className: 'container section stack-lg' },
      siblings.length > 1
        ? h(
            'details',
            { className: 'outline-panel' },
            h('summary', null, `${lesson.chapterId} Lessons (${idx + 1}/${siblings.length}) — jump to another lesson`),
            h(
              'nav',
              { className: 'outline-nav', 'aria-label': `${lesson.chapterId} lesson list` },
              ...siblings.map((sib) =>
                h(
                  'a',
                  {
                    href: `/lessons/${sib.id.toLowerCase()}`,
                    className: 'outline-link',
                    'aria-current': sib.id === lesson.id ? 'page' : null,
                  },
                  inlineProse(`${sib.id} — ${sib.title}`)
                )
              )
            )
          )
        : null,
      renderLessonJourneyNav(lesson, linkedQuestions.length > 0, readingSections),
      lessonBody,
      linkedQuestions.length > 0
        ? h(
            'section',
            { className: 'chapter-section', id: 'lesson-practice' },
            h('span', { className: 'section-index' }, 'Connected Retrieval Practice'),
            h(
              'div',
              { className: 'row-between' },
              h('h2', null, `Practice for ${lesson.id}`),
              h('a', { href: `/practice?chapter=${lesson.chapterId}`, className: 'btn btn-sm' }, 'Full chapter bank')
            ),
            h('div', { className: 'stack-md' }, ...linkedQuestions.map((q) => createQuestionCard(q)))
          )
        : null,
      renderLessonConnections({
        lesson,
        nextLesson: next,
        nextChapter,
        relatedProjects,
        relatedStudios,
      }),
      h(
        'nav',
        { className: 'prev-next-grid', 'aria-label': 'Adjacent lessons' },
        prev
          ? h('a', { href: `/lessons/${prev.id.toLowerCase()}`, className: 'prev-next-card' }, h('span', { className: 'eyebrow' }, `← Previous (${prev.id})`), h('strong', null, inlineProse(prev.title)))
          : chapter
            ? h('a', { href: `/chapters/${chapter.slug}`, className: 'prev-next-card' }, h('span', { className: 'eyebrow' }, '← Parent Chapter'), h('strong', null, inlineProse(chapter.title)))
            : h('div'),
        next
          ? h('a', { href: `/lessons/${next.id.toLowerCase()}`, className: 'prev-next-card prev-next-right' }, h('span', { className: 'eyebrow' }, `Next (${next.id}) →`), h('strong', null, inlineProse(next.title)))
          : nextChapter
            ? h('a', { href: `/chapters/${nextChapter.slug}`, className: 'prev-next-card prev-next-right' }, h('span', { className: 'eyebrow' }, `Next Chapter (${nextChapter.id}) →`), h('strong', null, inlineProse(nextChapter.title)))
            : chapter
              ? h('a', { href: `/chapters/${chapter.slug}`, className: 'prev-next-card prev-next-right' }, h('span', { className: 'eyebrow' }, 'Back to Chapter →'), h('strong', null, inlineProse(chapter.title)))
              : h('div')
      )
    )
  );

  return pageRoot;
}
