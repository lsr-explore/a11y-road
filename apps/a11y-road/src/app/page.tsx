import { PlatformHeader } from '@/components/layout/platform-header';
import Image from 'next/image';
import Link from 'next/link';

const resources = [
  {
    href: '/tutorial',
    title: 'Accessibility Playbook',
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
      <PlatformHeader />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <section
          aria-labelledby="home-title"
          className="bg-gray-100 px-4 py-10 sm:px-6 sm:py-14 dark:bg-gray-950"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-10">
            <div>
              <h1
                id="home-title"
                className="text-4xl font-bold tracking-tight text-balance text-gray-900 sm:text-5xl dark:text-gray-100"
              >
                Learn web accessibility by doing
              </h1>
              <p className="mt-4 max-w-prose text-lg text-gray-700 dark:text-gray-300">
                Practice accessibility with a fictional clinic, learn how it fits into each phase of
                development, and look up WCAG 2.2 success criteria.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  href="/challenges/booking"
                  className="rounded-lg bg-teal-800 px-5 py-3 font-semibold text-white hover:bg-teal-700 dark:bg-teal-200 dark:text-teal-950 dark:hover:bg-teal-100"
                >
                  Try a challenge
                </Link>
                <Link
                  href="/tutorial"
                  className="font-semibold text-teal-800 underline dark:text-teal-200"
                >
                  Learn the basics
                </Link>
              </div>
            </div>
            <Image
              src="/landing-page-hero.jpeg"
              width={1376}
              height={768}
              alt="An illustrated road connects the Playbook, a side-by-side comparison of broken and accessible booking forms, the booking challenge, and the WCAG map."
              sizes="(min-width: 1200px) 668px, (min-width: 1024px) 56vw, calc(100vw - 3rem)"
              fetchPriority="high"
              className="block h-auto w-full rounded-xl"
            />
          </div>
        </section>

        <section
          aria-labelledby="home-booking"
          className="bg-teal-50 px-4 py-10 sm:px-6 sm:py-16 dark:bg-teal-950"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 lg:gap-16">
            <div>
              <h2
                id="home-booking"
                className="text-2xl font-bold text-balance text-gray-900 sm:text-3xl dark:text-gray-100"
              >
                Find accessibility barriers in a clinic booking flow
              </h2>
              <p className="mt-4 max-w-prose text-gray-700 dark:text-gray-300">
                Compare Broken and Accessible modes to see how changes to the form affect the
                booking experience.
              </p>
              <Link
                href="/challenges/booking"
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
                src="/booking-visit-form.jpg"
                width={710}
                height={487}
                alt="Choose a visit form with a provider selector, required date, appointment time, and Continue button."
                sizes="(min-width: 1200px) 544px, (min-width: 768px) 46vw, 100vw"
                className="block h-auto w-full"
              />
            </figure>
          </div>
        </section>

        <nav
          aria-labelledby="home-resources"
          className="bg-gray-100 px-4 py-10 sm:px-6 sm:pt-16 dark:bg-gray-950"
        >
          <div className="mx-auto max-w-6xl">
            <h2
              id="home-resources"
              className="mb-6 text-2xl font-bold text-gray-900 sm:text-3xl dark:text-gray-100"
            >
              Explore the learning tools
            </h2>
            <ul className="grid gap-4 md:grid-cols-3">
              {resources.map(({ href, title, description }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="block h-full rounded-xl border border-indigo-200 bg-white p-6 shadow-sm hover:border-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-700 dark:border-indigo-800 dark:bg-gray-900 dark:hover:border-indigo-300 dark:focus-visible:outline-indigo-200"
                  >
                    <h3 className="text-lg font-semibold text-indigo-900 underline underline-offset-4 dark:text-indigo-100">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">{description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="bg-gray-100 px-4 pb-10 sm:px-6 sm:pb-16 dark:bg-gray-950">
          <figure className="mx-auto max-w-3xl space-y-2 text-center">
            <blockquote className="text-xl font-semibold italic text-gray-900 sm:text-2xl dark:text-gray-100">
              <p>“Accessibility: Essential for some, useful for all.”</p>
            </blockquote>
            <figcaption className="text-sm font-medium italic text-gray-700 sm:text-base dark:text-gray-300">
              — Shawn Lawton Henry, W3C Web Accessibility Initiative (WAI)
            </figcaption>
          </figure>
        </div>
      </main>
    </>
  );
};
export default HubPage;
