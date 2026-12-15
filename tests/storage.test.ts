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

  it('migrates v1 backups to v2 safely and computes honest streaks, goals, and assessment history', () => {
    const v1 = JSON.stringify({
      version: 1,
      completedChapters: ['CH01', 'CH03'],
      bookmarkedChapters: ['CH03'],
      chapterNotes: { CH01: 'Legacy note' },
      chapterConfidence: { CH01: 'high' },
      reviewQueue: {},
      mcqAttempts: { 'MCQ-01-01': { selectedIds: ['B'], correct: true, checkedAt: '2026-12-10T00:00:00.000Z' } },
      revealedSolutions: [],
      selfAssessedQuestions: {},
      projectChecks: {},
    });
    expect(progressStore.importJson(v1).ok).toBe(true);
    expect(progressStore.getState().version).toBe(2);
    expect(progressStore.getState().completedChapters).toEqual(['CH01', 'CH03']);
    expect(progressStore.getState().chapterNotes.CH01).toBe('Legacy note');
    expect(progressStore.getState().bookmarkedQuestions).toEqual([]);

    progressStore.toggleQuestionBookmark('QB-01-M01');
    expect(progressStore.getState().bookmarkedQuestions).toEqual(['QB-01-M01']);

    progressStore.setGoals(30, 3);
    expect(progressStore.getState().dailyGoalMinutes).toBe(30);
    expect(progressStore.getState().weeklyGoalChapters).toBe(3);

    progressStore.addStudySeconds(120, '2026-12-14');
    progressStore.addStudySeconds(90, '2026-12-15');
    expect(progressStore.getStreakDays(new Date('2026-12-15T12:00:00Z'))).toBeGreaterThanOrEqual(2);

    progressStore.recordAssessment({
      title: 'Test Run',
      mode: 'timed',
      total: 10,
      correct: 8,
      durationSeconds: 180,
      weakTags: ['CH04'],
    });
    expect(progressStore.getState().assessmentHistory[0]?.correct).toBe(8);
  });
});
