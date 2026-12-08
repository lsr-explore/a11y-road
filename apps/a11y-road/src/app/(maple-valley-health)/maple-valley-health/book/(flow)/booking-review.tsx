'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';
import { type EditSection, editSections, reviewExamples } from '@/data/booking-examples';
import { useBooking } from './booking-state';

export const BookingReview = () => {
  const { isAccessible } = useA11yMode();
  const { booking, returnFocusRef } = useBooking();
  const heading = useRef<HTMLHeadingElement>(null);
  const editLinks = useRef<Partial<Record<EditSection, HTMLAnchorElement>>>({});

  const focusedOnEntry = useRef(false);
  useEffect(() => {
    if (focusedOnEntry.current) return;
    focusedOnEntry.current = true;
    const section = returnFocusRef.current;
    const target = section ? editLinks.current[section] : undefined;
    (target ?? heading.current)?.focus();
    returnFocusRef.current = null;
  }, [returnFocusRef]);

  const rows: { section: EditSection; value: string }[] = [
    { section: 'provider', value: booking.provider },
    { section: 'date-and-time', value: `${booking.day} at ${booking.time}` },
    { section: 'contact-details', value: booking.contact },
  ];

  return (
    <>
      <p>Step 3 of 3</p>
      <h2
        ref={heading}
        tabIndex={-1}
        data-a11y-name={booking.day ? reviewExamples.focus : undefined}
        className="scroll-mt-40 text-xl font-semibold"
      >
        Review appointment
      </h2>
      {!booking.day ? (
        <Link href="/maple-valley-health/book" className="underline">
          Start a sample booking
        </Link>
      ) : (
        <>
          <dl className="space-y-4" data-a11y-name={reviewExamples.names}>
            {rows.map(({ section, value }) => {
              const title = editSections[section];
              return (
                <div key={section} className="grid grid-cols-[1fr_auto] items-start gap-x-4">
                  <dt className="font-semibold">{title}</dt>
                  <dd className="contents">
                    <span className="col-span-2 row-start-2">{value}</span>
                    <Link
                      ref={(link) => {
                        if (link) editLinks.current[section] = link;
                        else delete editLinks.current[section];
                      }}
                      href={`/maple-valley-health/book/edit/${section}`}
                      scroll={false}
                      aria-label={isAccessible ? `Edit ${title.toLowerCase()}` : undefined}
                      className="col-start-2 row-start-1 scroll-mt-40 text-teal-800 dark:text-teal-200 underline"
                    >
                      Edit
                    </Link>
                  </dd>
                </div>
              );
            })}
          </dl>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/maple-valley-health/book/contact-details" className="underline">
              Back
            </Link>
            <Link
              href="/maple-valley-health/book/confirmation"
              data-a11y-name="Confirm sample appointment"
              className="rounded bg-teal-800 px-4 py-2 font-semibold text-white"
            >
              Confirm sample appointment
            </Link>
          </div>
        </>
      )}
    </>
  );
};
