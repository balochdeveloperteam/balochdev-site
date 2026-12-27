import { useState } from 'react';

const THEMES = ['light', 'dark', 'dusk'];
const LABELS = { light: 'Light', dark: 'Dark', dusk: 'Dusk' };

export default function ThemeToggle({lang="en"}) {
  const [theme, setTheme] = useState(() => {
    const active = document.documentElement.dataset.theme;
    return THEMES.includes(active) ? active : 'light';
  });
  const labels = lang==='ar' ? {light:'فاتح',dark:'داكن',dusk:'غسق'} :
    lang==='fa' ? {light:'روشن',dark:'تیره',dusk:'گرگ‌ومیش'} : LABELS;
  const next = THEMES[(THEMES.indexOf(theme)+1)%THEMES.length];
  const action = lang==='ar' ? 'تغيير المظهر إلى ' : lang==='fa' ? 'تغییر ظاهر به حالت ' : 'Switch to ';
  const cycle = () => {
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try { localStorage.setItem('balochdev-theme',next); } catch { /* Session only */ }
  };

  return (
    <button
      type="button"
      className="ndx-theme-toggle"
      onClick={cycle}
      aria-label={action+labels[next]}
      title={action+labels[next]}
    >
      <span className="ndx-theme-toggle__swatch" data-mode={theme} />
      <span className="ndx-theme-toggle__label">{labels[theme]}</span>
    </button>
  );
}
