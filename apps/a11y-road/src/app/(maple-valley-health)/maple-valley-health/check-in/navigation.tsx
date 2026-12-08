'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const views = [
  { href: '/maple-valley-health/check-in', label: 'Check in' },
  { href: '/maple-valley-health/check-in/variations', label: 'Variations' },
];

export const CheckInNavigation = () => {
  const pathname = usePathname();

  return (
    <nav aria-label="Check-in pages" className="flex flex-wrap gap-2 border-b">
      {views.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? 'page' : undefined}
          className="border-b-2 border-transparent px-4 py-3 underline underline-offset-4 aria-[current=page]:border-current aria-[current=page]:font-semibold"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
};
