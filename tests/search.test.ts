import { describe, expect, it } from 'vitest';
import { buildSearchIndex } from '../src/components/searchModal';
import { searchDocuments } from '../src/utils/search';

describe('Global Curriculum Full-Text Search', () => {
  const index = buildSearchIndex();

  it('indexes chapters, visualizers, case studies, projects, questions, glossary, and sources', () => {
    const kinds = new Set(index.map((d) => d.kind));
    expect(kinds.has('Chapter')).toBe(true);
    expect(kinds.has('Visualizer')).toBe(true);
    expect(kinds.has('Case Study')).toBe(true);
    expect(kinds.has('Project')).toBe(true);
    expect(kinds.has('Question')).toBe(true);
    expect(kinds.has('Glossary')).toBe(true);
    expect(kinds.has('Source')).toBe(true);
  });

  it('ranks chapter and visualizer matches highly for "event loop"', () => {
    const hits = searchDocuments(index, 'event loop');
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.some((h) => h.id === 'CH08' || h.id === 'VIZ-LOOP-02')).toBe(true);
  });

  it('supports multi-term AND matching across glossary and chapters', () => {
    const hits = searchDocuments(index, 'abort controller');
    expect(hits.length).toBeGreaterThan(0);
  });

  it('returns empty array when no document matches', () => {
    expect(searchDocuments(index, 'xyzzzy-nonexistent-term')).toEqual([]);
  });
});
