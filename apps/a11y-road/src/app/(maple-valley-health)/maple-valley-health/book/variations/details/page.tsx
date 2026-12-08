import { FormPractice } from '../../(flow)/form-practice';

export const metadata = { title: 'Appointment details variations | Maple Valley Health' };

export default function BookingVariationPage() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold">Appointment details variations</h2>
      <FormPractice />
    </section>
  );
}
