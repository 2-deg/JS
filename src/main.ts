import '@fontsource-variable/inter';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/jetbrains-mono';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';

import { createFooter } from './components/footer';
import { createHeader } from './components/header';
import { createSearchModal } from './components/searchModal';
import { renderAtlasPage } from './pages/atlas';
import { renderCaseStudiesPage } from './pages/caseStudies';
import { renderChapterReaderPage } from './pages/chapterReader';
import { renderGlossaryPage } from './pages/glossary';
import { renderHomePage } from './pages/home';
import { renderPracticePage } from './pages/practice';
import { renderProjectsPage } from './pages/projects';
import { renderRevisionPage } from './pages/revision';
import { renderRoadmapPage } from './pages/roadmap';
import { renderSourcesPage } from './pages/sources';
import { renderStoryPage } from './pages/story';
import { h } from './utils/dom';
import { getCurrentRoute, initRouter, onRouteChange, type RouteMatch } from './utils/router';
import { initTheme } from './utils/theme';

const TITLE_MAP: Record<RouteMatch['name'], string> = {
  home: 'Trace — Learn JavaScript by Seeing How It Works',
  roadmap: '18-Chapter Roadmap — Trace',
  chapter: 'Chapter Reader — Trace',
  story: 'The Trace Crew & Storyboards — Trace',
  atlas: 'Interactive Concept Lab — Trace',
  'case-studies': 'Real-World Engineering Lab — Trace',
  practice: 'Assessment & Practice Bank — Trace',
  projects: 'Project-Based Ecosystem — Trace',
  revision: 'Personalised Mastery Dashboard — Trace',
  glossary: 'Glossary — Trace',
  sources: 'Sources, Standards & Audit — Trace',
  'not-found': 'Page Not Found — Trace',
};

function renderPage(route: RouteMatch): HTMLElement {
  switch (route.name) {
    case 'home':
      return renderHomePage();
    case 'roadmap':
      return renderRoadmapPage();
    case 'chapter':
      return renderChapterReaderPage(route.slug);
    case 'story':
      return renderStoryPage();
    case 'atlas':
      return renderAtlasPage(route.focusId);
    case 'case-studies':
      return renderCaseStudiesPage();
    case 'practice':
      return renderPracticePage(route.chapterId);
    case 'projects':
      return renderProjectsPage();
    case 'revision':
      return renderRevisionPage();
    case 'glossary':
      return renderGlossaryPage();
    case 'sources':
      return renderSourcesPage();
    case 'not-found':
      return h(
        'div',
        { className: 'container section page-enter' },
        h(
          'div',
          { className: 'empty-state' },
          h('span', { className: 'eyebrow' }, '404'),
          h('h1', null, 'Page not found'),
          h('p', null, `Could not find "${route.path}".`),
          h(
            'div',
            { className: 'row-wrap' },
            h('a', { href: '/', className: 'btn btn-primary' }, 'Go Home'),
            h('a', { href: '/roadmap', className: 'btn' }, 'Open Roadmap')
          )
        )
      );
  }
}

function bootstrap(): void {
  const root = document.getElementById('app');
  if (!root) return;

  initTheme();
  initRouter();

  const searchModal = createSearchModal();
  document.body.appendChild(searchModal.element);

  const mainEl = h('main', { id: 'main-content', className: 'main-content', tabindex: -1 });
  const headerSlot = h('div');
  const footerEl = createFooter();

  root.replaceChildren(headerSlot, mainEl, footerEl);

  const updateView = (route: RouteMatch) => {
    document.title =
      route.name === 'chapter'
        ? `${route.slug.toUpperCase()} — Trace JavaScript`
        : TITLE_MAP[route.name];
    headerSlot.replaceChildren(createHeader(route, searchModal.open));
    mainEl.replaceChildren(renderPage(route));
  };

  onRouteChange(updateView);
  updateView(getCurrentRoute());

  // Global Cmd/Ctrl + K search shortcut
  document.addEventListener('keydown', (ev) => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      searchModal.open();
    }
  });

  // Optional read-only offline Service Worker (production only)
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Offline SW registration failure is non-fatal
      });
    });
  }
}

bootstrap();
