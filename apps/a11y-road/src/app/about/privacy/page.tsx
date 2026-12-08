import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How A11y Road uses browser storage, handles feedback, and plans to use analytics.',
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
        demo mode for the browser tab’s session. The tutorial also writes a cookie when you open or
        close its sidebar.
      </p>
      <h2 className="mt-10 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Practice forms and search
      </h2>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        The Maple Valley Health sample booking and practice forms keep entries in browser memory.
        Reloading the page clears those entries. Use fictional details for these exercises. Tutorial
        search terms appear in the search page URL, which can be saved in browser history.
      </p>
      <h2 className="mt-10 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Planned web analytics
      </h2>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        We plan to use Vercel Web Analytics to understand which pages people visit and improve the
        site. When enabled, it will collect page views and general information such as browser type,
        device type, and approximate location. Vercel Web Analytics works without third-party
        cookies.
      </p>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        Before enabling analytics, we plan to remove URL query parameters from analytics events so
        tutorial search terms stay out of page-view data.{' '}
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
