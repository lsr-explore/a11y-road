'use client';

import Link from 'next/link';
import { type KeyboardEvent, useRef } from 'react';

type NavigationDropdownProps = {
  label: string;
  links: { href: string; label: string }[];
  pathname: string | null;
  onNavigate: () => void;
};

export const NavigationDropdown = ({
  label,
  links,
  pathname,
  onNavigate,
}: NavigationDropdownProps) => {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const active = links.some(({ href }) => href === pathname);

  const close = () => {
    if (disclosure.current) disclosure.current.open = false;
  };

  const handleEscape = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape' && disclosure.current?.open) {
      close();
      summary.current?.focus();
    }
  };

  return (
    <details
      ref={disclosure}
      name="platform-navigation"
      className="relative"
      onBlur={(event) => {
        // Avoid moving controls as they receive focus in the mobile navigation.
        if (
          window.matchMedia('(min-width: 1024px)').matches &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          close();
        }
      }}
    >
      <summary
        ref={summary}
        onKeyDown={handleEscape}
        className={`flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md px-2 text-sm font-medium hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300 ${active ? 'text-teal-800 underline underline-offset-4 dark:text-teal-200' : 'text-gray-700 dark:text-gray-200'}`}
      >
        {label}
        <span aria-hidden="true" className="size-2 -translate-y-0.5 rotate-45 border-b border-r" />
      </summary>
      <ul className="ml-2 border-l border-gray-300 pl-2 lg:absolute lg:right-0 lg:z-20 lg:ml-0 lg:min-w-max lg:rounded-md lg:border lg:bg-white lg:p-1 lg:shadow-md dark:border-gray-600 lg:dark:bg-gray-900">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              onKeyDown={handleEscape}
              onNavigate={() => {
                close();
                onNavigate();
              }}
              className="flex min-h-11 items-center rounded-md px-3 text-sm text-gray-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700 aria-[current=page]:font-semibold dark:text-gray-200 dark:focus-visible:outline-teal-300"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
};
