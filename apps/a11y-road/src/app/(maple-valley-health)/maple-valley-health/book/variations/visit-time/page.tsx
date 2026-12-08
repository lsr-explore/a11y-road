import { PointerExamples } from '../../(flow)/pointer-examples';
import { SchedulePractice } from '../../(flow)/schedule-practice';

export const metadata = { title: 'Choose a visit time | Maple Valley Health' };

export default function BookingVariationPage() {
  return (
    <section className="mx-auto max-w-2xl space-y-6 px-5 py-12">
      <h1 className="text-3xl font-bold">Choose a visit time</h1>
      <PointerExamples />
      <SchedulePractice />
    </section>
  );
}
