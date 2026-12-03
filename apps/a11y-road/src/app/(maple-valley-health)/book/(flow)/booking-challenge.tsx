'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';
import { useSidePanel } from '@/components/providers/side-panel-provider';

export const BookingChallenge = ({ children }: { children: ReactNode }) => {
  const { isAccessible, toggle } = useA11yMode();
  const { close } = useSidePanel();
  const [started, setStarted] = useState(false);
  const [compared, setCompared] = useState(false);

  return (
    <>
      <section
        aria-labelledby="challenge-heading"
        className="space-y-3 rounded-xl border border-teal-700 bg-teal-50 p-4 dark:border-teal-300 dark:bg-teal-950"
      >
        <h2 id="challenge-heading" className="text-xl font-bold">
          Booking challenge
        </h2>
        <p>
          You’re a patient trying to book a visit. Use only your keyboard to reach Continue. Leave
          the appointment date blank and submit. Where does focus land? What feedback do you notice?
          If focus stays on Continue, use Shift+Tab to return to the date field.
        </p>
        <p role="status">
          {started
            ? `Current mode: ${isAccessible ? 'Accessible' : 'Broken'}.`
            : 'The challenge starts in Broken mode.'}
        </p>
        <button
          type="button"
          className="rounded bg-teal-800 px-4 py-2 font-semibold text-white"
          onClick={() => {
            close();
            if (!started) {
              if (isAccessible) toggle();
              setStarted(true);
            } else {
              toggle();
              setCompared(true);
            }
          }}
        >
          {!started
            ? 'Start in Broken mode'
            : isAccessible
              ? 'Switch to Broken mode'
              : 'Switch to Accessible mode'}
        </button>
        {started && (
          <>
            <p>After switching modes, repeat the same task in the form below.</p>
            <details>
              <summary className="cursor-pointer font-semibold underline">Get a hint</summary>
              <p>
                Try the task with a screen reader or inspect the date field’s accessibility
                properties after submitting.
              </p>
            </details>
          </>
        )}
        {compared && (
          <details>
            <summary className="cursor-pointer font-semibold underline">
              Reveal the observation
            </summary>
            <p>
              Both modes show a written error. In Broken mode, focus stays on Continue. Accessible
              mode returns focus to the date field, marks it invalid, associates the error with it,
              and exposes the message as an alert. A screen reader user can find the error again
              when returning to the field.
            </p>
            <Link href="/criteria-map/p3-g33-errors#sc-3.3.1" className="underline">
              Read 3.3.1 Error Identification
            </Link>
          </details>
        )}
        <p className="flex flex-wrap gap-x-4 gap-y-2">
          <Link href="/#requirements" className="underline">
            Draft a booking requirement
          </Link>
          <Link href="/" className="underline">
            Exit the challenge
          </Link>
        </p>
      </section>
      {started ? children : null}
    </>
  );
};
