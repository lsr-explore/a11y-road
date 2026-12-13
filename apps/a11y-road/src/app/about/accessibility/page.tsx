import type { Metadata } from 'next';
import { newSiteIssueUrl, projectGitHubUrl } from '@/lib/project-github';

export const metadata: Metadata = {
  title: 'Accessibility Statement',
  description: 'How A11y Road approaches accessibility and how to report a barrier.',
};

const linkClassName =
  'text-teal-800 underline underline-offset-2 hover:text-teal-950 dark:text-teal-200 dark:hover:text-teal-100';

export default function AccessibilityPage() {
  return (
    <div className="space-y-4 leading-relaxed text-gray-700 dark:text-gray-200">
      <h1 className="mt-6 text-3xl font-bold text-gray-900 dark:text-gray-100">
        Accessibility Statement
      </h1>
      <p>
        A11y Road aims to make its learning materials accessible to people with disabilities. We use
        the{' '}
        <a href="https://www.w3.org/TR/WCAG22/" className={linkClassName}>
          Web Content Accessibility Guidelines (WCAG) 2.2
        </a>{' '}
        and the W3C guidance on{' '}
        <a href="https://www.w3.org/TR/coga-usable/" className={linkClassName}>
          Making Content Usable for People with Cognitive and Learning Disabilities
        </a>{' '}
        to guide design and testing.
      </p>
      <p>
        Our checks cover selected pages, components, and workflows. Testing across browsers, screen
        readers, and other assistive technologies is ongoing.
      </p>

      <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Using A11y Road without JavaScript
      </h2>
      <p>
        Use All pages to browse the Playbook. You can reveal answers, read challenge walkthroughs
        and follow links to all 86 WCAG criteria. Search, filters, interactive activities and
        switching clinic modes require JavaScript. With scripts off, the clinic shows a written
        comparison of the two booking experiences.
      </p>

      <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Intentional accessibility barriers in the demo
      </h2>
      <p>
        Some Maple Valley Health exercises deliberately include accessibility barriers. Use the
        Accessibility mode switch in the demo’s learning controls to compare Broken and Accessible
        modes and see how fixes change the experience.
      </p>

      <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Automated accessibility checks
      </h2>
      <p>
        Continuous integration (CI) runs accessibility linting, component tests, and contrast and
        traceability checks on pull requests and pushes to the main branch.
      </p>
      <ul className="list-disc space-y-3 pl-6">
        <li>
          Oxlint’s JSX accessibility rules flag common markup problems.
          <ul className="mt-1 list-[circle] space-y-1 pl-6">
            <li>
              <a
                href="https://oxc.rs/docs/guide/usage/linter/rules.html?sort=name&dir=asc&scope=jsx_a11y"
                className={linkClassName}
              >
                Oxlint JSX accessibility rules
              </a>
            </li>
          </ul>
        </li>
        <li>
          We use <code>vitest-axe</code> for selected components. CI also runs Playwright in
          Chromium against a production build and scans selected pages with{' '}
          <code>@axe-core/playwright</code>. These checks cannot tell us what a screen reader
          announces or how easily someone can recover from an error.
          <ul className="mt-1 list-[circle] space-y-1 pl-6">
            <li>
              <a href="https://playwright.dev/docs/accessibility-testing" className={linkClassName}>
                Playwright accessibility testing with axe-core
              </a>
            </li>
            <li>
              <a
                href="https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md"
                className={linkClassName}
              >
                Deque axe-core rule descriptions
              </a>
            </li>
            <li>
              <a
                href={`${projectGitHubUrl}/blob/main/docs/test-traceability-reports/traceability.md#coverage-by-flow`}
                className={linkClassName}
              >
                Test traceability report, including accessibility coverage
              </a>
            </li>
          </ul>
        </li>
        <li>
          Our tests commonly find elements by role and accessible name, label, or visible text, in
          line with Testing Library’s query guidance. Some tests also use test IDs or DOM selectors.
          <ul className="mt-1 list-[circle] space-y-1 pl-6">
            <li>
              <a
                href="https://testing-library.com/docs/queries/about#priority"
                className={linkClassName}
              >
                Testing Library query priority
              </a>
            </li>
          </ul>
        </li>
        <li>
          Our contrast checker measures selected foreground and background color pairs in the shared
          light and dark themes.
          <ul className="mt-1 list-[circle] space-y-1 pl-6">
            <li>
              <a
                href={`${projectGitHubUrl}/blob/main/docs/contrast-report/contrast.md`}
                className={linkClassName}
              >
                Contrast checker report
              </a>
            </li>
          </ul>
        </li>
      </ul>

      <h2 className="pt-4 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Report an accessibility barrier
      </h2>
      <p>
        If you have trouble using A11y Road,{' '}
        <a href={newSiteIssueUrl} className={linkClassName}>
          file an issue on GitHub
        </a>
        . Include the page, what you were trying to do, and what happened. If relevant, include your
        browser and assistive technology.
      </p>
      <p>
        Follow reported barriers in the{' '}
        <a
          href={`${projectGitHubUrl}/issues?q=is%3Aissue+is%3Aopen+label%3Aa11y`}
          className={linkClassName}
        >
          GitHub accessibility issue tracker
        </a>
        .
      </p>
    </div>
  );
}
