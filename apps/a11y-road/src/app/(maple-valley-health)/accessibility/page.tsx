import Link from 'next/link';
import { newTabLinkProps } from '@/components/layout/learning-resource-links';
import { mediaSidebarExamples } from '@/data/media-sidebar-examples';
import { AuthoredMediaExamples } from './authored-media-examples';
import { MotionPractice } from './motion-practice';

export const metadata = { title: 'Accessibility | Maple Valley Health' };

const videos = [
  { id: 'FWvRs9nqGt0', label: 'Video example for exploring captions and transcripts' },
  { id: 'MRy2-eheMGw', label: 'Video example for exploring sign-language interpretation' },
];

export default function AccessibilityPage() {
  return (
    <section className="mx-auto max-w-3xl space-y-6 px-5 py-12">
      <h1 className="text-3xl font-bold">Accessibility</h1>
      <p>
        Maple Valley Health is a fictional learning site. Use the demo controls to compare examples
        of barriers with their corrected versions.
      </p>
      <Link
        href="/criteria-map"
        {...newTabLinkProps}
        className="text-teal-800 dark:text-teal-200 underline"
      >
        Explore the WCAG criteria map
      </Link>
      <MotionPractice />
      <section className="space-y-6" aria-labelledby="media">
        <h2 id="media" className="text-2xl font-semibold">
          Time-based media examples
        </h2>
        <p>
          Compare captions, transcripts, descriptions, and interpretation. Review their coverage and
          accuracy as part of the exercise.
        </p>
        <AuthoredMediaExamples />
        {videos.map(({ id, label }) => (
          <div
            key={id}
            id={id}
            data-a11y-name={id === 'MRy2-eheMGw' ? mediaSidebarExamples[id].label : undefined}
            className="scroll-mt-40 space-y-2"
          >
            <h3 className="font-semibold">{label}</h3>
            <iframe
              title={label}
              data-a11y-name={id === videos[0].id ? 'Captions example player' : undefined}
              src={`https://www.youtube-nocookie.com/embed/${id}`}
              className="aspect-video w-full"
              loading="lazy"
              allowFullScreen
            />
            <a
              href={`https://www.youtube.com/watch?v=${id}`}
              className="text-teal-800 dark:text-teal-200 underline"
            >
              Watch on YouTube: {label}
            </a>
          </div>
        ))}
      </section>
    </section>
  );
}
