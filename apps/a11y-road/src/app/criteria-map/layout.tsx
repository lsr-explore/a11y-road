import Link from 'next/link';
import { ThemeToggle } from '@/components/layout/theme-toggle';

const linkStyle =
  'inline-flex min-h-9 items-center rounded px-2 text-sm font-medium text-teal-800 underline dark:text-teal-200';

const sourceLinkStyle = 'text-teal-800 underline dark:text-teal-200';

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
            aria-label="A11y Road resources"
            className="ml-auto flex flex-wrap items-center justify-end gap-1"
          >
            <Link href="/about" className={linkStyle}>
              About
            </Link>
            <ThemeToggle />
            <Link href="/tutorial" className={linkStyle}>
              Accessibility Playbook
            </Link>
            <Link href="/maple-valley-health" className={linkStyle}>
              Maple Valley Health Demo
            </Link>
          </nav>
        </div>
      </header>
      {children}
      <section
        aria-label="WCAG sources"
        className="mx-auto w-full max-w-6xl space-y-2 border-t border-gray-200 px-5 py-5 text-sm text-gray-700 dark:border-gray-700 dark:text-gray-200"
      >
        <p>
          Success criterion summaries are based on{' '}
          <a href="https://www.w3.org/TR/WCAG22/" className={sourceLinkStyle}>
            Web Content Accessibility Guidelines (WCAG) 2.2
          </a>
          , a W3C Recommendation published 12 December 2024. Copyright © 2020–2024 World Wide Web
          Consortium (W3C®).
        </p>
        <p>
          Principle and guideline descriptions are from{' '}
          <a href="https://www.w3.org/WAI/WCAG22/quickref/" className={sourceLinkStyle}>
            How to Meet WCAG (Quick Reference)
          </a>
          , published by the W3C Web Accessibility Initiative (WAI). Updated 22 September 2025.
          Copyright © 2025 World Wide Web Consortium (W3C®). See{' '}
          <a href="https://www.w3.org/WAI/about/using-wai-material/" className={sourceLinkStyle}>
            Permission to Use WAI Material
          </a>
          .
        </p>
      </section>
    </>
  );
}
