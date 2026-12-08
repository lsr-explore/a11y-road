import { FormPractice } from '../../(flow)/form-practice';

export const metadata = { title: 'Enter and update your details | Maple Valley Health' };

export default function BookingVariationPage() {
  return (
    <section className="mx-auto max-w-2xl space-y-6 px-5 py-12">
      <h1 className="text-3xl font-bold">Enter and update your details</h1>
      <FormPractice />
    </section>
  );
}
