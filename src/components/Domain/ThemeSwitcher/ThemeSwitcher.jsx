import  css from "./ThemeSwitcher.module.css"
import { useTheme } from "@/context/ThemeContext";

export const ThemeSwitcher = () => {
  const { theme, setTheme, themes } = useTheme();

  return (
    <div className={css.wrapper}>
      {themes.map((item) => (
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