import type { ConfidenceLevel, LearnerProgressState, ReviewItemState } from '../types/schema';

const STORAGE_KEY = 'tracejs:progress:v1';
const INTERVAL_DAYS = [1, 3, 7, 21] as const;

export function createEmptyProgress(): LearnerProgressState {
  return {
    version: 1,
    completedChapters: [],
    bookmarkedChapters: [],
    chapterConfidence: {},
    chapterNotes: {},
    mcqAttempts: {},
    revealedSolutions: [],
    selfAssessedQuestions: {},
    projectChecks: {},
    reviewQueue: {},
  };
}

function isStringArray(val: unknown): val is string[] {
  return Array.isArray(val) && val.every((x) => typeof x === 'string');
}

function isRecordOf<T>(val: unknown, guard: (v: unknown) => v is T): val is Record<string, T> {
  if (typeof val !== 'object' || val === null || Array.isArray(val)) return false;
  for (const [k, v] of Object.entries(val)) {
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') return false;
    if (!guard(v)) return false;
  }
  return true;
}

function isConfidence(val: unknown): val is ConfidenceLevel {
  return val === 'low' || val === 'medium' || val === 'high';
}

export function sanitizeImportedProgress(raw: unknown): LearnerProgressState | null {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  if (obj.version !== 1) return null;

  const next = createEmptyProgress();
  if (isStringArray(obj.completedChapters)) next.completedChapters = [...new Set(obj.completedChapters)];
  if (isStringArray(obj.bookmarkedChapters)) next.bookmarkedChapters = [...new Set(obj.bookmarkedChapters)];
  if (isRecordOf(obj.chapterConfidence, isConfidence)) {
    next.chapterConfidence = { ...obj.chapterConfidence };
  }
  if (isRecordOf(obj.chapterNotes, (v): v is string => typeof v === 'string')) {
    next.chapterNotes = { ...obj.chapterNotes };
  }
  if (isStringArray(obj.revealedSolutions)) {
    next.revealedSolutions = [...new Set(obj.revealedSolutions)];
  }
  if (isRecordOf(obj.selfAssessedQuestions, isConfidence)) {
    next.selfAssessedQuestions = { ...obj.selfAssessedQuestions };
  }
  if (
    isRecordOf(
      obj.projectChecks,
      (v): v is number[] => Array.isArray(v) && v.every((n) => typeof n === 'number' && Number.isInteger(n) && n >= 0)
    )
  ) {
    next.projectChecks = Object.fromEntries(
      Object.entries(obj.projectChecks).map(([k, v]) => [k, [...new Set(v)]])
    );
  }
  if (
    isRecordOf(obj.mcqAttempts, (v): v is { selectedIds: string[]; correct: boolean; checkedAt: string } => {
      if (typeof v !== 'object' || v === null) return false;
      const r = v as Record<string, unknown>;
      return isStringArray(r.selectedIds) && typeof r.correct === 'boolean' && typeof r.checkedAt === 'string';
    })
  ) {
    next.mcqAttempts = { ...obj.mcqAttempts };
  }
  if (
    isRecordOf(obj.reviewQueue, (v): v is ReviewItemState => {
      if (typeof v !== 'object' || v === null) return false;
      const r = v as Record<string, unknown>;
      return (
        typeof r.chapterId === 'string' &&
        isConfidence(r.confidence) &&
        typeof r.intervalStep === 'number' &&
        r.intervalStep >= 0 &&
        r.intervalStep <= 3 &&
        typeof r.nextReviewAt === 'string' &&
        typeof r.lastReviewedAt === 'string'
      );
    })
  ) {
    next.reviewQueue = { ...obj.reviewQueue };
  }
  return next;
}

class ProgressStore {
  private state: LearnerProgressState;
  private listeners = new Set<(s: LearnerProgressState) => void>();

  constructor() {
    this.state = this.load();
  }

