'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useId, useRef, useState } from 'react';
import { isCriteriaMapHref, isPlaybookHref, newTabLinkProps } from './learning-resource-links';
import { aboutLinks } from './about-links';
import { NavigationDropdown } from './navigation-dropdown';
import { BrandHomeLink } from './brand-logo';
import { ThemeToggle } from './theme-toggle';

const challengeLinks = [
  { href: '/challenges', label: 'Challenges overview' },
  { href: '/challenges/booking', label: 'Booking challenge' },
];

const links = [
  { href: '/tutorial', label: 'Accessibility Playbook' },
  { href: '/maple-valley-health', label: 'Maple Valley Health Demo' },
  { label: 'Challenges', children: challengeLinks },
  { href: '/criteria-map', label: 'WCAG 2.2 Criteria Map' },
  { label: 'About', children: aboutLinks },
];

export const PlatformHeader = ({ home = false }: { home?: boolean }) => {
  const pathname = usePathname();
  const navigationId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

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
        <button
          ref={menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls={navigationId}
          onClick={() => setMenuOpen(!menuOpen)}
          className="min-h-11 rounded-md border border-gray-300 px-3 text-sm font-medium text-gray-700 hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 lg:hidden dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800 dark:focus-visible:outline-teal-300"
        >
          Menu
        </button>
        <nav
          id={navigationId}
          aria-label="A11y Road navigation"
          className={`w-full lg:block lg:w-auto ${menuOpen ? 'block' : 'hidden'}`}
        >
          <ul className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-2">
            {links.map(({ href, label, children }) => {
              if (children) {
                return (
                  <li key={label}>
                    <NavigationDropdown
                      label={label}
                      links={children}
                      pathname={pathname}
                      onNavigate={closeMenu}
                    />
                  </li>
                );
              }

              const opensInNewTab =
                pathname !== '/' &&
                (isCriteriaMapHref(href) || (isPlaybookHref(href) && !isPlaybookHref(pathname)));
              const current = pathname === href;
              const active =
                current ||
                pathname?.startsWith(href + '/') ||
                (href === '/maple-valley-health' &&
                  (pathname === '/accessibility' ||
                    pathname === '/book' ||
                    pathname?.startsWith('/book/')));

              return (
                <li key={label}>
                  <Link
                    href={href}
                    {...(opensInNewTab ? newTabLinkProps : undefined)}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape' && menuButton.current?.getClientRects().length) {
                        closeMenu();
                        menuButton.current.focus();
                      }
                    }}
                    onNavigate={closeMenu}
                    aria-current={current ? 'page' : undefined}
                    className={`flex min-h-11 items-center rounded-md px-2 text-sm font-medium hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300 ${active ? 'text-teal-800 underline underline-offset-4 dark:text-teal-200' : 'text-gray-700 dark:text-gray-200'}`}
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
