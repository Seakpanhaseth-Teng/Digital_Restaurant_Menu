import { useCallback } from 'react';
import useLocalStorage from './useLocalStorage';

export function useAdminMode() {
  const [isAdminMode, setIsAdminMode] = useLocalStorage('isAdminMode', false);

  const toggleAdminMode = useCallback(() => {
    setIsAdminMode((prev) => !prev);
  }, [setIsAdminMode]);

  return { isAdminMode, toggleAdminMode, setIsAdminMode };
}
