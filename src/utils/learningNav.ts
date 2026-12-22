import { CHAPTER_META } from '../data/chapter-meta';
import { h } from './dom';
import { inlineProse } from './prose';
import { progressStore } from './storage';

export interface ContinueTarget {
  href: string;
  label: string;
  sublabel: string;
  completedCount: number;
  totalChapters: number;
  isReturning: boolean;
}

/**
 * Computes the smartest next learning destination directly from persisted local progress.
 */
export function getContinueLearningTarget(): ContinueTarget {
  const state = progressStore.getState();
  const completed = new Set(state.completedChapters);
  const completedCount = CHAPTER_META.filter((c) => completed.has(c.id)).length;
  const isReturning = completedCount > 0 || state.activityLog.length > 0 || Object.keys(state.mcqAttempts).length > 0;

  // Prefer the next uncompleted chapter in curriculum order
  const nextChapter = CHAPTER_META.find((c) => !completed.has(c.id)) ?? CHAPTER_META[CHAPTER_META.length - 1]!;
  return {
    href: `/chapters/${nextChapter.slug}`,
    label: completedCount === 0 ? `Start ${nextChapter.id}` : completedCount === CHAPTER_META.length ? `Review ${nextChapter.id}` : `Continue ${nextChapter.id}`,
    sublabel: `${nextChapter.title} (${completedCount}/${CHAPTER_META.length} chapters done)`,
    completedCount,
    totalChapters: CHAPTER_META.length,
    isReturning,
  };
}

/**
 * Builds consistent accessible breadcrumb navigation across chapters, lessons & studios.
 */
export function renderBreadcrumbs(items: Array<{ label: string; href?: string }>): HTMLElement {
  return h(
    'nav',
    { className: 'breadcrumbs', 'aria-label': 'Breadcrumb' },
    ...items.flatMap((item, idx) => {
      const nodes: HTMLElement[] = [];
      if (idx > 0) nodes.push(h('span', { className: 'breadcrumb-sep', 'aria-hidden': 'true' }, '/'));
      if (item.href && idx < items.length - 1) {
        nodes.push(h('a', { href: item.href }, inlineProse(item.label)));
      } else {
        nodes.push(h('span', { 'aria-current': idx === items.length - 1 ? 'page' : null }, inlineProse(item.label)));
      }
      return nodes;
    })
  );
}

/**
 * Enforces TRACE 2.2 single-active-modal discipline before opening any dialog.
 */
export function closeAllDialogs(except?: HTMLDialogElement): void {
  if (typeof document === 'undefined') return;
  for (const dlg of document.querySelectorAll('dialog[open]')) {
    if (dlg instanceof HTMLDialogElement && dlg !== except) {
      dlg.close();
    }
  }
}
