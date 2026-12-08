'use client';

import { useEffect, useRef, useState } from 'react';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';

const practiceButton =
  'rounded border border-slate-600 bg-white px-3 py-2 text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700';

const isPracticeShortcut = (event: KeyboardEvent) =>
  !event.defaultPrevented &&
  !event.isComposing &&
  !event.repeat &&
  !event.altKey &&
  !event.ctrlKey &&
  !event.metaKey &&
  event.key.toLowerCase() === 'g';

const ShortcutExample = () => {
  const { isAccessible } = useA11yMode();
  const [selected, setSelected] = useState(false);

  useEffect(() => {
    if (isAccessible) return;

    const handleShortcut = (event: KeyboardEvent) => {
      if (!isPracticeShortcut(event)) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || target.closest('input, textarea, select'))
      )
        return;
      setSelected((current) => !current);
    };

    document.addEventListener('keydown', handleShortcut);
    return () => document.removeEventListener('keydown', handleShortcut);
  }, [isAccessible]);

  return (
    <section
      id="practice-key-shortcut"
      data-a11y-name="Practice character shortcut"
      aria-labelledby="practice-shortcut-heading"
      className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
    >
      <h4 id="practice-shortcut-heading" className="font-semibold">
        Character shortcut
      </h4>
      <p>
        Press G to toggle the practice time.{' '}
        {isAccessible
          ? 'The shortcut works while the time button has focus.'
          : 'Try the shortcut while another control, such as Provider help, has focus.'}
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className={practiceButton}
          aria-pressed={selected}
          aria-keyshortcuts="G"
          onClick={() => setSelected((current) => !current)}
          onKeyDown={(event) => {
            if (isAccessible && isPracticeShortcut(event.nativeEvent)) {
              event.preventDefault();
              setSelected((current) => !current);
            }
          }}
        >
          Practice time: 10:00 a.m.
        </button>
        <details>
          <summary className="w-fit cursor-pointer rounded px-3 py-2 underline">
            Provider help
          </summary>
          <p>Choose any fictional provider for this exercise.</p>
        </details>
      </div>
      <p role="status">{selected ? 'Practice time selected.' : 'No practice time selected.'}</p>
    </section>
  );
};

const StickyHeaderExample = () => {
  const { isAccessible } = useA11yMode();
  const scrollArea = useRef<HTMLDivElement>(null);
  const stickyHeader = useRef<HTMLParagraphElement>(null);
  const timeButton = useRef<HTMLButtonElement>(null);
  const [bookmarked, setBookmarked] = useState(false);

  const goToTime = () => {
    const area = scrollArea.current;
    const target = timeButton.current;
    const header = stickyHeader.current;
    if (!area || !target || !header) return;
    target.focus({ preventScroll: true });
    area.scrollTop = target.offsetTop - (isAccessible ? header.offsetHeight + 8 : 0);
  };

  return (
    <section
      id="schedule-focus-visibility"
      data-a11y-name="Sticky schedule header"
      aria-labelledby="schedule-focus-heading"
      className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
    >
      <h4 id="schedule-focus-heading" className="font-semibold">
        Focus under a sticky header
      </h4>
      <button type="button" className={practiceButton} onClick={goToTime}>
        Focus the 11:00 a.m. slot
      </button>
      <div
        ref={scrollArea}
        className="relative h-40 overflow-y-auto rounded border border-slate-500 bg-white text-slate-900"
      >
        <p ref={stickyHeader} className="sticky top-0 z-10 bg-slate-100 px-3 py-4 font-semibold">
          Practice schedule
        </p>
        <p className="px-3 py-2">9:00 a.m. · Unavailable</p>
        <p className="px-3 py-2">10:00 a.m. · Unavailable</p>
        <button
          ref={timeButton}
          type="button"
          className={`${practiceButton} mx-3 my-1`}
          aria-pressed={bookmarked}
          onClick={() => setBookmarked((current) => !current)}
        >
          Bookmark 11:00 a.m.
        </button>
        <p className="px-3 py-2">12:00 p.m. · Unavailable</p>
        <p className="px-3 py-2">1:00 p.m. · Unavailable</p>
        <p className="px-3 py-2">2:00 p.m. · Unavailable</p>
        <p className="px-3 py-2">3:00 p.m. · Unavailable</p>
      </div>
    </section>
  );
};

export const KeyboardExamples = () => {
  const { isAccessible } = useA11yMode();

  return (
    <section aria-labelledby="keyboard-practice-heading" className="space-y-5 border-t pt-6">
      <h3 id="keyboard-practice-heading" className="text-xl font-semibold">
        Practice keyboard navigation
      </h3>
      <ShortcutExample />
      <StickyHeaderExample />
      <section
        id="practice-focus-indicator"
        data-a11y-name="Practice focus indicator"
        aria-labelledby="practice-focus-heading"
        className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
      >
        <h4 id="practice-focus-heading" className="font-semibold">
          Focus indicator
        </h4>
        <div className="rounded bg-white p-4 text-slate-900">
          <details>
            <summary
              className={`w-fit cursor-pointer rounded border border-slate-600 px-3 py-2 focus-visible:outline-blue-700 focus-visible:outline-offset-2 focus-visible:outline ${isAccessible ? 'focus-visible:outline-[3px]' : 'focus-visible:outline-1'}`}
            >
              Focus indicator practice
            </summary>
            <p className="mt-2">
              Use Tab to focus the control and compare its outline in both modes.
            </p>
          </details>
        </div>
      </section>
    </section>
  );
};
