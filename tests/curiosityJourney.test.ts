// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { renderCuriosityJourney } from '../src/components/curiosityJourney';
import { renderConceptDiagram } from '../src/components/conceptDiagram';
import { TRACE_CREW } from '../src/data/characters';
import { CHAPTERS } from '../src/data/chapters';
import { CURIOSITY_DIAGRAMS } from '../src/data/diagrams-extra-curiosity';
import { CURIOSITY_CH02_DIAGRAMS } from '../src/data/diagrams-extra-curiosity-ch02';
import { CURIOSITY_CH03_DIAGRAMS } from '../src/data/diagrams-extra-curiosity-ch03';
import { CURIOSITY_REMAINING_DIAGRAMS } from '../src/data/diagrams-extra-curiosity-remaining';
import { EXTRA_DIAGRAMS_BY_ID } from '../src/data/diagrams-extra';
import { getLabSimById, LAB_SIMULATIONS } from '../src/data/lab-sims';
import { CH01_CURIOSITY } from '../src/data/curiosity/ch01';
import { CH02_CURIOSITY } from '../src/data/curiosity/ch02';
import { CH03_CURIOSITY } from '../src/data/curiosity/ch03';
import { CH04_CURIOSITY } from '../src/data/curiosity/ch04';
import { getQuestionsByChapter } from '../src/data/questions';
import { loadLessonsForChapter } from '../src/data/textbook';
import { renderChapterReaderPage } from '../src/pages/chapterReader';
import { renderLessonPage } from '../src/pages/lessonPage';
import { plainProse } from '../src/utils/prose';

