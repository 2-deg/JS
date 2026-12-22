// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { renderConceptLessonBody } from '../src/components/lessonRenderer';
import { CHAPTER_STORYBOARDS } from '../src/data/characters';
import { CHAPTERS } from '../src/data/chapters';
import { CURRICULUM_DEPTH } from '../src/data/curriculum-depth';
import { getQuestionsByChapter } from '../src/data/questions';
import { loadLessonsForChapter } from '../src/data/textbook';
import { renderChapterReaderPage } from '../src/pages/chapterReader';
import { plainProse } from '../src/utils/prose';

function fields(value: unknown, path = '', output: Array<{ path: string; value: string }> = []) {
  if (typeof value === 'string') {
    if (value.trim()) output.push({ path, value });
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => fields(item, `${path}[${index}]`, output));
  } else if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) fields(item, path ? `${path}.${key}` : key, output);
  }
  return output;
}

function normalize(value: string): string {
  const withoutListMarkers = value.replace(/^\s*(?:[-*]|\d+[.)])\s+/gm, '');
  return plainProse(withoutListMarkers).replace(/\s+/g, '');
}

function normalizeRendered(value: string): string {
  return value.replace(/\s+/g, '');
}

function allSceneText(view: HTMLElement): string {
  let text = view.textContent ?? '';
  for (const button of Array.from(view.querySelectorAll<HTMLButtonElement>('.curiosity-scene-button'))) {
    button.click();
    text += view.textContent ?? '';
  }
  return text;
}

