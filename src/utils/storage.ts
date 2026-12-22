import type {
  ActivityEntry,
  AssessmentHistoryEntry,
  ConfidenceLevel,
  LearnerProgressState,
  ReviewItemState,
} from '../types/schema';

const STORAGE_KEY = 'tracejs:progress:v1';
const INTERVAL_DAYS = [1, 3, 7, 21] as const;

export function todayIsoDate(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function createEmptyProgress(): LearnerProgressState {
  return {
    version: 2,
    completedChapters: [],
    bookmarkedChapters: [],
    bookmarkedQuestions: [],
    chapterConfidence: {},
    chapterNotes: {},
    reasoningNotes: {},
    mcqAttempts: {},
    incorrectQuestions: [],
    revealedSolutions: [],
    selfAssessedQuestions: {},
    projectChecks: {},
    reviewQueue: {},
    studySecondsByDay: {},
    activityLog: [],
    assessmentHistory: [],
    dailyGoalMinutes: 20,
    weeklyGoalChapters: 2,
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
  // Backward-compatible: accept both v1 and v2 backups and migrate cleanly to v2
  if (obj.version !== 1 && obj.version !== 2) return null;

  const next = createEmptyProgress();
  if (isStringArray(obj.completedChapters)) next.completedChapters = [...new Set(obj.completedChapters)];
  if (isStringArray(obj.bookmarkedChapters)) next.bookmarkedChapters = [...new Set(obj.bookmarkedChapters)];
  if (isStringArray(obj.bookmarkedQuestions)) next.bookmarkedQuestions = [...new Set(obj.bookmarkedQuestions)];
  if (isStringArray(obj.incorrectQuestions)) next.incorrectQuestions = [...new Set(obj.incorrectQuestions)];
  if (isRecordOf(obj.chapterConfidence, isConfidence)) {
    next.chapterConfidence = { ...obj.chapterConfidence };
  }
  if (isRecordOf(obj.chapterNotes, (v): v is string => typeof v === 'string')) {
    next.chapterNotes = { ...obj.chapterNotes };
  }
  if (isRecordOf(obj.reasoningNotes, (v): v is string => typeof v === 'string')) {
    next.reasoningNotes = { ...obj.reasoningNotes };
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
    // Ensure incorrectQuestions mirrors mcqAttempts if migrating from v1
    if (!isStringArray(obj.incorrectQuestions)) {
      next.incorrectQuestions = Object.entries(next.mcqAttempts)
        .filter(([, a]) => !a.correct)
        .map(([qid]) => qid);
    }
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
  if (
    isRecordOf(
      obj.studySecondsByDay,
      (v): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 86400
    )
  ) {
    next.studySecondsByDay = { ...obj.studySecondsByDay };
  }
  if (Array.isArray(obj.activityLog)) {
    next.activityLog = obj.activityLog
      .filter((e): e is ActivityEntry => {
        if (typeof e !== 'object' || e === null) return false;
        const r = e as Record<string, unknown>;
        return typeof r.at === 'string' && typeof r.kind === 'string' && typeof r.label === 'string';
      })
      .slice(0, 60);
  }
  if (Array.isArray(obj.assessmentHistory)) {
    next.assessmentHistory = obj.assessmentHistory
      .filter((e): e is AssessmentHistoryEntry => {
        if (typeof e !== 'object' || e === null) return false;
        const r = e as Record<string, unknown>;
        return (
          typeof r.id === 'string' &&
          typeof r.title === 'string' &&
          typeof r.mode === 'string' &&
          typeof r.total === 'number' &&
          typeof r.correct === 'number' &&
          typeof r.completedAt === 'string' &&
          typeof r.durationSeconds === 'number' &&
          isStringArray(r.weakTags)
        );
      })
      .slice(0, 50);
  }
  if (typeof obj.dailyGoalMinutes === 'number' && obj.dailyGoalMinutes >= 5 && obj.dailyGoalMinutes <= 240) {
    next.dailyGoalMinutes = Math.round(obj.dailyGoalMinutes);
  }
  if (typeof obj.weeklyGoalChapters === 'number' && obj.weeklyGoalChapters >= 1 && obj.weeklyGoalChapters <= 18) {
    next.weeklyGoalChapters = Math.round(obj.weeklyGoalChapters);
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

  private pushActivity(kind: ActivityEntry['kind'], label: string, detail?: string): void {
    const entry: ActivityEntry = { at: new Date().toISOString(), kind, label, detail };
    this.state.activityLog = [entry, ...this.state.activityLog].slice(0, 50);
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
      this.pushActivity('chapter', `Unmarked ${chapterId}`);
    } else {
      this.state.completedChapters = [...this.state.completedChapters, chapterId];
      this.pushActivity('chapter', `Completed ${chapterId}`, 'Added to spaced-repetition queue');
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

  toggleQuestionBookmark(questionId: string): boolean {
    const exists = this.state.bookmarkedQuestions.includes(questionId);
    this.state.bookmarkedQuestions = exists
      ? this.state.bookmarkedQuestions.filter((id) => id !== questionId)
      : [...this.state.bookmarkedQuestions, questionId];
    this.persist();
    return !exists;
  }

  setChapterConfidence(chapterId: string, confidence: ConfidenceLevel): void {
    this.state.chapterConfidence = { ...this.state.chapterConfidence, [chapterId]: confidence };
    const existing = this.state.reviewQueue[chapterId];
    let step = existing?.intervalStep ?? 0;
    if (confidence === 'low') step = 0;
    else if (confidence === 'medium') step = Math.min(1, step);
    else if (confidence === 'high') step = Math.min(INTERVAL_DAYS.length - 1, existing ? step + 1 : 1);
    this.pushActivity('review', `Confidence rated ${confidence} on ${chapterId}`);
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
      confidence === 'low' ? 0 : Math.min(INTERVAL_DAYS.length - 1, currentStep + 1);
    this.state.chapterConfidence = { ...this.state.chapterConfidence, [chapterId]: confidence };
    this.pushActivity('review', `Reviewed ${chapterId} (${confidence})`);
    this.scheduleReview(chapterId, confidence, nextStep);
  }

  setChapterNote(chapterId: string, note: string): void {
    const next = { ...this.state.chapterNotes };
    if (note.trim() === '') delete next[chapterId];
    else next[chapterId] = note;
    this.state.chapterNotes = next;
    this.persist();
  }

  setReasoningNote(questionId: string, note: string): void {
    const next = { ...this.state.reasoningNotes };
    if (note.trim() === '') delete next[questionId];
    else next[questionId] = note;
    this.state.reasoningNotes = next;
    this.persist();
  }

  recordMcqAttempt(questionId: string, selectedIds: string[], correct: boolean): void {
    this.state.mcqAttempts = {
      ...this.state.mcqAttempts,
      [questionId]: { selectedIds, correct, checkedAt: new Date().toISOString() },
    };
    const incorrect = new Set(this.state.incorrectQuestions);
    if (correct) incorrect.delete(questionId);
    else incorrect.add(questionId);
    this.state.incorrectQuestions = [...incorrect];
    this.pushActivity('mcq', `${correct ? 'Matched key' : 'Missed'} ${questionId}`);
    this.persist();
  }

  recordAssessment(entry: Omit<AssessmentHistoryEntry, 'id' | 'completedAt'>): void {
    const full: AssessmentHistoryEntry = {
      ...entry,
      id: `ASSESS-${Date.now()}`,
      completedAt: new Date().toISOString(),
    };
    this.state.assessmentHistory = [full, ...this.state.assessmentHistory].slice(0, 50);
    this.pushActivity(
      'assessment',
      `Finished ${entry.title}`,
      `${entry.correct}/${entry.total} matched static key`
    );
    this.persist();
  }

  addStudySeconds(seconds: number, dateKey: string = todayIsoDate()): void {
    if (!Number.isFinite(seconds) || seconds <= 0) return;
    const prev = this.state.studySecondsByDay[dateKey] ?? 0;
    this.state.studySecondsByDay = {
      ...this.state.studySecondsByDay,
      [dateKey]: Math.min(86400, Math.round(prev + seconds)),
    };
    this.persist();
  }

  setGoals(dailyGoalMinutes: number, weeklyGoalChapters: number): void {
    this.state.dailyGoalMinutes = Math.max(5, Math.min(240, Math.round(dailyGoalMinutes)));
    this.state.weeklyGoalChapters = Math.max(1, Math.min(18, Math.round(weeklyGoalChapters)));
    this.persist();
  }

  markSolutionRevealed(questionId: string): void {
    if (this.state.revealedSolutions.includes(questionId)) return;
    this.state.revealedSolutions = [...this.state.revealedSolutions, questionId];
    this.persist();
  }

  setQuestionSelfAssessment(questionId: string, level: ConfidenceLevel): void {
    this.state.selfAssessedQuestions = { ...this.state.selfAssessedQuestions, [questionId]: level };
    this.pushActivity('mcq', `Self-assessed ${questionId} as ${level}`);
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
    this.pushActivity('project', `${checked ? 'Verified' : 'Unchecked'} ${projectId} step #${index + 1}`);
    this.persist();
    return checked;
  }

  getStreakDays(now: Date = new Date()): number {
    const activeDays = new Set<string>();
    for (const [day, secs] of Object.entries(this.state.studySecondsByDay)) {
      if (secs >= 30) activeDays.add(day);
    }
    for (const entry of this.state.activityLog) {
      activeDays.add(entry.at.slice(0, 10));
    }
    if (activeDays.size === 0) return 0;

    let streak = 0;
    const cursor = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    if (!activeDays.has(todayIsoDate(cursor))) {
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    }
    while (activeDays.has(todayIsoDate(cursor))) {
      streak++;
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    }
    return streak;
  }

  exportJson(): string {
    return JSON.stringify(this.state, null, 2);
  }

  importJson(jsonText: string): { ok: boolean; error?: string } {
    try {
      const parsed: unknown = JSON.parse(jsonText);
      const clean = sanitizeImportedProgress(parsed);
      if (!clean) return { ok: false, error: 'Invalid TraceJS progress backup format (expected version 1 or 2).' };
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