describe('Exploratory curiosity journeys', () => {
  it('integrates a distinct, fully referenced story and investigation into every CH01 lesson', async () => {
    const lessons = await loadLessonsForChapter('CH01');
    const chapter = CHAPTERS.find((item) => item.id === 'CH01')!;
    const questions = getQuestionsByChapter('CH01');
    const castIds = new Set(TRACE_CREW.map((member) => member.id));

    expect(lessons).toHaveLength(7);
    expect(new Set(lessons.map((lesson) => lesson.curiosity?.title)).size).toBe(7);

    for (const lesson of lessons) {
      const journey = lesson.curiosity;
      expect(journey).toBeDefined();
      expect(journey!.scenes.length).toBeGreaterThanOrEqual(4);
      expect(journey!.comparison).toBeDefined();
      expect(journey!.exploration.steps.length).toBeGreaterThanOrEqual(3);

      for (const scene of journey!.scenes) {
        expect(scene.narrative.length).toBeGreaterThan(40);
        expect(scene.observation.length).toBeGreaterThan(20);
        expect(scene.failure?.length).toBeGreaterThan(20);
        if (scene.speaker) expect(castIds.has(scene.speaker)).toBe(true);
        if (scene.diagramId) expect(EXTRA_DIAGRAMS_BY_ID[scene.diagramId]).toBeDefined();
      }
      for (const diagramId of journey!.diagramIds ?? []) {
        expect(EXTRA_DIAGRAMS_BY_ID[diagramId]).toBeDefined();
      }

      const view = renderLessonPage(lesson, lessons, questions, lesson.id);
      expect(view.querySelector('#lesson-curiosity')).not.toBeNull();
      expect(view.querySelector('.lesson-journey-nav a[href="#lesson-curiosity"]')).not.toBeNull();
    }

    const chapterView = renderChapterReaderPage(chapter.slug, questions, lessons);
    expect(chapterView.querySelector('#sec-curiosity')).not.toBeNull();
  });

  it('plays scenes through previous, next, and direct navigation controls', () => {
    const journey = CH01_CURIOSITY['LES-01-01']!;
    const view = renderCuriosityJourney(journey);
    const previous = view.querySelector<HTMLButtonElement>('.curiosity-controls button:first-child')!;
    const next = view.querySelector<HTMLButtonElement>('.curiosity-controls button:last-child')!;
    const sceneButtons = view.querySelectorAll<HTMLButtonElement>('.curiosity-scene-button');

    expect(view.querySelector('.curiosity-scene-heading h3')?.textContent).toBe(journey.scenes[0]!.title);
    expect(previous.disabled).toBe(true);
    expect(next.disabled).toBe(false);
    expect(sceneButtons).toHaveLength(journey.scenes.length);

    next.click();
    expect(view.querySelector('.curiosity-scene-heading h3')?.textContent).toBe(journey.scenes[1]!.title);
    expect(view.querySelector('.curiosity-controls span')?.textContent).toBe(`2 / ${journey.scenes.length}`);
    expect(previous.disabled).toBe(false);

    previous.click();
    expect(view.querySelector('.curiosity-scene-heading h3')?.textContent).toBe(journey.scenes[0]!.title);

    sceneButtons[sceneButtons.length - 1]!.click();
    expect(view.querySelector('.curiosity-scene-heading h3')?.textContent).toBe(journey.scenes.at(-1)!.title);
    expect(next.disabled).toBe(true);
    expect(sceneButtons[sceneButtons.length - 1]!.getAttribute('aria-pressed')).toBe('true');
  });

  it('integrates every CH02 lesson with a referenced story and investigation', async () => {
    const lessons = await loadLessonsForChapter('CH02');
    const chapter = CHAPTERS.find((item) => item.id === 'CH02')!;
    const questions = getQuestionsByChapter('CH02');
    const castIds = new Set(TRACE_CREW.map((member) => member.id));

    expect(lessons).toHaveLength(8);
    expect(new Set(lessons.map((lesson) => lesson.curiosity?.title)).size).toBe(8);
    expect(Object.keys(CH02_CURIOSITY)).toHaveLength(8);

    for (const lesson of lessons) {
      const journey = lesson.curiosity;
      expect(journey).toBeDefined();
      expect(journey!.scenes.length).toBeGreaterThanOrEqual(3);
      expect(journey!.comparison).toBeDefined();
      expect(journey!.exploration.steps.length).toBeGreaterThanOrEqual(3);
      for (const scene of journey!.scenes) {
        expect(scene.narrative.length).toBeGreaterThan(40);
        expect(scene.observation.length).toBeGreaterThan(20);
        expect(scene.failure?.length).toBeGreaterThan(20);
        if (scene.speaker) expect(castIds.has(scene.speaker)).toBe(true);
        if (scene.diagramId) expect(EXTRA_DIAGRAMS_BY_ID[scene.diagramId]).toBeDefined();
      }
      for (const diagramId of journey!.diagramIds ?? []) {
        expect(EXTRA_DIAGRAMS_BY_ID[diagramId]).toBeDefined();
      }
      const view = renderLessonPage(lesson, lessons, questions, lesson.id);
      expect(view.querySelector('#lesson-curiosity')).not.toBeNull();
      expect(view.querySelector('.lesson-journey-nav a[href="#lesson-curiosity"]')).not.toBeNull();
    }

    const chapterView = renderChapterReaderPage(chapter.slug, questions, lessons);
    expect(chapterView.querySelector('#sec-curiosity')).not.toBeNull();
  });

  it('provides a chapter arc and an authored journey for every curriculum lesson', async () => {
    let lessonCount = 0;
    for (const chapter of CHAPTERS) {
      expect(chapter.curiosity).toBeDefined();
      const minimumArcScenes = chapter.id === 'CH01' || chapter.id === 'CH02' ? 5 : 3;
      expect(chapter.curiosity!.scenes.length).toBeGreaterThanOrEqual(minimumArcScenes);
      if (chapter.id !== 'CH01' && chapter.id !== 'CH02') {
        expect(chapter.curiosity!.presentation).toBeDefined();
      }
      const lessons = await loadLessonsForChapter(chapter.id);
      const minimumScenes = chapter.id === 'CH01' || chapter.id === 'CH02' ? 4 : 3;
      for (const lesson of lessons) {
        expect(lesson.curiosity).toBeDefined();
        expect(lesson.curiosity!.scenes.length).toBeGreaterThanOrEqual(minimumScenes);
        expect(lesson.curiosity!.exploration.steps.length).toBeGreaterThanOrEqual(3);
        if (chapter.id !== 'CH01' && chapter.id !== 'CH02') {
          expect(lesson.curiosity!.presentation).toBeDefined();
        }
        lessonCount += 1;
      }
    }
    expect(lessonCount).toBe(94);
  });

  it('keeps CH03–CH18 individual, referenced, and renderable', async () => {
    const presentations = new Set<string>();
    for (const chapter of CHAPTERS.filter((item) => !['CH01', 'CH02'].includes(item.id))) {
      const lessons = await loadLessonsForChapter(chapter.id);
      expect(new Set(lessons.map((lesson) => lesson.curiosity?.title)).size).toBe(lessons.length);
      for (const lesson of lessons) {
        const journey = lesson.curiosity!;
        presentations.add(journey.presentation!);
        expect(journey.scenes.length).toBeGreaterThanOrEqual(3);
        expect(journey.comparison).toBeDefined();
        expect(journey.exploration.steps.length).toBeGreaterThanOrEqual(3);
        expect(
          (journey.diagramIds?.length ?? 0) + journey.scenes.filter((scene) => scene.diagramId).length
        ).toBeGreaterThan(0);
        for (const scene of journey.scenes) {
          expect(scene.narrative.length).toBeGreaterThan(30);
          expect(scene.observation.length).toBeGreaterThan(20);
          if (scene.diagramId) expect(EXTRA_DIAGRAMS_BY_ID[scene.diagramId]).toBeDefined();
        }
        for (const diagramId of journey.diagramIds ?? []) {
          expect(EXTRA_DIAGRAMS_BY_ID[diagramId]).toBeDefined();
        }
        if (journey.labId) expect(getLabSimById(journey.labId)).toBeDefined();
        const view = renderCuriosityJourney(journey);
        expect(view.id).toBe('lesson-curiosity');
        expect(view.getAttribute('data-presentation')).toBe(journey.presentation);
        const svgTextIds = Array.from(view.querySelectorAll('svg title[id], svg desc[id]')).map((node) => node.id);
        expect(new Set(svgTextIds).size).toBe(svgTextIds.length);
      }
    }
    expect(presentations.size).toBeGreaterThanOrEqual(5);
  });

  it('renders each subject-specific presentation without forcing the scene player', () => {
    const comic = renderCuriosityJourney(CH03_CURIOSITY['LES-03-01']!);
    expect(comic.querySelector('.curiosity-comic-grid')).not.toBeNull();
    expect(comic.querySelectorAll('.curiosity-comic-panel')).toHaveLength(3);
    expect(comic.querySelector('.curiosity-controls')).toBeNull();

    const timeline = renderCuriosityJourney(CH03_CURIOSITY['LES-03-02']!);
    expect(timeline.querySelector('.curiosity-timeline-list')).not.toBeNull();
    expect(timeline.querySelectorAll('.curiosity-timeline-item')).toHaveLength(4);

    const gallery = renderCuriosityJourney(CH03_CURIOSITY['LES-03-03']!);
    expect(gallery.querySelector('.curiosity-gallery')).not.toBeNull();
    expect(gallery.querySelectorAll('.concept-diagram-card').length).toBeGreaterThan(0);

    const investigation = renderCuriosityJourney(CH03_CURIOSITY['LES-03-05']!);
    expect(investigation.querySelector('.curiosity-evidence-list')).not.toBeNull();
    expect(investigation.querySelector('.curiosity-investigation-steps')).not.toBeNull();
    expect(investigation.querySelector('.curiosity-controls')).toBeNull();
    expect(investigation.querySelector('.curiosity-lab .lab-player')).not.toBeNull();

    const comparison = renderCuriosityJourney(CH04_CURIOSITY['LES-04-03']!);
    expect(comparison.querySelector('.curiosity-decision-grid')).not.toBeNull();
    expect(comparison.querySelector('.curiosity-controls')).toBeNull();
    expect(comparison.querySelector('.curiosity-comparison')).not.toBeNull();
  });

  it('preserves authored scene and exploration content in every investigation format', () => {
    const base = CH03_CURIOSITY['LES-03-01']!;
    const scene = {
      ...base.scenes[0]!,
      speech: 'Authored speech with `code`',
      caption: 'Authored caption with **emphasis**',
      failure: 'Authored failure path',
    };
    const exploration = {
      prompt: 'Authored exploration prompt',
      steps: ['Authored investigation step'],
    };

    for (const presentation of ['scenes', 'comic', 'timeline', 'gallery', 'comparison', 'investigation'] as const) {
      const journey = {
        ...base,
        presentation,
        labId: LAB_SIMULATIONS[0]!.id,
        labIds: undefined,
        scenes: [scene],
        exploration,
      };
      const view = renderCuriosityJourney(journey);
      for (const text of [
        scene.label,
        scene.title,
        scene.narrative,
        scene.observation,
        scene.failure,
        scene.speech,
        scene.caption,
        exploration.prompt,
        ...exploration.steps,
      ]) {
        expect(view.textContent, `${presentation}: ${text}`).toContain(plainProse(text));
      }
    }
  });

  it('renders every new diagram with valid graph references and accessible SVG summaries', () => {
    const diagrams = [...CURIOSITY_DIAGRAMS, ...CURIOSITY_CH02_DIAGRAMS, ...CURIOSITY_CH03_DIAGRAMS, ...CURIOSITY_REMAINING_DIAGRAMS];
    expect(diagrams.length).toBeGreaterThanOrEqual(27);
    expect(new Set(diagrams.map((diagram) => diagram.id)).size).toBe(diagrams.length);

    for (const diagram of diagrams) {
      const nodeIds = new Set(diagram.nodes.map((node) => node.id));
      expect(nodeIds.size).toBe(diagram.nodes.length);
      expect(diagram.mermaidSource.length).toBeGreaterThan(10);
      expect(diagram.textFallback.length).toBeGreaterThan(20);
      for (const edge of diagram.edges ?? []) {
        expect(nodeIds.has(edge.from)).toBe(true);
        expect(nodeIds.has(edge.to)).toBe(true);
      }

      const figure = renderConceptDiagram(diagram);
      expect(figure.getAttribute('data-diagram-id')).toBe(diagram.id);
      expect(figure.querySelector('svg[role="img"] title')?.textContent).toBe(diagram.title);
      expect(figure.querySelector('svg[role="img"] desc')?.textContent).toBe(diagram.textFallback);
    }
  });
});
