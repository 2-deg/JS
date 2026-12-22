import { EXTRA_DIAGRAMS_BY_ID } from '../data/diagrams-extra';
import { getLabSimById } from '../data/lab-sims';
import type { CuriosityJourney, DiagramId } from '../types/schema';
import { h } from '../utils/dom';
import { inlineProse, proseParagraph } from '../utils/prose';
import { renderConceptDiagram } from './conceptDiagram';
import { createDiagramViewer, DIAGRAM_SPECS } from './diagramViewer';
import { createLabPlayer } from './labEngine';
import { renderCastAvatar } from './storyCast';

export function journeyIncludesDiagram(journey: CuriosityJourney | undefined, id: string): boolean {
  return Boolean(
    journey &&
      (journey.diagramIds?.includes(id) || journey.scenes.some((scene) => scene.diagramId === id))
  );
}

/** Return every predefined experiment attached to a journey, without duplicates. */
export function journeyLabIds(journey: CuriosityJourney | undefined): string[] {
  if (!journey) return [];
  return Array.from(new Set([...(journey.labId ? [journey.labId] : []), ...(journey.labIds ?? [])]));
}

export interface CuriosityJourneyOptions {
  /** The lesson opening can own the experiment when it is the first thing to try. */
  includeLab?: boolean;
  /** Keep a remaining experiment out of the journey when the opening renders it. */
  excludeLabIds?: string[];
}

function renderJourneyDiagram(id: string): HTMLElement | null {
  const extra = EXTRA_DIAGRAMS_BY_ID[id];
  if (extra) return renderConceptDiagram(extra);
  if (Object.prototype.hasOwnProperty.call(DIAGRAM_SPECS, id)) {
    return createDiagramViewer(id as DiagramId);
  }
  return null;
}

function sceneObservation(text: string): HTMLElement {
  return h('p', { className: 'callout callout-teal' }, h('strong', null, 'Notice: '), inlineProse(text));
}

function sceneFailure(text: string): HTMLElement {
  return h('p', { className: 'callout callout-amber' }, h('strong', null, 'What could go wrong: '), inlineProse(text));
}

function sceneNotation(scene: CuriosityJourney['scenes'][number]): HTMLElement[] {
  return [
    ...(scene.speech ? [h('blockquote', { className: 'speech-bubble' }, inlineProse(scene.speech))] : []),
    ...(scene.caption ? [h('p', { className: 'comic-caption' }, inlineProse(scene.caption))] : []),
  ];
}

/**
 * Render a predefined story as an inspectable scene player or a continuous
 * format-specific view. Every experiment is local authored content; no learner
 * supplied code is evaluated.
 */
