import { CAST_BY_ID } from '../data/characters';
import { getExtraStoryboardsForChapter } from '../data/characters-extra';
import { getLabSimById } from '../data/lab-sims';
import { SOURCES } from '../data/sources';
import type { CodeExample, ConceptLesson } from '../types/schema';
import { h, type DomChild } from '../utils/dom';
import { inlineProse, proseBlocks, proseList, proseParagraph } from '../utils/prose';
import { createCodeBlock } from './codeBlock';
import {
  journeyIncludesDiagram,
  journeyLabIds,
  renderCuriosityJourney,
} from './curiosityJourney';
import { createDiagramViewer } from './diagramViewer';
import { createLabPlayer } from './labEngine';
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
      h('p', { className: 'comic-speech' }, '“', inlineProse(doodle.speech), '”'),
      h('p', { className: 'inline-doodle-caption' }, inlineProse(doodle.caption))
    )
  );
}

function codeBlock(example: CodeExample): HTMLElement {
  return createCodeBlock({
    code: example.code,
    language: example.language,
    label: example.label,
    role: example.role,
    runtimeLabel: example.runtimeLabel,
    verification: example.verification,
    caption: example.caption,
    annotations: example.annotations,
    expectedOutput: example.expectedOutput,
    stateTable: example.stateTable,
  });
}

export function renderLessonCard(lesson: ConceptLesson, partNumber?: number): HTMLElement {
  return h(
    'article',
    { className: 'lesson-index-card chapter-part-card' },
    h(
      'div',
      { className: 'row-between' },
      h(
        'div',
        { className: 'row-wrap' },
        h('span', { className: 'badge badge-core' }, lesson.id),
        partNumber ? h('span', { className: 'badge' }, `Part ${partNumber}`) : null,
        h('span', { className: 'badge' }, lesson.tier)
      ),
      h('span', { className: 'badge' }, `~${lesson.readingMinutes} min`)
    ),
    h('h3', { className: 'lesson-index-title' }, h('a', { href: `/lessons/${lesson.id.toLowerCase()}` }, inlineProse(lesson.title))),
    h('p', { className: 'lesson-index-desc' }, h('strong', null, 'This part asks: '), inlineProse(lesson.openingProblem.question)),
    h(
      'div',
      { className: 'row-between' },
      h('span', { className: 'mono-meta' }, 'A new question, then a new piece of the model'),
      h('a', { href: `/lessons/${lesson.id.toLowerCase()}`, className: 'btn btn-sm' }, 'Read this part →')
    )
  );
}

type OpeningKind = 'code' | 'experiment' | 'conversation' | 'website' | 'mystery';

const OPENING_LABELS: Record<OpeningKind, string> = {
  code: 'Start with an unexpected snippet',
  experiment: 'Start with a predefined experiment',
  conversation: 'Start with a conversation',
  website: 'Start with a real interface',
  mystery: 'Start with a question',
};

const CORE_TITLES: Record<OpeningKind, string> = {
  code: 'What the snippet reveals',
  experiment: 'What changed, and why',
  conversation: 'The idea behind the conversation',
  website: 'From the interface to the mechanism',
  mystery: 'The idea behind the question',
};

function chooseOpeningKind(lesson: ConceptLesson): OpeningKind {
  const journey = lesson.curiosity;
  const labIds = journeyLabIds(journey);
  // These are deliberate authoring choices, not a rule applied to every lesson.
  const experimentFirst = new Set([
    'LES-02-02', 'LES-02-04', 'LES-03-01', 'LES-04-02', 'LES-08-03',
    'LES-09-01', 'LES-10-04', 'LES-11-05', 'LES-12-01', 'LES-14-02',
    'LES-15-02', 'LES-16-02', 'LES-17-02', 'LES-18-03',
  ]);
  if (labIds.length > 0 && experimentFirst.has(lesson.id)) return 'experiment';
  if (journey?.presentation === 'comic' || lesson.doodle) return 'conversation';
  if (
    ['CH09', 'CH10', 'CH14', 'CH15', 'CH18'].includes(lesson.chapterId) ||
    /website|interface|production|checkout|browser/i.test(lesson.realWorldUse)
  ) return 'website';
  const firstExample = lesson.examples[0];
  if (firstExample?.language === 'js' && /(console\.log|function|const |let |=>|await |fetch\()/.test(firstExample.code)) {
    return 'code';
  }
  return 'mystery';
}

function readingSection(
  id: string,
  label: string,
  title: DomChild,
  children: Array<Node | string | null | undefined | false>,
  className = ''
): HTMLElement {
  return h(
    'section',
    {
      className: `chapter-section ${className}`.trim(),
      id,
      'data-reading-section': id,
      'data-reading-label': label,
    },
    h('span', { className: 'section-index' }, label),
    h('h2', null, title),
    ...children
  );
}

function predictionControls(question: string, reveal: string): HTMLElement {
  const revealBox = h('div', { className: 'callout callout-teal', hidden: true }, proseBlocks(reveal, 'lesson-prose'));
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
        revealBtn.textContent = nextOpen ? 'Hide the explanation' : 'Reveal the explanation';
      },
    },
    'Reveal the explanation'
  );
  return h(
    'div',
    { className: 'callout callout-amber stack-sm prediction-prompt' },
    h('span', { className: 'callout-title' }, 'Pause and predict'),
    h('p', null, inlineProse(question)),
    revealBtn,
    revealBox
  );
}

