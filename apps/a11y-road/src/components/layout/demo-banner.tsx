'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useA11yMode } from '../providers/a11y-mode-provider';

export const DemoBanner = () => {
  const pathname = usePathname();
  const { isAccessible, toggle } = useA11yMode();

  return (
    <div className="bg-amber-100 dark:bg-amber-950 border-b border-amber-300 dark:border-amber-800 px-4 py-2 text-sm text-amber-900 dark:text-amber-200">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <p>
          <strong>A11y Road learning controls</strong>
          {pathname !== '/book' && (
            <>
              {' '}
              ·{' '}
              <Link href="/book?challenge=1" className="underline">
                Try the booking challenge
              </Link>
            </>
          )}
        </p>
        <div className="flex items-center gap-2">
          <span className="font-medium">{isAccessible ? 'Accessible' : 'Broken'}</span>
          <button
            onClick={toggle}
            type="button"
            role="switch"
            aria-checked={isAccessible}
            aria-label="Accessibility mode"
            className={`relative inline-flex h-7 w-11 items-center rounded-full transition-colors ${
              isAccessible ? 'bg-green-600' : 'bg-gray-500 dark:bg-gray-400'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 rounded-full bg-white dark:bg-gray-900 transition-transform ${
                isAccessible ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
