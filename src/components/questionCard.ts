import type { ConfidenceLevel, QuestionItem } from '../types/schema';
import { SOURCES } from '../data/sources';
import { h } from '../utils/dom';
import { progressStore } from '../utils/storage';
import { createCodeBlock, createVerificationBadge } from './codeBlock';
import { iconBookmark } from './icons';
import { inlineProse, proseList, proseParagraph } from '../utils/prose';

function renderReferenceLinks(references: string[]): DocumentFragment {
  const fragment = document.createDocumentFragment();
  references.forEach((reference, index) => {
    if (index > 0) fragment.appendChild(document.createTextNode(' · '));
    const source = SOURCES.find((item) => item.id === reference);
    const link = h('a', {
      href: source?.url ?? `/sources#${encodeURIComponent(reference)}`,
      ...(source?.url ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
    }, inlineProse(reference));
    fragment.appendChild(link);
  });
  return fragment;
}

function createReasoningNotebook(q: QuestionItem): HTMLElement {
  const area = h('textarea', {
    className: 'textarea reasoning-input',
    rows: 3,
    placeholder: 'My prediction is … because …',
    'aria-label': `Your reasoning for ${q.id}`,
  }) as HTMLTextAreaElement;
  area.value = progressStore.getState().reasoningNotes[q.id] ?? '';
  const status = h('span', { className: 'inline-status', 'aria-live': 'polite' });
  const save = h(
    'button',
    {
      type: 'button',
      className: 'btn btn-sm',
      onClick: () => {
        progressStore.setReasoningNote(q.id, area.value);
        status.textContent = area.value.trim() ? 'Reasoning saved locally.' : 'Reasoning note cleared.';
      },
    },
    'Save my reasoning'
  );
  const heading = q.type === 'predict'
    ? 'What do you predict—and why?'
    : q.type === 'debugging'
      ? 'What is the root cause?'
      : 'Can you explain the unexpected result?';
  return h(
    'section',
    { className: 'reasoning-notebook', 'data-reasoning-question': q.id },
    h('span', { className: 'eyebrow' }, 'Reason before you reveal'),
    h('h3', null, heading),
    h('p', { className: 'manifesto-desc' }, 'Write a sentence or two in your own words. Save it locally, then compare your reasoning with the reference explanation.'),
    area,
    h('div', { className: 'row-wrap' }, save, status)
  );
}

export function createQuestionCard(q: QuestionItem): HTMLElement {
  const isMcq = q.type === 'mcq-single' || q.type === 'mcq-multi';
  const savedAttempt = progressStore.getState().mcqAttempts[q.id];

  const bmBtn = h('button', { type: 'button', className: 'btn btn-ghost btn-sm', 'aria-label': `Bookmark ${q.id}` });
  const renderBm = () => {
    const isBm = progressStore.getState().bookmarkedQuestions.includes(q.id);
    bmBtn.setAttribute('aria-pressed', String(isBm));
    bmBtn.replaceChildren(iconBookmark(isBm, 14));
  };
  bmBtn.addEventListener('click', () => {
    progressStore.toggleQuestionBookmark(q.id);
    renderBm();
  });
  renderBm();

  const card = h(
    'article',
    { className: 'question-card', id: `q-${q.id}` },
    h(
      'div',
      { className: 'row-between' },
      h(
        'div',
        { className: 'row-wrap' },
        h('span', { className: 'badge' }, q.id),
        h('span', { className: 'badge badge-core' }, q.type.replace('-', ' ')),
        h('span', { className: 'badge' }, q.difficulty),
        h('span', { className: 'badge' }, `${q.estMinutes}m`),
        q.subtopic ? h('span', { className: 'badge badge-browser' }, inlineProse(q.subtopic)) : null,
        createVerificationBadge(q.verification)
      ),
      h(
        'div',
        { className: 'row-wrap' },
        bmBtn,
        h('a', { href: `/chapters/${q.chapterId.toLowerCase()}`, className: 'nav-link' }, q.chapterId)
      )
    ),
    h('h3', null, inlineProse(q.prompt)),
    q.learningObjective
      ? h('p', { className: 'manifesto-desc' }, h('strong', null, 'Objective: '), inlineProse(q.learningObjective))
      : null
  );

  if (q.runtimeContext) {
    card.appendChild(h('p', null, h('strong', null, 'Runtime context: '), inlineProse(q.runtimeContext)));
  }

  if (q.code) {
    card.appendChild(
      createCodeBlock({
        code: q.code,
        language: q.language ?? 'js',
        label: 'Prompt Code',
        verification: q.verification,
      })
    );
  }

  card.appendChild(createReasoningNotebook(q));

  // Interactive MCQ (client-side comparison against static answer keys)
  if (isMcq && q.options) {
    const selected = new Set<string>(savedAttempt?.selectedIds ?? []);
    let checked = Boolean(savedAttempt);

    const optionsHost = h('div', { className: 'mcq-options', role: q.type === 'mcq-single' ? 'radiogroup' : 'group', 'aria-label': `Choices for ${q.id}` });
    const feedbackHost = h('div', { 'aria-live': 'polite' });
    const checkBtn = h('button', { type: 'button', className: 'btn btn-primary btn-sm' }, q.type === 'mcq-multi' ? 'Check answers' : 'Check answer');
    const retryBtn = h('button', { type: 'button', className: 'btn btn-ghost btn-sm' }, 'Try again');

    const renderMcq = () => {
      optionsHost.replaceChildren(
        ...q.options!.map((opt) => {
          const isSel = selected.has(opt.id);
          let cls = 'mcq-option';
          if (checked) {
            if (opt.correct) cls += ' mcq-option-correct';
            else if (isSel && !opt.correct) cls += ' mcq-option-wrong';
          } else if (isSel) {
            cls += ' mcq-option-selected';
          }

          return h(
            'button',
            {
              type: 'button',
              className: cls,
              'aria-pressed': String(isSel),
              disabled: checked ? true : undefined,
              onClick: () => {
                if (checked) return;
                if (q.type === 'mcq-single') {
                  selected.clear();
                  selected.add(opt.id);
                } else {
                  if (selected.has(opt.id)) selected.delete(opt.id);
                  else selected.add(opt.id);
                }
                renderMcq();
              },
            },
            h(
              'div',
              { className: 'mcq-option-row' },
              h('span', { className: 'mcq-letter' }, opt.id),
              h('span', null, inlineProse(opt.text))
            ),
            checked
              ? h(
                  'div',
                  { className: 'mcq-rationale' },
                  h('strong', null, opt.correct ? 'Correct: ' : 'Incorrect: '),
                  inlineProse(opt.rationale)
                )
              : null
          );
        })
      );

      if (checked) {
        const correctIds = q.options!.filter((o) => o.correct).map((o) => o.id).sort();
        const chosenIds = [...selected].sort();
        const allMatch =
          correctIds.length === chosenIds.length && correctIds.every((id, i) => id === chosenIds[i]);
        feedbackHost.replaceChildren(
          h(
            'div',
            { className: `callout ${allMatch ? 'callout-teal' : 'callout-crimson'}` },
            h('span', { className: 'callout-title' }, allMatch ? 'Correct — now explain the mechanism' : `Review needed — expected ${correctIds.join(', ')}`),
            h('p', null, inlineProse(q.solutionExplanation)),
            q.commonMistakes && q.commonMistakes.length > 0
              ? h('p', null, h('strong', null, 'Common pitfall: '), inlineProse(q.commonMistakes.join(' · ')))
              : null,
            q.references && q.references.length > 0
              ? h(
                  'p',
                  { className: 'manifesto-desc' },
                  'Refs: ',
                  renderReferenceLinks(q.references)
                )
              : null
          )
        );
        checkBtn.hidden = true;
        retryBtn.hidden = false;
      } else {
        feedbackHost.replaceChildren();
        checkBtn.hidden = false;
        retryBtn.hidden = true;
      }
    };

    checkBtn.addEventListener('click', () => {
      if (selected.size === 0) {
        feedbackHost.replaceChildren(h('span', { className: 'inline-error' }, 'Select at least one option before checking.'));
        return;
      }
      const correctIds = q.options!.filter((o) => o.correct).map((o) => o.id).sort();
      const chosenIds = [...selected].sort();
      const allMatch =
        correctIds.length === chosenIds.length && correctIds.every((id, i) => id === chosenIds[i]);
      checked = true;
      progressStore.recordMcqAttempt(q.id, chosenIds, allMatch);
      renderMcq();
    });

    retryBtn.addEventListener('click', () => {
      selected.clear();
      checked = false;
      renderMcq();
    });

    renderMcq();
    card.appendChild(optionsHost);
    card.appendChild(h('div', { className: 'row-wrap' }, checkBtn, retryBtn));
    card.appendChild(feedbackHost);
    return card;
  }

  // Non-MCQ: progressive hints + revealable solution + honest manual self-assessment
  if (q.hints && q.hints.length > 0) {
    q.hints.forEach((hint, idx) => {
      card.appendChild(
        h(
          'details',
          { className: 'disclosure' },
          h('summary', null, `Hint ${idx + 1}`),
            h('div', { className: 'disclosure-body' }, h('p', null, inlineProse(hint)))
        )
      );
    });
  }

  const solutionDetails = h(
    'details',
    { className: 'disclosure' },
    h('summary', null, 'Reveal reference solution & comparison'),
    h(
      'div',
      { className: 'disclosure-body' },
      q.expectedOutput
        ? h('div', { className: 'callout callout-teal' }, h('span', { className: 'callout-title' }, 'Expected Output'), h('pre', { className: 'code-pre' }, h('code', null, q.expectedOutput)))
        : null,
      q.modelAnswer
        ? h(
            'div',
            { className: 'callout callout-teal' },
            h('span', { className: 'callout-title' }, 'Model Answer'),
            h('p', null, inlineProse(q.modelAnswer))
          )
        : null,
      q.keyPoints && q.keyPoints.length > 0
        ? h(
            'div',
            { className: 'stack-sm' },
            h('strong', null, 'Key points to cover:'),
            proseList(q.keyPoints)
          )
        : null,
      q.solutionCode
        ? createCodeBlock({
            code: q.solutionCode,
            language: q.language ?? 'js',
            label: q.type === 'conceptual' ? 'Illustrative Example' : 'Reference Solution',
            role: 'fix',
            verification: q.verification,
          })
        : null,
      h('p', null, inlineProse(q.solutionExplanation)),
      q.alternativeSolution
        ? createCodeBlock({
            code: q.alternativeSolution,
            language: q.language ?? 'js',
            label: 'Alternative Approach',
            role: 'alternative',
            verification: q.verification,
          })
        : null,
      q.alternativeComparison
        ? h('p', { className: 'manifesto-desc' }, h('strong', null, 'Trade-off comparison: '), inlineProse(q.alternativeComparison))
        : null,
      q.complexity ? h('p', null, h('strong', null, 'Complexity: '), inlineProse(q.complexity)) : null,
      q.commonMistakes && q.commonMistakes.length > 0
        ? h(
            'div',
            { className: 'callout callout-amber' },
            h('span', { className: 'callout-title' }, 'Common mistakes to watch for'),
            proseList(q.commonMistakes)
          )
        : null,
      q.references && q.references.length > 0
        ? h(
            'p',
            { className: 'manifesto-desc' },
            'References: ',
            renderReferenceLinks(q.references)
          )
        : null,
      q.testCases && q.testCases.length > 0
        ? h(
            'div',
            { className: 'table-wrap' },
            h(
              'table',
              { className: 'data-table' },
              h('caption', null, 'Manual Test Cases (verify by hand or in your own editor)'),
              h('thead', null, h('tr', null, h('th', null, 'Input'), h('th', null, 'Expected'), h('th', null, 'Note'))),
              h(
                'tbody',
                null,
                ...q.testCases.map((tc) =>
                  h('tr', null, h('td', null, h('code', null, tc.input)), h('td', null, h('code', null, tc.expected)), h('td', null, inlineProse(tc.note ?? '—')))
                )
              )
            )
          )
        : null,
      q.selfCheckRubric && q.selfCheckRubric.length > 0
        ? h(
            'div',
            { className: 'stack-sm' },
            h('strong', null, 'Manual self-check rubric:'),
            proseList(q.selfCheckRubric)
          )
        : null,
      h(
        'p',
        { className: 'manifesto-desc' },
        'Use your saved reasoning to compare the mechanism, prediction, or root cause. Revealing a reference answer does not record mastery.'
      )
    )
  ) as HTMLDetailsElement;

  solutionDetails.addEventListener('toggle', () => {
    if (solutionDetails.open) progressStore.markSolutionRevealed(q.id);
  });

  card.appendChild(solutionDetails);

  // Self-assessment confidence selector
  const currentSelf = progressStore.getState().selfAssessedQuestions[q.id];
  const confHost = h('div', { className: 'row-wrap' });
  const renderConf = (level?: ConfidenceLevel) => {
    confHost.replaceChildren(
      h('span', { className: 'manifesto-desc' }, 'What feels true right now?'),
      ...(['low', 'medium', 'high'] as ConfidenceLevel[]).map((lvl) =>
        h(
          'button',
          {
            type: 'button',
            className: 'pill',
            'aria-pressed': String(level === lvl),
            onClick: () => {
              progressStore.setQuestionSelfAssessment(q.id, lvl);
              renderConf(lvl);
            },
          },
          lvl === 'low' ? 'Revisit the mechanism' : lvl === 'medium' ? 'Can predict with a hint' : 'Solid'
        )
      )
    );
  };
  renderConf(currentSelf);
  card.appendChild(confHost);

  return card;
}
