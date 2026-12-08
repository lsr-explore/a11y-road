import { KeyboardExamples } from '../../(flow)/keyboard-examples';
import { VisitNotesPractice } from '../../(flow)/form-practice';

export const metadata = { title: 'Form navigation variations | Maple Valley Health' };

export default function BookingVariationPage() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold">Form navigation variations</h2>
      <KeyboardExamples />
      <section aria-labelledby="booking-help-heading" className="space-y-3">
        <h3 id="booking-help-heading" className="text-xl font-semibold">
          Help with appointment notes
        </h3>
        <VisitNotesPractice />
      </section>
    </section>
  );
}
