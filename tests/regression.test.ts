// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createQuestionCard } from '../src/components/questionCard';
import { CHAPTERS } from '../src/data/chapters';
import { CHAPTER_STORYBOARDS, TRACE_CREW } from '../src/data/characters';
import { QUESTIONS } from '../src/data/questions';
import { renderPracticePage } from '../src/pages/practice';
import { renderRevisionPage } from '../src/pages/revision';
import { progressStore } from '../src/utils/storage';

describe('Behavioral Regression Suite (Task 9)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    progressStore.resetAll();
  });

  it('renders open-ended conceptual question cards with model answer, key points, rubric, hints, refs, and self-assessment', () => {
    const q = QUESTIONS.find((x) => x.id === 'CONCEPT-08-01')!;
    const card = createQuestionCard(q);
    expect(card.textContent).toContain('Model Answer');
    expect(card.textContent).toContain('Key points to cover:');
    expect(card.textContent).toContain('Illustrative Example');
    expect(card.textContent).toContain('Manual self-check rubric:');
    expect(card.textContent).toContain('Common mistakes to watch for');
    expect(card.textContent).toContain('SRC-WHATWG-HTML');

    // Click self-assessment "Solid" and verify honest storage update
    const solidBtn = [...card.querySelectorAll('button')].find((b) => b.textContent === 'Solid')!;
    solidBtn.click();
    const updatedSolidBtn = [...card.querySelectorAll('button')].find((b) => b.textContent === 'Solid')!;
    expect(updatedSolidBtn.getAttribute('aria-pressed')).toBe('true');
    expect(progressStore.getState().selfAssessedQuestions['CONCEPT-08-01']).toBe('high');
  });

  it('renders coding alternativeSolution + alternativeComparison trade-offs on enriched items', () => {
    const q = QUESTIONS.find((x) => x.id === 'CODING-04-01')!;
    const card = createQuestionCard(q);
    expect(card.textContent).toContain('Reference Solution');
    expect(card.textContent).toContain('Alternative Approach');
    expect(card.textContent).toContain('Trade-off comparison:');
    expect(card.textContent).toContain('SRC-ECMA262');
  });

  it('filters open-ended conceptual questions cleanly in Practice Bank and launches/cancels timed quizzes', () => {
    vi.useFakeTimers();
    const page = renderPracticePage();
    document.body.replaceChildren(page);

    const catSelect = page.querySelector('select[aria-label="Filter by category"]') as HTMLSelectElement;
    expect(catSelect).not.toBeNull();
    catSelect.value = 'open-conceptual';
    catSelect.dispatchEvent(new Event('change'));
    expect(page.textContent).toContain('Model Answer');
    expect(page.textContent).not.toContain('Check answer');

    // Launch timed quiz, advance timer 15s, confirm countdown updates, then cancel cleanly
    const timedBtn = [...page.querySelectorAll('button')].find((b) => /^Start Timed Test/i.test(b.textContent ?? ''));
    expect(timedBtn).toBeDefined();
    timedBtn!.click();
    const before = page.textContent ?? '';
    expect(before).toContain('Time left:');
    vi.advanceTimersByTime(15_000);
    expect(page.textContent).not.toEqual(before);
    const cancelBtn = [...page.querySelectorAll('button')].find((b) => b.textContent === 'Cancel')!;
    cancelBtn.click();
    vi.useRealTimers();
  });

  it('handles corrupted JSON import gracefully inside Revision Center without wiping state', () => {
    progressStore.toggleCompletedChapter('CH01');
    const rev = renderRevisionPage();
    const res = progressStore.importJson('{not valid json!!!');
    expect(res.ok).toBe(false);
    expect(progressStore.getState().completedChapters).toContain('CH01');
    expect(rev.textContent).toContain('CH01');
  });

  it('verifies educational depth invariants across all 18 chapters and full 10-character crew consistency', () => {
    expect(CHAPTERS).toHaveLength(18);
    for (const ch of CHAPTERS) {
      expect(ch.theoryPoints.length, `${ch.id} theoryPoints`).toBeGreaterThanOrEqual(4);
      expect(ch.misconceptions.length, `${ch.id} misconceptions`).toBeGreaterThanOrEqual(2);
      expect(ch.analogy.breaks.length, `${ch.id} analogy breaks`).toBeGreaterThanOrEqual(1);
      expect(ch.miniProject.checklist.length, `${ch.id} miniProject checklist`).toBeGreaterThanOrEqual(3);
      expect(ch.debuggingExamples.length, `${ch.id} debuggingExamples`).toBeGreaterThanOrEqual(1);
      for (const dbg of ch.debuggingExamples) {
        expect(dbg.fixCode.trim().length, `${ch.id} stub fixCode`).toBeGreaterThan(25);
        expect(dbg.fixCode.trim().startsWith('// See '), `${ch.id} stub redirect fixCode`).toBe(false);
      }
    }

    const crewIds = new Set(TRACE_CREW.map((c) => c.id));
    expect(crewIds.size).toBe(10);
    const appeared = new Set<string>();
    for (const [chId, sb] of Object.entries(CHAPTER_STORYBOARDS)) {
      for (const p of sb.panels) {
        expect(crewIds.has(p.speaker), `${chId} unknown speaker ${p.speaker}`).toBe(true);
        appeared.add(p.speaker);
      }
    }
    expect(appeared.size).toBe(10);
  });

  it('renders untrusted-looking XSS payload text inertly with zero <script> or inline event attributes', () => {
    const q = QUESTIONS.find((x) => x.id === 'QB-14-D01')!;
    const card = createQuestionCard(q);
    expect(card.querySelectorAll('script')).toHaveLength(0);
    expect(card.querySelectorAll('[onerror], [onload], [onclick]')).toHaveLength(0);
  });
});
