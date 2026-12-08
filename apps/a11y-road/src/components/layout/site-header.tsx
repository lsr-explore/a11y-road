'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  useIsMobile,
} from '@a11y-road/a11y-ui';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const isNavLinkActive = (pathname: string, href: string): boolean => {
  if (href === '/maple-valley-health') return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
};

interface NavLinkItem {
  href: string;
  label: string;
}

const NavLink = ({ link, pathname }: { link: NavLinkItem; pathname: string }) => {
  const isActive = isNavLinkActive(pathname, link.href);
  return (
    <Link
      href={link.href}
      className={`text-sm font-medium transition-colors hover:text-teal-800 dark:hover:text-teal-300 ${
        isActive
          ? 'text-teal-700 dark:text-teal-300 underline underline-offset-4'
          : 'text-gray-600 dark:text-gray-300'
      }`}
      aria-current={pathname === link.href ? 'page' : undefined}
    >
      {link.label}
    </Link>
  );
};

const MobileNavLink = ({
  link,
  pathname,
  onClick,
}: {
  link: NavLinkItem;
  pathname: string;
  onClick: () => void;
}) => {
  const isActive = isNavLinkActive(pathname, link.href);
  return (
    <Link
      href={link.href}
      onClick={onClick}
      className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive
          ? 'bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 font-semibold'
          : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
      }`}
      aria-current={pathname === link.href ? 'page' : undefined}
    >
      {link.label}
    </Link>
  );
};

const siteLinks: NavLinkItem[] = [
  { href: '/maple-valley-health', label: 'Home' },
  { href: '/maple-valley-health/team', label: 'Our Team' },
  { href: '/maple-valley-health/book', label: 'Book an appointment' },
  { href: '/maple-valley-health/check-in', label: 'Check in for a Visit' },
  { href: '/maple-valley-health/test-results', label: 'Test Results' },
];

export const SiteHeader = () => {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  if (isMobile) {
    return (
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/maple-valley-health"
            className="text-lg font-bold text-teal-700 dark:text-teal-300"
          >
            Maple Valley Health
          </Link>
          <div className="flex min-w-0 flex-wrap items-center gap-2">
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
              <SheetContent side="right" className="w-72 overflow-y-auto">
                <SheetHeader>
                  <SheetTitle className="text-left">Navigation</SheetTitle>
                </SheetHeader>
                <div className="mt-4 flex flex-col gap-6">
                  <nav aria-label="Maple Valley Health">
                    <p className="px-3 text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
                      Maple Valley Health
                    </p>
                    <ul className="flex flex-col gap-1">
                      {siteLinks.map((link) => (
                        <li key={link.href}>
                          <MobileNavLink
                            link={link}
                            pathname={pathname}
                            onClick={closeMobileMenu}
                          />
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/maple-valley-health"
          className="text-xl font-bold text-teal-700 dark:text-teal-300"
        >
          Maple Valley Health
        </Link>
        <nav aria-label="Maple Valley Health">
          <ul className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
            {siteLinks.map((link) => (
              <li key={link.href} className="flex items-center">
                <NavLink link={link} pathname={pathname} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};
