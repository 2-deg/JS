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

export const STUDIO_SUMMARIES: StudioSummary[] = [
  { id: 'ST-01', slug: 'youtube', title: 'YouTube-Style Video Streaming Platform Studio', inspiredBy: 'Adaptive video streaming & player state machines', category: 'Media & Streaming', readingMinutes: 10, relatedChapters: ['CH01', 'CH08', 'CH09', 'CH10', 'CH11', 'CH15'], stageCount: 6 },
  { id: 'ST-02', slug: 'search', title: 'Google-Style Instant Search Suggestions Studio', inspiredBy: 'Debounced typeahead, LRU cache, AbortController & ARIA combobox', category: 'Search & Interaction', readingMinutes: 7, relatedChapters: ['CH05', 'CH08', 'CH09', 'CH10', 'CH14'], stageCount: 6 },
  { id: 'ST-03', slug: 'checkout', title: 'Flipkart/Amazon-Style Cart & Checkout Studio', inspiredBy: 'Integer-cents pricing, BroadcastChannel & Idempotency-Key', category: 'Commerce & Trust Boundaries', readingMinutes: 8, relatedChapters: ['CH02', 'CH05', 'CH10', 'CH11', 'CH14', 'CH18'], stageCount: 5 },
  { id: 'ST-04', slug: 'netflix', title: 'Netflix-Style Adaptive Media Catalog Studio', inspiredBy: 'Aspect-ratio CLS=0 grids, row windowing & roving tabindex', category: 'Media & Performance', readingMinutes: 8, relatedChapters: ['CH01', 'CH09', 'CH11', 'CH15', 'CH16'], stageCount: 5 },
  { id: 'ST-05', slug: 'whatsapp', title: 'WhatsApp Web-Style Live Messaging Studio', inspiredBy: 'WebSocket ACKs, IndexedDB outbox & jittered backoff', category: 'Real-Time & Sync', readingMinutes: 9, relatedChapters: ['CH05', 'CH08', 'CH10', 'CH11', 'CH14'], stageCount: 5 },
  { id: 'ST-06', slug: 'github', title: 'GitHub-Style Issue Filters & Deep-Link Studio', inspiredBy: 'URL-as-state, pushState/popstate & cursor pagination', category: 'Routing & URL State', readingMinutes: 7, relatedChapters: ['CH05', 'CH08', 'CH09', 'CH10', 'CH11'], stageCount: 5 },
  { id: 'ST-07', slug: 'maps', title: 'Google Maps-Style Pan & Zoom Canvas Studio', inspiredBy: 'Slippy-map tile math, Pointer Capture & DPR Canvas', category: 'Graphics & Interaction', readingMinutes: 8, relatedChapters: ['CH02', 'CH09', 'CH11', 'CH15', 'CH16'], stageCount: 5 },
  { id: 'ST-08', slug: 'forms', title: 'Multi-Step Accessible Online Form Studio', inspiredBy: 'Constraint Validation, FormData, safe drafts & error focus', category: 'Forms & Accessibility', readingMinutes: 7, relatedChapters: ['CH02', 'CH05', 'CH09', 'CH11', 'CH14'], stageCount: 5 },
  { id: 'ST-09', slug: 'gmail', title: 'Gmail-Style Offline-First Mail Client Studio', inspiredBy: 'IndexedDB queue, Service Worker shell, Undo timer & HTML isolation', category: 'Offline & Sync', readingMinutes: 8, relatedChapters: ['CH08', 'CH10', 'CH11', 'CH14', 'CH16'], stageCount: 5 },
  { id: 'ST-10', slug: 'spotify', title: 'Spotify-Style Persistent Audio Player Studio', inspiredBy: 'Persistent SPA shell, Media Session API & cross-tab lock', category: 'Media & Shell Architecture', readingMinutes: 8, relatedChapters: ['CH03', 'CH06', 'CH09', 'CH11', 'CH15'], stageCount: 5 },
  { id: 'ST-11', slug: 'instagram', title: 'Instagram-Style Infinite Media Feed Studio', inspiredBy: 'Opaque cursor pagination, LCP priority & safe caption tokens', category: 'Media & Pagination', readingMinutes: 7, relatedChapters: ['CH08', 'CH09', 'CH10', 'CH11', 'CH15'], stageCount: 5 },
  { id: 'ST-12', slug: 'flipkart', title: 'Flipkart-Style Flash-Sale & Variant Selector Studio', inspiredBy: 'SKU matrix Map, drift-free timers & server reservation holds', category: 'Commerce & Concurrency', readingMinutes: 8, relatedChapters: ['CH02', 'CH06', 'CH08', 'CH10', 'CH16'], stageCount: 5 },
  { id: 'ST-13', slug: 'payments', title: 'Online Payment Interface (PCI Boundary) Studio', inspiredBy: 'Cross-origin hosted fields, postMessage checks & webhooks', category: 'Security & Trust Boundaries', readingMinutes: 8, relatedChapters: ['CH08', 'CH10', 'CH14', 'CH18'], stageCount: 5 },
  { id: 'ST-14', slug: 'delivery', title: 'Food Delivery Live Order Tracker Studio', inspiredBy: 'EventSource SSE, monotonic state machine & polling fallback', category: 'Real-Time State Machines', readingMinutes: 7, relatedChapters: ['CH08', 'CH09', 'CH10', 'CH11', 'CH16'], stageCount: 5 },
  { id: 'ST-15', slug: 'doc-editor', title: 'Online Document Editor (Undo/Redo & Collab) Studio', inspiredBy: 'Immutable undo stacks, paste sanitization & conflict autosave', category: 'State & Data Structures', readingMinutes: 8, relatedChapters: ['CH05', 'CH06', 'CH08', 'CH11', 'CH14'], stageCount: 5 },
  { id: 'ST-16', slug: 'trace-lms', title: 'Self-Hosted Learning Platform Studio (Trace Itself!)', inspiredBy: 'Verified directly against this repository (2-deg/JS)', category: 'Architecture & Security', readingMinutes: 6, relatedChapters: ['CH01', 'CH07', 'CH11', 'CH12', 'CH14', 'CH15'], stageCount: 5 },
  { id: 'ST-17', slug: 'ai-chat', title: 'AI Chat Streaming Interface Studio', inspiredBy: 'ReadableStream, TextDecoderStream SSE parsing & safe rendering', category: 'Streaming & Safety', readingMinutes: 7, relatedChapters: ['CH05', 'CH08', 'CH10', 'CH14', 'CH15'], stageCount: 5 },
  { id: 'ST-18', slug: 'observability', title: 'Real-Time Observability Dashboard Studio', inspiredBy: 'Float64Array ring buffer, Web Workers & cooldown alerts', category: 'Performance & Telemetry', readingMinutes: 8, relatedChapters: ['CH05', 'CH08', 'CH10', 'CH15', 'CH16'], stageCount: 5 },
];

export async function loadStudioBySlug(slug: string): Promise<EngineeringStudio | null> {
  const loader = STUDIO_LOADERS[slug.toLowerCase()];
  if (!loader) return null;
  return loader();
}

export async function loadAllStudios(): Promise<EngineeringStudio[]> {
  return Promise.all(Object.values(STUDIO_LOADERS).map((fn) => fn()));
}
