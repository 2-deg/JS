export type ThemeMode = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'tracejs:theme';

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getSavedThemeMode(): ThemeMode {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === 'light' || val === 'dark' || val === 'system') return val;
  } catch {
    // Ignore storage errors (private browsing / restricted environments)
  }
  return 'system';
}

export function getResolvedTheme(mode: ThemeMode = getSavedThemeMode()): 'light' | 'dark' {
  return mode === 'system' ? getSystemTheme() : mode;
}

export function applyTheme(mode: ThemeMode): 'light' | 'dark' {
  const resolved = getResolvedTheme(mode);
  document.documentElement.dataset.theme = resolved;
  document.documentElement.dataset.themeMode = mode;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', resolved === 'dark' ? '#0f1115' : '#f8f6f1');
  }
  return resolved;
}

export function setThemeMode(mode: ThemeMode): 'light' | 'dark' {
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // Ignore quota / access errors
  }
  return applyTheme(mode);
}

export function cycleThemeMode(): { mode: ThemeMode; resolved: 'light' | 'dark' } {
  const current = getResolvedTheme(getSavedThemeMode());
  const next: ThemeMode = current === 'dark' ? 'light' : 'dark';
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const docWithVT = document as Document & { startViewTransition?: (cb: () => void) => void };
  let resolved: 'light' | 'dark' = next;
  if (!prefersReduced && typeof docWithVT.startViewTransition === 'function') {
    docWithVT.startViewTransition(() => {
      resolved = setThemeMode(next);
    });
  } else {
    resolved = setThemeMode(next);
  }
  return { mode: next, resolved };
}

export function initTheme(): () => void {
  const initialMode = getSavedThemeMode();
  applyTheme(initialMode);

  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mql = window.matchMedia('(prefers-color-scheme: dark)');
  const onChange = () => {
    if (getSavedThemeMode() === 'system') applyTheme('system');
  };
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
}
