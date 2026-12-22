import type { ChapterContent } from '../types/schema';
import { CHAPTERS_PART_1 } from './chapters-part1';
import { CHAPTERS_PART_2 } from './chapters-part2';
import { CHAPTERS_PART_3 } from './chapters-part3';
import { CHAPTER_CURIOSITY } from './curiosity/chapters';
import { guidedChapterJourney } from './curiosity/guided';

export const CHAPTERS: ChapterContent[] = [
  ...CHAPTERS_PART_1,
  ...CHAPTERS_PART_2,
  ...CHAPTERS_PART_3,
].map((chapter) => ({
  ...chapter,
  curiosity: CHAPTER_CURIOSITY[chapter.id] ?? guidedChapterJourney(chapter),
}));

export function getChapterById(id: string): ChapterContent | undefined {
  return CHAPTERS.find((c) => c.id.toLowerCase() === id.toLowerCase());
}

export function getChapterBySlug(slug: string): ChapterContent | undefined {
  return CHAPTERS.find((c) => c.slug.toLowerCase() === slug.toLowerCase());
}

export const TOTAL_STUDY_HOURS = CHAPTERS.reduce((sum, ch) => sum + ch.estHours, 0);
