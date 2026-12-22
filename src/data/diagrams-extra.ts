import type { ConceptDiagramSpec } from '../types/schema';
import { EXTRA_CORE_DIAGRAMS } from './diagrams-extra-core';
import { EXTRA_DEEP_DIAGRAMS_A } from './diagrams-extra-deep-a';
import { EXTRA_DEEP_DIAGRAMS_B } from './diagrams-extra-deep-b';
import { EXTRA_STUDIO_DIAGRAMS } from './diagrams-extra-studios';
import { CURIOSITY_DIAGRAMS } from './diagrams-extra-curiosity';
import { CURIOSITY_CH02_DIAGRAMS } from './diagrams-extra-curiosity-ch02';
import { CURIOSITY_CH03_DIAGRAMS } from './diagrams-extra-curiosity-ch03';
import { CURIOSITY_REMAINING_DIAGRAMS } from './diagrams-extra-curiosity-remaining';

export const EXTRA_DIAGRAMS: ConceptDiagramSpec[] = [
  ...EXTRA_CORE_DIAGRAMS,
  ...EXTRA_DEEP_DIAGRAMS_A,
  ...EXTRA_DEEP_DIAGRAMS_B,
  ...EXTRA_STUDIO_DIAGRAMS,
  ...CURIOSITY_DIAGRAMS,
  ...CURIOSITY_CH02_DIAGRAMS,
  ...CURIOSITY_CH03_DIAGRAMS,
  ...CURIOSITY_REMAINING_DIAGRAMS,
];

export const EXTRA_DIAGRAMS_BY_ID: Record<string, ConceptDiagramSpec> = Object.fromEntries(
  EXTRA_DIAGRAMS.map((d) => [d.id, d])
);
