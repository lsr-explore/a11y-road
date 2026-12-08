import { PointerExamples } from '../../(flow)/pointer-examples';
import { SchedulePractice } from '../../(flow)/schedule-practice';

export const metadata = { title: 'Appointment time variations | Maple Valley Health' };

export default function BookingVariationPage() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold">Appointment time variations</h2>
      <PointerExamples />
      <SchedulePractice />
    </section>
  );
}
