'use client';

import Link from 'next/link';
import { usePathname, useSelectedLayoutSegment } from 'next/navigation';
import { newSiteIssueUrl } from '@/lib/project-github';
import { aboutLinks } from './about-links';

const linkClassName =
  'text-gray-600 underline underline-offset-2 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white';

const Footer = ({ isDemoSite = false }: { isDemoSite?: boolean }) => {
  const pathname = usePathname();

  return (
    <footer className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-background py-6 mt-auto print:hidden">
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
        <p>&copy; {new Date().getFullYear()} Laurie Reynolds. All rights reserved.</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            {aboutLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? 'page' : undefined}
                  className={linkClassName}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={newSiteIssueUrl} className={linkClassName}>
                File an issue on GitHub
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
};

export const AppFooter = () =>
  useSelectedLayoutSegment() === '(maple-valley-health)' ? null : <Footer />;

export const DemoFooter = () => <Footer isDemoSite />;