export function renderCuriosityJourney(
  journey: CuriosityJourney,
  scope: 'lesson' | 'chapter' = 'lesson',
  options: CuriosityJourneyOptions = {}
): HTMLElement {
  let index = 0;
  const sceneHost = h('div', { className: 'curiosity-scene', 'aria-live': 'polite' });
  const status = h('span', { className: 'badge badge-core' });
  const previous = h('button', { type: 'button', className: 'btn btn-sm' }, '← Previous scene');
  const next = h('button', { type: 'button', className: 'btn btn-sm btn-primary' }, 'Next scene →');

  const sceneButtons = journey.scenes.map((scene, sceneIndex) =>
    h(
      'button',
      {
        type: 'button',
        className: 'curiosity-scene-button',
        'aria-pressed': 'false',
        onClick: () => {
          index = sceneIndex;
          renderScene();
        },
      },
      h('span', { className: 'curiosity-scene-number' }, String(sceneIndex + 1)),
      inlineProse(scene.label)
    )
  );

  const renderScene = () => {
    const scene = journey.scenes[index];
    if (!scene) return;
    status.textContent = `${index + 1} / ${journey.scenes.length}`;
    previous.disabled = index === 0;
    next.disabled = index === journey.scenes.length - 1;
    sceneButtons.forEach((button, buttonIndex) => {
      const active = buttonIndex === index;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    const diagram = scene.diagramId ? renderJourneyDiagram(scene.diagramId) : null;
    const content: Array<Node | null> = [
      h(
        'div',
        { className: 'curiosity-scene-heading' },
        scene.speaker ? renderCastAvatar(scene.speaker, scene.mood ?? 'curious', 52) : null,
        h(
          'div',
          { className: 'stack-xs' },
          h('span', { className: 'eyebrow' }, inlineProse(scene.label)),
          h('h3', null, inlineProse(scene.title))
        )
      ),
      proseParagraph(scene.narrative),
      ...sceneNotation(scene),
      h(
        'div',
        { className: 'callout callout-teal' },
        h('span', { className: 'callout-title' }, 'Notice this'),
        h('p', null, inlineProse(scene.observation))
      ),
      scene.failure
        ? h(
            'div',
            { className: 'callout callout-amber' },
            h('span', { className: 'callout-title' }, 'What could go wrong'),
            h('p', null, inlineProse(scene.failure))
          )
        : null,
      diagram ? h('div', { className: 'curiosity-scene-diagram' }, diagram) : null,
    ];
    sceneHost.replaceChildren(...content.filter((child): child is Node => child !== null));
  };

  previous.addEventListener('click', () => {
    if (index > 0) {
      index -= 1;
      renderScene();
    }
  });
  next.addEventListener('click', () => {
    if (index < journey.scenes.length - 1) {
      index += 1;
      renderScene();
    }
  });

  const sceneDiagramIds = new Set<string>(
    journey.scenes
      .map((scene) => scene.diagramId)
      .filter((id): id is string => typeof id === 'string')
  );
  const additionalDiagrams = (journey.diagramIds ?? [])
    .filter((id) => !sceneDiagramIds.has(id))
    .map((id) => renderJourneyDiagram(id))
    .filter((diagram): diagram is HTMLElement => diagram !== null);

  const presentation = journey.presentation ?? 'scenes';
  if (presentation === 'scenes') renderScene();

  const renderedSceneDiagramIds = new Set<string>();
  const diagramHost = (scene: CuriosityJourney['scenes'][number]) => {
    if (!scene.diagramId || renderedSceneDiagramIds.has(scene.diagramId)) return null;
    renderedSceneDiagramIds.add(scene.diagramId);
    const diagram = renderJourneyDiagram(scene.diagramId);
    return diagram ? h('div', { className: 'curiosity-scene-diagram' }, diagram) : null;
  };
  const comicView = () => h(
    'div',
    { className: 'curiosity-comic-grid' },
    ...journey.scenes.map((scene, sceneIndex) =>
      h(
        'article',
        { className: 'comic-panel curiosity-comic-panel' },
        h(
          'div',
          { className: 'comic-panel-top' },
          h('span', { className: 'badge' }, String(sceneIndex + 1)),
          h('span', { className: 'comic-speaker' }, inlineProse(scene.label))
        ),
          h(
            'div',
            { className: 'comic-scene' },
            scene.speaker ? renderCastAvatar(scene.speaker, scene.mood ?? 'curious', 64) : null,
            h('h3', null, inlineProse(scene.title)),
            ...sceneNotation(scene),
            proseParagraph(scene.narrative),
            sceneObservation(scene.observation)
          ),
          scene.failure ? sceneFailure(scene.failure) : null,
          diagramHost(scene)
      )
    )
  );
  const timelineView = () => h(
    'ol',
    { className: 'curiosity-timeline-list' },
    ...journey.scenes.map((scene, sceneIndex) =>
      h(
        'li',
        { className: 'curiosity-timeline-item' },
        h('span', { className: 'curiosity-scene-number' }, String(sceneIndex + 1)),
        h('div', { className: 'stack-xs' }, h('span', { className: 'eyebrow' }, inlineProse(scene.label)), h('h3', null, inlineProse(scene.title))),
        proseParagraph(scene.narrative),
        ...sceneNotation(scene),
        sceneObservation(scene.observation),
        scene.failure ? sceneFailure(scene.failure) : null,
        diagramHost(scene)
      )
    )
  );
  const comparisonView = () => h(
    'div',
    { className: 'curiosity-decision-grid' },
    ...journey.scenes.map((scene, sceneIndex) =>
      h(
        'article',
        { className: 'curiosity-decision-card' },
        h('span', { className: 'badge' }, `Decision ${sceneIndex + 1}`),
        h('span', { className: 'eyebrow' }, inlineProse(scene.label)),
        h('h3', null, inlineProse(scene.title)),
        proseParagraph(scene.narrative),
        ...sceneNotation(scene),
        sceneObservation(scene.observation),
        scene.failure ? sceneFailure(scene.failure) : null,
        diagramHost(scene)
      )
    )
  );
  const investigationView = () => h(
    'ol',
    { className: 'curiosity-evidence-list' },
    ...journey.scenes.map((scene, sceneIndex) =>
      h(
        'li',
        { className: 'curiosity-evidence-item' },
        h('span', { className: 'curiosity-scene-number' }, String(sceneIndex + 1)),
        h('div', { className: 'stack-xs' }, h('span', { className: 'eyebrow' }, inlineProse(scene.label)), h('h3', null, inlineProse(scene.title))),
        proseParagraph(scene.narrative),
        ...sceneNotation(scene),
        sceneObservation(scene.observation),
        scene.failure ? sceneFailure(scene.failure) : null,
        diagramHost(scene)
      )
    )
  );
  const galleryView = () => {
    const galleryIds = Array.from(new Set([...sceneDiagramIds, ...(journey.diagramIds ?? [])]));
    const galleryDiagrams = galleryIds
      .map((id) => renderJourneyDiagram(id))
      .filter((diagram): diagram is HTMLElement => diagram !== null);
    return h(
      'div',
      { className: 'curiosity-gallery' },
      h(
        'div',
        { className: 'curiosity-gallery-notes' },
        ...journey.scenes.map((scene) =>
          h(
            'article',
            { className: 'sheet-flat' },
            h('span', { className: 'eyebrow' }, inlineProse(scene.label)),
            h('h3', null, inlineProse(scene.title)),
            proseParagraph(scene.narrative),
            ...sceneNotation(scene),
            sceneObservation(scene.observation),
            scene.failure ? sceneFailure(scene.failure) : null
          )
        )
      ),
      h('div', { className: 'stack-md' }, ...galleryDiagrams)
    );
  };
  const storyView =
    presentation === 'comic'
      ? comicView()
      : presentation === 'timeline'
        ? timelineView()
        : presentation === 'gallery'
          ? galleryView()
          : presentation === 'comparison'
            ? comparisonView()
            : presentation === 'investigation'
              ? investigationView()
              : h(
                  'div',
                  { className: `curiosity-player curiosity-player-${presentation}` },
                  sceneHost,
                  h('div', { className: 'curiosity-controls' }, previous, status, next)
                );

  const excludedLabs = new Set(options.excludeLabIds ?? []);
  const labs = options.includeLab === false
    ? []
    : journeyLabIds(journey)
        .filter((id) => !excludedLabs.has(id))
        .map((id) => getLabSimById(id))
        .filter((lab): lab is NonNullable<typeof lab> => Boolean(lab));
  const openingLab = options.excludeLabIds?.[0] ? getLabSimById(options.excludeLabIds[0]) : undefined;
  const featuredLab = labs[0] ?? openingLab;
  const hasExperiment = Boolean(featuredLab) && (options.includeLab !== false || Boolean(openingLab));
  return h(
    'section',
    {
      className: `chapter-section curiosity-journey curiosity-${presentation}`,
      'data-presentation': presentation,
      id: scope === 'chapter' ? 'sec-curiosity' : 'lesson-curiosity',
      'data-reading-section': scope === 'lesson' ? 'lesson-curiosity' : undefined,
      'data-reading-label': scope === 'lesson' ? 'Investigate' : undefined,
    },
    h('span', { className: 'section-index' }, scope === 'chapter' ? 'Chapter investigation' : 'Investigate'),
    h('h2', null, inlineProse(journey.title)),
    proseParagraph(journey.premise, 'manifesto-desc'),
    presentation === 'scenes'
      ? h(
          'div',
          { className: 'curiosity-timeline', role: 'group', 'aria-label': `${journey.title} scenes` },
          ...sceneButtons
        )
      : null,
    storyView,
    labs.length > 0
      ? h(
          'div',
          { className: 'curiosity-lab' },
          h('span', { className: 'eyebrow' }, 'Predefined experiments · nothing you write is executed'),
          ...labs.map((lab) => createLabPlayer(lab))
        )
      : null,
    presentation !== 'gallery' && additionalDiagrams.length > 0
      ? h(
          'details',
          { className: 'lesson-details curiosity-extra-diagrams' },
          h('summary', null, `Open ${additionalDiagrams.length} more visual${additionalDiagrams.length === 1 ? '' : 's'}`),
          h('div', { className: 'stack-md' }, ...additionalDiagrams)
        )
      : null,
    journey.comparison
      ? h(
          'div',
          { className: 'curiosity-comparison' },
          h('h3', null, inlineProse(journey.comparison.title)),
          h(
            'div',
            { className: 'grid-2' },
            h('div', { className: 'sheet-flat' }, h('h4', null, 'A'), proseParagraph(journey.comparison.left)),
            h('div', { className: 'sheet-flat' }, h('h4', null, 'B'), proseParagraph(journey.comparison.right))
          ),
          h('p', { className: 'callout callout-teal' }, h('strong', null, 'The useful distinction: '), inlineProse(journey.comparison.takeaway))
        )
      : null,
    h(
      'div',
      { className: `curiosity-exploration${presentation === 'investigation' ? ' curiosity-investigation-steps' : ''}` },
      h('h3', null, hasExperiment ? 'Try it inside Trace' : 'Follow your curiosity'),
      h('p', null, inlineProse(journey.exploration.prompt)),
      featuredLab && hasExperiment
        ? h(
            'p',
            { className: 'manifesto-desc' },
            inlineProse(`Use ${featuredLab.title} to test your prediction. The experiment is predefined; you are not running or changing code.`)
          )
        : null,
      h('ol', { className: 'clean-list' }, ...journey.exploration.steps.map((step) => h('li', null, inlineProse(step))))
    )
  );
}
