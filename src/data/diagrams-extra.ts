import type { ConceptDiagramSpec } from '../types/schema';
import { EXTRA_CORE_DIAGRAMS } from './diagrams-extra-core';
import { EXTRA_DEEP_DIAGRAMS_A } from './diagrams-extra-deep-a';
import { EXTRA_DEEP_DIAGRAMS_B } from './diagrams-extra-deep-b';
import { EXTRA_STUDIO_DIAGRAMS } from './diagrams-extra-studios';
import { CURIOSITY_DIAGRAMS } from './diagrams-extra-curiosity';
import { CURIOSITY_CH02_DIAGRAMS } from './diagrams-extra-curiosity-ch02';

export const EXTRA_DIAGRAMS: ConceptDiagramSpec[] = [
  ...EXTRA_CORE_DIAGRAMS,
  ...EXTRA_DEEP_DIAGRAMS_A,
  ...EXTRA_DEEP_DIAGRAMS_B,
  ...EXTRA_STUDIO_DIAGRAMS,
  ...CURIOSITY_DIAGRAMS,
  ...CURIOSITY_CH02_DIAGRAMS,
];

export const EXTRA_DIAGRAMS_BY_ID: Record<string, ConceptDiagramSpec> = Object.fromEntries(
  EXTRA_DIAGRAMS.map((d) => [d.id, d])
);
