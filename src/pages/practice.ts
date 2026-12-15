import { createQuestionCard } from '../components/questionCard';
import { CHAPTERS } from '../data/chapters';
import { QUESTIONS } from '../data/questions';
import type { DifficultyTier, QuestionType } from '../types/schema';
import { h } from '../utils/dom';
import { progressStore } from '../utils/storage';

export function renderPracticePage(initialChapterId?: string): HTMLElement {
  let chapterFilter = initialChapterId ? initialChapterId.toUpperCase() : 'ALL';
  let typeFilter: 'ALL' | QuestionType = 'ALL';
  let diffFilter: 'ALL' | DifficultyTier = 'ALL';

  const summaryHost = h('div', { className: 'row-wrap' });
  const listHost = h('div', { className: 'stack-md' });

  const chSelect = h(
    'select',
    { className: 'select', 'aria-label': 'Filter by chapter' },
    h('option', { value: 'ALL' }, 'All chapters (CH01–CH18)'),
    ...CHAPTERS.map((c) => h('option', { value: c.id, selected: c.id === chapterFilter ? true : undefined }, `${c.id}: ${c.shortTitle}`))
  ) as HTMLSelectElement;

  const typeSelect = h(
    'select',
    { className: 'select', 'aria-label': 'Filter by question type' },
    h('option', { value: 'ALL' }, 'All types'),
    h('option', { value: 'mcq-single' }, 'MCQ (single answer)'),
    h('option', { value: 'mcq-multi' }, 'MCQ (multi answer)'),
    h('option', { value: 'predict' }, 'Output prediction'),
    h('option', { value: 'coding' }, 'Coding (manual rubric)'),
    h('option', { value: 'debugging' }, 'Debugging clinic'),
    h('option', { value: 'conceptual' }, 'Conceptual'),
    h('option', { value: 'design' }, 'System / feature design')
  ) as HTMLSelectElement;

  const diffSelect = h(
    'select',
    { className: 'select', 'aria-label': 'Filter by difficulty' },
    h('option', { value: 'ALL' }, 'All levels'),
    h('option', { value: 'beginner' }, 'Beginner'),
    h('option', { value: 'intermediate' }, 'Intermediate'),
    h('option', { value: 'advanced' }, 'Advanced')
  ) as HTMLSelectElement;

  const render = () => {
    const filtered = QUESTIONS.filter((q) => {
      if (chapterFilter !== 'ALL' && q.chapterId !== chapterFilter) return false;
      if (typeFilter !== 'ALL' && q.type !== typeFilter) return false;
      if (diffFilter !== 'ALL' && q.difficulty !== diffFilter) return false;
      return true;
    });

    const st = progressStore.getState();
    const mcqsAttempted = Object.keys(st.mcqAttempts).length;
    const mcqsCorrect = Object.values(st.mcqAttempts).filter((a) => a.correct).length;

    summaryHost.replaceChildren(
      h('span', { className: 'badge badge-core' }, `${filtered.length} / ${QUESTIONS.length} items shown`),
      h('span', { className: 'badge badge-verified' }, `${mcqsCorrect} / ${mcqsAttempted} MCQs matched key`),
      h('span', { className: 'badge' }, `${Object.keys(st.selfAssessedQuestions).length} self-assessed`)
    );

    if (filtered.length === 0) {
      listHost.replaceChildren(
        h(
          'div',
          { className: 'empty-state' },
          h('strong', null, 'No questions match those filters'),
          h(
            'button',
            {
              type: 'button',
              className: 'btn btn-sm',
              onClick: () => {
                chapterFilter = 'ALL';
                typeFilter = 'ALL';
                diffFilter = 'ALL';
                chSelect.value = 'ALL';
                typeSelect.value = 'ALL';
                diffSelect.value = 'ALL';
                render();
              },
            },
            'Reset filters'
          )
        )
      );
      return;
    }

    listHost.replaceChildren(...filtered.map((q) => createQuestionCard(q)));
  };

  chSelect.addEventListener('change', () => { chapterFilter = chSelect.value; render(); });
  typeSelect.addEventListener('change', () => { typeFilter = typeSelect.value as 'ALL' | QuestionType; render(); });
  diffSelect.addEventListener('change', () => { diffFilter = diffSelect.value as 'ALL' | DifficultyTier; render(); });

  render();

  return h(
    'div',
    { className: 'page-enter' },
    h(
      'section',
      { className: 'page-hero' },
      h(
        'div',
        { className: 'page-hero-inner' },
        h('span', { className: 'eyebrow' }, 'Retrieval Practice & Solution Bank'),
        h('h1', null, 'Practice Bank'),
        h(
          'p',
          { className: 'lead' },
          'MCQs check locally against static answer keys with full option-by-option rationales. Coding, output-prediction, debugging, and design tasks use progressive hints, manual test tables, and honest self-assessment — never automated code execution.'
        ),
        summaryHost
      )
    ),
    h(
      'section',
      { className: 'section-tight' },
      h(
        'div',
        { className: 'container stack-lg' },
        h('div', { className: 'row-wrap' }, chSelect, typeSelect, diffSelect),
        listHost
      )
    )
  );
}
