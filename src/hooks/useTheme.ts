import { useCallback } from 'react';
import useLocalStorage from './useLocalStorage';

export function useTheme() {
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      return next;
    });
  }, [setDarkMode]);

  return { darkMode, toggleDarkMode, setDarkMode };
}
