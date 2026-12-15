import type { ConceptDiagramSpec } from '../types/schema';
import { EXTRA_CORE_DIAGRAMS } from './diagrams-extra-core';
import { EXTRA_STUDIO_DIAGRAMS } from './diagrams-extra-studios';

export const EXTRA_DIAGRAMS: ConceptDiagramSpec[] = [...EXTRA_CORE_DIAGRAMS, ...EXTRA_STUDIO_DIAGRAMS];

export const EXTRA_DIAGRAMS_BY_ID: Record<string, ConceptDiagramSpec> = Object.fromEntries(
  EXTRA_DIAGRAMS.map((d) => [d.id, d])
);
