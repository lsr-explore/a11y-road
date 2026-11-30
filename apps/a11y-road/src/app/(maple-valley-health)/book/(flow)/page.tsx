import { BookingForm } from './booking-form';

export const metadata = { title: 'Book an Appointment | Maple Valley Health' };

export default function BookingPage() {
  return <BookingForm step="visit" />;
}
