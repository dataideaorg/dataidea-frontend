export type Theme = 'day' | 'night';

export const THEME_STORAGE_KEY = 'dataidea-theme';

export function getSystemTheme(): Theme {
  if (typeof window === 'undefined') return 'night';
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'day' : 'night';
}

export function readStoredTheme(): Theme | null {
  if (typeof window === 'undefined') return null;
  const value = window.localStorage.getItem(THEME_STORAGE_KEY);
  return value === 'day' || value === 'night' ? value : null;
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme === 'day' ? 'light' : 'dark';

  const meta = document.querySelector('meta[name="theme-color"]:not([media])');
  if (meta) {
    meta.setAttribute('content', theme === 'day' ? '#FFFFFF' : '#0A0A0A');
  }
}

export const themeInitScript = `
(function () {
  try {
    var key = '${THEME_STORAGE_KEY}';
    var stored = localStorage.getItem(key);
    var theme = stored === 'day' || stored === 'night'
      ? stored
      : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'day' : 'night');
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme === 'day' ? 'light' : 'dark';
  } catch (e) {}
})();
`;
