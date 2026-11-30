'use client';

import { usePathname } from 'next/navigation';

export const AppFooter = () => {
  const pathname = usePathname();
  const isDemoSite = pathname.startsWith('/maple-valley-health');

  return (
    <footer className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-background py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
        {isDemoSite && (
          <div className="text-center pb-2 border-b border-gray-200 dark:border-gray-700 w-full max-w-md">
            <p className="font-medium text-gray-600 dark:text-gray-300">
              Maple Valley Health &mdash; Demo Site for Accessibility Learning
            </p>
            <p className="mt-1 text-xs">
              This is not a real medical practice. All content is fictional.
            </p>
          </div>
        )}
        <p>&copy; {new Date().getFullYear()} Laurie. All rights reserved.</p>
      </div>
    </footer>
  );
};
