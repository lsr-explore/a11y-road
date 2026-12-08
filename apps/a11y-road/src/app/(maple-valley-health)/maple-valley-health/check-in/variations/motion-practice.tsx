'use client';

import { useState } from 'react';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';

const flashTimes = ['0.10 s', '0.30 s', '0.50 s', '0.70 s'];

const FlashTimeline = ({ strict }: { strict: boolean }) => {
  const { isAccessible } = useA11yMode();
  const id = strict ? 'practice-flash-frequency' : 'practice-flash-threshold';
  const title = strict ? 'Flash count at Level AAA' : 'Flash count and area at Level A';
  const times = isAccessible ? flashTimes.slice(0, 3) : flashTimes;

  return (
    <section
      id={id}
      data-a11y-name={title}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
    >
      <h3 id={`${id}-heading`} className="font-semibold">
        {title}
      </h3>
      <p>
        This static report represents general flashes within one second. Each timestamp stands for
        one complete flash. The combined area is {strict ? '0.002' : '0.012'} steradians within a
        10° visual field.
      </p>
      <ol className="list-decimal space-y-1 pl-5" aria-label="Flash timestamps">
        {times.map((time) => (
          <li key={time}>{time}</li>
        ))}
      </ol>
      <p>
        {isAccessible
          ? 'This sample stays at three flashes in the one-second window.'
          : strict
            ? 'The small area is below the Level A area threshold. Level AAA still limits the sample to three flashes.'
            : 'This sample exceeds three flashes and the 0.006 steradian area threshold.'}
      </p>
    </section>
  );
};

const MotionExample = () => {
  const { isAccessible } = useA11yMode();
  const [moved, setMoved] = useState(false);
  const [skipAnimation, setSkipAnimation] = useState(false);
  const transitionStyle = isAccessible
    ? skipAnimation
      ? 'transition-none'
      : 'motion-safe:transition-transform motion-safe:duration-700'
    : 'transition-transform duration-700';

  return (
    <section
      id="practice-interaction-motion"
      data-a11y-name="Optional schedule motion"
      aria-labelledby="practice-interaction-motion-heading"
      className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
    >
      <h3 id="practice-interaction-motion-heading" className="font-semibold">
        Animation from interaction
      </h3>
      <p>The practice card changes position only when you activate Move card.</p>
      {isAccessible && (
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={skipAnimation}
            onChange={(event) => setSkipAnimation(event.target.checked)}
          />
          Move card without animation
        </label>
      )}
      <button
        type="button"
        className="rounded border border-slate-600 bg-white px-3 py-2 font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        onClick={() => setMoved((current) => !current)}
      >
        Move card
      </button>
      <p
        role="status"
        className={`w-fit rounded border border-slate-500 px-3 py-2 ${transitionStyle} ${moved ? 'translate-x-8' : 'translate-x-0'}`}
      >
        Card position: {moved ? 'right' : 'left'}
      </p>
    </section>
  );
};

export const MotionPractice = () => (
  <section aria-labelledby="motion-practice-heading" className="space-y-6">
    <h2 id="motion-practice-heading" className="text-2xl font-semibold">
      Flash thresholds and motion
    </h2>
    <FlashTimeline strict={false} />
    <FlashTimeline strict />
    <MotionExample />
  </section>
);
