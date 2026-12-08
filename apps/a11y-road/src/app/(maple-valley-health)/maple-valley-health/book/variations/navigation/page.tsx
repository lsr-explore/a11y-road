import { KeyboardExamples } from '../../(flow)/keyboard-examples';
import { VisitNotesPractice } from '../../(flow)/form-practice';

export const metadata = { title: 'Navigate the booking form | Maple Valley Health' };

export default function BookingVariationPage() {
  return (
    <section className="mx-auto max-w-2xl space-y-6 px-5 py-12">
      <h1 className="text-3xl font-bold">Navigate the booking form</h1>
      <KeyboardExamples />
      <section aria-labelledby="booking-help-heading" className="space-y-3">
        <h2 id="booking-help-heading" className="text-xl font-semibold">
          Help with appointment notes
        </h2>
        <VisitNotesPractice />
      </section>
    </section>
  );
}
