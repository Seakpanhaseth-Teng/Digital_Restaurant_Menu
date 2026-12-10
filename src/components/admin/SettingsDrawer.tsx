import { useEffect } from 'react';

export interface SettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  setDarkMode: () => void;
  isAdminMode: boolean;
  setIsAdminMode: () => void;
}

export default function SettingsDrawer({ isOpen, onClose, darkMode, setDarkMode, isAdminMode, setIsAdminMode }: SettingsDrawerProps) {
  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed bottom-0 left-0 right-0 z-50 rounded-t-3xl bg-white p-6 shadow-2xl dark:bg-gray-900 animate-slide-up">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white font-display">Settings</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400" aria-label="Close settings">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-900 dark:text-white">Dark Mode</span>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode()}
              className="h-5 w-5 rounded border-gray-300 text-brand-600 focus:ring-brand-600 dark:border-gray-600"
              aria-label="Toggle dark mode"
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-gray-900 dark:text-white">Manager Workspace</span>
            <input
              type="checkbox"
              checked={isAdminMode}
              onChange={() => setIsAdminMode()}
              className="h-5 w-5 rounded border-gray-300 text-brand-600 focus:ring-brand-600 dark:border-gray-600"
              aria-label="Toggle manager workspace"
            />
          </div>
        </div>
      </div>
    </>
  );
}
