'use client';

import { type PointerEvent as ReactPointerEvent, useRef, useState } from 'react';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';

const buttonStyle =
  'rounded border border-slate-600 bg-white px-3 py-2 font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700';

const scheduleDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const SwipeSchedule = () => {
  const { isAccessible } = useA11yMode();
  const [day, setDay] = useState(0);
  const swipe = useRef<{ pointerId: number; startX: number; startY: number; offCourse: boolean }>(
    null,
  );

  const advance = () => setDay((current) => (current + 1) % scheduleDays.length);

  const startSwipe = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    swipe.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      offCourse: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const trackSwipe = (event: ReactPointerEvent<HTMLDivElement>) => {
    const active = swipe.current;
    if (active?.pointerId === event.pointerId && Math.abs(event.clientY - active.startY) > 18) {
      active.offCourse = true;
    }
  };

  const finishSwipe = (event: ReactPointerEvent<HTMLDivElement>) => {
    const active = swipe.current;
    if (active?.pointerId !== event.pointerId) return;
    swipe.current = null;
    if (
      !active.offCourse &&
      active.startX - event.clientX >= 48 &&
      Math.abs(event.clientY - active.startY) <= 18
    ) {
      advance();
    }
  };

  return (
    <section
      id="practice-swipe-schedule"
      data-a11y-name="Schedule swipe and button"
      aria-labelledby="practice-swipe-heading"
      className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
    >
      <h4 id="practice-swipe-heading" className="font-semibold">
        Browse calendar days
      </h4>
      <p>Swipe straight left inside the schedule to advance one day.</p>
      <div
        className="touch-pan-y select-none rounded border border-slate-500 p-4"
        onPointerDown={startSwipe}
        onPointerMove={trackSwipe}
        onPointerUp={finishSwipe}
        onLostPointerCapture={() => {
          swipe.current = null;
        }}
      >
        <p role="status">Practice day: {scheduleDays[day]}</p>
      </div>
      {isAccessible && (
        <button type="button" className={buttonStyle} onClick={advance}>
          Next practice day
        </button>
      )}
    </section>
  );
};

const MoveAppointment = () => {
  const { isAccessible } = useA11yMode();
  const [later, setLater] = useState(false);

  return (
    <section
      id="practice-drag-appointment"
      data-a11y-name="Move a practice appointment"
      aria-labelledby="practice-drag-heading"
      className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
    >
      <h4 id="practice-drag-heading" className="font-semibold">
        Move an appointment
      </h4>
      <p>
        Drag the sample appointment to the other slot
        {isAccessible ? ', or use the Move button.' : '.'}
      </p>
      <p role="status">Sample appointment: {later ? '11:00 a.m.' : '9:00 a.m.'}</p>
      <div className="grid grid-cols-2 gap-2">
        {[false, true].map((isLaterSlot) => {
          const label = isLaterSlot ? '11:00 a.m.' : '9:00 a.m.';
          const isCurrent = later === isLaterSlot;
          return (
            <div
              key={label}
              role="group"
              aria-label={`${label} slot`}
              className="min-h-24 rounded border border-slate-500 p-2"
              onDragOver={(event) => {
                if (event.dataTransfer.types.includes('application/x-practice-appointment')) {
                  event.preventDefault();
                  event.dataTransfer.dropEffect = 'move';
                }
              }}
              onDrop={(event) => {
                if (!event.dataTransfer.getData('application/x-practice-appointment')) return;
                event.preventDefault();
                setLater(isLaterSlot);
              }}
            >
              <p className="font-medium">{label} slot</p>
              {isCurrent && (
                <p
                  draggable
                  className="mt-1 cursor-grab rounded bg-slate-100 p-2 text-slate-900"
                  onDragStart={(event) => {
                    event.dataTransfer.setData('application/x-practice-appointment', 'sample');
                    event.dataTransfer.effectAllowed = 'move';
                  }}
                >
                  Sample appointment
                </p>
              )}
            </div>
          );
        })}
      </div>
      {isAccessible && (
        <button
          type="button"
          className={buttonStyle}
          onClick={() => setLater((current) => !current)}
        >
          Move to {later ? '9:00 a.m.' : '11:00 a.m.'}
        </button>
      )}
    </section>
  );
};

const MixedInputSchedule = () => {
  const { isAccessible } = useA11yMode();
  const [shift, setShift] = useState<'Morning' | 'Afternoon'>();
  const [usedPointer, setUsedPointer] = useState(false);

  return (
    <section
      id="practice-mixed-input"
      data-a11y-name="Switch input methods while scheduling"
      aria-labelledby="practice-mixed-input-heading"
      className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
    >
      <h4 id="practice-mixed-input-heading" className="font-semibold">
        Switch between pointer and keyboard
      </h4>
      <p>Click Morning with a pointer, then focus Afternoon and press Enter.</p>
      <div className="flex flex-wrap gap-2">
        {(['Morning', 'Afternoon'] as const).map((option) => (
          <button
            key={option}
            type="button"
            className={buttonStyle}
            aria-pressed={shift === option}
            onClick={(event) => {
              if (!isAccessible && usedPointer && event.detail === 0) return;
              setShift(option);
              if (event.detail > 0) setUsedPointer(true);
            }}
          >
            {option}
          </button>
        ))}
        <button
          type="button"
          className="min-h-11 underline"
          onClick={() => {
            setUsedPointer(false);
            setShift(undefined);
          }}
        >
          Reset input practice
        </button>
      </div>
      <p role="status">Practice choice: {shift ?? 'No time selected'}</p>
    </section>
  );
};

export const SchedulePractice = () => (
  <section aria-labelledby="schedule-practice-heading" className="space-y-6 border-t pt-6">
    <h3 id="schedule-practice-heading" className="text-xl font-semibold">
      Practice using a schedule
    </h3>
    <p>These controls do not change your booking.</p>
    <SwipeSchedule />
    <MoveAppointment />
    <MixedInputSchedule />
  </section>
);
