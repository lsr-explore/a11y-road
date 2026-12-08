import Link from 'next/link';
import { redirect } from 'next/navigation';
import { BookingForm } from './booking-form';

export const metadata = { title: 'Book an Appointment | Maple Valley Health' };

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ challenge?: string }>;
}) {
  if (
    (await searchParams).challenge === '1' &&
    process.env.NEXT_PUBLIC_SHOW_A11Y_TOOLS !== 'false'
  ) {
    redirect('/challenges/booking');
  }

  return (
    <>
      {process.env.NEXT_PUBLIC_SHOW_A11Y_TOOLS !== 'false' && (
        <Link href="/challenges/booking" className="font-semibold underline">
          Try the booking challenge
        </Link>
      )}
      <BookingForm step="visit" />
    </>
  );
}
