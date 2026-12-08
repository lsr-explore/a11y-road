'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const PageTabs = ({
  label,
  views,
}: {
  label: string;
  views: readonly { href: string; label: string }[];
}) => {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="flex flex-wrap gap-2 border-b">
      {views.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? 'page' : undefined}
          className="border-b-2 border-transparent px-3 py-3 text-sm sm:px-4 underline underline-offset-4 aria-[current=page]:border-current aria-[current=page]:font-semibold"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
};