describe('Authored curriculum prose preservation', () => {
  it('renders authored prose fields in the composed lesson', async () => {
    const missing: string[] = [];
    for (const chapter of CHAPTERS) {
      for (const lesson of await loadLessonsForChapter(chapter.id)) {
        const view = renderConceptLessonBody(lesson);
        const rendered = normalizeRendered(allSceneText(view));
        const content = {
          openingProblem: lesson.openingProblem,
          whatItIs: lesson.whatItIs,
          formalDefinition: lesson.formalDefinition,
          whyItExists: lesson.whyItExists,
          historicalMotivation: lesson.historicalMotivation,
          internals: lesson.internals,
          syntax: lesson.syntax ? {
            summary: lesson.syntax.summary,
            parametersOrParts: lesson.syntax.parametersOrParts,
            returns: lesson.syntax.returns,
          } : undefined,
          analogy: lesson.analogy,
          doodle: lesson.doodle ? { speech: lesson.doodle.speech, caption: lesson.doodle.caption } : undefined,
          curiosity: lesson.curiosity ? {
            title: lesson.curiosity.title,
            premise: lesson.curiosity.premise,
            scenes: lesson.curiosity.scenes.map((scene) => ({
              label: scene.label, title: scene.title, narrative: scene.narrative,
              observation: scene.observation, failure: scene.failure, speech: scene.speech, caption: scene.caption,
            })),
            comparison: lesson.curiosity.comparison,
            exploration: lesson.curiosity.exploration,
          } : undefined,
          examples: lesson.examples.map((example) => ({
            label: example.label,
            caption: example.caption,
            annotations: example.annotations?.map((annotation) => annotation.note),
          })),
          manualTrace: lesson.manualTrace ? {
            title: lesson.manualTrace.title,
            runtimeNote: lesson.manualTrace.runtimeNote,
            steps: lesson.manualTrace.steps.map((step) => ({ label: step.label, detail: step.detail })),
          } : undefined,
          whenToUse: lesson.whenToUse,
          whenNotToUse: lesson.whenNotToUse,
          alternatives: lesson.alternatives,
          advantages: lesson.advantages,
          disadvantages: lesson.disadvantages,
          commonMistakes: lesson.commonMistakes,
          edgeCases: lesson.edgeCases,
          realWorldUse: lesson.realWorldUse,
          debugging: lesson.debugging,
          crossCutting: lesson.crossCutting,
          revisionSummary: lesson.revisionSummary,
          sources: lesson.sources,
        };
        for (const field of fields(content)) {
          const expected = normalize(field.value);
          if (expected && !rendered.includes(expected)) missing.push(`${lesson.id} ${field.path}: ${JSON.stringify(field.value.slice(0, 180))}`);
        }
      }
    }
    expect(missing).toEqual([]);
  }, 120_000);

  it('renders authored chapter reference and investigation fields', async () => {
    const missing: string[] = [];
    for (const chapter of CHAPTERS) {
      const lessons = await loadLessonsForChapter(chapter.id);
      const view = renderChapterReaderPage(chapter.slug, getQuestionsByChapter(chapter.id), lessons);
      let text = allSceneText(view);
      for (const tab of Array.from(view.querySelectorAll<HTMLButtonElement>('.chapter-depth .tab-btn'))) {
        tab.click();
        text += view.textContent ?? '';
      }
      const rendered = normalizeRendered(text);
      const depth = CURRICULUM_DEPTH[chapter.id];
      const storyboard = CHAPTER_STORYBOARDS[chapter.id];
      const content = {
        title: chapter.title,
        learningOutcomes: chapter.learningOutcomes,
        openingProblem: chapter.openingProblem,
        intuition: chapter.intuition,
        whyItExists: chapter.whyItExists,
        analogy: chapter.analogy,
        theoryPoints: chapter.theoryPoints,
        comparisonTable: chapter.comparisonTable,
        tradeoffs: chapter.tradeoffs,
        misconceptions: chapter.misconceptions,
        examples: chapter.examples.map((example) => ({
          label: example.label,
          caption: example.caption,
          annotations: example.annotations?.map((annotation) => annotation.note),
        })),
        debuggingExamples: chapter.debuggingExamples.map((debugging) => ({
          title: debugging.title,
          symptom: debugging.symptom,
          rootCause: debugging.rootCause,
          prevention: debugging.prevention,
        })),
        manualTrace: chapter.manualTrace ? {
          title: chapter.manualTrace.title,
          runtimeNote: chapter.manualTrace.runtimeNote,
          steps: chapter.manualTrace.steps.map((step) => ({ label: step.label, detail: step.detail })),
        } : undefined,
        miniProject: chapter.miniProject,
        revisionNotes: chapter.revisionNotes,
        sources: chapter.sources,
        curiosity: chapter.curiosity ? {
          title: chapter.curiosity.title,
          premise: chapter.curiosity.premise,
          scenes: chapter.curiosity.scenes.map((scene) => ({
            label: scene.label, title: scene.title, narrative: scene.narrative,
            observation: scene.observation, failure: scene.failure, speech: scene.speech, caption: scene.caption,
          })),
          comparison: chapter.curiosity.comparison,
          exploration: chapter.curiosity.exploration,
        } : undefined,
        depth: depth ? {
          historicalMotivation: depth.historicalMotivation,
          whatHappensInternally: depth.whatHappensInternally,
          beginnerSummary: depth.beginnerSummary,
          intermediateSummary: depth.intermediateSummary,
          advancedSummary: depth.advancedSummary,
          securityNotes: depth.securityNotes,
          performanceNotes: depth.performanceNotes,
          interviewAngle: depth.interviewAngle,
          communityVsSpecNote: depth.communityVsSpecNote,
          subtopics: depth.subtopics,
        } : undefined,
        storyboard: storyboard ? {
          title: storyboard.title,
          panels: storyboard.panels.map((panel) => ({ speech: panel.speech, caption: panel.caption })),
          boundaryNote: storyboard.boundaryNote,
        } : undefined,
      };
      for (const field of fields(content)) {
        const expected = normalize(field.value);
        if (expected && !rendered.includes(expected)) missing.push(`${chapter.id} ${field.path}: ${JSON.stringify(field.value.slice(0, 180))}`);
      }
    }
    expect(missing).toEqual([]);
  }, 120_000);
});
