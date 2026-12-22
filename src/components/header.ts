import { h } from '../utils/dom';
import type { RouteMatch } from '../utils/router';
import { cycleThemeMode, getResolvedTheme } from '../utils/theme';
import {
  brandMarkSvg,
  iconArrowRight,
  iconBook,
  iconClose,
  iconLayers,
  iconMenu,
  iconMoon,
  iconSearch,
  iconSun,
  iconTarget,
  iconUser,
} from './icons';

export type NavGroup = 'home' | 'curriculum' | 'labs' | 'projects' | 'progress';

const PRIMARY_NAV: Array<{ id: NavGroup; href: string; label: string; icon: () => SVGSVGElement }> = [
  { id: 'curriculum', href: '/roadmap', label: 'Curriculum', icon: () => iconBook(18) },
  { id: 'labs', href: '/atlas', label: 'Interactive Labs', icon: () => iconLayers(18) },
  { id: 'projects', href: '/projects', label: 'Projects', icon: () => iconTarget(18) },
  { id: 'progress', href: '/revision', label: 'My Progress', icon: () => iconUser(18) },
];

const SUB_NAV: Partial<Record<NavGroup, Array<{ href: string; label: string; match: RouteMatch['name'][] }>>> = {
  curriculum: [
    { href: '/roadmap', label: 'Curriculum', match: ['roadmap', 'chapter', 'lesson'] },
    { href: '/atlas', label: 'Visual Atlas & Labs', match: ['atlas'] },
    { href: '/story', label: 'Trace Crew Stories', match: ['story'] },
    { href: '/glossary', label: 'Glossary', match: ['glossary'] },
    { href: '/practice', label: 'Practice', match: ['practice'] },
  ],
  labs: [
    { href: '/atlas', label: 'Interactive Labs', match: ['atlas'] },
    { href: '/studios', label: 'Engineering Studios', match: ['studios', 'studio'] },
    { href: '/case-studies', label: 'Before/After Demos', match: ['case-studies'] },
  ],
  projects: [
    { href: '/projects', label: 'Guided Projects', match: ['projects'] },
    { href: '/practice', label: 'Practice', match: ['practice'] },
  ],
};

export function resolveNavGroup(route: RouteMatch): NavGroup {
  switch (route.name) {
    case 'home':
      return 'home';
    case 'roadmap':
    case 'chapter':
    case 'lesson':
    case 'story':
    case 'glossary':
    case 'practice':
      return 'curriculum';
    case 'atlas':
    case 'case-studies':
    case 'studios':
    case 'studio':
      return 'labs';
    case 'projects':
      return 'projects';
    case 'revision':
      return 'progress';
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

  // Accessible mobile drawer (native <dialog> for Escape/backdrop/focus handling)
  const drawer = h('dialog', { className: 'nav-drawer', 'aria-label': 'Site menu' }) as HTMLDialogElement;
  const closeDrawer = () => {
    if (drawer.open) drawer.close();
  };
  const drawerCloseBtn = h(
    'button',
    { type: 'button', className: 'icon-btn', 'aria-label': 'Close menu', onClick: closeDrawer },
    iconClose(18)
  );
  drawer.appendChild(
    h(
      'div',
      { className: 'drawer-head' },
      h(
        'span',
        { className: 'brand-link' },
        brandMarkSvg(),
        h('span', null, 'Trace')
      ),
      drawerCloseBtn
    )
  );
  drawer.appendChild(
    h(
      'nav',
      { className: 'drawer-links', 'aria-label': 'Menu' },
      ...PRIMARY_NAV.map((item) =>
        h(
          'a',
          {
            href: item.href,
            className: 'nav-link drawer-link',
            'aria-current': activeGroup === item.id ? 'page' : null,
            onClick: closeDrawer,
          },
          item.label,
          iconArrowRight(14)
        )
      ),
      h('span', { className: 'drawer-divider', 'aria-hidden': 'true' }),
      h(
        'a',
        { href: '/lessons/les-01-01', className: 'nav-link drawer-link drawer-link-accent', onClick: closeDrawer },
        'Start with web foundations',
        iconArrowRight(14)
      ),
      h(
        'a',
        { href: '/practice', className: 'nav-link drawer-link', onClick: closeDrawer },
        'Practice',
        iconArrowRight(14)
      ),
      h(
        'a',
        { href: '/glossary', className: 'nav-link drawer-link', onClick: closeDrawer },
        'Glossary',
        iconArrowRight(14)
      ),
      h(
        'a',
        { href: '/story', className: 'nav-link drawer-link', onClick: closeDrawer },
        'Trace Crew Stories',
        iconArrowRight(14)
      )
    )
  );

  const menuBtn = h(
    'button',
    {
      type: 'button',
      className: 'icon-btn mobile-menu-btn',
      'aria-label': 'Open menu',
      'aria-haspopup': 'dialog',
      onClick: () => {
        if (typeof drawer.showModal === 'function') drawer.showModal();
        else drawer.setAttribute('open', '');
      },
    },
    iconMenu(18)
  );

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
          themeBtn,
          menuBtn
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
      : null,
    drawer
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
        h('span', null, item.label === 'My Progress' ? 'Progress' : item.label === 'Interactive Labs' ? 'Labs' : item.label)
      )
    )
  );
}
