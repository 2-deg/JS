export type RouteMatch =
  | { name: 'home' }
  | { name: 'roadmap' }
  | { name: 'chapter'; slug: string }
  | { name: 'lesson'; id: string }
  | { name: 'story' }
  | { name: 'atlas'; focusId?: string }
  | { name: 'case-studies' }
  | { name: 'studios' }
  | { name: 'studio'; slug: string }
  | { name: 'practice'; chapterId?: string }
  | { name: 'projects' }
  | { name: 'revision' }
  | { name: 'glossary' }
  | { name: 'sources' }
  | { name: 'not-found'; path: string };

export function parseRoute(pathname: string, search = ''): RouteMatch {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  if (cleanPath === '/') return { name: 'home' };
  if (cleanPath === '/roadmap') return { name: 'roadmap' };
  if (cleanPath === '/story') return { name: 'story' };
  if (cleanPath === '/atlas') {
    const focus = params.get('viz') ?? undefined;
    return { name: 'atlas', focusId: focus };
  }
  if (cleanPath === '/case-studies') return { name: 'case-studies' };
  if (cleanPath === '/studios') return { name: 'studios' };
  if (cleanPath === '/practice') {
    const ch = params.get('chapter') ?? undefined;
    return { name: 'practice', chapterId: ch };
  }
  if (cleanPath === '/projects') return { name: 'projects' };
  if (cleanPath === '/revision') return { name: 'revision' };
  if (cleanPath === '/glossary') return { name: 'glossary' };
  if (cleanPath === '/sources') return { name: 'sources' };

  const chapterMatch = /^\/chapters\/([a-z0-9-]+)$/i.exec(cleanPath);
  if (chapterMatch && chapterMatch[1]) {
    return { name: 'chapter', slug: chapterMatch[1].toLowerCase() };
  }

  const lessonMatch = /^\/lessons\/(les-\d{2}-\d{2})$/i.exec(cleanPath);
  if (lessonMatch && lessonMatch[1]) {
    return { name: 'lesson', id: lessonMatch[1].toUpperCase() };
  }

  const studioMatch = /^\/studios\/([a-z0-9-]+)$/i.exec(cleanPath);
  if (studioMatch && studioMatch[1]) {
    return { name: 'studio', slug: studioMatch[1].toLowerCase() };
  }

  return { name: 'not-found', path: cleanPath };
}

type RouteListener = (route: RouteMatch) => void;

const listeners = new Set<RouteListener>();

export function getCurrentRoute(): RouteMatch {
  return parseRoute(window.location.pathname, window.location.search);
}

export function navigate(to: string, opts?: { replace?: boolean; preserveScroll?: boolean }): void {
  const url = new URL(to, window.location.origin);
  if (url.origin !== window.location.origin) return;

  const targetFull = `${url.pathname}${url.search}${url.hash}`;
  const currentFull = `${window.location.pathname}${window.location.search}${window.location.hash}`;

  if (targetFull !== currentFull) {
    if (opts?.replace) {
      window.history.replaceState({}, '', targetFull);
    } else {
      window.history.pushState({}, '', targetFull);
    }
  }

  const route = parseRoute(url.pathname, url.search);
  for (const fn of listeners) fn(route);

  if (!opts?.preserveScroll) {
    if (url.hash) {
      const target = document.getElementById(url.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }
}

export function onRouteChange(fn: RouteListener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function initRouter(): () => void {
  const onPopState = () => {
    const route = getCurrentRoute();
    for (const fn of listeners) fn(route);
  };

  const onClick = (ev: MouseEvent) => {
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) {
      return;
    }
    const target = ev.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest('a[href]');
    if (!(anchor instanceof HTMLAnchorElement)) return;
    if (anchor.hasAttribute('download') || anchor.getAttribute('target') === '_blank') return;

    const href = anchor.getAttribute('href') ?? '';
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

    const url = new URL(anchor.href, window.location.origin);
    if (url.origin !== window.location.origin) return;

    ev.preventDefault();
    navigate(`${url.pathname}${url.search}${url.hash}`);
  };

  window.addEventListener('popstate', onPopState);
  document.addEventListener('click', onClick);
  return () => {
    window.removeEventListener('popstate', onPopState);
    document.removeEventListener('click', onClick);
  };
}
