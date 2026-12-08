import { AuthoredMediaExamples } from './authored-media-examples';

export const metadata = { title: 'Audio and video variations | Maple Valley Health' };

export default function CheckInMediaVariationsPage() {
  return (
    <section id="media" aria-labelledby="check-in-media-heading" className="scroll-mt-48 space-y-6">
      <h2 id="check-in-media-heading" className="text-2xl font-semibold">
        Audio and video variations
      </h2>
      <AuthoredMediaExamples />
    </section>
  );
}
