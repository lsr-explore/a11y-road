import { BookingForm } from './booking-form';
import { PointerExamples } from './pointer-examples';

export const metadata = { title: 'Book an Appointment | Maple Valley Health' };

export default function BookingPage() {
  return (
    <>
      <BookingForm step="visit" />
      <PointerExamples />
    </>
  );
}
