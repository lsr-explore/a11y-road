import { BookingForm } from './booking-form';

export const metadata = { title: 'Book an Appointment | Maple Valley Health' };

export default function BookingPage() {
  return (
    <section className="mx-auto max-w-2xl space-y-4 px-5 py-12">
      <h1 className="text-3xl font-bold">Book an appointment</h1>
      <p>Try a fictional booking using the sample contact details below.</p>
      <BookingForm />
    </section>
  );
}
