export interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-16 text-center animate-fade-in">
      <svg
        className="mb-4 h-16 w-16 text-gray-300 dark:text-gray-600"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z"
        />
      </svg>

      <h3 className="mb-1 text-lg font-semibold text-gray-900 dark:text-white font-display">{title}</h3>

      {description && (
        <p className="mb-6 max-w-xs text-sm text-gray-500 dark:text-gray-400">{description}</p>
      )}

      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="rounded-xl bg-brand-600 px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-brand-700 dark:bg-white dark:text-black dark:hover:bg-brand-50 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
