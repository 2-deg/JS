import type { QuestionItem } from '../../types/schema';
import { QUESTIONS_PART_2 } from '../questions-part2';
import { QBANK_CH07_09 } from './ch07-09';
import { QBANK_CH10_12 } from './ch10-12';
import { CONCEPTUAL_PART_2 } from './conceptual-part2';
import { hydrateQuestionPack } from './helpers';
import { CODING_ALTERNATIVES, LEGACY_REFERENCES } from './legacy-enrichment';
import { RATIONALES_PART_2 } from './rationales-part2';

export const PACK_2_QUESTIONS: QuestionItem[] = hydrateQuestionPack(
  [...QUESTIONS_PART_2, ...CONCEPTUAL_PART_2, ...QBANK_CH07_09, ...QBANK_CH10_12],
  RATIONALES_PART_2,
  LEGACY_REFERENCES,
  CODING_ALTERNATIVES
);
