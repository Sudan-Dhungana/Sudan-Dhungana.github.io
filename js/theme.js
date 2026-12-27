import { THEMES, DEFAULT_THEME, THEME_STORAGE_KEY } from './data.js';
import { prefersReducedMotion } from './utils.js';

const root = document.documentElement;
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const FALLBACK = THEMES.find((theme) => theme.id === DEFAULT_THEME) || THEMES[0];

export function getTheme() {
  return THEMES.find((theme) => theme.id === root.dataset.theme) || FALLBACK;
}

function remember(id) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, id);
  } catch {}
}

export function syncThemeColor(theme = getTheme()) {
  if (themeColorMeta) themeColorMeta.setAttribute('content', theme.colors[0]);
}

export function applyTheme(id, options = {}) {
  const theme = THEMES.find((item) => item.id === id);
  if (!theme) return Promise.resolve();

  const { origin = null, persist = true } = options;
  if (persist) remember(theme.id);
  if (root.dataset.theme === theme.id) {
    syncThemeColor(theme);
    return Promise.resolve();
  }

  const commit = () => {
    root.dataset.theme = theme.id;
    syncThemeColor(theme);
  };

  if (!document.startViewTransition || prefersReducedMotion()) {
    commit();
    return Promise.resolve();
  }

  const transition = document.startViewTransition(commit);

  transition.ready
    .then(() => {
      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? window.innerHeight / 2;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 640,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    })
    .catch(() => {});

  return transition.finished.catch(() => {});
}
