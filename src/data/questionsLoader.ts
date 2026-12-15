import type { QuestionItem } from '../types/schema';

/**
 * Loads strictly the 6-chapter pack containing `chapterId` (CH01–CH06, CH07–CH12,
 * or CH13–CH18) so opening a single chapter avoids downloading and parsing all 668 questions.
 */
export async function loadQuestionsForChapter(chapterId: string): Promise<QuestionItem[]> {
  const num = Number.parseInt(chapterId.replace(/\D+/g, ''), 10);
  const targetId = `CH${String(num).padStart(2, '0')}`;
  if (num >= 1 && num <= 6) {
    const m = await import('./qbank/pack1');
    return m.PACK_1_QUESTIONS.filter((q) => q.chapterId === targetId);
  }
  if (num >= 7 && num <= 12) {
    const m = await import('./qbank/pack2');
    return m.PACK_2_QUESTIONS.filter((q) => q.chapterId === targetId);
  }
  const m = await import('./qbank/pack3');
  return m.PACK_3_QUESTIONS.filter((q) => q.chapterId === targetId);
}
