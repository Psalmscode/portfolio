import { writable } from 'svelte/store';
import { browser } from '$app/environment';

function createThemeStore() {
  const getInitial = () => {
    if (!browser) return 'dark';
    const stored = localStorage.getItem('wd-theme');
    if (stored === 'dark' || stored === 'light') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const { subscribe, set, update } = writable(getInitial());

  function applyTheme(val) {
    if (browser) {
      localStorage.setItem('wd-theme', val);
      document.documentElement.setAttribute('data-theme', val);
      // sync color-scheme meta
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.content = val;
      else {
        const m = document.createElement('meta');
        m.name = 'color-scheme'; m.content = val;
        document.head.appendChild(m);
      }
    }
  }

  return {
    subscribe,
    set: (val) => { applyTheme(val); set(val); },
    toggle: () => {
      update(current => {
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        return next;
      });
    }
  };
}

export const theme = createThemeStore();
