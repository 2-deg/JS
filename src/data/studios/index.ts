import type { EngineeringStudio } from '../../types/schema';
export { STUDIO_SUMMARIES, type StudioSummary } from './summaries';

const STUDIO_LOADERS: Record<string, () => Promise<EngineeringStudio>> = {
  youtube: async () => (await import('./youtube')).YOUTUBE_STUDIO,
  search: async () => (await import('./search')).SEARCH_STUDIO,
  checkout: async () => (await import('./checkout')).CHECKOUT_STUDIO,
  netflix: async () => (await import('./netflix')).NETFLIX_STUDIO,
  whatsapp: async () => (await import('./whatsapp')).WHATSAPP_STUDIO,
  github: async () => (await import('./github')).GITHUB_STUDIO,
  maps: async () => (await import('./maps')).MAPS_STUDIO,
  forms: async () => (await import('./forms')).FORMS_STUDIO,
  gmail: async () => (await import('./gmail')).GMAIL_STUDIO,
  spotify: async () => (await import('./spotify')).SPOTIFY_STUDIO,
  instagram: async () => (await import('./instagram')).INSTAGRAM_STUDIO,
  flipkart: async () => (await import('./flipkart')).FLIPKART_STUDIO,
  payments: async () => (await import('./payments')).PAYMENTS_STUDIO,
  delivery: async () => (await import('./delivery')).DELIVERY_STUDIO,
  'doc-editor': async () => (await import('./doc-editor')).DOC_EDITOR_STUDIO,
  'trace-lms': async () => (await import('./trace-lms')).TRACE_LMS_STUDIO,
  'ai-chat': async () => (await import('./ai-chat')).AI_CHAT_STUDIO,
  observability: async () => (await import('./observability')).OBSERVABILITY_STUDIO,
};

export async function loadStudioBySlug(slug: string): Promise<EngineeringStudio | null> {
  const loader = STUDIO_LOADERS[slug.toLowerCase()];
  if (!loader) return null;
  return loader();
}

export async function loadAllStudios(): Promise<EngineeringStudio[]> {
  return Promise.all(Object.values(STUDIO_LOADERS).map((fn) => fn()));
}
