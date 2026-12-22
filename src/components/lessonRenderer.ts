import { CAST_BY_ID } from '../data/characters';
import { getExtraStoryboardsForChapter } from '../data/characters-extra';
import { EXTRA_DIAGRAMS } from '../data/diagrams-extra';
import { SOURCES } from '../data/sources';
import type { ConceptLesson } from '../types/schema';
import { h } from '../utils/dom';
import { createCodeBlock } from './codeBlock';
import { renderConceptDiagram } from './conceptDiagram';
import { journeyIncludesDiagram, renderCuriosityJourney } from './curiosityJourney';
import { createDiagramViewer } from './diagramViewer';
import { createComicStrip, renderCastAvatar } from './storyCast';

export function renderInlineDoodle(
  doodle: NonNullable<ConceptLesson['doodle']>
): HTMLElement {
  const cast = CAST_BY_ID[doodle.speaker];
  return h(
    'aside',
    { className: `inline-doodle comic-panel ${cast.accentClass}` },
    h('div', { className: 'inline-doodle-avatar' }, renderCastAvatar(doodle.speaker, doodle.mood)),
    h(
      'div',
      { className: 'inline-doodle-body' },
      h('span', { className: 'eyebrow' }, `${cast.name} · ${cast.role}`),
      h('p', { className: 'comic-speech' }, `“${doodle.speech}”`),
      h('p', { className: 'inline-doodle-caption' }, doodle.caption)
    )
  );
}

export function renderLessonCard(lesson: ConceptLesson): HTMLElement {
  return h(
    'article',
    { className: 'lesson-index-card' },
    h(
      'div',
      { className: 'row-between' },
      h(
        'div',
        { className: 'row-wrap' },
        h('span', { className: 'badge badge-core' }, lesson.id),
        h('span', { className: 'badge' }, lesson.tier),
        ...lesson.standardsTags.slice(0, 2).map((t) => h('span', { className: 'badge badge-spec' }, t))
      ),
      h('span', { className: 'badge' }, `~${lesson.readingMinutes} min read`)
    ),
    h('h3', { className: 'lesson-index-title' }, h('a', { href: `/lessons/${lesson.id.toLowerCase()}` }, lesson.title)),
    h('p', { className: 'lesson-index-desc' }, lesson.whatItIs),
    h(
      'div',
      { className: 'row-between' },
      h(
        'span',
        { className: 'mono-meta' },
        `${lesson.curiosity ? `${lesson.curiosity.scenes.length} scenes · ` : ''}${lesson.examples.length} annotated ex. · ${lesson.linkedQuestionIds.length} linked Qs`
      ),
      h('a', { href: `/lessons/${lesson.id.toLowerCase()}`, className: 'btn btn-sm' }, 'Open full lesson →')
    )
  );
}

