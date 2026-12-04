import Image from 'next/image';
import Link from 'next/link';
import bookingPreview from '../../public/booking-challenge-preview.jpg';
import { ThemeToggle } from '../components/layout/theme-toggle';
import { LearnerGuide } from '../components/learner-guide';

const resources = [
  {
    href: '/tutorial',
    title: 'Accessibility Workflow Tutorial',
    description: 'Use the Playbook to plan, build, and test for accessibility.',
  },
  {
    href: '/criteria-map',
    title: 'WCAG 2.2 Criteria Map',
    description: 'Find success criteria and see how they apply to the clinic site.',
  },
  {
    href: '/maple-valley-health',
    title: 'Maple Valley Health Demo',
    description:
      'Explore the fictional clinic and compare accessible and inaccessible experiences.',
  },
];

const HubPage = () => {
  return (
    <>
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">A11y Road</h1>
        <ThemeToggle />
      </header>
      <main id="main-content" tabIndex={-1} className="flex-1">
        <div className="bg-gray-100 px-4 py-8 sm:px-6 sm:py-12 dark:bg-gray-900">
          <figure className="mx-auto max-w-6xl space-y-6 text-center">
            <div className="flex aspect-video items-center justify-center rounded-xl bg-white text-gray-700 sm:aspect-[8/3] dark:bg-gray-800 dark:text-gray-200">
              <p className="px-4 text-sm font-medium">Hero image placeholder</p>
            </div>
            <blockquote className="text-2xl font-semibold italic text-gray-900 sm:text-3xl dark:text-gray-100">
              <p>“Accessibility: Essential for some, useful for all.”</p>
            </blockquote>
            <figcaption className="text-sm font-medium italic text-gray-700 sm:text-base dark:text-gray-300">
              — Shawn Lawton Henry, W3C Web Accessibility Initiative (WAI)
            </figcaption>
          </figure>
        </div>

        <section
          aria-labelledby="home-booking"
          className="bg-teal-50 px-4 py-10 sm:px-6 sm:py-16 dark:bg-teal-950"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 lg:gap-16">
            <div>
              <h2
                id="home-booking"
                className="text-2xl font-bold text-gray-900 sm:text-3xl dark:text-gray-100"
              >
                Learn accessibility by testing and improving a fictional clinic’s appointment
                workflow.
              </h2>
              <Link
                href="/book?challenge=1"
                className="mt-6 inline-block rounded-lg bg-teal-800 px-5 py-3 font-semibold text-white hover:bg-teal-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800 dark:bg-teal-200 dark:text-teal-950 dark:hover:bg-teal-100 dark:focus-visible:outline-teal-200"
              >
                Try the booking challenge
              </Link>
            </div>
            <figure className="overflow-hidden rounded-xl border border-teal-200 bg-white shadow-sm dark:border-teal-800 dark:bg-gray-900">
              <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-gray-200 bg-gray-100 px-4 py-3 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
                <span aria-hidden="true" className="flex shrink-0 gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-gray-400" />
                  <span className="h-2 w-2 rounded-full bg-gray-400" />
                  <span className="h-2 w-2 rounded-full bg-gray-400" />
                </span>
                <span className="font-semibold">Booking page screenshot</span>
                <span className="text-xs">Maple Valley Health</span>
              </figcaption>
              <Image
                src={bookingPreview}
                alt="The Book an appointment page with booking challenge instructions and a Start in Broken mode button."
                sizes="(min-width: 1200px) 544px, (min-width: 768px) 46vw, 100vw"
                className="block h-auto w-full"
              />
            </figure>
          </div>
        </section>

        <nav
          aria-label="A11y Road resources"
          className="bg-indigo-50 px-4 py-10 sm:px-6 sm:py-16 dark:bg-indigo-950"
        >
          <div className="mx-auto max-w-6xl">
            <p className="mx-auto mb-8 max-w-3xl text-center text-xl font-semibold italic text-gray-900 sm:text-2xl dark:text-gray-100">
              “Use the Playbook to plan your work, the Criteria Map to see what to check, and the
              demo to practice.”
            </p>
            <ul className="grid gap-4 md:grid-cols-3">
              {resources.map(({ href, title, description }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="block h-full rounded-xl border border-indigo-200 bg-white p-6 shadow-sm hover:border-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700 dark:border-indigo-800 dark:bg-gray-900 dark:hover:border-indigo-300 dark:focus-visible:outline-indigo-200"
                  >
                    <h2 className="text-lg font-semibold text-indigo-900 underline underline-offset-4 dark:text-indigo-100">
                      {title}
                    </h2>
                    <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">{description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="bg-amber-50 px-4 py-10 sm:px-6 sm:py-16 dark:bg-amber-950">
          <div className="mx-auto max-w-4xl">
            <LearnerGuide />
          </div>
        </div>
      </main>
    </>
  );
};
export default HubPage;
