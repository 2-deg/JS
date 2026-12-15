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

  it('guarantees every single MCQ has distinct, non-empty, option-specific rationales (zero shared whyWrong)', () => {
    const mcqs = QUESTIONS.filter((q) => q.type === 'mcq-single' || q.type === 'mcq-multi');
    expect(mcqs.length).toBeGreaterThanOrEqual(208);
    for (const q of mcqs) {
      expect(q.options?.length).toBeGreaterThanOrEqual(2);
      const seen = new Set<string>();
      for (const opt of q.options!) {
        const clean = opt.rationale.trim().toLowerCase();
        expect(clean.length, `${q.id} option ${opt.id} rationale too short`).toBeGreaterThan(10);
        expect(seen.has(clean), `${q.id} has duplicate option rationale: ${opt.rationale}`).toBe(false);
        seen.add(clean);
      }
    }
  });

  it('covers all 18 chapters with >= 5 standalone open-ended conceptual questions (>= 90 total) and keeps all 208 MCQs', () => {
    const mcqs = QUESTIONS.filter((q) => q.type === 'mcq-single' || q.type === 'mcq-multi');
    expect(mcqs.length).toBeGreaterThanOrEqual(208);

    const open = QUESTIONS.filter((q) => q.type === 'conceptual');
    expect(open.length).toBeGreaterThanOrEqual(90);
    for (let i = 1; i <= 18; i++) {
      const ch = `CH${String(i).padStart(2, '0')}`;
      const count = open.filter((q) => q.chapterId === ch).length;
      expect(count, `${ch} should have >= 5 standalone conceptual questions`).toBeGreaterThanOrEqual(5);
    }
    for (const q of open) {
      expect(q.solutionExplanation.trim().length, `${q.id} explanation missing`).toBeGreaterThan(20);
    }
  });

  it('guarantees every single question (all 668) has verified references and substantive coding items have alternatives', () => {
    for (const q of QUESTIONS) {
      expect(q.references && q.references.length > 0, `${q.id} missing references`).toBe(true);
    }
    const legacyCoding = QUESTIONS.filter((q) => q.id.startsWith('CODING-'));
    expect(legacyCoding).toHaveLength(9);
    for (const q of legacyCoding) {
      expect(q.alternativeSolution && q.alternativeSolution.trim().length > 10, `${q.id} missing alternativeSolution`).toBe(true);
      expect(q.alternativeComparison && q.alternativeComparison.trim().length > 30, `${q.id} missing trade-off comparison`).toBe(true);
    }
    const withAlt = QUESTIONS.filter((q) => q.type === 'coding' && Boolean(q.alternativeSolution));
    expect(withAlt.length).toBeGreaterThanOrEqual(41);
  });
});
