import Link from 'next/link';
import { CheckInExamples } from '@/components/landing/check-in-examples';
import { CtaSection } from '@/components/landing/cta-section';
import { ReadingPractice } from '@/components/landing/reading-practice';
import { HeroSection } from '@/components/landing/hero-section';
import { ServicesOverview } from '@/components/landing/services-overview';

import { TeamGrid } from '@/components/team/team-grid';

const LandingPage = () => {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <TeamGrid />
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
          <Link href="/book" className="text-teal-800 dark:text-teal-200 underline">
            sample appointment booking
          </Link>
          .
        </p>
        <CheckInExamples />
      </section>
      <ReadingPractice />
    </>
  );
};
export default LandingPage;
