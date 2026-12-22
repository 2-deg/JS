import { EXTRA_DIAGRAMS_BY_ID } from '../data/diagrams-extra';
import type { CuriosityJourney, DiagramId } from '../types/schema';
import { h } from '../utils/dom';
import { renderConceptDiagram } from './conceptDiagram';
import { createDiagramViewer, DIAGRAM_SPECS } from './diagramViewer';
import { renderCastAvatar } from './storyCast';

export function journeyIncludesDiagram(journey: CuriosityJourney | undefined, id: string): boolean {
  return Boolean(
    journey &&
      (journey.diagramIds?.includes(id) || journey.scenes.some((scene) => scene.diagramId === id))
  );
}

function renderJourneyDiagram(id: string): HTMLElement | null {
  const extra = EXTRA_DIAGRAMS_BY_ID[id];
  if (extra) return renderConceptDiagram(extra);
  if (Object.prototype.hasOwnProperty.call(DIAGRAM_SPECS, id)) {
    return createDiagramViewer(id as DiagramId);
  }
  return null;
}

/**
 * Renders a predefined story as an inspectable scene player. Every scene is
 * local content: learners can move through it without executing their code.
 */
export function renderCuriosityJourney(
  journey: CuriosityJourney,
  scope: 'lesson' | 'chapter' = 'lesson'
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
      scene.label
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
          h('span', { className: 'eyebrow' }, scene.label),
          h('h3', null, scene.title)
        )
      ),
      h('p', { className: 'lesson-prose' }, scene.narrative),
      h(
        'div',
        { className: 'callout callout-teal' },
        h('span', { className: 'callout-title' }, 'Notice this'),
        h('p', null, scene.observation)
      ),
      scene.failure
        ? h(
            'div',
            { className: 'callout callout-amber' },
            h('span', { className: 'callout-title' }, 'What could go wrong'),
            h('p', null, scene.failure)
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

  const sceneDiagramIds = new Set(journey.scenes.map((scene) => scene.diagramId).filter(Boolean));
  const additionalDiagrams = (journey.diagramIds ?? [])
    .filter((id) => !sceneDiagramIds.has(id))
    .map((id) => renderJourneyDiagram(id))
    .filter((diagram): diagram is HTMLElement => diagram !== null);

  renderScene();

  return h(
    'section',
    {
      className: 'chapter-section curiosity-journey',
      id: scope === 'chapter' ? 'sec-curiosity' : 'lesson-curiosity',
    },
    h('span', { className: 'section-index' }, scope === 'chapter' ? 'Chapter curiosity arc' : 'Curiosity journey'),
    h('h2', null, journey.title),
    h('p', { className: 'manifesto-desc' }, journey.premise),
    h(
      'div',
      { className: 'curiosity-timeline', role: 'group', 'aria-label': `${journey.title} scenes` },
      ...sceneButtons
    ),
    h(
      'div',
      { className: 'curiosity-player' },
      sceneHost,
      h('div', { className: 'curiosity-controls' }, previous, status, next)
    ),
    additionalDiagrams.length > 0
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
          h('h3', null, journey.comparison.title),
          h(
            'div',
            { className: 'grid-2' },
            h('div', { className: 'sheet-flat' }, h('h4', null, 'A'), h('p', null, journey.comparison.left)),
            h('div', { className: 'sheet-flat' }, h('h4', null, 'B'), h('p', null, journey.comparison.right))
          ),
          h('p', { className: 'callout callout-teal' }, h('strong', null, 'The useful distinction: '), journey.comparison.takeaway)
        )
      : null,
    h(
      'div',
      { className: 'curiosity-exploration' },
      h('h3', null, 'Follow your curiosity'),
      h('p', null, journey.exploration.prompt),
      h('ol', { className: 'clean-list' }, ...journey.exploration.steps.map((step) => h('li', null, step)))
    )
  );
}
