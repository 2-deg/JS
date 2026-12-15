// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createDiagramViewer, DIAGRAM_SPECS } from '../src/components/diagramViewer';
import { createVisualizationById } from '../src/components/stepperWidgets';
import { CHAPTERS } from '../src/data/chapters';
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
import type { DiagramId } from '../src/types/schema';

describe('Full Page, Chapter, Diagram & Visualizer Render Smoke Test', () => {
  it('renders all 10 top-level pages without throwing', () => {
    const pages = [
      renderHomePage(),
      renderRoadmapPage(),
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
  });

  it('renders all 18 chapters (CH01–CH18) cleanly in the Chapter Reader', () => {
    expect(CHAPTERS).toHaveLength(18);
    for (const ch of CHAPTERS) {
      const view = renderChapterReaderPage(ch.slug);
      expect(view.textContent).toContain(ch.title);
      expect(view.textContent).toContain(ch.analogy.title);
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

  it('renders all 5 predefined inert JSON steppers cleanly', () => {
    expect(VISUALIZATIONS_META).toHaveLength(5);
    for (const viz of VISUALIZATIONS_META) {
      const el = createVisualizationById(viz.id);
      expect(el.textContent).toContain(viz.id);
    }
  });
});
