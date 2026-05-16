import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export const ACCENT_PRESETS = [
  { label: 'Emerald',  value: '#00dc82' },
  { label: 'Violet',   value: '#a855f7' },
  { label: 'Cyan',     value: '#06b6d4' },
  { label: 'Orange',   value: '#ff6b35' },
  { label: 'Rose',     value: '#f43f5e' },
  { label: 'Gold',     value: '#f59e0b' },
];

function createAccentStore() {
  const stored  = browser ? localStorage.getItem('wd-accent') : null;
  const initial = stored || '#00dc82';

  const { subscribe, set } = writable(initial);

  function apply(color) {
    if (!browser) return;
    document.documentElement.style.setProperty('--accent', color);
    // Compute dim / glow from base colour
    document.documentElement.style.setProperty('--accent-dim',  hexToRgba(color, 0.12));
    document.documentElement.style.setProperty('--accent-glow', hexToRgba(color, 0.25));
    localStorage.setItem('wd-accent', color);
  }

  function hexToRgba(hex, a) {
    const r = parseInt(hex.slice(1,3), 16);
    const g = parseInt(hex.slice(3,5), 16);
    const b = parseInt(hex.slice(5,7), 16);
    return `rgba(${r},${g},${b},${a})`;
  }

  // Apply on init
  if (browser) apply(initial);

  return {
    subscribe,
    set: (color) => { apply(color); set(color); },
  };
}

export const accent = createAccentStore();
