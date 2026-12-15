import { h } from '../utils/dom';
import type { RouteMatch } from '../utils/router';
import { cycleThemeMode, getResolvedTheme } from '../utils/theme';
import { brandMarkSvg, iconClose, iconMenu, iconMoon, iconSearch, iconSun } from './icons';

const NAV_ITEMS = [
  { href: '/roadmap', label: 'Roadmap', match: 'roadmap' },
  { href: '/story', label: 'Story', match: 'story' },
  { href: '/atlas', label: 'Concept Lab', match: 'atlas' },
  { href: '/case-studies', label: 'Eng Lab', match: 'case-studies' },
  { href: '/practice', label: 'Practice', match: 'practice' },
  { href: '/projects', label: 'Projects', match: 'projects' },
  { href: '/revision', label: 'Dashboard', match: 'revision' },
];

export function createHeader(currentRoute: RouteMatch, onOpenSearch: () => void): HTMLElement {
  const isNavActive = (match: string) => {
    if (currentRoute.name === match) return 'page';
    if (match === 'roadmap' && currentRoute.name === 'chapter') return 'page';
    return null;
  };

  const renderThemeIcon = (btn: HTMLButtonElement) => {
    const resolved = getResolvedTheme();
    btn.replaceChildren(resolved === 'dark' ? iconSun(18) : iconMoon(18));
    btn.setAttribute('aria-label', resolved === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    btn.setAttribute('title', resolved === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  };

  const themeBtn = h('button', {
    type: 'button',
    className: 'icon-btn',
    onClick: () => {
      cycleThemeMode();
      renderThemeIcon(themeBtn);
    },
  });
  renderThemeIcon(themeBtn);

  const drawer = h(
    'dialog',
    { className: 'nav-drawer', 'aria-label': 'Site navigation' },
    h(
      'div',
      { className: 'row-between' },
      h('span', { className: 'eyebrow' }, 'Navigation'),
      h(
        'button',
        {
          type: 'button',
          className: 'icon-btn',
          'aria-label': 'Close navigation menu',
          onClick: () => drawer.close(),
        },
        iconClose(18)
      )
    ),
    h(
      'nav',
      { className: 'drawer-links', 'aria-label': 'Mobile navigation' },
      ...NAV_ITEMS.map((item) =>
        h(
          'a',
          {
            href: item.href,
            className: 'nav-link',
            'aria-current': isNavActive(item.match),
            onClick: () => drawer.close(),
          },
          item.label
        )
      ),
      h(
        'a',
        {
          href: '/glossary',
          className: 'nav-link',
          'aria-current': currentRoute.name === 'glossary' ? 'page' : null,
          onClick: () => drawer.close(),
        },
        'Glossary'
      ),
      h(
        'a',
        {
          href: '/sources',
          className: 'nav-link',
          'aria-current': currentRoute.name === 'sources' ? 'page' : null,
          onClick: () => drawer.close(),
        },
        'Sources & Audit'
      )
    )
  ) as HTMLDialogElement;

  drawer.addEventListener('click', (ev) => {
    if (ev.target === drawer) drawer.close();
  });

  const menuBtn = h(
    'button',
    {
      type: 'button',
      className: 'icon-btn mobile-menu-btn',
      'aria-label': 'Open navigation menu',
      'aria-haspopup': 'dialog',
      onClick: () => drawer.showModal(),
    },
    iconMenu(18)
  );

  const header = h(
    'header',
    { className: 'site-header' },
    h(
      'div',
      { className: 'header-inner' },
      h(
        'a',
        { href: '/', className: 'brand-link', 'aria-current': currentRoute.name === 'home' ? 'page' : null },
        brandMarkSvg(),
        h('span', null, 'Trace'),
        h('span', { className: 'brand-sub' }, 'JS Mental Models')
      ),
      h(
        'nav',
        { className: 'primary-nav', 'aria-label': 'Primary navigation' },
        ...NAV_ITEMS.map((item) =>
          h('a', { href: item.href, className: 'nav-link', 'aria-current': isNavActive(item.match) }, item.label)
        )
      ),
      h(
        'div',
        { className: 'header-actions' },
        h(
          'button',
          {
            type: 'button',
            className: 'search-trigger',
            'aria-label': 'Search curriculum (Ctrl or Cmd + K)',
            onClick: onOpenSearch,
          },
          iconSearch(15),
          h('span', { className: 'search-trigger-label' }, 'Search'),
          h('kbd', null, '⌘K')
        ),
        themeBtn,
        menuBtn
      )
    ),
    drawer
  );

  return header;
}
