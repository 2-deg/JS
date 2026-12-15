import type { EngineeringStudio } from '../../types/schema';

export interface StudioSummary {
  id: string;
  slug: string;
  title: string;
  inspiredBy: string;
  category: string;
  readingMinutes: number;
  relatedChapters: string[];
  stageCount: number;
}

const STUDIO_LOADERS: Record<string, () => Promise<EngineeringStudio>> = {};

export const STUDIO_SUMMARIES: StudioSummary[] = [];

export async function loadStudioBySlug(slug: string): Promise<EngineeringStudio | null> {
  const loader = STUDIO_LOADERS[slug.toLowerCase()];
  if (!loader) return null;
  return loader();
}

export async function loadAllStudios(): Promise<EngineeringStudio[]> {
  return Promise.all(Object.values(STUDIO_LOADERS).map((fn) => fn()));
}
