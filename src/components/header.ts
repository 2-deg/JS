import { h } from '../utils/dom';
import type { RouteMatch } from '../utils/router';
import { cycleThemeMode, getResolvedTheme } from '../utils/theme';
import {
  brandMarkSvg,
  iconBook,
  iconHome,
  iconLayers,
  iconMoon,
  iconSearch,
  iconSun,
  iconTarget,
  iconUser,
} from './icons';

export type NavGroup = 'home' | 'learn' | 'studios' | 'practice' | 'mylearning';

const PRIMARY_NAV: Array<{ id: NavGroup; href: string; label: string; icon: () => SVGSVGElement }> = [
  { id: 'home', href: '/', label: 'Home', icon: () => iconHome(18) },
  { id: 'learn', href: '/roadmap', label: 'Learn', icon: () => iconBook(18) },
  { id: 'studios', href: '/studios', label: 'Studios', icon: () => iconLayers(18) },
  { id: 'practice', href: '/practice', label: 'Practice', icon: () => iconTarget(18) },
  { id: 'mylearning', href: '/revision', label: 'My Learning', icon: () => iconUser(18) },
];

const SUB_NAV: Partial<Record<NavGroup, Array<{ href: string; label: string; match: RouteMatch['name'][] }>>> = {
  learn: [
    { href: '/roadmap', label: 'Curriculum (18 Ch)', match: ['roadmap', 'chapter', 'lesson'] },
    { href: '/atlas', label: 'Visual Atlas & Labs', match: ['atlas'] },
    { href: '/story', label: 'Trace Crew Stories', match: ['story'] },
    { href: '/glossary', label: 'Glossary (266)', match: ['glossary'] },
  ],
  studios: [
    { href: '/studios', label: 'Engineering Studios (18)', match: ['studios', 'studio'] },
    { href: '/case-studies', label: 'Before/After Demos', match: ['case-studies'] },
  ],
  practice: [
    { href: '/practice', label: 'Question Bank (668)', match: ['practice'] },
    { href: '/projects', label: 'Guided Projects (21)', match: ['projects'] },
  ],
};

export function resolveNavGroup(route: RouteMatch): NavGroup {
  switch (route.name) {
    case 'home':
      return 'home';
    case 'roadmap':
    case 'chapter':
    case 'lesson':
    case 'atlas':
    case 'story':
    case 'glossary':
      return 'learn';
    case 'studios':
    case 'studio':
    case 'case-studies':
      return 'studios';
    case 'practice':
    case 'projects':
      return 'practice';
    case 'revision':
      return 'mylearning';
    default:
      return 'home';
  }
}

export function createHeader(currentRoute: RouteMatch, onOpenSearch: () => void): HTMLElement {
  const activeGroup = resolveNavGroup(currentRoute);

  const renderThemeIcon = (btn: HTMLButtonElement) => {
    const resolved = getResolvedTheme();
    btn.replaceChildren(resolved === 'dark' ? iconSun(17) : iconMoon(17));
    const label = resolved === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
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

  const subItems = SUB_NAV[activeGroup];

  return h(
    'div',
    { className: 'header-wrapper' },
    h(
      'header',
      { className: 'site-header' },
      h(
        'div',
        { className: 'header-inner' },
        h(
          'a',
          { href: '/', className: 'brand-link', 'aria-current': currentRoute.name === 'home' ? 'page' : null },
          brandMarkSvg(),
          h('span', null, 'Trace')
        ),
        h(
          'nav',
          { className: 'primary-nav', 'aria-label': 'Primary navigation' },
          ...PRIMARY_NAV.map((item) =>
            h(
              'a',
              {
                href: item.href,
                className: 'nav-link',
                'aria-current': activeGroup === item.id ? 'page' : null,
              },
              item.label
            )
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
          themeBtn
        )
      )
    ),
    subItems
      ? h(
          'nav',
          { className: 'subnav-bar', 'aria-label': `${activeGroup} sections` },
          h(
            'div',
            { className: 'subnav-inner' },
            ...subItems.map((sub) =>
              h(
                'a',
                {
                  href: sub.href,
                  className: 'subnav-link',
                  'aria-current': sub.match.includes(currentRoute.name) ? 'page' : null,
                },
                sub.label
              )
            )
          )
        )
      : null
  );
}

export function createMobileBottomNav(currentRoute: RouteMatch): HTMLElement {
  const activeGroup = resolveNavGroup(currentRoute);
  return h(
    'nav',
    { className: 'mobile-bottom-nav', 'aria-label': 'Mobile primary navigation' },
    ...PRIMARY_NAV.map((item) =>
      h(
        'a',
        {
          href: item.href,
          className: 'mobile-tab',
          'aria-current': activeGroup === item.id ? 'page' : null,
        },
        item.icon(),
        h('span', null, item.label === 'My Learning' ? 'Progress' : item.label)
      )
    )
  );
}
