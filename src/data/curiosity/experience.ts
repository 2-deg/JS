import type {
  CastId,
  CuriosityJourney,
  CuriosityPresentation,
  CuriosityScene,
} from '../../types/schema';

/**
 * Compact authoring notation for a hand-written experience. Every string is
 * supplied by the chapter author; this helper only removes repetitive object
 * punctuation and never invents lesson-specific explanations.
 */
export type ExperienceBeat = [
  label: string,
  title: string,
  narrative: string,
  observation: string,
  failure?: string,
  speaker?: CastId,
  diagramId?: string,
];

export type ExperienceComparison = [title: string, left: string, right: string, takeaway: string];
export type ExperienceExploration = [prompt: string, ...steps: string[]];

export function makeExperience(
  title: string,
  premise: string,
  presentation: CuriosityPresentation,
  beats: ExperienceBeat[],
  comparison: ExperienceComparison,
  exploration: ExperienceExploration,
  diagramIds: string[] = [],
  labId?: string,
): CuriosityJourney {
  const scenes: CuriosityScene[] = beats.map(([label, title, narrative, observation, failure, speaker, diagramId]) => ({
    label,
    title,
    narrative,
    observation,
    ...(failure ? { failure } : {}),
    ...(speaker ? { speaker, mood: presentation === 'comic' ? 'curious' : 'calm' } : {}),
    ...(diagramId ? { diagramId } : {}),
  }));
  const [comparisonTitle, left, right, takeaway] = comparison;
  const [prompt, ...steps] = exploration;
  return {
    title,
    premise,
    presentation,
    scenes,
    comparison: { title: comparisonTitle, left, right, takeaway },
    exploration: { prompt, steps },
    ...(diagramIds.length > 0 ? { diagramIds } : {}),
    ...(labId ? { labId } : {}),
  };
}
