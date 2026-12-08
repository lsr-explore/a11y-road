import type { ReactNode } from 'react';
import { PageTabs } from '@/components/layout/page-tabs';
import { checkInViews } from '@/data/variation-navigation';

export const metadata = { title: 'Check in for a visit | Maple Valley Health' };

export default function CheckInLayout({ children }: { children: ReactNode }) {
  return (
    <section className="mx-auto max-w-3xl space-y-6 px-5 py-12">
      <h1 className="text-3xl font-bold">Check in for a visit</h1>
      <PageTabs label="Check-in pages" views={checkInViews} />
      {children}
    </section>
  );
}
