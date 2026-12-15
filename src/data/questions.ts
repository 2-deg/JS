import type { QuestionCategory, QuestionItem } from '../types/schema';
import { PACK_1_QUESTIONS } from './qbank/pack1';
import { PACK_2_QUESTIONS } from './qbank/pack2';
import { PACK_3_QUESTIONS } from './qbank/pack3';

export const QUESTIONS: QuestionItem[] = [
  ...PACK_1_QUESTIONS,
  ...PACK_2_QUESTIONS,
  ...PACK_3_QUESTIONS,
];

export function getQuestionCategory(q: QuestionItem): QuestionCategory {
  if (q.category) return q.category;
  if (q.type === 'mcq-single' || q.type === 'mcq-multi' || q.type === 'conceptual') return 'conceptual';
  if (q.type === 'predict') return 'predict';
  if (q.type === 'coding') return 'coding';
  if (q.type === 'debugging') return 'debugging';
  if (q.type === 'design' || q.type === 'scenario') return 'scenario';
  return 'interview';
}

export function getQuestionsByChapter(chapterId: string): QuestionItem[] {
  return QUESTIONS.filter((q) => q.chapterId === chapterId);
}

export function getCategoryCounts(): Record<QuestionCategory, number> {
  const counts: Record<QuestionCategory, number> = {
    conceptual: 0,
    predict: 0,
    coding: 0,
    debugging: 0,
    scenario: 0,
    interview: 0,
  };
  for (const q of QUESTIONS) counts[getQuestionCategory(q)]++;
  return counts;
}
