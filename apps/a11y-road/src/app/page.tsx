import Link from 'next/link';
import { ThemeToggle } from '../components/layout/theme-toggle';
import { LearnerGuide } from '../components/learner-guide';

const HubPage = () => {
  return (
    <>
      <header className="mx-auto flex w-full max-w-7xl justify-end px-4 py-3">
        <ThemeToggle />
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-4xl flex-1 space-y-12 px-4 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">A11y Road</h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            Learn accessibility by doing. Explore the tutorial or dive into the interactive demo.
          </p>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Link
              href="/tutorial"
              className="group block rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-8 text-left shadow-sm transition-shadow hover:shadow-md"
            >
              <h2 className="text-xl font-semibold text-indigo-700 dark:text-indigo-300 group-hover:text-indigo-800 dark:group-hover:text-indigo-200">
                A11y Workflow Tutorial
              </h2>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                Foundations of accessibility and a step-by-step workflow for building inclusive
                products.
              </p>
            </Link>

            <Link
              href="/maple-valley-health"
              className="group block rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-8 text-left shadow-sm transition-shadow hover:shadow-md"
            >
              <h2 className="text-xl font-semibold text-teal-700 dark:text-teal-300 group-hover:text-teal-800 dark:group-hover:text-teal-200">
                Maple Valley Health Demo
              </h2>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                An interactive demo site with intentional accessibility issues you can toggle and
                explore.
              </p>
            </Link>
            <Link
              href="/criteria-map"
              className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-8 text-left shadow-sm hover:shadow-md sm:col-span-2"
            >
              <h2 className="text-xl font-semibold text-teal-800 dark:text-teal-200">
                WCAG 2.2 Criteria Map
              </h2>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                Find success criteria and their Maple Valley Health examples.
              </p>
            </Link>
          </div>
        </div>
        <LearnerGuide />
      </main>
    </>
  );
};
export default HubPage;
