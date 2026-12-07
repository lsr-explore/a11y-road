import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of use',
  description: 'Guidelines for using the A11y Road tutorial and demo.',
};

export default function TermsOfUsePage() {
  return (
    <>
      <h1 className="mt-6 text-3xl font-bold text-gray-900 dark:text-gray-100">Terms of use</h1>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        A11y Road’s tutorial and practice exercises help you recognize accessibility barriers and
        build skills you can apply to your own site.
      </p>
      <h2 className="mt-10 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Accessibility takes ongoing work
      </h2>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        Use what you learn here to build in accessibility from the start, test your own site, and
        keep checking as your content and features change. Following the tutorial is a starting
        point. Whether your site is accessible or passes an audit depends on how it works for people
        with disabilities and how it measures up against the audit criteria.
      </p>
      <h2 className="mt-10 text-xl font-semibold text-gray-900 dark:text-gray-100">
        Using the demo
      </h2>
      <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-200">
        Maple Valley Health is a fictional practice site. Use its forms and booking flow with
        fictional details for practice only.
      </p>
    </>
  );
}
