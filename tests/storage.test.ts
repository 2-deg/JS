// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { progressStore, sanitizeImportedProgress } from '../src/utils/storage';

describe('Local-Only Progress & Spaced Repetition Store', () => {
  beforeEach(() => {
    localStorage.clear();
    progressStore.resetAll();
  });

  it('tracks chapter completion, bookmarks, notes, and spaced repetition schedule', () => {
    expect(progressStore.toggleCompletedChapter('CH01')).toBe(true);
    expect(progressStore.getState().completedChapters).toEqual(['CH01']);
    expect(progressStore.getState().reviewQueue.CH01).toBeDefined();

    progressStore.toggleBookmark('CH04');
    expect(progressStore.getState().bookmarkedChapters).toEqual(['CH04']);

    progressStore.setChapterNote('CH04', 'Closures capture live bindings!');
    expect(progressStore.getState().chapterNotes.CH04).toBe('Closures capture live bindings!');

    progressStore.setChapterConfidence('CH04', 'low');
    expect(progressStore.getState().reviewQueue.CH04?.intervalStep).toBe(0);

    progressStore.markReviewed('CH04', 'high');
    expect(progressStore.getState().reviewQueue.CH04?.intervalStep).toBe(1);
  });

  it('tracks MCQ attempts and project checklist toggles', () => {
    progressStore.recordMcqAttempt('MCQ-01-01', ['B'], true);
    expect(progressStore.getState().mcqAttempts['MCQ-01-01']?.correct).toBe(true);

    expect(progressStore.toggleProjectCheck('P01', 0)).toBe(true);
    expect(progressStore.toggleProjectCheck('P01', 2)).toBe(true);
    expect(progressStore.getState().projectChecks.P01).toEqual([0, 2]);
    expect(progressStore.toggleProjectCheck('P01', 0)).toBe(false);
    expect(progressStore.getState().projectChecks.P01).toEqual([2]);
  });

  it('round-trips valid JSON backups and rejects invalid/polluted payloads', () => {
    progressStore.toggleCompletedChapter('CH02');
    const json = progressStore.exportJson();
    progressStore.resetAll();
    expect(progressStore.getState().completedChapters).toEqual([]);

    expect(progressStore.importJson(json).ok).toBe(true);
    expect(progressStore.getState().completedChapters).toEqual(['CH02']);

    expect(progressStore.importJson('{"version": 99}').ok).toBe(false);
    expect(progressStore.importJson('not json').ok).toBe(false);

    const polluted = JSON.parse('{"version":1,"chapterNotes":{"__proto__":"bad"}}');
    expect(sanitizeImportedProgress(polluted)?.chapterNotes).toEqual({});
  });
});
