export const themeStorageKey = 'a11y-road-theme';
export const themeChangeEvent = 'a11y-road-theme-change';

// Apply the saved preference before paint. System mode follows live OS changes.
export const themeScript = `
  (() => {
    const root = document.documentElement;
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    let saved;
    try { saved = localStorage.getItem('${themeStorageKey}'); } catch {}
    root.dataset.theme = saved === 'light' || saved === 'dark' ? saved : 'system';
    const apply = () => {
      const theme = root.dataset.theme;
      root.classList.toggle('dark', theme === 'dark' || (theme === 'system' && system.matches));
    };
    apply();
    system.addEventListener('change', apply);
    window.addEventListener('${themeChangeEvent}', apply);
  })();
`;