function openingVisual(lesson: ConceptLesson, kind: OpeningKind, anchor: CodeExample | undefined): HTMLElement | null {
  if (kind === 'code' && anchor) {
    return h('div', { className: 'lesson-opening-code' }, codeBlock(anchor));
  }
  if (kind === 'experiment') {
    const labId = journeyLabIds(lesson.curiosity)[0];
    const lab = labId ? getLabSimById(labId) : undefined;
    if (lab) {
      return h(
        'div',
        { className: 'lesson-opening-experiment' },
        h('span', { className: 'eyebrow' }, 'A predefined experiment · no code is run'),
        createLabPlayer(lab)
      );
    }
  }
  if (kind === 'conversation') {
    const scene = lesson.curiosity?.scenes[0];
    if (scene) {
      return h(
        'div',
        { className: 'lesson-conversation-opening' },
        h(
          'div',
          { className: 'curiosity-scene-heading' },
          scene.speaker ? renderCastAvatar(scene.speaker, scene.mood ?? 'curious', 52) : null,
          h('div', { className: 'stack-xs' }, h('span', { className: 'eyebrow' }, scene.label), h('h3', null, scene.title))
        ),
        proseParagraph(scene.narrative),
        h('p', { className: 'callout callout-teal' }, h('strong', null, 'Notice: '), inlineProse(scene.observation))
      );
    }
  }
  if (kind === 'website') {
    return h(
      'div',
      { className: 'callout callout-teal real-world-opening' },
      h('span', { className: 'callout-title' }, 'A real interface to investigate'),
      proseParagraph(lesson.realWorldUse)
    );
  }
  return null;
}

function renderCore(lesson: ConceptLesson, kind: OpeningKind): HTMLElement {
  return readingSection(
    'lesson-core',
    'Understand',
    CORE_TITLES[kind],
    [
      proseBlocks(lesson.whatItIs),
      proseParagraph(lesson.whyItExists),
      lesson.doodle ? renderInlineDoodle(lesson.doodle) : null,
      (() => {
        const strips = getExtraStoryboardsForChapter(lesson.chapterId);
        if (strips.length === 0) return null;
        return h(
          'details',
          { className: 'lesson-details' },
          h('summary', null, `More Trace Crew conversations (${lesson.chapterId})`),
          h('div', { className: 'stack-md' }, ...strips.map((strip) => createComicStrip(strip)))
        );
      })(),
    ]
  );
}

function renderAnalogy(lesson: ConceptLesson): HTMLElement | null {
  if (!lesson.analogy) return null;
  return readingSection(
    'lesson-analogy',
    'Picture it',
    inlineProse(`A useful picture: ${lesson.analogy.title}`),
    [
      h(
        'div',
        { className: 'table-wrap' },
        h(
          'table',
          { className: 'data-table' },
          h('thead', null, h('tr', null, h('th', null, 'In the picture'), h('th', null, 'In JavaScript'))),
          h('tbody', null, ...lesson.analogy.mapping.map((mapping) => h('tr', null, h('td', null, inlineProse(mapping.part)), h('td', null, inlineProse(mapping.concept)))))
        )
      ),
      h('div', { className: 'callout callout-amber' }, h('span', { className: 'callout-title' }, 'Where the picture stops'), proseParagraph(lesson.analogy.whereItBreaks)),
    ]
  );
}

