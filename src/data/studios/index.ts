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

const STUDIO_LOADERS: Record<string, () => Promise<EngineeringStudio>> = {
  youtube: async () => (await import('./youtube')).YOUTUBE_STUDIO,
  search: async () => (await import('./search')).SEARCH_STUDIO,
  checkout: async () => (await import('./checkout')).CHECKOUT_STUDIO,
  gmail: async () => (await import('./gmail')).GMAIL_STUDIO,
  'trace-lms': async () => (await import('./trace-lms')).TRACE_LMS_STUDIO,
  'ai-chat': async () => (await import('./ai-chat')).AI_CHAT_STUDIO,
};

export const STUDIO_SUMMARIES: StudioSummary[] = [
  {
    id: 'ST-01',
    slug: 'youtube',
    title: 'YouTube-Style Video Streaming Platform Studio',
    inspiredBy: 'Adaptive video streaming & player state machines',
    category: 'Media & Streaming',
    readingMinutes: 10,
    relatedChapters: ['CH01', 'CH08', 'CH09', 'CH10', 'CH11', 'CH15'],
    stageCount: 6,
  },
  {
    id: 'ST-02',
    slug: 'search',
    title: 'Google-Style Instant Search Suggestions Studio',
    inspiredBy: 'Debounced typeahead, LRU cache, AbortController & ARIA combobox',
    category: 'Search & Interaction',
    readingMinutes: 7,
    relatedChapters: ['CH05', 'CH08', 'CH09', 'CH10', 'CH14'],
    stageCount: 6,
  },
  {
    id: 'ST-03',
    slug: 'checkout',
    title: 'Flipkart/Amazon-Style Cart & Checkout Studio',
    inspiredBy: 'Integer-cents pricing, BroadcastChannel & Idempotency-Key',
    category: 'Commerce & Trust Boundaries',
    readingMinutes: 8,
    relatedChapters: ['CH02', 'CH05', 'CH10', 'CH11', 'CH14', 'CH18'],
    stageCount: 5,
  },
  {
    id: 'ST-09',
    slug: 'gmail',
    title: 'Gmail-Style Offline-First Mail Client Studio',
    inspiredBy: 'IndexedDB queue, Service Worker shell, Undo timer & HTML isolation',
    category: 'Offline & Sync',
    readingMinutes: 8,
    relatedChapters: ['CH08', 'CH10', 'CH11', 'CH14', 'CH16'],
    stageCount: 5,
  },
  {
    id: 'ST-16',
    slug: 'trace-lms',
    title: 'Self-Hosted Learning Platform Studio (Trace Itself!)',
    inspiredBy: 'Verified directly against this repository (2-deg/JS)',
    category: 'Architecture & Security',
    readingMinutes: 6,
    relatedChapters: ['CH01', 'CH07', 'CH11', 'CH12', 'CH14', 'CH15'],
    stageCount: 5,
  },
  {
    id: 'ST-17',
    slug: 'ai-chat',
    title: 'AI Chat Streaming Interface Studio',
    inspiredBy: 'ReadableStream, TextDecoderStream SSE parsing & safe rendering',
    category: 'Streaming & Safety',
    readingMinutes: 7,
    relatedChapters: ['CH05', 'CH08', 'CH10', 'CH14', 'CH15'],
    stageCount: 5,
  },
];

export async function loadStudioBySlug(slug: string): Promise<EngineeringStudio | null> {
  const loader = STUDIO_LOADERS[slug.toLowerCase()];
  if (!loader) return null;
  return loader();
}

export async function loadAllStudios(): Promise<EngineeringStudio[]> {
  return Promise.all(Object.values(STUDIO_LOADERS).map((fn) => fn()));
}
