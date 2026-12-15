import '@fontsource-variable/inter';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/jetbrains-mono';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/textbook.css';

import { createFooter } from './components/footer';
import { createHeader, createMobileBottomNav } from './components/header';
import { renderHomePage } from './pages/home';
import { h } from './utils/dom';
import { closeAllDialogs } from './utils/learningNav';
import { getCurrentRoute, initRouter, onRouteChange, type RouteMatch } from './utils/router';
import { initTheme } from './utils/theme';

const TITLE_MAP: Record<RouteMatch['name'], string> = {
  home: 'Trace — Learn JavaScript by Seeing How It Works',
  roadmap: '18-Chapter Roadmap — Trace',
  chapter: 'Chapter Reader — Trace',
  lesson: 'Concept Lesson — Trace',
  story: 'The Trace Crew & Storyboards — Trace',
  atlas: 'Interactive Concept Lab — Trace',
  'case-studies': 'Real-World Engineering Lab — Trace',
  studios: 'Real-World Website Engineering Studios — Trace',
  studio: 'Engineering Studio — Trace',
  practice: 'Assessment & Practice Bank — Trace',
  projects: 'Project-Based Ecosystem — Trace',
  revision: 'Personalised Mastery Dashboard — Trace',
  glossary: 'Glossary — Trace',
  sources: 'Sources, Standards & Audit — Trace',
  'not-found': 'Page Not Found — Trace',
};

async function loadPage(route: RouteMatch): Promise<HTMLElement> {
  switch (route.name) {
    case 'home':
      return renderHomePage();
    case 'roadmap': {
      const m = await import('./pages/roadmap');
      return m.renderRoadmapPage();
    }
    case 'chapter': {
      const [{ renderChapterReaderPage }, { loadQuestionsForChapter }, { loadLessonsForChapter }] = await Promise.all([
        import('./pages/chapterReader'),
        import('./data/questionsLoader'),
        import('./data/textbook'),
      ]);
      const chapterId = route.slug.toUpperCase();
      const [chapterQuestions, chapterLessons] = await Promise.all([
        loadQuestionsForChapter(route.slug),
        loadLessonsForChapter(chapterId),
      ]);
      return renderChapterReaderPage(route.slug, chapterQuestions, chapterLessons);
    }
    case 'lesson': {
      const [{ renderLessonPage }, { loadLessonById }, { loadQuestionsForChapter }] = await Promise.all([
        import('./pages/lessonPage'),
        import('./data/textbook'),
        import('./data/questionsLoader'),
      ]);
      const { lesson, siblings } = await loadLessonById(route.id);
      const chapterQuestions = lesson ? await loadQuestionsForChapter(lesson.chapterId) : [];
      const linked = lesson
        ? chapterQuestions.filter((q) => lesson.linkedQuestionIds.includes(q.id))
        : [];
      return renderLessonPage(lesson, siblings, linked, route.id);
    }
    case 'studios': {
      const m = await import('./pages/studioPage');
      return m.renderStudiosIndexPage();
    }
    case 'studio': {
      const [{ renderStudioDetailPage }, { loadStudioBySlug }] = await Promise.all([
        import('./pages/studioPage'),
        import('./data/studios'),
      ]);
      const studio = await loadStudioBySlug(route.slug);
      return renderStudioDetailPage(studio, route.slug);
    }
    case 'story': {
      const m = await import('./pages/story');
      return m.renderStoryPage();
    }
    case 'atlas': {
      const m = await import('./pages/atlas');
      return m.renderAtlasPage(route.focusId);
    }
    case 'case-studies': {
      const m = await import('./pages/caseStudies');
      return m.renderCaseStudiesPage();
    }
    case 'practice': {
      const m = await import('./pages/practice');
      return m.renderPracticePage(route.chapterId);
    }
    case 'projects': {
      const m = await import('./pages/projects');
      return m.renderProjectsPage();
    }
    case 'revision': {
      const m = await import('./pages/revision');
      return m.renderRevisionPage();
    }
    case 'glossary': {
      const m = await import('./pages/glossary');
      return m.renderGlossaryPage();
    }
    case 'sources': {
      const m = await import('./pages/sources');
      return m.renderSourcesPage();
    }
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

  let searchCtrl: { element: HTMLElement; open: () => void } | null = null;
  const openSearchLazy = async () => {
    if (!searchCtrl) {
      const m = await import('./components/searchModal');
      searchCtrl = m.createSearchModal();
      document.body.appendChild(searchCtrl.element);
    }
    searchCtrl.open();
  };

  const mainEl = h('main', { id: 'main-content', className: 'main-content', tabindex: -1 });
  const headerSlot = h('div');
  const mobileNavSlot = h('div');
  const footerEl = createFooter();

  root.replaceChildren(headerSlot, mainEl, footerEl, mobileNavSlot);

  let renderSeq = 0;
  const updateView = (route: RouteMatch) => {
    closeAllDialogs();
    const seq = ++renderSeq;
    document.title =
      route.name === 'chapter'
        ? `${route.slug.toUpperCase()} — Trace JavaScript`
        : route.name === 'lesson'
          ? `${route.id} — Trace JavaScript`
          : TITLE_MAP[route.name];
    headerSlot.replaceChildren(createHeader(route, () => void openSearchLazy()));
    mobileNavSlot.replaceChildren(createMobileBottomNav(route));

    if (route.name === 'home') {
      mainEl.replaceChildren(renderHomePage());
      return;
    }

    mainEl.replaceChildren(
      h('div', { className: 'container section' }, h('p', { className: 'manifesto-desc', 'aria-live': 'polite' }, 'Loading section…'))
    );
    void loadPage(route).then((el) => {
      if (seq === renderSeq) mainEl.replaceChildren(el);
    });
  };

  onRouteChange(updateView);
  updateView(getCurrentRoute());

  // Global Cmd/Ctrl + K search shortcut (lazy-loads search index on demand)
  document.addEventListener('keydown', (ev) => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      void openSearchLazy();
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
