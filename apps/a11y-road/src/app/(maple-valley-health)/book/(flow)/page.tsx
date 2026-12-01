import { BookingForm } from './booking-form';
import { FormPractice } from './form-practice';
import { KeyboardExamples } from './keyboard-examples';
import { PointerExamples } from './pointer-examples';
import { SchedulePractice } from './schedule-practice';

export const metadata = { title: 'Book an Appointment | Maple Valley Health' };

export default function BookingPage() {
  return (
    <>
      <BookingForm step="visit" />
      <PointerExamples />
      <KeyboardExamples />
      <FormPractice />
      <SchedulePractice />
    </>
  );
}
