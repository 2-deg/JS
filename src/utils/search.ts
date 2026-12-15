import type { SearchDocument } from '../types/schema';

export function searchDocuments(docs: SearchDocument[], query: string, limit = 16): SearchDocument[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return docs.slice(0, limit);

  const terms = trimmed.split(/\s+/).filter(Boolean);
  const scored: Array<{ doc: SearchDocument; score: number }> = [];

  for (const doc of docs) {
    const titleL = doc.title.toLowerCase();
    const subL = doc.subtitle.toLowerCase();
    const kwL = doc.keywords.toLowerCase();
    let score = 0;
    let matchedAll = true;

    for (const term of terms) {
      if (titleL === term) score += 120;
      else if (titleL.startsWith(term)) score += 60;
      else if (titleL.includes(term)) score += 35;
      else if (subL.includes(term)) score += 18;
      else if (kwL.includes(term)) score += 10;
      else {
        matchedAll = false;
        break;
      }
    }

    if (matchedAll && score > 0) {
      if (doc.kind === 'Chapter') score += 8;
      if (doc.kind === 'Visualizer') score += 6;
      scored.push({ doc, score });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title))
    .slice(0, limit)
    .map((x) => x.doc);
}
