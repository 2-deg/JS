// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { renderChapterConceptMap } from '../src/components/learningJourney';
import { CHAPTERS } from '../src/data/chapters';
import { getQuestionsByChapter } from '../src/data/questions';
import { loadLessonsForChapter } from '../src/data/textbook';
import { renderChapterReaderPage } from '../src/pages/chapterReader';
import { renderLessonPage } from '../src/pages/lessonPage';
import { parseRoute } from '../src/utils/router';
import { inlineProse } from '../src/utils/prose';

function plainProse(text: string): string {
  const host = document.createElement('div');
  host.appendChild(inlineProse(text));
  return host.textContent ?? '';
}

function expectRealRoute(href: string): void {
  const url = new URL(href, 'https://trace.test');
  expect(parseRoute(url.pathname, url.search).name).not.toBe('not-found');
}

describe('Curriculum learning journey infrastructure', () => {
  it('renders concept maps with real concept and lesson destinations', async () => {
    for (const chapter of CHAPTERS) {
      const lessons = await loadLessonsForChapter(chapter.id);
      const map = renderChapterConceptMap(chapter, lessons);
      expect(map.getAttribute('aria-label')).toBe(`${chapter.id} chapter index`);
      expect(new Set([...map.querySelectorAll('a[href^="/lessons/"]')].map((link) => link.getAttribute('href'))).size).toBe(lessons.length);
      for (const link of map.querySelectorAll('a[href^="/lessons/"]')) {
        expectRealRoute(link.getAttribute('href')!);
      }
      if (chapter.theoryPoints.length > 0) {
        expect(map.querySelector('a[href="#sec-theory"]')).not.toBeNull();
      }
    }

    const firstChapter = CHAPTERS[0]!;
    const firstLessons = await loadLessonsForChapter(firstChapter.id);
    const chapterView = renderChapterReaderPage(
      firstChapter.slug,
      getQuestionsByChapter(firstChapter.id),
      firstLessons
    );
    expect(chapterView.querySelector('.chapter-concept-map')).not.toBeNull();
    expect(chapterView.querySelector('a[href="/lessons/les-01-01"]')).not.toBeNull();
    expect(chapterView.querySelector('#sec-theory')).not.toBeNull();
  });

  it('renders synthesis and next-chapter continuity for every chapter', async () => {
    for (let index = 0; index < CHAPTERS.length; index += 1) {
      const chapter = CHAPTERS[index]!;
      const lessons = await loadLessonsForChapter(chapter.id);
      const view = renderChapterReaderPage(chapter.slug, getQuestionsByChapter(chapter.id), lessons);
      const synthesis = view.querySelector('#sec-synthesis');

      expect(synthesis).not.toBeNull();
      if (chapter.revisionNotes.length > 0) {
        expect(synthesis?.textContent).toContain(plainProse(chapter.revisionNotes[0]!));
      }

      const nextChapter = CHAPTERS[index + 1];
      if (nextChapter) {
        expect(synthesis?.querySelector(`a[href="/chapters/${nextChapter.slug}"]`)).not.toBeNull();
        expect(synthesis?.textContent).toContain(plainProse(nextChapter.openingProblem.predictionPrompt));
      } else {
        expect(synthesis?.querySelector('a[href="#sec-problem"]')).not.toBeNull();
      }
    }
  }, 60_000);

  it('renders journey navigation and connections for every existing lesson', async () => {
    let lessonCount = 0;

    for (const chapter of CHAPTERS) {
      const lessons = await loadLessonsForChapter(chapter.id);
      const questions = getQuestionsByChapter(chapter.id);

      for (const lesson of lessons) {
        const linkedQuestions = questions.filter((question) => lesson.linkedQuestionIds.includes(question.id));
        const view = renderLessonPage(lesson, lessons, linkedQuestions, lesson.id);
        const journey = view.querySelector('.lesson-journey-nav');
        const connections = view.querySelector('#lesson-connections');

        expect(journey).not.toBeNull();
        expect(connections).not.toBeNull();
        expect(Boolean(journey?.querySelector('a[href="#lesson-practice"]'))).toBe(linkedQuestions.length > 0);

        const connectionLinks = connections?.querySelectorAll('.connection-links a') ?? [];
        expect(connectionLinks.length).toBeGreaterThan(0);
        for (const link of connectionLinks) {
          const href = link.getAttribute('href');
          expect(href).toBeTruthy();
          expect(href).not.toBe('#');
          expectRealRoute(href!);
        }
        lessonCount += 1;
      }
    }

    expect(lessonCount).toBe(94);
  }, 60_000);
});
