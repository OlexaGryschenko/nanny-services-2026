import { useState, useEffect } from 'react';
import  css from "./ThemeSwitcher.module.css"

const THEMES = ['red', 'blue', 'green'];
const STORAGE_KEY = 'nanny-theme';

export const ThemeSwitcher = () => {
  const [theme, setTheme] = useState(
    () => localStorage.getItem(STORAGE_KEY) || 'red'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  return (
    <div className={css.wrapper}>
      {THEMES.map((item) => (
        <button
          key={item}
          type="button"
          className={`${css.dot} ${css[item]} ${
            theme === item ? css.dotActive : ''
          }`}
          onClick={() => setTheme(item)}
          aria-label={`Switch to ${item} theme`}
          aria-pressed={theme === item}
        />
      ))}
    </div>
  );
};