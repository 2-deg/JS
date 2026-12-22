import type { LabDomain, LabSimulation } from '../types/schema';
import { LAB_SIMS_PART_1 } from './lab-sims-part1';
import { LAB_SIMS_PART_2 } from './lab-sims-part2';
import { LAB_SIMS_PART_3 } from './lab-sims-part3';
import { LAB_SIMS_PART_4A } from './lab-sims-part4a';
import { LAB_SIMS_PART_4B } from './lab-sims-part4b';
import { LAB_VARIANTS } from './lab-variants';

const BASE_LAB_SIMULATIONS: LabSimulation[] = [...LAB_SIMS_PART_1, ...LAB_SIMS_PART_2, ...LAB_SIMS_PART_3, ...LAB_SIMS_PART_4A, ...LAB_SIMS_PART_4B];

export const LAB_SIMULATIONS: LabSimulation[] = BASE_LAB_SIMULATIONS.map((simulation) => {
  const variants = LAB_VARIANTS[simulation.id];
  return variants ? { ...simulation, variants } : simulation;
});

export const LAB_DOMAIN_LABELS: Record<LabDomain, string> = {
  fundamentals: 'Language Fundamentals',
  functions: 'Functions, Scope & Execution',
  objects: 'Objects, Prototypes & Memory',
  'async-browser': 'Async & Browser Internals',
};

export function getLabSimById(id: string): LabSimulation | undefined {
  return LAB_SIMULATIONS.find((s) => s.id === id);
}
