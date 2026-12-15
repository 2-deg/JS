import type { QuestionItem } from '../types/schema';
import { QUESTIONS_PART_1 } from './questions-part1';
import { QUESTIONS_PART_2 } from './questions-part2';
import { QUESTIONS_PART_3 } from './questions-part3';

export const QUESTIONS: QuestionItem[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
];

export function getQuestionsByChapter(chapterId: string): QuestionItem[] {
  return QUESTIONS.filter((q) => q.chapterId === chapterId);
}
