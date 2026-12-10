export interface HeaderProps {
  onOpenSettings: () => void;
  isAdminMode: boolean;
  pinSetupRequired: boolean;
  onOpenAdminLogin: () => void;
  onOpenAdminSetup: () => void;
  onLogout: () => void;
}

export default function Header({
  onOpenSettings,
  isAdminMode,
  pinSetupRequired,
  onOpenAdminLogin,
  onOpenAdminSetup,
  onLogout,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between bg-white px-4 py-4 shadow-sm dark:bg-gray-800 sticky top-0 z-20 border-b border-gray-100 dark:border-gray-700">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white font-display">
          Menu
        </h1>
        {isAdminMode ? (
          <button
            onClick={onLogout}
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-white bg-brand-600 transition-all hover:bg-brand-700 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
            aria-label="Exit manager mode"
          >
            Exit Manager
          </button>
        ) : pinSetupRequired ? (
          <button
            onClick={onOpenAdminSetup}
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-white bg-brand-600 transition-all hover:bg-brand-700 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
            aria-label="Set up manager PIN"
          >
            Setup Manager
          </button>
        ) : (
          <button
            onClick={onOpenAdminLogin}
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-white bg-brand-600 transition-all hover:bg-brand-700 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
            aria-label="Manager login"
          >
            Manager Login
          </button>
        )}
      </div>
      <button
        onClick={onOpenSettings}
        className="rounded-lg p-2 text-gray-500 hover:bg-brand-50 hover:text-brand-600 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-brand-400 focus-visible:ring-2 focus-visible:ring-brand-500 dark:focus-visible:ring-brand-400"
        aria-label="Open settings"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      </button>
    </header>
  );
}
