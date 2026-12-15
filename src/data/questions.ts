import type { QuestionCategory, QuestionItem } from '../types/schema';
import { CONCEPTUAL_PART_1 } from './qbank/conceptual-part1';
import { CONCEPTUAL_PART_2 } from './qbank/conceptual-part2';
import { CONCEPTUAL_PART_3 } from './qbank/conceptual-part3';
import { CODING_ALTERNATIVES, LEGACY_REFERENCES } from './qbank/legacy-enrichment';
import { QBANK_CH01_03 } from './qbank/ch01-03';
import { QBANK_CH04_06 } from './qbank/ch04-06';
import { QBANK_CH07_09 } from './qbank/ch07-09';
import { QBANK_CH10_12 } from './qbank/ch10-12';
import { QBANK_CH13_15 } from './qbank/ch13-15';
import { QBANK_CH16_18 } from './qbank/ch16-18';
import { QUESTIONS_PART_1 } from './questions-part1';
import { QUESTIONS_PART_2 } from './questions-part2';
import { QUESTIONS_PART_3 } from './questions-part3';

const RAW_QUESTIONS: QuestionItem[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
  ...CONCEPTUAL_PART_1,
  ...CONCEPTUAL_PART_2,
  ...CONCEPTUAL_PART_3,
  ...QBANK_CH01_03,
  ...QBANK_CH04_06,
  ...QBANK_CH07_09,
  ...QBANK_CH10_12,
  ...QBANK_CH13_15,
  ...QBANK_CH16_18,
];

export const QUESTIONS: QuestionItem[] = RAW_QUESTIONS.map((q) => {
  const refs = q.references && q.references.length > 0 ? q.references : LEGACY_REFERENCES[q.id];
  const alt = CODING_ALTERNATIVES[q.id];
  if (!refs && !alt) return q;
  return {
    ...q,
    ...(refs ? { references: refs } : {}),
    ...(alt
      ? {
          alternativeSolution: q.alternativeSolution ?? alt.alternativeSolution,
          alternativeComparison: q.alternativeComparison ?? alt.alternativeComparison,
        }
      : {}),
  };
});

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
