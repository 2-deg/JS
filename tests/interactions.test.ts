// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { createEngLabCard } from '../src/components/engLabDemos';
import { createLabPlayer } from '../src/components/labEngine';
import { createQuestionCard } from '../src/components/questionCard';
import { ENG_LAB_SPECS } from '../src/data/eng-lab';
import { LAB_SIMULATIONS } from '../src/data/lab-sims';
import { QUESTIONS } from '../src/data/questions';
import { renderChapterReaderPage } from '../src/pages/chapterReader';
import { renderPracticePage } from '../src/pages/practice';
import { renderRevisionPage } from '../src/pages/revision';
import { progressStore } from '../src/utils/storage';

describe('Interactive Component & Flow Verification (jsdom)', () => {
  beforeEach(() => {
    localStorage.clear();
    progressStore.resetAll();
  });

  it('checks MCQ answer keys, logs mistakes, resets on retry, toggles bookmarks, and links valid refs', () => {
    const mcq = QUESTIONS.find((q) => q.id === 'QB-02-M01')!;
    expect(mcq).toBeDefined();
    const card = createQuestionCard(mcq);

    // Bookmark toggle
    const bmBtn = card.querySelector('button[aria-label^="Bookmark"]') as HTMLButtonElement;
    expect(bmBtn.getAttribute('aria-pressed')).toBe('false');
    bmBtn.click();
    expect(bmBtn.getAttribute('aria-pressed')).toBe('true');
    expect(progressStore.getState().bookmarkedQuestions).toContain(mcq.id);

    // Pick wrong answer and check
    const options = [...card.querySelectorAll('button.mcq-option')] as HTMLButtonElement[];
    const wrongIdx = mcq.options!.findIndex((o) => !o.correct);
    options[wrongIdx]!.click();
    const checkBtn = [...card.querySelectorAll('button')].find((b) => b.textContent === 'Check answer')!;
    checkBtn.click();
    expect(progressStore.getState().incorrectQuestions).toContain(mcq.id);
    expect(card.textContent).toContain('Review needed');
    expect(card.textContent).toContain('SRC-MDN');
    expect(card.textContent).not.toContain('SRC-MDN-JS');

    // Retry resets checked state
    const retryBtn = [...card.querySelectorAll('button')].find((b) => b.textContent === 'Try again')!;
    retryBtn.click();
    const optAfter = card.querySelector('button.mcq-option') as HTMLButtonElement;
    expect(optAfter.disabled).toBe(false);
  });

  it('renders testCases, commonMistakes, references, and optional alternativeSolution on coding items without inflating mastery', () => {
    const coding = QUESTIONS.find((q) => q.type === 'coding' && q.references?.length && q.testCases?.length)!;
    expect(coding).toBeDefined();
    // Verify renderer handles alternativeSolution + commonMistakes even when not every pack item supplies alt
    const card = createQuestionCard({
      ...coding,
      alternativeSolution: '// Alternative pure approach',
      commonMistakes: ['Mutating input array'],
    });
    const details = [...card.querySelectorAll('details')].find((d) =>
      d.querySelector('summary')?.textContent?.includes('Reveal reference solution')
    )!;
    details.open = true;
    details.dispatchEvent(new Event('toggle'));

    expect(progressStore.getState().revealedSolutions).toContain(coding.id);
    expect(progressStore.getState().completedChapters).toEqual([]);
    expect(card.textContent).toContain('Alternative Approach');
    expect(card.textContent).toContain('Common mistakes to watch for');
    expect(card.textContent).toContain('Manual Test Cases');
    expect(card.textContent).toContain('References:');
    expect(card.querySelector('[data-inert-code="true"]')).not.toBeNull();
  });

  it('renders practice quiz runner with code snippets (when present) and logs assessment history', () => {
    // Launch directly on a chapter with code-bearing MCQs
    const page = renderPracticePage('CH02');
    const startBtn = [...page.querySelectorAll('button')].find((b) =>
      b.textContent?.includes('Start 10-Q Untimed Test')
    )!;
    startBtn.click();

    expect(page.textContent).toContain('Question 1 /');
    expect(page.textContent).toContain('Untimed mode');

    // Answer all questions and submit
    for (let step = 0; step < 12; step++) {
      const firstOpt = page.querySelector('button.mcq-option') as HTMLButtonElement | null;
      if (firstOpt) firstOpt.click();
      const submitBtn = [...page.querySelectorAll('button')].find((b) => b.textContent === 'Submit Assessment');
      if (submitBtn) {
        submitBtn.click();
        break;
      }
      const nextBtn = [...page.querySelectorAll('button')].find((b) => b.textContent === 'Next →');
      nextBtn?.click();
    }
    expect(progressStore.getState().assessmentHistory.length).toBe(1);
    expect(page.textContent).toContain('CH02 Assessment');
  });

  it('toggles Engineering Lab Before (HTML/CSS) vs After (+ JS) demo state cleanly', () => {
    const spec = ENG_LAB_SPECS[0]!; // ENG-01 Shopping Cart
    const card = createEngLabCard(spec);
    const beforeBtn = [...card.querySelectorAll('button')].find((b) => b.textContent?.includes('Before'))!;
    const afterBtn = [...card.querySelectorAll('button')].find((b) => b.textContent?.includes('After'))!;
    beforeBtn.click();
    expect(beforeBtn.getAttribute('aria-pressed')).toBe('true');
    expect(card.textContent).toContain(spec.beforeSummary);

    afterBtn.click();
    expect(afterBtn.getAttribute('aria-pressed')).toBe('true');
    expect(card.textContent).toContain(spec.afterSummary);
  });

  it('steps Concept Lab static JSON simulator forward, backward, and resets', () => {
    const sim = LAB_SIMULATIONS[0]!;
    const player = createLabPlayer(sim);
    expect(player.textContent).toContain(`1 / ${sim.frames.length}`);

    const nextBtn = [...player.querySelectorAll('button')].find((b) => b.textContent?.includes('Next'))!;
    nextBtn.click();
    expect(player.textContent).toContain(`2 / ${sim.frames.length}`);

    const resetBtn = [...player.querySelectorAll('button')].find((b) => b.textContent?.includes('Reset'))!;
    resetBtn.click();
    expect(player.textContent).toContain(`1 / ${sim.frames.length}`);
  });

  it('renders a chapter index, optional depth, shared investigation, and inert code', () => {
    for (const slug of ['ch01', 'ch08', 'ch18']) {
      const page = renderChapterReaderPage(slug, QUESTIONS.filter((q) => q.chapterId === slug.toUpperCase()));
      expect(page.querySelector('.comic-strip')).not.toBeNull();
      expect(page.querySelector('[data-inert-code="true"]')).not.toBeNull();
      expect(page.textContent).toContain('Where this analogy breaks');
      expect(page.textContent).toContain('Chapter-wide context');
      expect(page.textContent).toContain('Deep dive');
      expect(page.textContent).toContain('Your private chapter notes');
    }
  });

  it('keeps revision centered on saved reasoning instead of a mastery score', () => {
    const initial = renderRevisionPage();
    expect(initial.textContent).toContain('Explain it again');
    expect(initial.textContent).not.toContain('Weighted mastery');

    progressStore.setReasoningNote('QB-01-M01', 'I predict the binding changes because the object is shared.');
    const updated = renderRevisionPage();
    expect(updated.textContent).toContain('I predict the binding changes because the object is shared.');
    expect(updated.textContent).toContain('QB-01-M01');
    expect(updated.textContent).not.toContain('60%');
  });
});