function renderMechanism(lesson: ConceptLesson, kind: OpeningKind): HTMLElement {
  const diagram = lesson.diagramId && !journeyIncludesDiagram(lesson.curiosity, lesson.diagramId)
    ? createDiagramViewer(lesson.diagramId)
    : null;
  return readingSection(
    'lesson-internals',
    'Explain',
    kind === 'code' ? 'The mechanism behind the result' : 'Why it behaves this way',
    [
      proseBlocks(lesson.internals),
      diagram,
      lesson.syntax
        ? h(
            'details',
            { className: 'lesson-details' },
            h('summary', null, 'Syntax and precise terms'),
            h(
              'div',
              { className: 'stack-sm' },
              h('h3', null, 'Syntax pattern'),
              createCodeBlock({ code: lesson.syntax.pattern, language: 'js', label: 'Syntax', runtimeLabel: 'Grammar' }),
              proseParagraph(lesson.syntax.summary),
              lesson.syntax.parametersOrParts?.length
                ? h(
                    'ul',
                    { className: 'clean-list prose-list' },
                    ...lesson.syntax.parametersOrParts.map((part) =>
                      h('li', null, h('code', null, part.name), ' — ', inlineProse(part.detail))
                    )
                  )
                : null,
              lesson.syntax.returns ? h('p', null, h('strong', null, 'Returns: '), inlineProse(lesson.syntax.returns)) : null
            )
          )
        : null,
    ]
  );
}

function renderCode(lesson: ConceptLesson, anchor: CodeExample | undefined): HTMLElement | null {
  const examples = lesson.examples.filter((example) => example !== anchor);
  if (examples.length === 0 && !lesson.manualTrace) return null;
  return readingSection(
    'lesson-code',
    'Trace',
    examples.length > 0 ? 'Follow the code' : 'Trace the execution',
    [
      ...examples.map((example) => codeBlock(example)),
      lesson.manualTrace
        ? h(
            'details',
            { className: 'lesson-details manual-trace', open: true },
            h('summary', null, inlineProse(`Manual trace: ${lesson.manualTrace.title}`)),
            proseParagraph(lesson.manualTrace.runtimeNote, 'manifesto-desc'),
            h(
              'ol',
              { className: 'trace-list' },
              ...lesson.manualTrace.steps.map((step) =>
                h(
                  'li',
                  { className: 'trace-step' },
                  h('strong', null, `Step ${step.step} — `, inlineProse(step.label), ': '),
                  inlineProse(step.detail),
                  step.stateSnapshot ? h('div', { className: 'trace-snap' }, h('code', null, step.stateSnapshot)) : null
                )
              )
            )
          )
        : null,
    ]
  );
}

function renderEngineering(lesson: ConceptLesson, kind: OpeningKind): HTMLElement {
  const crossCutting = lesson.crossCutting
    ? [
        lesson.crossCutting.performance ? `Performance: ${lesson.crossCutting.performance}` : null,
        lesson.crossCutting.security ? `Security: ${lesson.crossCutting.security}` : null,
        lesson.crossCutting.accessibility ? `Accessibility: ${lesson.crossCutting.accessibility}` : null,
        lesson.crossCutting.compatibility ? `Compatibility: ${lesson.crossCutting.compatibility}` : null,
      ].filter((item): item is string => Boolean(item))
    : [];
  return readingSection(
    'lesson-engineering',
    'Go deeper',
    'When this changes the engineering choice',
    [
      h(
        'details',
        { className: 'lesson-details depth-disclosure' },
        h('summary', null, 'Trade-offs, mistakes, edge cases, and real-world consequences'),
        h(
          'div',
          { className: 'stack-md' },
          h('div', { className: 'grid-2' },
            h('div', { className: 'callout callout-teal' }, h('span', { className: 'callout-title' }, 'When to use'), proseList(lesson.whenToUse)),
            h('div', { className: 'callout callout-amber' }, h('span', { className: 'callout-title' }, 'When not to use'), proseList(lesson.whenNotToUse))
          ),
          lesson.alternatives.length > 0
            ? h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'Alternative approaches'), proseList(lesson.alternatives.map((alternative) => `${alternative.name}: ${alternative.tradeoffs}`)))
            : null,
          lesson.advantages?.length || lesson.disadvantages?.length
            ? h(
                'div',
                { className: 'grid-2' },
                lesson.advantages?.length ? h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'Advantages'), proseList(lesson.advantages)) : null,
                lesson.disadvantages?.length ? h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'Disadvantages'), proseList(lesson.disadvantages)) : null
              )
            : null,
          h('div', { className: 'grid-2' },
            h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'Common mistakes'), proseList(lesson.commonMistakes)),
            h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'Edge cases'), proseList(lesson.edgeCases))
          ),
          kind === 'website' ? null : proseParagraph(lesson.realWorldUse),
          lesson.debugging
            ? h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'A debugging walkthrough'), h('p', null, h('strong', null, 'Symptom: '), inlineProse(lesson.debugging.symptom)), h('p', null, h('strong', null, 'Root cause: '), inlineProse(lesson.debugging.rootCause)), h('p', null, h('strong', null, 'Fix: '), inlineProse(lesson.debugging.fix)), h('p', null, h('strong', null, 'Prevention: '), inlineProse(lesson.debugging.prevention)))
            : null,
          crossCutting.length > 0 ? h('div', { className: 'sheet-flat stack-sm' }, h('h3', null, 'Cross-cutting concerns'), proseList(crossCutting)) : null,
        )
      ),
    ]
  );
}

