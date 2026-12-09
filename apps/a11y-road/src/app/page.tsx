import {
  ChartNoAxesColumnIncreasing,
  Keyboard,
  ListChecks,
  type LucideIcon,
  Scale,
} from 'lucide-react';
import { learningIconClass, phaseIcons, roleIcons } from '@/data/learning-icons';
import { PlatformHeader } from '@/components/layout/platform-header';
import Image from 'next/image';
import Link from 'next/link';

const heroImageProps = {
  width: 1376,
  height: 768,
  alt: 'An illustrated road connects the Playbook, a side-by-side comparison of broken and accessible booking forms, the booking challenge, and the WCAG map.',
  sizes: '(min-width: 1200px) 668px, (min-width: 1024px) 56vw, calc(100vw - 3rem)',
  fetchPriority: 'high',
} as const;

const resources = [
  {
    href: '/tutorial',
    title: 'Accessibility Playbook',
    description: 'Use the Playbook to plan, build, and test for accessibility.',
  },
  {
    href: '/maple-valley-health',
    title: 'Maple Valley Health Demo',
    description:
      'Explore the fictional clinic and compare accessible and inaccessible experiences.',
  },
  {
    href: '/criteria-map',
    title: 'WCAG 2.2 Criteria Map',
    description:
      'Look up Web Content Accessibility Guidelines (WCAG) criteria and see clinic examples.',
  },
];

const foundation = [
  {
    title: 'What accessibility is and who benefits',
    icon: phaseIcons.foundation,
    description:
      'Web accessibility means people with disabilities can use websites and apps. It also helps people dealing with temporary injuries or barriers like glare and noise.',
  },
  {
    title: 'How people use the web',
    icon: Keyboard,
    description:
      'People may listen with a screen reader, enlarge content with magnification, or navigate using a keyboard, switch, or voice controls.',
  },
  {
    title: 'Accessibility standards',
    icon: ListChecks,
    description:
      'The Web Content Accessibility Guidelines (WCAG) describe ways to make web content easier to perceive, operate, and understand across devices and assistive tools.',
  },
  {
    title: 'The business case',
    icon: ChartNoAxesColumnIncreasing,
    description:
      'Removing barriers helps more people use your product and can reduce the cost of fixing problems after launch.',
  },
  {
    title: 'Accessibility and the law',
    icon: Scale,
    description:
      'Learn how accessibility laws and policies can apply to digital products and where standards fit in.',
  },
];

const roles = [
  {
    title: 'Product',
    icon: roleIcons.product,
    description:
      'Plan for accessibility, include people with disabilities in research, and define requirements the team can verify.',
  },
  {
    title: 'UX and design',
    icon: roleIcons.ux,
    description:
      'Design clear content, layouts, and interactions. Document how they should work with a keyboard and assistive technology.',
  },
  {
    title: 'Development',
    icon: roleIcons.development,
    description:
      'Build with accessible components and make sure controls, feedback, and keyboard interactions behave as designed.',
  },
  {
    title: 'Testing',
    icon: roleIcons.testing,
    description:
      'Combine automated checks with manual tests, report barriers, and verify fixes across key tasks.',
  },
];

type Topic = { title: string; description: string; icon: LucideIcon };

const TopicPanels = ({ topics }: { topics: readonly Topic[] }) => {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {topics.map(({ title, description, icon: Icon }) => (
        <li
          key={title}
          className="rounded-xl border border-gray-300 bg-white p-5 shadow-sm dark:border-white/20 dark:bg-white/5"
        >
          <h3 className="flex items-start gap-3 text-lg font-semibold leading-snug">
            <Icon aria-hidden="true" className={learningIconClass} />
            {title}
          </h3>
          <p className="mt-3 leading-relaxed text-gray-700 dark:text-gray-300">{description}</p>
        </li>
      ))}
    </ul>
  );
};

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
                className="text-4xl font-semibold text-balance text-gray-900 sm:text-5xl dark:text-gray-100"
              >
                Learn web accessibility by doing
              </h1>
              <p className="mt-4 max-w-prose text-lg text-gray-700 dark:text-gray-300">
                Learn how people use the web in different ways and how your team can build sites
                that more people can use.
              </p>
            </div>
            <Image
              {...heroImageProps}
              src="/landing-page-hero-light.webp"
              className="block h-auto w-full rounded-xl dark:hidden"
            />
            <Image
              {...heroImageProps}
              src="/landing-page-hero.jpeg"
              className="hidden h-auto w-full rounded-xl dark:block"
            />
          </div>
        </section>

        <nav
          aria-labelledby="home-resources"
          className="bg-teal-50 px-4 py-10 sm:px-6 sm:pt-16 dark:bg-teal-950"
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

        <section
          aria-labelledby="home-booking"
          className="bg-gray-100 px-4 py-10 sm:px-6 sm:py-16 dark:bg-gray-950"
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
                Given a small product brief, walk through the development phases and identify what
                your team can do to improve accessibility. Compare Broken and Accessible modes to
                see how changes to the form affect the booking experience.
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
                alt="Booking screen mockup: Choose a visit form with a provider selector, required date, appointment time, and Continue button."
                sizes="(min-width: 1200px) 544px, (min-width: 768px) 46vw, 100vw"
                className="block h-auto w-full"
              />
            </figure>
          </div>
        </section>

        <section
          aria-labelledby="foundation"
          className="bg-teal-50 px-4 py-10 sm:px-6 dark:bg-teal-950"
        >
          <div className="mx-auto max-w-6xl space-y-6">
            <h2 id="foundation" className="text-2xl font-bold sm:text-3xl">
              Accessibility foundations
            </h2>
            <p className="max-w-prose">
              Everyone on the team should understand how people use the web, what gets in their way,
              and how shared standards guide accessibility decisions.
            </p>
            <TopicPanels topics={foundation} />
            <p>
              <Link
                href="/tutorial/what-is-accessibility"
                className="font-semibold text-teal-800 underline dark:text-teal-200"
              >
                Learn more about accessibility foundations in the Playbook
              </Link>
            </p>
            <figure className="mx-auto max-w-3xl pt-4 text-center">
              <blockquote className="text-xl font-semibold italic sm:text-2xl">
                <p>“Accessibility: Essential for some, useful for all.”</p>
              </blockquote>
              <figcaption className="mt-2 text-sm font-medium italic text-gray-700 sm:text-base dark:text-gray-300">
                — Shawn Lawton Henry, W3C Web Accessibility Initiative (WAI)
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          aria-labelledby="roles"
          className="bg-gray-100 px-4 py-10 sm:px-6 dark:bg-gray-950"
        >
          <div className="mx-auto max-w-6xl space-y-6">
            <h2 id="roles" className="text-2xl font-bold sm:text-3xl">
              Accessibility is a team goal
            </h2>
            <p className="max-w-prose">
              The whole team shares the goal of delivering an inclusive experience. Each role
              contributes from the first product decisions through release and beyond.
            </p>
            <TopicPanels topics={roles} />
            <p>
              <Link
                href="/tutorial#roles"
                className="font-semibold text-teal-800 underline dark:text-teal-200"
              >
                See how the roles work together in the Playbook
              </Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
};
export default HubPage;
