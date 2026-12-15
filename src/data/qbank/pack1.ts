import type { QuestionItem } from '../../types/schema';
import { QUESTIONS_PART_1 } from '../questions-part1';
import { QBANK_CH01_03 } from './ch01-03';
import { QBANK_CH04_06 } from './ch04-06';
import { CONCEPTUAL_PART_1 } from './conceptual-part1';
import { hydrateQuestionPack } from './helpers';
import { CODING_ALTERNATIVES, LEGACY_REFERENCES } from './legacy-enrichment';
import { RATIONALES_PART_1 } from './rationales-part1';

export const PACK_1_QUESTIONS: QuestionItem[] = hydrateQuestionPack(
  [...QUESTIONS_PART_1, ...CONCEPTUAL_PART_1, ...QBANK_CH01_03, ...QBANK_CH04_06],
  RATIONALES_PART_1,
  LEGACY_REFERENCES,
  CODING_ALTERNATIVES
);
