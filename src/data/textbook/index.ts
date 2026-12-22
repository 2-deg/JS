import type { ConceptLesson, CuriosityJourney } from '../../types/schema';
import { guidedLessonJourney } from '../curiosity/guided';
import { LESSON_EXPERIMENTS } from '../lessonExperiments';
import { EXTRA_QUESTION_LINKS } from './questionLinks';

export interface TextbookChapterMeta {
  chapterId: string;
  lessonCount: number;
  load: () => Promise<ConceptLesson[]>;
}

/**
 * Registry of lazy-loaded TRACE 2.0 chapter textbook packs.
 * Opening a chapter or lesson downloads ONLY that single chapter's prose chunk,
 * keeping initial entry JS lean as the textbook scales past 150,000 words.
 */
type CuriosityPack = Record<string, CuriosityJourney>;

const CURIOSITY_PACKS: Record<string, () => Promise<CuriosityPack>> = {
  CH01: async () => (await import('../curiosity/ch01')).CH01_CURIOSITY,
  CH02: async () => (await import('../curiosity/ch02')).CH02_CURIOSITY,
  CH03: async () => (await import('../curiosity/ch03')).CH03_CURIOSITY,
  CH04: async () => (await import('../curiosity/ch04')).CH04_CURIOSITY,
  CH05: async () => (await import('../curiosity/ch05')).CH05_CURIOSITY,
  CH06: async () => (await import('../curiosity/ch06')).CH06_CURIOSITY,
  CH07: async () => (await import('../curiosity/ch07')).CH07_CURIOSITY,
  CH08: async () => (await import('../curiosity/ch08')).CH08_CURIOSITY,
  CH09: async () => (await import('../curiosity/ch09')).CH09_CURIOSITY,
  CH10: async () => (await import('../curiosity/ch10')).CH10_CURIOSITY,
  CH11: async () => (await import('../curiosity/ch11')).CH11_CURIOSITY,
  CH12: async () => (await import('../curiosity/ch12')).CH12_CURIOSITY,
  CH13: async () => (await import('../curiosity/ch13')).CH13_CURIOSITY,
  CH14: async () => (await import('../curiosity/ch14')).CH14_CURIOSITY,
  CH15: async () => (await import('../curiosity/ch15')).CH15_CURIOSITY,
  CH16: async () => (await import('../curiosity/ch16')).CH16_CURIOSITY,
  CH17: async () => (await import('../curiosity/ch17')).CH17_CURIOSITY,
  CH18: async () => (await import('../curiosity/ch18')).CH18_CURIOSITY,
};

const CHAPTER_PACKS: Record<string, () => Promise<ConceptLesson[]>> = {
  CH01: async () => (await import('./ch01')).CH01_LESSONS,
  CH02: async () => (await import('./ch02')).CH02_LESSONS,
  CH03: async () => [...(await import('./ch03')).CH03_LESSONS, ...(await import('./ch03b')).CH03B_LESSONS],
  CH04: async () => [...(await import('./ch04')).CH04_LESSONS, ...(await import('./ch04b')).CH04B_LESSONS],
  CH05: async () => [...(await import('./ch05')).CH05_LESSONS, ...(await import('./ch05b')).CH05B_LESSONS],
  CH06: async () => [...(await import('./ch06')).CH06_LESSONS, ...(await import('./ch06b')).CH06B_LESSONS],
  CH07: async () => [...(await import('./ch07')).CH07_LESSONS, ...(await import('./ch07b')).CH07B_LESSONS],
  CH08: async () => [...(await import('./ch08')).CH08_LESSONS, ...(await import('./ch08b')).CH08B_LESSONS],
  CH09: async () => [...(await import('./ch09')).CH09_LESSONS, ...(await import('./ch09b')).CH09B_LESSONS],
  CH10: async () => [...(await import('./ch10')).CH10_LESSONS, ...(await import('./ch10b')).CH10B_LESSONS],
  CH11: async () => [...(await import('./ch11')).CH11_LESSONS, ...(await import('./ch11b')).CH11B_LESSONS],
  CH12: async () => [...(await import('./ch12')).CH12_LESSONS, ...(await import('./ch12b')).CH12B_LESSONS],
  CH13: async () => [...(await import('./ch13')).CH13_LESSONS, ...(await import('./ch13b')).CH13B_LESSONS],
  CH14: async () => [...(await import('./ch14')).CH14_LESSONS, ...(await import('./ch14b')).CH14B_LESSONS],
  CH15: async () => [...(await import('./ch15')).CH15_LESSONS, ...(await import('./ch15b')).CH15B_LESSONS],
  CH16: async () => [...(await import('./ch16')).CH16_LESSONS, ...(await import('./ch16b')).CH16B_LESSONS],
  CH17: async () => (await import('./ch17')).CH17_LESSONS,
  CH18: async () => [...(await import('./ch18')).CH18_LESSONS, ...(await import('./ch18b')).CH18B_LESSONS],
};

