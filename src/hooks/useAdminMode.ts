import { useCallback, useEffect, useState } from 'react';
import useLocalStorage from './useLocalStorage';
import {
  isPinSet,
  verifyPin,
  isAdminSessionActive,
  startAdminSession,
  endAdminSession,
  setPin,
} from '@/utils/adminAuth';

export interface UseAdminModeReturn {
  isAdminMode: boolean;
  isAuthenticated: boolean;
  pinSetupRequired: boolean;
  enterPin: (pin: string) => Promise<boolean>;
  setupPin: (pin: string) => Promise<void>;
  logout: () => void;
}

export function useAdminMode(): UseAdminModeReturn {
  const [isAdminMode, setIsAdminMode] = useLocalStorage('isAdminMode', false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinSetupRequired, setPinSetupRequired] = useState<boolean>(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPinSetupRequired(!isPinSet());
    if (isAdminSessionActive()) {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (!isAdminMode) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsAuthenticated(false);
      endAdminSession();
    }
  }, [isAdminMode]);

  const enterPin = useCallback(async (pin: string): Promise<boolean> => {
    if (!(await verifyPin(pin))) return false;
    setIsAuthenticated(true);
    startAdminSession();
    setIsAdminMode(true);
    return true;
  }, [setIsAdminMode]);

  const setupPin = useCallback(async (pin: string): Promise<void> => {
    await setPin(pin);
    setPinSetupRequired(false);
    setIsAuthenticated(true);
    startAdminSession();
    setIsAdminMode(true);
  }, [setIsAdminMode]);

  const logout = useCallback((): void => {
    setIsAuthenticated(false);
    setIsAdminMode(false);
    endAdminSession();
  }, [setIsAdminMode]);

  return {
    isAdminMode,
    isAuthenticated,
    pinSetupRequired,
    enterPin,
    setupPin,
    logout,
  };
}
