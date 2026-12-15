import type { QuestionItem } from '../../types/schema';
import { QUESTIONS_PART_3 } from '../questions-part3';
import { QBANK_CH13_15 } from './ch13-15';
import { QBANK_CH16_18 } from './ch16-18';
import { CONCEPTUAL_PART_3 } from './conceptual-part3';
import { hydrateQuestionPack } from './helpers';
import { CODING_ALTERNATIVES, LEGACY_REFERENCES } from './legacy-enrichment';
import { RATIONALES_PART_3 } from './rationales-part3';

export const PACK_3_QUESTIONS: QuestionItem[] = hydrateQuestionPack(
  [...QUESTIONS_PART_3, ...CONCEPTUAL_PART_3, ...QBANK_CH13_15, ...QBANK_CH16_18],
  RATIONALES_PART_3,
  LEGACY_REFERENCES,
  CODING_ALTERNATIVES
);
