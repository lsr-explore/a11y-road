'use client';

import { useState } from 'react';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';

const buttonStyle =
  'rounded border-2 border-teal-800 bg-white text-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 dark:border-teal-200 dark:bg-gray-900 dark:text-teal-100 dark:focus-visible:outline-teal-200';
const practiceTimes = ['9:00 a.m.', '10:00 a.m.', '11:00 a.m.'];

const TimeStepper = ({ enhanced }: { enhanced?: boolean }) => {
  const { isAccessible } = useA11yMode();
  const [timeIndex, setTimeIndex] = useState(1);
  const id = enhanced ? 'enhanced-slot-targets' : 'minimum-slot-targets';
  const title = enhanced ? 'Enhanced-size time controls' : 'Minimum-size time controls';
  const size = enhanced
    ? isAccessible
      ? 'size-11'
      : 'size-6'
    : isAccessible
      ? 'size-6'
      : 'size-[18px]';
  const control = `${buttonStyle} ${size} inline-grid place-items-center text-xs leading-none aria-disabled:opacity-50`;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      data-a11y-name={title}
      className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
    >
      <h4 id={`${id}-heading`} className="font-semibold">
        {title}
      </h4>
      <p role="status">Practice time: {practiceTimes[timeIndex]}</p>
      <div className="flex gap-0.5">
        <button
          type="button"
          className={control}
          aria-label="Earlier time"
          aria-disabled={timeIndex === 0}
          onClick={() => setTimeIndex((index) => Math.max(0, index - 1))}
        >
          <span aria-hidden="true">−</span>
        </button>
        <button
          type="button"
          className={control}
          aria-label="Later time"
          aria-disabled={timeIndex === practiceTimes.length - 1}
          onClick={() => setTimeIndex((index) => Math.min(practiceTimes.length - 1, index + 1))}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>
    </section>
  );
};

export const PointerExamples = () => {
  const { isAccessible } = useA11yMode();
  const [selected, setSelected] = useState(false);

  return (
    <section aria-labelledby="pointer-practice-heading" className="space-y-5 border-t pt-6">
      <h3 id="pointer-practice-heading" className="text-xl font-semibold">
        Practice selecting an appointment time
      </h3>
      <p>Try these controls with a pointer or keyboard. They do not change your booking.</p>
      <section
        id="practice-slot-selection"
        aria-labelledby="practice-slot-heading"
        data-a11y-name="Practice slot selection"
        className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
      >
        <h4 id="practice-slot-heading" className="font-semibold">
          Select a practice time
        </h4>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className={`${buttonStyle} min-h-11 px-3 font-medium`}
            onPointerDown={(event) => {
              if (!isAccessible && event.isPrimary && event.button === 0) setSelected(true);
            }}
            onClick={(event) => {
              if (isAccessible || event.detail === 0) setSelected(true);
            }}
          >
            Select 9:00 a.m.
          </button>
          <button type="button" onClick={() => setSelected(false)} className="min-h-11 underline">
            Reset practice selection
          </button>
        </div>
        <p role="status">
          {selected ? 'Practice time selected: 9:00 a.m.' : 'No practice time selected.'}
        </p>
      </section>
      <TimeStepper />
      <TimeStepper enhanced />
    </section>
  );
};
