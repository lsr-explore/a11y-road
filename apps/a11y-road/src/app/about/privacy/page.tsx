import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy',
  description:
    'How A11y Road uses browser storage and Vercel Web Analytics, and what happens to your searches and practice form entries.',
};

export default function PrivacyPage() {
  return (
    <>
      <h1 className="mt-6 text-3xl font-bold text-gray-900 dark:text-gray-100">Privacy</h1>
      <h2 className="mt-10 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Browser storage
      </h2>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        A11y Road saves your light or dark theme in local storage and remembers your accessibility
        demo mode for the browser tab’s session. When you open or close the Playbook sidebar, the
        site sets a cookie that records its open or closed state for seven days.
      </p>
      <h2 className="mt-10 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Practice forms and search
      </h2>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        The Maple Valley Health sample booking and practice forms keep entries in browser memory.
        Reloading the page clears those entries. Use fictional details for these exercises. Playbook
        and Criteria Map searches appear in the page URL. Your browser may save these URLs in its
        history, and anyone you share a link with can see the search terms.
      </p>
      <h2 className="mt-10 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Web analytics
      </h2>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        We use Vercel Web Analytics to see how often people visit pages, including Playbook lessons
        and challenges. These statistics help us decide which learning materials to improve. Reports
        include page views, visitor counts, referring sites, browser and device types, and
        approximate location. Vercel counts visitors without third-party cookies.
      </p>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        Before sending a page view to Vercel Web Analytics, A11y Road removes the search parameter (
        <code>q</code>) from the page URL. Other parameters, such as the WCAG level you select, may
        remain in the URL. We don’t send your practice form entries or knowledge check answers to
        Vercel Web Analytics.{' '}
        <a
          href="https://vercel.com/docs/analytics/privacy-policy"
          className="text-teal-800 underline underline-offset-2 hover:text-teal-950 dark:text-teal-200 dark:hover:text-teal-100"
        >
          Vercel Web Analytics privacy documentation
        </a>
      </p>
      <h2 className="mt-10 text-xl font-semibold text-gray-900 dark:text-gray-100">
        YouTube and GitHub
      </h2>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        The Accessibility Playbook’s time-based media page embeds videos from YouTube. If you file a
        GitHub issue, leave out personal or medical information and remove it from any screenshots
        you attach.
      </p>
    </>
  );
}
