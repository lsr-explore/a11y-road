'use client';

import Link from 'next/link';
import { A11yDemo } from '../a11y-demo';

export const CtaSection = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-background">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2
          data-a11y-name="CTA heading"
          className="text-3xl font-bold text-gray-900 dark:text-gray-100"
        >
          Ready to Schedule an Appointment?
        </h2>
        <p
          data-a11y-name="CTA description"
          className="mt-2 text-gray-600 dark:text-gray-300 max-w-xl mx-auto"
        >
          Our team is here to help. Contact us today to book your visit.
        </p>
        <div className="relative mt-8">
          <A11yDemo
            instanceId="landing-cta-contrast"
            label="Book appointment button"
            fixed={
              <Link
                href="/maple-valley-health/book"
                data-a11y-name="Book appointment button"
                className="inline-block px-8 py-3 text-lg font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors"
              >
                Book an Appointment
              </Link>
            }
            broken={
              <Link
                href="/maple-valley-health/book"
                data-a11y-name="Book appointment button"
                className="inline-block px-8 py-3 text-lg font-semibold text-gray-300 dark:text-gray-600 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                Book an Appointment
              </Link>
            }
          />
        </div>
      </div>
    </section>
  );
};