  private load(): LearnerProgressState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyProgress();
      const parsed = sanitizeImportedProgress(JSON.parse(raw));
      return parsed ?? createEmptyProgress();
    } catch {
      return createEmptyProgress();
    }
  }

  private persist(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors
    }
    for (const listener of this.listeners) listener(this.state);
  }

  getState(): LearnerProgressState {
    return this.state;
  }

  subscribe(fn: (s: LearnerProgressState) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  toggleCompletedChapter(chapterId: string): boolean {
    const exists = this.state.completedChapters.includes(chapterId);
    if (exists) {
      this.state.completedChapters = this.state.completedChapters.filter((id) => id !== chapterId);
    } else {
      this.state.completedChapters = [...this.state.completedChapters, chapterId];
      if (!this.state.reviewQueue[chapterId]) {
        this.scheduleReview(chapterId, 'medium', 0);
        return true;
      }
    }
    this.persist();
    return !exists;
  }

  toggleBookmark(chapterId: string): boolean {
    const exists = this.state.bookmarkedChapters.includes(chapterId);
    this.state.bookmarkedChapters = exists
      ? this.state.bookmarkedChapters.filter((id) => id !== chapterId)
      : [...this.state.bookmarkedChapters, chapterId];
    this.persist();
    return !exists;
  }

  setChapterConfidence(chapterId: string, confidence: ConfidenceLevel): void {
    this.state.chapterConfidence = { ...this.state.chapterConfidence, [chapterId]: confidence };
    const existing = this.state.reviewQueue[chapterId];
    let step = existing?.intervalStep ?? 0;
    if (confidence === 'low') step = 0;
    else if (confidence === 'medium') step = Math.min(1, step + 0);
    else if (confidence === 'high') step = Math.min(INTERVAL_DAYS.length - 1, (existing ? step + 1 : 1));
    this.scheduleReview(chapterId, confidence, step);
  }

  scheduleReview(chapterId: string, confidence: ConfidenceLevel, step: number): void {
    const safeStep = Math.max(0, Math.min(INTERVAL_DAYS.length - 1, step));
    const days = INTERVAL_DAYS[safeStep] ?? 1;
    const now = new Date();
    const next = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    this.state.reviewQueue = {
      ...this.state.reviewQueue,
      [chapterId]: {
        chapterId,
        confidence,
        intervalStep: safeStep,
        lastReviewedAt: now.toISOString(),
        nextReviewAt: next.toISOString(),
      },
    };
    this.persist();
  }

  markReviewed(chapterId: string, confidence: ConfidenceLevel): void {
    const existing = this.state.reviewQueue[chapterId];
    const currentStep = existing?.intervalStep ?? 0;
    const nextStep =
      confidence === 'low'
        ? 0
        : confidence === 'medium'
          ? Math.min(INTERVAL_DAYS.length - 1, currentStep + 1)
          : Math.min(INTERVAL_DAYS.length - 1, currentStep + 1);
    this.state.chapterConfidence = { ...this.state.chapterConfidence, [chapterId]: confidence };
    this.scheduleReview(chapterId, confidence, nextStep);
  }

  setChapterNote(chapterId: string, note: string): void {
    const next = { ...this.state.chapterNotes };
    if (note.trim() === '') delete next[chapterId];
    else next[chapterId] = note;
    this.state.chapterNotes = next;
    this.persist();
  }

  recordMcqAttempt(questionId: string, selectedIds: string[], correct: boolean): void {
    this.state.mcqAttempts = {
      ...this.state.mcqAttempts,
      [questionId]: { selectedIds, correct, checkedAt: new Date().toISOString() },
    };
    this.persist();
  }

  markSolutionRevealed(questionId: string): void {
    if (this.state.revealedSolutions.includes(questionId)) return;
    this.state.revealedSolutions = [...this.state.revealedSolutions, questionId];
    this.persist();
  }

  setQuestionSelfAssessment(questionId: string, level: ConfidenceLevel): void {
    this.state.selfAssessedQuestions = { ...this.state.selfAssessedQuestions, [questionId]: level };
    this.persist();
  }

  toggleProjectCheck(projectId: string, index: number): boolean {
    const current = new Set(this.state.projectChecks[projectId] ?? []);
    let checked = false;
    if (current.has(index)) {
      current.delete(index);
      checked = false;
    } else {
      current.add(index);
      checked = true;
    }
    this.state.projectChecks = {
      ...this.state.projectChecks,
      [projectId]: [...current].sort((a, b) => a - b),
    };
    this.persist();
    return checked;
  }

  exportJson(): string {
    return JSON.stringify(this.state, null, 2);
  }

  importJson(jsonText: string): { ok: boolean; error?: string } {
    try {
      const parsed: unknown = JSON.parse(jsonText);
      const clean = sanitizeImportedProgress(parsed);
      if (!clean) return { ok: false, error: 'Invalid TraceJS progress backup format (expected version 1).' };
      this.state = clean;
      this.persist();
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON file.' };
    }
  }

  resetAll(): void {
    this.state = createEmptyProgress();
    this.persist();
  }

  getDueReviews(now: Date = new Date()): ReviewItemState[] {
    return Object.values(this.state.reviewQueue)
      .filter((item) => new Date(item.nextReviewAt).getTime() <= now.getTime())
      .sort((a, b) => new Date(a.nextReviewAt).getTime() - new Date(b.nextReviewAt).getTime());
  }

  getUpcomingReviews(now: Date = new Date()): ReviewItemState[] {
    return Object.values(this.state.reviewQueue)
      .filter((item) => new Date(item.nextReviewAt).getTime() > now.getTime())
      .sort((a, b) => new Date(a.nextReviewAt).getTime() - new Date(b.nextReviewAt).getTime());
  }
}

export const progressStore = new ProgressStore();
export { INTERVAL_DAYS };
