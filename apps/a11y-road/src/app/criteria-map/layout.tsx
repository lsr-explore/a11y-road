import Link from 'next/link';
import { ThemeToggle } from '@/components/layout/theme-toggle';

const linkStyle =
  'inline-flex min-h-9 items-center rounded px-2 text-sm font-medium text-teal-800 underline dark:text-teal-200';

export default function CriteriaMapLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-gray-200 dark:border-gray-700 print:hidden">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-3">
          <Link
            href="/"
            className="rounded font-semibold text-teal-800 underline dark:text-teal-200"
          >
            A11y Road
          </Link>
          <nav
            aria-label="Site navigation"
            className="ml-auto flex flex-wrap items-center justify-end gap-1"
          >
            <Link href="/about" className={linkStyle}>
              About
            </Link>
            <ThemeToggle />
            <Link href="/tutorial" className={linkStyle}>
              Tutorial
            </Link>
            <Link href="/maple-valley-health" className={linkStyle}>
              Demo
            </Link>
          </nav>
        </div>
      </header>
      {children}
    </>
  );
}
