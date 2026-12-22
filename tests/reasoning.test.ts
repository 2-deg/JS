// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { createQuestionCard } from '../src/components/questionCard';
import { QUESTIONS } from '../src/data/questions';
import { SOURCES } from '../src/data/sources';
import { renderPracticePage } from '../src/pages/practice';
import { renderRevisionPage } from '../src/pages/revision';
import { progressStore, sanitizeImportedProgress } from '../src/utils/storage';

describe('Reasoning notebook and revision flow', () => {
  beforeEach(() => {
    localStorage.clear();
    progressStore.resetAll();
    window.history.replaceState({}, '', '/');
  });

  it('persists predictions locally and round-trips them through backups', () => {
    progressStore.setReasoningNote('QB-01-M01', 'I predict the shared reference changes both names.');
    expect(progressStore.getState().reasoningNotes['QB-01-M01']).toContain('shared reference');

    const backup = progressStore.exportJson();
    progressStore.resetAll();
    expect(progressStore.getState().reasoningNotes).toEqual({});
    expect(progressStore.importJson(backup).ok).toBe(true);
    expect(progressStore.getState().reasoningNotes['QB-01-M01']).toContain('shared reference');

    const legacy = JSON.parse(backup);
    delete legacy.reasoningNotes;
    const migrated = sanitizeImportedProgress(legacy);
    expect(migrated?.reasoningNotes).toEqual({});
    const polluted = JSON.parse(JSON.stringify(legacy));
    polluted.reasoningNotes = JSON.parse('{"__proto__":"bad"}');
    expect(sanitizeImportedProgress(polluted)?.reasoningNotes).toEqual({});
  });

  it('saves and clears a learner explanation from each question card', () => {
    const question = QUESTIONS.find((item) => item.id === 'QB-01-M01')!;
    const card = createQuestionCard(question);
    const area = card.querySelector<HTMLTextAreaElement>('.reasoning-input')!;
    area.value = 'My prediction is … because the object is shared.';
    const save = [...card.querySelectorAll('button')].find((button) => button.textContent === 'Save my reasoning')!;
    save.click();
    expect(progressStore.getState().reasoningNotes[question.id]).toBe(area.value);

    const secondCard = createQuestionCard(question);
    expect(secondCard.querySelector<HTMLTextAreaElement>('.reasoning-input')?.value).toBe(area.value);
    const clear = [...secondCard.querySelectorAll('button')].find((button) => button.textContent === 'Save my reasoning')!;
    secondCard.querySelector<HTMLTextAreaElement>('.reasoning-input')!.value = '';
    clear.click();
    expect(progressStore.getState().reasoningNotes[question.id] ?? '').toBe('');
  });

  it('opens a specific prompt from revision and filters the reasoning bank', () => {
    const question = QUESTIONS.find((item) => item.id === 'QB-01-M01')!;
    progressStore.setReasoningNote(question.id, 'I expect the same reference to be observed.');
    window.history.replaceState({}, '', `/practice?question=${question.id}`);
    const practice = renderPracticePage();
    expect(practice.querySelectorAll('.question-card')).toHaveLength(1);
    expect(practice.querySelector('.question-card')?.id).toBe(`q-${question.id}`);
    expect(practice.querySelector<HTMLInputElement>('input[aria-label="Search question bank"]')?.value).toBe(question.id);

    const revision = renderRevisionPage();
    expect(revision.textContent).toContain('I expect the same reference to be observed.');
    const link = revision.querySelector<HTMLAnchorElement>(`a[href="/practice?question=${question.id}"]`);
    expect(link).not.toBeNull();
    expect(revision.textContent).not.toContain('Weighted mastery');
  });

  it('uses real source destinations instead of generic fallback links', () => {
    const sourceById = new Map(SOURCES.map((source) => [source.id, source]));
    for (const question of QUESTIONS) {
      for (const reference of question.references ?? []) expect(sourceById.has(reference)).toBe(true);
    }
    const question = QUESTIONS.find((item) => !['mcq-single', 'mcq-multi'].includes(item.type) && (item.references?.length ?? 0) > 0)!;
    const card = createQuestionCard(question);
    const referenceLinks = [...card.querySelectorAll<HTMLAnchorElement>('a')].filter((link) =>
      question.references?.some((reference) => link.textContent === reference)
    );
    expect(referenceLinks.length).toBeGreaterThan(0);
    for (const link of referenceLinks) {
      const reference = link.textContent!;
      const source = sourceById.get(reference)!;
      expect(link.getAttribute('href')).toBe(source.url ?? `/sources#${encodeURIComponent(reference)}`);
      expect(link.getAttribute('href')).not.toBe('/sources');
    }
  });
});