function renderDeepDive(lesson: ConceptLesson): HTMLElement | null {
  if (!lesson.formalDefinition && !lesson.historicalMotivation) return null;
  return readingSection(
    'lesson-deep',
    'Go deeper',
    'The details behind the model',
    [
      h(
        'details',
        { className: 'lesson-details depth-disclosure' },
        h('summary', null, 'Formal definition, history, and the precise specification'),
        h(
          'div',
          { className: 'stack-md' },
          lesson.formalDefinition ? h('div', { className: 'callout' }, h('span', { className: 'callout-title' }, 'Formal definition'), proseBlocks(lesson.formalDefinition)) : null,
          lesson.historicalMotivation ? h('div', { className: 'sheet-flat' }, h('h3', null, 'Why this existed'), proseParagraph(lesson.historicalMotivation)) : null,
        )
      ),
    ]
  );
}

function renderReflection(lesson: ConceptLesson): HTMLElement {
  const sourceObjects = lesson.sources.map((id) => SOURCES.find((source) => source.id === id)).filter(Boolean);
  return readingSection(
    'lesson-summary',
    'Reflect',
    'Carry the question forward',
    [
      h('div', { className: 'callout callout-teal' }, h('span', { className: 'callout-title' }, 'The idea in one breath'), proseList(lesson.revisionSummary)),
      sourceObjects.length > 0
        ? h(
            'div',
            { className: 'row-wrap lesson-sources' },
            h('span', { className: 'mono-meta' }, 'Sources:'),
            ...sourceObjects.map((source) => source!.url
              ? h('a', { href: source!.url, target: '_blank', rel: 'noopener noreferrer', className: 'connection-link' }, inlineProse(`${source!.id} · ${source!.title}`))
              : h('a', { href: `/sources#${encodeURIComponent(source!.id)}`, className: 'badge' }, inlineProse(`${source!.id} · ${source!.title}`)))
          )
        : null,
    ]
  );
}

/**
 * Compose a lesson from the material it actually has. The opening and the
 * relative order of explanation, investigation, code, and reflection follow the
 * concept; there is no universal numbered seven-step template.
 */
export function renderConceptLessonBody(lesson: ConceptLesson): HTMLElement {
  const kind = chooseOpeningKind(lesson);
  const anchor = kind === 'code' ? lesson.examples[0] : undefined;
  const openingLabId = kind === 'experiment' ? journeyLabIds(lesson.curiosity)[0] : undefined;
  const opening = readingSection(
    'lesson-problem',
    'Begin',
    OPENING_LABELS[kind],
    [
      openingVisual(lesson, kind, anchor),
      proseParagraph(lesson.openingProblem.scenario),
      predictionControls(lesson.openingProblem.question, lesson.openingProblem.reveal),
    ],
    `lesson-opening lesson-opening-${kind}`
  );
  const core = renderCore(lesson, kind);
  const journey = lesson.curiosity
    ? renderCuriosityJourney(lesson.curiosity, 'lesson', { excludeLabIds: openingLabId ? [openingLabId] : [] })
    : null;
  const analogy = renderAnalogy(lesson);
  const code = renderCode(lesson, anchor);
  const mechanism = renderMechanism(lesson, kind);
  const engineering = renderEngineering(lesson, kind);
  const deep = renderDeepDive(lesson);
  const reflection = renderReflection(lesson);

  // The authored investigation format decides where the exploration belongs.
  // These are content-specific branches, not a required story → analogy → theory arc.
  const presentation = lesson.curiosity?.presentation;
  const blocks: Array<HTMLElement | null> = [opening, core];
  if (presentation === 'comparison') {
    blocks.push(analogy, journey, mechanism, code);
  } else if (presentation === 'gallery') {
    blocks.push(mechanism, journey, code, analogy);
  } else if (
    presentation === 'comic' || presentation === 'timeline' || presentation === 'investigation' ||
    kind === 'experiment' || kind === 'conversation'
  ) {
    blocks.push(journey, mechanism, code, analogy);
  } else if (kind === 'website') {
    blocks.push(code, mechanism, journey, analogy);
  } else {
    blocks.push(mechanism, journey, code, analogy);
  }
  blocks.push(engineering, deep, reflection);

  return h(
    'div',
    { className: 'lesson-article stack-lg', 'data-opening-kind': kind, 'data-investigation-format': presentation },
    ...blocks.filter((block): block is HTMLElement => Boolean(block))
  );
}
