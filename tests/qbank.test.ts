import { describe, expect, it } from 'vitest';
import { getCategoryCounts, QUESTIONS } from '../src/data/questions';
import { CHAPTERS } from '../src/data/chapters';

describe('Expanded 540+ Question Bank Quality & Uniqueness', () => {
  it('contains at least 540 unique IDs and zero duplicate prompts', () => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(540);
    const ids = new Set<string>();
    const prompts = new Set<string>();
    const chapterIds = new Set(CHAPTERS.map((c) => c.id));

    for (const q of QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      const norm = q.prompt.trim().toLowerCase() + '|' + (q.code ?? '');
      expect(prompts.has(norm)).toBe(false);
      prompts.add(norm);
      expect(chapterIds.has(q.chapterId)).toBe(true);
      expect(q.solutionExplanation.length).toBeGreaterThan(10);
      if (q.type === 'mcq-single') {
        const correctCount = q.options?.filter((o) => o.correct).length ?? 0;
        expect(correctCount).toBe(1);
      }
      if (q.type === 'mcq-multi') {
        const correctCount = q.options?.filter((o) => o.correct).length ?? 0;
        expect(correctCount).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('covers every single chapter CH01–CH18 with rich balanced counts', () => {
    for (const ch of CHAPTERS) {
      const count = QUESTIONS.filter((q) => q.chapterId === ch.id).length;
      expect(count).toBeGreaterThanOrEqual(28);
    }
  });

  it('hits or exceeds all 6 assessment category targets', () => {
    const c = getCategoryCounts();
    expect(c.conceptual).toBeGreaterThanOrEqual(180);
    expect(c.predict).toBeGreaterThanOrEqual(90);
    expect(c.coding).toBeGreaterThanOrEqual(90);
    expect(c.debugging).toBeGreaterThanOrEqual(54);
    expect(c.scenario).toBeGreaterThanOrEqual(54);
    expect(c.interview).toBeGreaterThanOrEqual(54);
  });
});
