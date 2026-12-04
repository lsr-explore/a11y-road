'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandHomeLink } from './brand-logo';
import { ThemeToggle } from './theme-toggle';

const links = [
  { href: '/tutorial', label: 'Accessibility Playbook' },
  { href: '/criteria-map', label: 'WCAG 2.2 Criteria Map' },
  { href: '/maple-valley-health', label: 'Maple Valley Health Demo' },
  { href: '/challenges', label: 'Challenges' },
  { href: '/about', label: 'About' },
];

export const PlatformHeader = ({ home = false }: { home?: boolean }) => {
  const pathname = usePathname();

  return (
    <header className="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900 print:hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
        {home ? (
          <h1>
            <BrandHomeLink />
          </h1>
        ) : (
          <BrandHomeLink />
        )}
        <nav aria-label="A11y Road navigation">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {links.map(({ href, label }) => {
              const current = pathname === href;
              const active =
                current ||
                pathname?.startsWith(href + '/') ||
                (href === '/maple-valley-health' &&
                  (pathname === '/accessibility' ||
                    pathname === '/book' ||
                    pathname?.startsWith('/book/')));

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={current ? 'page' : undefined}
                    className={`rounded text-sm font-medium hover:underline ${active ? 'text-teal-800 underline underline-offset-4 dark:text-teal-200' : 'text-gray-700 dark:text-gray-200'}`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};
