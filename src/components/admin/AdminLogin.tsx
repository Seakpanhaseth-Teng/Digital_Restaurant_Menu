import { useState } from 'react';
import { enterPin } from '@/utils/adminAuth';

export interface AdminLoginProps {
  onLogin: () => void;
  onSetup: () => void;
}

export default function AdminLogin({ onLogin, onSetup }: AdminLoginProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!pin) {
      setError('Please enter your PIN');
      return;
    }

    setIsSubmitting(true);
    try {
      const success = await enterPin(pin);
      if (success) {
        onLogin();
      } else {
        setError('Invalid PIN');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto py-8 px-4">
      <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white font-display text-center">
        Manager Login
      </h2>
      <p className="mb-6 text-center text-gray-500 dark:text-gray-400">
        Enter your manager PIN to access the workspace.
      </p>

      {error && (
        <p className="mb-4 text-sm text-red-500 text-center" role="alert">
          {error}
        </p>
      )}

      <div className="mb-6">
        <label htmlFor="pin" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          PIN
        </label>
        <input
          id="pin"
          type="password"
          maxLength={8}
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-600 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus:ring-brand-400 focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
          placeholder="••••"
          autoComplete="current-password"
          disabled={isSubmitting}
        />
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 rounded-lg bg-brand-600 py-3 font-medium text-white transition-all hover:bg-brand-700 disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
        >
          {isSubmitting ? 'Unlocking...' : 'Unlock'}
        </button>
        <button
          type="button"
          onClick={onSetup}
          className="flex-1 rounded-lg border border-gray-300 py-3 font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
        >
          First time? Set PIN
        </button>
      </div>
    </form>
  );
}
