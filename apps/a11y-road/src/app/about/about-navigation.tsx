'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { aboutLinks } from '@/components/layout/about-links';

export const AboutLastUpdated = () =>
  usePathname() === '/about/privacy' ? (
    <time dateTime="2026-12-13">December 13, 2026</time>
  ) : (
    <time dateTime="2026-12-07">December 7, 2026</time>
  );

export const AboutNavigation = () => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="About section"
      className="mt-4 border-b border-gray-200 dark:border-gray-700 print:hidden"
    >
      <ul className="flex flex-wrap gap-x-4 gap-y-1">
        {aboutLinks.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className="flex min-h-11 items-center rounded-sm px-1 text-sm text-teal-800 underline underline-offset-4 aria-[current=page]:font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:text-teal-200 dark:focus-visible:outline-teal-300"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
