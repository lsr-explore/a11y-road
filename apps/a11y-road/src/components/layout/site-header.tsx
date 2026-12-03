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
import { registry } from '../../data/issues-registry';
import { getPageByRoute } from '../../data/page-metadata';
import { useSidePanel } from '../providers/side-panel-provider';
import { ThemeToggle } from './theme-toggle';

const showDemoTools = process.env.NEXT_PUBLIC_SHOW_A11Y_TOOLS !== 'false';

const isNavLinkActive = (pathname: string, href: string): boolean => {
  if (href === '/maple-valley-health') return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
};

const SidePanelToggle = () => {
  const { isOpen, toggle } = useSidePanel();
  const pathname = usePathname();
  const page = getPageByRoute(pathname);
  const resolved = page ? registry.getResolvedByPage(page.id) : [];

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
      {resolved.length > 0 && (
        <span
          aria-hidden="true"
          className={`inline-flex items-center justify-center h-5 min-w-5 px-1 rounded-full text-xs font-semibold ${
            isOpen
              ? 'bg-teal-700 text-white'
              : 'bg-teal-200 dark:bg-teal-900 text-teal-800 dark:text-teal-200'
          }`}
        >
          {resolved.length}
        </span>
      )}
    </button>
  );
};

interface NavLinkItem {
  href: string;
  label: string;
}

const NavLink = ({
  link,
  pathname,
  className,
}: {
  link: NavLinkItem;
  pathname: string;
  className?: string;
}) => {
  const isActive = isNavLinkActive(pathname, link.href);
  return (
    <Link
      href={link.href}
      className={
        className ??
        `text-sm font-medium transition-colors hover:text-teal-800 dark:hover:text-teal-300 ${
          isActive
            ? 'text-teal-700 dark:text-teal-300 underline underline-offset-4'
            : 'text-gray-600 dark:text-gray-300'
        }`
      }
      aria-current={isActive ? 'page' : undefined}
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
      aria-current={isActive ? 'page' : undefined}
    >
      {link.label}
    </Link>
  );
};

export const SiteHeader = () => {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Maple Valley Health site nav links
  const siteLinks: NavLinkItem[] = [
    { href: '/maple-valley-health', label: 'Home' },
    { href: '/maple-valley-health#team', label: 'Team' },
    { href: '/book', label: 'Book an Appointment' },
    { href: '/maple-valley-health/test-results', label: 'Test Results' },
    { href: '/accessibility', label: 'Accessibility' },
  ];

  const platformLinks: NavLinkItem[] = [
    { href: '/criteria-map', label: 'WCAG 2.2 Criteria Map' },
    { href: '/#guide', label: 'Booking requirements' },
    { href: '/tutorial', label: 'Accessibility Playbook' },
  ];

  const page = getPageByRoute(pathname);
  const showIssuesToggle =
    showDemoTools && !!page && registry.getResolvedByPage(page.id).length > 0;

  if (isMobile) {
    return (
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/"
            className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-200"
          >
            A11y Road
          </Link>
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {showIssuesToggle && <SidePanelToggle />}
            <NavLink link={{ href: '/about', label: 'About' }} pathname={pathname} />
            <ThemeToggle />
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
                    <div className="flex flex-col gap-1">
                      {siteLinks.map((link) => (
                        <MobileNavLink
                          key={link.href}
                          link={link}
                          pathname={pathname}
                          onClick={closeMobileMenu}
                        />
                      ))}
                    </div>
                  </nav>
                  <nav aria-label="A11y Road resources">
                    <p className="px-3 text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
                      A11y Road
                    </p>
                    <div className="flex flex-col gap-1">
                      {platformLinks.map((link) => (
                        <MobileNavLink
                          key={link.href}
                          link={link}
                          pathname={pathname}
                          onClick={closeMobileMenu}
                        />
                      ))}
                    </div>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      {/* Top bar: A11y Road platform nav */}
      <div className="border-b border-gray-100 dark:border-gray-800 bg-indigo-50 dark:bg-indigo-950">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/"
            className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
          >
            A11y Road
          </Link>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <nav aria-label="A11y Road resources">
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {platformLinks.map((link) => (
                  <li key={link.href}>
                    <NavLink
                      link={link}
                      pathname={pathname}
                      className={`text-sm font-medium transition-colors hover:text-teal-800 dark:hover:text-teal-300 ${
                        isNavLinkActive(pathname, link.href)
                          ? 'text-teal-700 dark:text-teal-300 underline underline-offset-4'
                          : 'text-gray-700 dark:text-gray-300'
                      }`}
                    />
                  </li>
                ))}
              </ul>
            </nav>
            {showIssuesToggle && <SidePanelToggle />}
            <NavLink link={{ href: '/about', label: 'About' }} pathname={pathname} />
            <ThemeToggle />
          </div>
        </div>
      </div>
      {/* Bottom bar: Maple Valley Health site nav */}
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
              <li key={link.href}>
                <NavLink link={link} pathname={pathname} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};
