import { useState } from 'react';
import { setPin } from '@/utils/adminAuth';

export interface AdminPinSetupProps {
  onComplete: () => void;
}

export default function AdminPinSetup({ onComplete }: AdminPinSetupProps) {
  const [pin, setPinState] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (pin.length < 4) {
      setError('PIN must be at least 4 digits');
      return;
    }
    if (!/^\d+$/.test(pin)) {
      setError('PIN must contain only digits');
      return;
    }
    if (pin !== confirmPin) {
      setError('PINs do not match');
      return;
    }

    setIsSubmitting(true);
    try {
      await setPin(pin);
      onComplete();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto py-8 px-4">
      <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white font-display text-center">
        Set Manager PIN
      </h2>
      <p className="mb-6 text-center text-gray-500 dark:text-gray-400">
        Create a 4+ digit PIN to secure manager access.
      </p>

      {error && (
        <p className="mb-4 text-sm text-red-500 text-center" role="alert">
          {error}
        </p>
      )}

      <div className="mb-4">
        <label htmlFor="pin" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          New PIN
        </label>
        <input
          id="pin"
          type="password"
          maxLength={8}
          value={pin}
          onChange={(e) => setPinState(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-600 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus:ring-brand-400 focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
          placeholder="••••"
          autoComplete="new-password"
          disabled={isSubmitting}
        />
      </div>

      <div className="mb-6">
        <label htmlFor="confirm-pin" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Confirm PIN
        </label>
        <input
          id="confirm-pin"
          type="password"
          maxLength={8}
          value={confirmPin}
          onChange={(e) => setConfirmPin(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-600 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus:ring-brand-400 focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
          placeholder="••••"
          autoComplete="new-password"
          disabled={isSubmitting}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-brand-600 py-3 font-medium text-white transition-all hover:bg-brand-700 disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
      >
        {isSubmitting ? 'Setting PIN...' : 'Set PIN & Continue'}
      </button>
    </form>
  );
}
