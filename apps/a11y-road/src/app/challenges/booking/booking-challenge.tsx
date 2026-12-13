'use client';

import { type ReactNode, useState } from 'react';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';

export const BookingChallenge = ({ children }: { children: ReactNode }) => {
  const { isAccessible, toggle } = useA11yMode();
  const [started, setStarted] = useState(false);

  return (
    <div className="requires-js space-y-4">
      <p role="status">
        {started
          ? `Current mode: ${isAccessible ? 'Accessible' : 'Broken'}.`
          : 'The practice form opens in Broken mode.'}
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          className="rounded bg-teal-800 px-4 py-2 font-semibold text-white"
          onClick={() => {
            if (!started) {
              if (isAccessible) toggle();
              setStarted(true);
            } else {
              toggle();
            }
          }}
        >
          {!started
            ? 'Start in Broken mode'
            : isAccessible
              ? 'Switch to Broken mode'
              : 'Switch to Accessible mode'}
        </button>
      </div>
      {started && (
        <section
          aria-label="Booking practice form"
          className="space-y-3 rounded-lg border border-gray-400 bg-background p-3 sm:p-5"
        >
          {children}
        </section>
      )}
    </div>
  );
};
