import type { ChapterStoryboard } from '../types/schema';
import { EXTRA_STORYBOARDS_A } from './characters-extra-a';
import { EXTRA_STORYBOARDS_B } from './characters-extra-b';

export const EXTRA_STORYBOARDS: ChapterStoryboard[] = [
  ...EXTRA_STORYBOARDS_A,
  ...EXTRA_STORYBOARDS_B,
];

export function getExtraStoryboardsForChapter(chapterId: string): ChapterStoryboard[] {
  return EXTRA_STORYBOARDS.filter((s) => s.chapterId === chapterId.toUpperCase());
}
