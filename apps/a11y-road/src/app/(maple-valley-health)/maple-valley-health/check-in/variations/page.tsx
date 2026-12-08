import { CheckInExamples } from '@/components/landing/check-in-examples';
import { ReadingPractice } from '@/components/landing/reading-practice';
import { AuthoredMediaExamples } from './authored-media-examples';
import { MotionPractice } from './motion-practice';

export const metadata = { title: 'Check-in variations | Maple Valley Health' };

export default function CheckInVariationsPage() {
  return (
    <>
      <CheckInExamples />
      <ReadingPractice />
      <section
        id="media"
        aria-labelledby="check-in-media-heading"
        className="scroll-mt-48 space-y-6"
      >
        <h2 id="check-in-media-heading" className="text-2xl font-semibold">
          Audio and video check-in directions
        </h2>
        <AuthoredMediaExamples />
      </section>
      <MotionPractice />
    </>
  );
}
