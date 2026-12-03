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
            Learn accessibility by testing and improving a fictional clinic’s appointment workflow.
          </p>
          <Link
            href="/book?challenge=1"
            className="mt-6 inline-block rounded-lg bg-teal-800 px-5 py-3 font-semibold text-white hover:bg-teal-700"
          >
            Try the booking challenge
          </Link>
          <nav
            aria-label="A11y Road resources"
            className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-3 text-teal-800 dark:text-teal-200"
          >
            <Link href="/tutorial" className="underline">
              Accessibility Playbook
            </Link>
            <Link href="/tutorial#roles" className="underline">
              Find guidance for my role
            </Link>
            <Link href="/criteria-map" className="underline">
              WCAG 2.2 Criteria Map
            </Link>
            <Link href="/maple-valley-health" className="underline">
              Maple Valley Health Demo
            </Link>
          </nav>
        </div>
        <LearnerGuide />
      </main>
    </>
  );
};
export default HubPage;
