'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { registry } from '@/data/issues-registry';
import { getPageByRoute } from '@/data/page-metadata';
import { useA11yMode } from '../providers/a11y-mode-provider';
import { useSidePanel } from '../providers/side-panel-provider';

const SidePanelToggle = () => {
  const { isOpen, toggle } = useSidePanel();
  const page = getPageByRoute(usePathname());
  const count = page ? registry.getResolvedByPage(page.id).length : 0;

  if (count === 0) return null;

  return (
    <button
      id="examples-toggle"
      onClick={toggle}
      type="button"
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
        isOpen
          ? 'bg-teal-700 text-white'
          : 'bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-900'
      }`}
      aria-expanded={isOpen}
    >
      <span className="sr-only">{isOpen ? 'Close WCAG ' : 'Open WCAG '}</span>
      <span>Examples</span>
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center h-5 min-w-5 px-1 rounded-full text-xs font-semibold ${
          isOpen
            ? 'bg-teal-700 text-white'
            : 'bg-teal-200 dark:bg-teal-900 text-teal-800 dark:text-teal-200'
        }`}
      >
        {count}
      </span>
    </button>
  );
};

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
              <Link href="/challenges/booking" className="underline">
                Try the booking challenge
              </Link>
            </>
          )}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <SidePanelToggle />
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
    </div>
  );
};