export function renderConceptLessonBody(lesson: ConceptLesson): HTMLElement {
  const revealBox = h('div', { className: 'callout callout-teal', hidden: true }, h('p', null, lesson.openingProblem.reveal));
  const revealBtn = h(
    'button',
    {
      type: 'button',
      className: 'btn btn-sm',
      'aria-expanded': 'false',
      onClick: () => {
        const nextOpen = revealBox.hidden;
        revealBox.hidden = !nextOpen;
        revealBtn.setAttribute('aria-expanded', String(nextOpen));
        revealBtn.textContent = nextOpen ? 'Hide prediction' : 'Reveal explanation';
      },
    },
    'Reveal explanation'
  );

  const sourceObjects = lesson.sources.map((sid) => SOURCES.find((s) => s.id === sid)).filter(Boolean);

  return h(
    'div',
    { className: 'lesson-article stack-lg' },
    // 1. Opening real-world problem
    h(
      'section',
      { className: 'chapter-section', id: 'lesson-problem' },
      h('span', { className: 'section-index' }, 'Opening Problem'),
      h('p', { className: 'lesson-prose' }, lesson.openingProblem.scenario),
      h(
        'div',
        { className: 'callout callout-amber stack-sm' },
        h('span', { className: 'callout-title' }, 'Predict before reading'),
        h('p', null, lesson.openingProblem.question),
        revealBtn,
        revealBox
      )
    ),

    lesson.curiosity ? renderCuriosityJourney(lesson.curiosity) : null,

    // 2. Core explanation (immediate, readable)
    h(
      'section',
      { className: 'chapter-section', id: 'lesson-core' },
      h('span', { className: 'section-index' }, 'What It Is & Why It Exists'),
      h('h2', null, 'Core concept'),
      h('p', { className: 'lesson-prose' }, lesson.whatItIs),
      lesson.formalDefinition
        ? h('div', { className: 'callout' }, h('span', { className: 'callout-title' }, 'Formal definition'), h('p', null, lesson.formalDefinition))
        : null,
      h('p', { className: 'lesson-prose' }, lesson.whyItExists),
      lesson.historicalMotivation ? h('p', { className: 'lesson-prose muted' }, lesson.historicalMotivation) : null,
      lesson.doodle ? renderInlineDoodle(lesson.doodle) : null,
      (() => {
        const strips = getExtraStoryboardsForChapter(lesson.chapterId);
        if (strips.length === 0) return null;
        return h(
          'details',
          { className: 'lesson-details' },
          h('summary', null, `Read ${strips.length} Trace Crew concept comic${strips.length > 1 ? 's' : ''} (${lesson.chapterId})`),
          h('div', { className: 'stack-md' }, ...strips.map((st) => createComicStrip(st)))
        );
      })()
    ),

    // 3. Analogy + mapping + where it breaks
    lesson.analogy
      ? h(
          'section',
          { className: 'chapter-section', id: 'lesson-analogy' },
          h('span', { className: 'section-index' }, 'Mental Model'),
          h('h2', null, `Analogy: ${lesson.analogy.title}`),
          h(
            'div',
            { className: 'table-wrap' },
            h(
              'table',
              { className: 'data-table' },
              h('thead', null, h('tr', null, h('th', null, 'Analogy part'), h('th', null, 'JavaScript concept'))),
              h('tbody', null, ...lesson.analogy.mapping.map((m) => h('tr', null, h('td', null, m.part), h('td', null, m.concept))))
            )
          ),
          h('div', { className: 'callout callout-amber' }, h('span', { className: 'callout-title' }, 'Where this analogy breaks'), h('p', null, lesson.analogy.whereItBreaks))
        )
      : null,

    // 4. How it works internally + Syntax (progressive disclosure option for deep specs)
    h(
      'section',
      { className: 'chapter-section', id: 'lesson-internals' },
      h('span', { className: 'section-index' }, 'Internal Mechanism & Syntax'),
      h('h2', null, 'How it works under the hood'),
      h('p', { className: 'lesson-prose' }, lesson.internals),
      lesson.syntax
        ? h(
            'div',
            { className: 'sheet-flat stack-sm' },
            h('h3', null, 'Syntax pattern'),
            createCodeBlock({ code: lesson.syntax.pattern, language: 'js', label: 'Syntax', runtimeLabel: 'Grammar' }),
            h('p', { className: 'lesson-prose' }, lesson.syntax.summary),
            lesson.syntax.parametersOrParts && lesson.syntax.parametersOrParts.length > 0
              ? h(
                  'ul',
                  { className: 'clean-list' },
                  ...lesson.syntax.parametersOrParts.map((p) => h('li', null, h('code', null, p.name), ' — ', p.detail))
                )
              : null,
            lesson.syntax.returns ? h('p', null, h('strong', null, 'Returns: '), lesson.syntax.returns) : null
          )
        : null,
      lesson.diagramId && !journeyIncludesDiagram(lesson.curiosity, lesson.diagramId)
        ? createDiagramViewer(lesson.diagramId)
        : null,
      (() => {
        const chapterDiags = EXTRA_DIAGRAMS.filter(
          (d) =>
            d.chapterId === lesson.chapterId &&
            !d.id.startsWith('DIAG-ST') &&
            !journeyIncludesDiagram(lesson.curiosity, d.id)
        );
        if (chapterDiags.length === 0) return null;
        return h(
          'details',
          { className: 'lesson-details' },
          h('summary', null, `Inspect ${chapterDiags.length} chapter visual diagram${chapterDiags.length > 1 ? 's' : ''} (${lesson.chapterId})`),
          h('div', { className: 'stack-md' }, ...chapterDiags.map((d) => renderConceptDiagram(d)))
        );
      })()
    ),

    // 5. Annotated code examples + manual trace
    h(
      'section',
      { className: 'chapter-section', id: 'lesson-code' },
      h('span', { className: 'section-index' }, 'Annotated Examples (Click Any Numbered Line)'),
      h('h2', null, 'Step-by-step code walkthroughs'),
      ...lesson.examples.map((ex) =>
        createCodeBlock({
          code: ex.code,
          language: ex.language,
          label: ex.label,
          role: ex.role,
          runtimeLabel: ex.runtimeLabel,
          verification: ex.verification,
          caption: ex.caption,
          annotations: ex.annotations,
          expectedOutput: ex.expectedOutput,
          stateTable: ex.stateTable,
        })
      ),
      lesson.manualTrace
        ? h(
            'details',
            { className: 'lesson-details', open: true },
            h('summary', null, `Manual execution trace: ${lesson.manualTrace.title}`),
            h('p', { className: 'manifesto-desc' }, lesson.manualTrace.runtimeNote),
            h(
              'ol',
              { className: 'trace-list' },
              ...lesson.manualTrace.steps.map((st) =>
                h(
                  'li',
                  { className: 'trace-step' },
                  h('strong', null, `Step ${st.step} — ${st.label}: `),
                  st.detail,
                  st.stateSnapshot ? h('div', { className: 'trace-snap' }, h('code', null, st.stateSnapshot)) : null
                )
              )
            )
          )
        : null
    ),

    // 6. Engineering judgment (when to use, when NOT, alternatives, mistakes, edge cases)
    h(
      'section',
      { className: 'chapter-section', id: 'lesson-engineering' },
      h('span', { className: 'section-index' }, 'Engineering Judgment'),
      h('h2', null, 'When to use, trade-offs & pitfalls'),
      h(
        'div',
        { className: 'grid-2' },
        h('div', { className: 'callout callout-teal' }, h('span', { className: 'callout-title' }, 'When to use'), h('ul', null, ...lesson.whenToUse.map((x) => h('li', null, x)))),
        h('div', { className: 'callout callout-amber' }, h('span', { className: 'callout-title' }, 'When NOT to use'), h('ul', null, ...lesson.whenNotToUse.map((x) => h('li', null, x))))
      ),
      lesson.alternatives.length > 0
        ? h(
            'div',
            { className: 'sheet-flat stack-sm' },
            h('h3', null, 'Alternative approaches'),
            h('ul', { className: 'clean-list' }, ...lesson.alternatives.map((a) => h('li', null, h('strong', null, `${a.name}: `), a.tradeoffs)))
          )
        : null,
      h(
        'div',
        { className: 'grid-2' },
        h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'Common mistakes'), h('ul', null, ...lesson.commonMistakes.map((m) => h('li', null, m)))),
        h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'Edge cases'), h('ul', null, ...lesson.edgeCases.map((e) => h('li', null, e))))
      ),
      h('p', { className: 'lesson-prose' }, h('strong', null, 'Real-world website application: '), lesson.realWorldUse),
      lesson.debugging
        ? h(
            'details',
            { className: 'lesson-details' },
            h('summary', null, 'Debugging walkthrough'),
            h(
              'div',
              { className: 'stack-sm' },
              h('p', null, h('strong', null, 'Symptom: '), lesson.debugging.symptom),
              h('p', null, h('strong', null, 'Root cause: '), lesson.debugging.rootCause),
              h('p', null, h('strong', null, 'Fix: '), lesson.debugging.fix),
              h('p', null, h('strong', null, 'Prevention: '), lesson.debugging.prevention)
            )
          )
        : null,
      lesson.crossCutting
        ? h(
            'details',
            { className: 'lesson-details' },
            h('summary', null, 'Performance, security, accessibility & browser compatibility'),
            h(
              'ul',
              { className: 'clean-list' },
              lesson.crossCutting.performance ? h('li', null, h('strong', null, 'Performance: '), lesson.crossCutting.performance) : null,
              lesson.crossCutting.security ? h('li', null, h('strong', null, 'Security: '), lesson.crossCutting.security) : null,
              lesson.crossCutting.accessibility ? h('li', null, h('strong', null, 'Accessibility: '), lesson.crossCutting.accessibility) : null,
              lesson.crossCutting.compatibility ? h('li', null, h('strong', null, 'Compatibility: '), lesson.crossCutting.compatibility) : null
            )
          )
        : null
    ),

    // 7. Revision summary & references
    h(
      'section',
      { className: 'chapter-section', id: 'lesson-summary' },
      h('span', { className: 'section-index' }, 'Summary & Sources'),
      h('div', { className: 'callout callout-teal' }, h('span', { className: 'callout-title' }, 'Revision summary'), h('ul', null, ...lesson.revisionSummary.map((r) => h('li', null, r)))),
      sourceObjects.length > 0
        ? h(
            'div',
            { className: 'row-wrap' },
            h('span', { className: 'mono-meta' }, 'Sources:'),
            ...sourceObjects.map((src) => h('span', { className: 'badge' }, `${src!.id} · ${src!.title}`))
          )
        : null
    )
  );
}