export function registerTextbookChapters(): string[] {
  return Object.keys(CHAPTER_PACKS).sort();
}

export function hasTextbookPack(chapterId: string): boolean {
  return Boolean(CHAPTER_PACKS[chapterId.toUpperCase()]);
}

export async function loadLessonsForChapter(chapterId: string): Promise<ConceptLesson[]> {
  const normalizedId = chapterId.toUpperCase();
  const loader = CHAPTER_PACKS[normalizedId];
  if (!loader) return [];
  const curiosityLoader = CURIOSITY_PACKS[normalizedId];
  const [raw, curiosity] = await Promise.all([
    loader(),
    curiosityLoader ? curiosityLoader() : Promise.resolve<CuriosityPack>({}),
  ]);
  return raw.map((lesson) => {
    const extra = EXTRA_QUESTION_LINKS[lesson.id];
    const merged = extra?.length
      ? Array.from(new Set([...lesson.linkedQuestionIds, ...extra]))
      : lesson.linkedQuestionIds;
    const journey = curiosity[lesson.id] ?? guidedLessonJourney(lesson);
    const experimentIds = LESSON_EXPERIMENTS[lesson.id] ?? [];
    const curiosityWithExperiments = experimentIds.length > 0
      ? {
          ...journey,
          labIds: Array.from(new Set([...(journey.labIds ?? []), ...experimentIds])),
        }
      : journey;
    return {
      ...lesson,
      curiosity: curiosityWithExperiments,
      ...(merged.length !== lesson.linkedQuestionIds.length ? { linkedQuestionIds: merged } : {}),
    };
  });
}

export async function loadLessonById(lessonId: string): Promise<{
  lesson: ConceptLesson | null;
  siblings: ConceptLesson[];
}> {
  const match = /^LES-(\d{2})-\d{2}$/i.exec(lessonId.trim());
  if (!match || !match[1]) return { lesson: null, siblings: [] };
  const chapterId = `CH${match[1]}`;
  const siblings = await loadLessonsForChapter(chapterId);
  const lesson = siblings.find((l) => l.id.toUpperCase() === lessonId.trim().toUpperCase()) ?? null;
  return { lesson, siblings };
}

export function estimateLessonWords(lesson: ConceptLesson): number {
  const count = (v: unknown): number => {
    if (typeof v === 'string') return v.trim() ? v.trim().split(/\s+/).length : 0;
    if (Array.isArray(v)) return v.reduce((a, x) => a + count(x), 0);
    if (v && typeof v === 'object') return Object.values(v).reduce((a, x) => a + count(x), 0);
    return 0;
  };
  return count({
    openingProblem: lesson.openingProblem,
    whatItIs: lesson.whatItIs,
    formalDefinition: lesson.formalDefinition,
    whyItExists: lesson.whyItExists,
    historicalMotivation: lesson.historicalMotivation,
    internals: lesson.internals,
    syntax: lesson.syntax,
    analogy: lesson.analogy,
    doodle: lesson.doodle ? { speech: lesson.doodle.speech, caption: lesson.doodle.caption } : undefined,
    curiosity: lesson.curiosity,
    exampleCaptions: lesson.examples.map((e) => [e.label, e.caption, e.annotations?.map((a) => [a.note, a.stateDelta])]),
    manualTrace: lesson.manualTrace,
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
  });
}
