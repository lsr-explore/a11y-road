import Link from 'next/link';
import { BookingChallenge } from './booking-challenge';
import { BookingForm } from './booking-form';
import { FormPractice } from './form-practice';
import { KeyboardExamples } from './keyboard-examples';
import { PointerExamples } from './pointer-examples';
import { SchedulePractice } from './schedule-practice';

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
    return (
      <BookingChallenge>
        <BookingForm step="visit" resetFeedbackOnModeChange />
      </BookingChallenge>
    );
  }

  return (
    <>
      {process.env.NEXT_PUBLIC_SHOW_A11Y_TOOLS !== 'false' && (
        <Link href="/book?challenge=1" className="font-semibold underline">
          Try the booking challenge
        </Link>
      )}
      <BookingForm step="visit" />
      <PointerExamples />
      <KeyboardExamples />
      <FormPractice />
      <SchedulePractice />
    </>
  );
}
