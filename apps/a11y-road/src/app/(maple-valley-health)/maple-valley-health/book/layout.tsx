import type { ReactNode } from 'react';
import { PageTabs } from '@/components/layout/page-tabs';
import { bookingViews } from '@/data/variation-navigation';

export default function BookingLayout({ children }: { children: ReactNode }) {
  return (
    <section className="mx-auto max-w-3xl space-y-6 px-5 py-12">
      <h1 className="text-3xl font-bold">Book an appointment</h1>
      <PageTabs label="Booking pages" views={bookingViews} />
      {children}
    </section>
  );
}
