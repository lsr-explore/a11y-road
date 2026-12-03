'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  useIsMobile,
} from '@a11y-road/a11y-ui';
import { Menu, Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense, useState } from 'react';
import { ThemeToggle } from '../layout/theme-toggle';
import { TutorialSearch } from './tutorial-search';

const isLinkActive = (pathname: string, href: string): boolean => {
  if (href === '/tutorial') return pathname === '/tutorial';
  return pathname.startsWith(href);
};

export const TutorialHeader = () => {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    { href: '/tutorial', label: 'Accessibility Playbook' },
    { href: '/maple-valley-health', label: 'Maple Valley Health Demo' },
    { href: '/criteria-map', label: 'WCAG 2.2 Criteria Map' },
  ];

  if (isMobile) {
    return (
      <header className="sticky top-0 z-30 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-x-2">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
            >
              A11y Road
            </Link>
            <span className="text-gray-300 dark:text-gray-600" aria-hidden="true">
              /
            </span>
            <Link
              href="/tutorial"
              className="text-lg font-bold text-indigo-700 dark:text-indigo-300"
            >
              Accessibility Playbook
            </Link>
          </div>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setShowMobileSearch((prev) => !prev)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label={showMobileSearch ? 'Close search' : 'Open search'}
              aria-expanded={showMobileSearch}
            >
              <Search className="h-5 w-5" />
            </button>
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  aria-label="Open navigation menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle className="text-left">Navigation</SheetTitle>
                </SheetHeader>
                <nav aria-label="A11y Road resources" className="mt-4 flex flex-col gap-1">
                  {navLinks.map((link) => {
                    const isActive = isLinkActive(pathname, link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMobileMenu}
                        className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-semibold'
                            : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
                        }`}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
        {showMobileSearch && (
          <div className="px-4 pb-3 border-t border-gray-100 dark:border-gray-800 pt-2">
            <Suspense>
              <TutorialSearch />
            </Suspense>
          </div>
        )}
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
          >
            A11y Road
          </Link>
          <span className="text-gray-300 dark:text-gray-600" aria-hidden="true">
            /
          </span>
          <Link href="/tutorial" className="text-xl font-bold text-indigo-700 dark:text-indigo-300">
            Accessibility Playbook
          </Link>
        </div>
        <Suspense>
          <TutorialSearch />
        </Suspense>
        <nav aria-label="A11y Road resources">
          <ul className="flex flex-wrap items-center gap-3">
            {navLinks.slice(1).map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="text-sm underline">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};
