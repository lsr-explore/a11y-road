import Link from 'next/link';
import { CtaSection } from '@/components/landing/cta-section';
import { HeroSection } from '@/components/landing/hero-section';
import { ServicesOverview } from '@/components/landing/services-overview';

const LandingPage = () => {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <CtaSection />
      <section
        id="contact"
        tabIndex={-1}
        aria-labelledby="contact-heading"
        className="mx-auto max-w-7xl scroll-mt-40 px-4 py-12"
      >
        <h2 id="contact-heading" data-a11y-name="Contact heading" className="text-2xl font-bold">
          Contact and appointments
        </h2>
        <p data-a11y-name="Contact intro" className="mt-2">
          Maple Valley Health is a fictional clinic. To try scheduling a visit, use the{' '}
          <Link
            href="/maple-valley-health/book"
            className="text-teal-800 dark:text-teal-200 underline"
          >
            sample appointment booking
          </Link>
          .
        </p>
        <ul className="mt-4 flex flex-wrap gap-4 text-teal-800 dark:text-teal-200">
          <li>
            <Link href="/maple-valley-health/team" className="underline">
              Meet our team
            </Link>
          </li>
          <li>
            <Link href="/maple-valley-health/check-in" className="underline">
              Check in for a visit
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
};
export default LandingPage;
