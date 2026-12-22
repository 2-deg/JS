// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createDiagramViewer, DIAGRAM_SPECS } from '../src/components/diagramViewer';
import { createLabPlayer } from '../src/components/labEngine';
import { createVisualizationById } from '../src/components/stepperWidgets';
import { CHAPTERS } from '../src/data/chapters';
import { CHAPTER_STORYBOARDS, TRACE_CREW } from '../src/data/characters';
import { LAB_SIMULATIONS } from '../src/data/lab-sims';
import { getQuestionsByChapter } from '../src/data/questions';
import { VISUALIZATIONS_META } from '../src/data/visualizations';
import { renderAtlasPage } from '../src/pages/atlas';
import { renderCaseStudiesPage } from '../src/pages/caseStudies';
import { renderChapterReaderPage } from '../src/pages/chapterReader';
import { renderGlossaryPage } from '../src/pages/glossary';
import { renderHomePage } from '../src/pages/home';
import { renderPracticePage } from '../src/pages/practice';
import { renderProjectsPage } from '../src/pages/projects';
import { renderRevisionPage } from '../src/pages/revision';
import { renderRoadmapPage } from '../src/pages/roadmap';
import { renderSourcesPage } from '../src/pages/sources';
import { renderStoryPage } from '../src/pages/story';
import type { DiagramId } from '../src/types/schema';
import { plainProse } from '../src/utils/prose';

describe('Full Page, Chapter, Diagram & Visualizer Render Smoke Test', () => {
  it('renders all 10 top-level pages without throwing', () => {
    const pages = [
      renderHomePage(),
      renderRoadmapPage(),
      renderStoryPage(),
      renderAtlasPage(),
      renderCaseStudiesPage(),
      renderPracticePage(),
      renderProjectsPage(),
      renderRevisionPage(),
      renderGlossaryPage(),
      renderSourcesPage(),
    ];
    for (const page of pages) {
      expect(page).toBeInstanceOf(HTMLElement);
      expect(page.textContent?.length).toBeGreaterThan(50);
    }
    expect(TRACE_CREW).toHaveLength(10);
    expect(Object.keys(CHAPTER_STORYBOARDS)).toHaveLength(18);
  });

  it('renders all 18 chapters (CH01–CH18) cleanly in the Chapter Reader', () => {
    expect(CHAPTERS).toHaveLength(18);
    for (const ch of CHAPTERS) {
      const view = renderChapterReaderPage(ch.slug, getQuestionsByChapter(ch.id));
      expect(view.textContent).toContain(plainProse(ch.title));
      expect(view.textContent).toContain(plainProse(ch.analogy.title));
      expect(view.querySelectorAll('[data-inert-code="true"]').length).toBeGreaterThan(0);
    }
  });

  it('renders all 19 semantic SVG diagrams with accessible title & desc', () => {
    const ids = Object.keys(DIAGRAM_SPECS) as DiagramId[];
    expect(ids).toHaveLength(19);
    for (const id of ids) {
      const fig = createDiagramViewer(id);
      const svg = fig.querySelector('svg[role="img"]');
      expect(svg).not.toBeNull();
      expect(svg?.querySelector('title')?.textContent?.length).toBeGreaterThan(0);
      expect(svg?.querySelector('desc')?.textContent?.length).toBeGreaterThan(0);
    }
  });

  it('renders all 5 bespoke steppers and all 37 concept lab simulations cleanly (42 total, 18/18 chapters)', () => {
    expect(VISUALIZATIONS_META).toHaveLength(5);
    for (const viz of VISUALIZATIONS_META) {
      const el = createVisualizationById(viz.id);
      expect(el.textContent).toContain(viz.id);
    }
    expect(LAB_SIMULATIONS).toHaveLength(57);
    expect(new Set(LAB_SIMULATIONS.map((s) => s.chapterId)).size).toBe(18);
    for (const sim of LAB_SIMULATIONS) {
      const el = createLabPlayer(sim);
      expect(el.textContent).toContain(plainProse(sim.title));
      expect(sim.frames.length).toBeGreaterThanOrEqual(2);
    }
  });
});
