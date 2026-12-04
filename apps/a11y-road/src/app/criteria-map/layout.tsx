import { PlatformHeader } from '@/components/layout/platform-header';

const sourceLinkStyle = 'text-teal-800 underline dark:text-teal-200';

export default function CriteriaMapLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PlatformHeader />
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
