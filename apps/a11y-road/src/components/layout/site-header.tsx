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
import { useA11yNames } from '../providers/a11y-names-provider';
import { useSidePanel } from '../providers/side-panel-provider';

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
        isOpen ? 'bg-teal-700 text-white' : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
      }`}
      aria-label={isOpen ? 'Close WCAG examples' : 'Open WCAG examples'}
      aria-expanded={isOpen}
    >
      <span>Examples</span>
      {resolved.length > 0 && (
        <span
          className={`inline-flex items-center justify-center h-5 min-w-5 px-1 rounded-full text-xs font-semibold ${
            isOpen ? 'bg-teal-600 text-white' : 'bg-teal-200 text-teal-800'
          }`}
        >
          {resolved.length}
        </span>
      )}
    </button>
  );
};

const A11yNamesToggle = () => {
  const { isOn, toggle } = useA11yNames();

  return (
    <button
      onClick={toggle}
      type="button"
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
        isOn ? 'bg-yellow-400 text-gray-900' : 'bg-yellow-50 text-yellow-800 hover:bg-yellow-100'
      }`}
      aria-pressed={isOn}
    >
      <span>{isOn ? 'Hide a11y names' : 'Show a11y names'}</span>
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
        `text-sm font-medium transition-colors hover:text-teal-600 ${
          isActive ? 'text-teal-700 underline underline-offset-4' : 'text-gray-600'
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
          ? 'bg-teal-50 text-teal-700 font-semibold'
          : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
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
  const isGuidePage = pathname.startsWith('/maple-valley-health/getting-started');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Maple Valley Health site nav links
  const siteLinks: NavLinkItem[] = [
    { href: '/maple-valley-health', label: 'Home' },
    { href: '/maple-valley-health/team', label: 'Team' },
    { href: '/book', label: 'Book an Appointment' },
    { href: '/maple-valley-health/contact', label: 'Contact' },
    { href: '/accessibility', label: 'Accessibility' },
  ];

  const platformLinks: NavLinkItem[] = [
    { href: '/criteria-map', label: 'Criteria Map' },
    { href: '/maple-valley-health/getting-started', label: 'Guide' },
    { href: '/tutorial', label: 'Tutorial' },
  ];

  const page = getPageByRoute(pathname);
  const showIssuesToggle =
    showDemoTools && !!page && registry.getResolvedByPage(page.id).length > 0;
  const showA11yNamesToggle = showDemoTools && !isGuidePage;

  if (isMobile) {
    return (
      <header className="bg-white border-b border-gray-200">
        <div className="px-4 py-3 flex items-center justify-between">
          <Link href="/" className="text-sm font-medium text-gray-500 hover:text-gray-700">
            A11y Road
          </Link>
          <div className="flex items-center gap-2">
            {showA11yNamesToggle && <A11yNamesToggle />}
            {showIssuesToggle && <SidePanelToggle />}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                  aria-label="Open navigation menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 overflow-y-auto">
                <SheetHeader>
                  <SheetTitle className="text-left">Navigation</SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile navigation" className="mt-4 flex flex-col gap-6">
                  <div>
                    <p className="px-3 text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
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
                  </div>
                  <div>
                    <p className="px-3 text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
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
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="bg-white border-b border-gray-200">
      {/* Top bar: A11y Road platform nav */}
      <div className="border-b border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
          <Link
            href="/"
            className="text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
          >
            A11y Road
          </Link>
          <div className="flex items-center gap-4">
            <nav aria-label="Platform navigation">
              <ul className="flex items-center gap-4">
                {platformLinks.map((link) => (
                  <li key={link.href}>
                    <NavLink
                      link={link}
                      pathname={pathname}
                      className={`text-sm font-medium transition-colors hover:text-teal-600 ${
                        isNavLinkActive(pathname, link.href)
                          ? 'text-teal-700 underline underline-offset-4'
                          : 'text-gray-500'
                      }`}
                    />
                  </li>
                ))}
              </ul>
            </nav>
            {showA11yNamesToggle && <A11yNamesToggle />}
            {showIssuesToggle && <SidePanelToggle />}
          </div>
        </div>
      </div>
      {/* Bottom bar: Maple Valley Health site nav */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/maple-valley-health" className="text-xl font-bold text-teal-700">
          Maple Valley Health
        </Link>
        <nav aria-label="Site navigation">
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
