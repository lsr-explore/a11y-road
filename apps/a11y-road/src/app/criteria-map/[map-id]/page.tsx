import Link from 'next/link';
import { newTabLinkProps } from '@/components/layout/learning-resource-links';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import maps from '@/data/criterion-maps.json';
import criteria from '@/data/wcag-criteria.json';
import { MapResultsLink } from '../map-results-link';

const pilotWalkthroughs: Record<
  string,
  {
    guidance: string;
    examples: Record<string, { action: string; expected: string }>;
  }
> = {
  '1.1.1': {
    guidance:
      'Choose a text alternative based on the image’s purpose in context. Use alt="" for decoration or an image redundant with adjacent text. For a complex chart, include a short identification, a summary, and the underlying data.',
    examples: {
      'Home hero': {
        action:
          'Inspect the hero image’s accessible name in each mode. Decide what information the image adds to the adjacent heading and paragraph.',
        expected:
          'When the photo adds information, its alternative conveys that information. A purely decorative photo is skipped.',
      },
      'Provider portraits': {
        action:
          'Read one provider card with a screen reader. Listen to the portrait and provider name together. Check whether the portrait contributes information the surrounding text leaves out.',
        expected:
          'A redundant portrait is skipped, so the provider name is heard once. A portrait that adds information has a concise equivalent for that information.',
      },
      'Hemoglobin chart': {
        action:
          'Find the chart and read the trend summary. In the Hemoglobin results table, find the result for October 5, 2026. Compare the result with the corresponding bar.',
        expected:
          'The chart has a distinct accessible name. The summary conveys the trend, and the table gives 13.8 g/dL for October 5, matching that day’s bar.',
      },
    },
  },
  '3.3.1': {
    guidance:
      'When validation finds an error, identify the field and describe the problem in text. In this form, associate the message with the field via aria-describedby, expose aria-invalid, and announce the new error.',
    examples: {
      'Booking date field': {
        action:
          'Leave the date blank and activate Continue in each mode. Check the field’s invalid state and accessible description, then listen for any announcement with a screen reader.',
        expected:
          'The written error asks for an appointment date in both modes. In Accessible mode, focus returns to the date field, which is marked invalid. Its description includes the message, and the message is exposed as an alert.',
      },
      'Booking sample contact error': {
        action:
          'Start at Book an appointment and enter a date to open the contact step. Submit without choosing a sample contact.',
        expected:
          'The error identifies the sample contact and tells the patient to choose one. In Accessible mode, the selector is marked invalid and associated with the announced message.',
      },
    },
  },
};

export const generateStaticParams = () => maps.map(({ id }) => ({ 'map-id': id }));

export const generateMetadata = async ({ params }: { params: Promise<{ 'map-id': string }> }) => {
  const { 'map-id': mapId } = await params;
  const map = maps.find(({ id }) => id === mapId);
  if (!map) notFound();
  const first = map.criteria.length === 1 && criteria.find(({ id }) => id === map.criteria[0].id);
  return { title: first ? `${first.id} ${first.title}` : map.title };
};

export default async function CriterionGroupPage({
  params,
}: {
  params: Promise<{ 'map-id': string }>;
}) {
  const { 'map-id': mapId } = await params;
  const map = maps.find(({ id }) => id === mapId);
  if (!map) notFound();

  const singleCriterion = map.criteria.length === 1;
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-4xl space-y-6 px-5 py-10 print:text-[12pt]"
    >
      <nav aria-label="Breadcrumb">
        <Suspense
          fallback={
            <Link
              href="/criteria-map"
              {...newTabLinkProps}
              className="text-teal-800 underline dark:text-teal-200"
            >
              WCAG 2.2 Criteria Map
            </Link>
          }
        >
          <MapResultsLink />
        </Suspense>
      </nav>
      {singleCriterion ? (
        <p className="text-gray-700 dark:text-gray-200">{map.title}</p>
      ) : (
        <>
          <h1 className="text-3xl font-bold">{map.title}</h1>
          <nav aria-label="Criteria on this page" className="print:hidden">
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {map.criteria.map(({ id }) => (
                <li key={id}>
                  <a href={`#sc-${id}`} className="text-teal-800 underline dark:text-teal-200">
                    {id} {criteria.find((criterion) => criterion.id === id)?.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
      <div className="space-y-4">
        {map.criteria.map((entry) => {
          const criterion = criteria.find(({ id }) => id === entry.id);
          if (!criterion) return null;
          const walkthrough = pilotWalkthroughs[entry.id];
          const Heading = singleCriterion ? 'h1' : 'h2';
          const ExampleHeading = singleCriterion ? 'h2' : 'h3';

          return (
            <section
              key={entry.id}
              id={`sc-${entry.id}`}
              aria-labelledby={`title-${entry.id}`}
              tabIndex={-1}
              className="scroll-mt-6 space-y-3 rounded-xl border border-gray-300 p-5 target:border-teal-800 target:bg-teal-50 dark:border-gray-500 dark:target:bg-teal-950 print:break-inside-avoid"
            >
              <Heading
                id={`title-${entry.id}`}
                className={singleCriterion ? 'text-3xl font-bold' : 'text-2xl font-bold'}
              >
                {criterion.id} {criterion.title}{' '}
                <span className="text-base">· Level {criterion.level}</span>
              </Heading>
              <p>{criterion.summary}</p>
              <p>{walkthrough?.guidance ?? entry.target}</p>
              {entry.examples?.map(({ href, label }) => {
                const example = walkthrough?.examples[label];
                const target =
                  label === 'Booking sample contact error' && example
                    ? '/maple-valley-health/book'
                    : href;
                return example ? (
                  <div
                    key={href}
                    className="space-y-2 border-t border-gray-300 pt-3 dark:border-gray-500"
                  >
                    <ExampleHeading className="text-lg font-semibold">{label}</ExampleHeading>
                    <p>{example.action}</p>
                    <p>
                      <strong>Expected result.</strong> {example.expected}
                    </p>
                    <Link
                      href={target}
                      className="block text-teal-800 underline dark:text-teal-200"
                    >
                      Try {label.toLowerCase()}
                    </Link>
                  </div>
                ) : (
                  <Link
                    key={href}
                    href={href}
                    className="block text-teal-800 underline dark:text-teal-200"
                  >
                    {label}
                  </Link>
                );
              })}
              {entry.id === '3.3.1' && (
                <Link
                  href="/challenges/booking"
                  className="block text-teal-800 underline dark:text-teal-200"
                >
                  Try the guided booking challenge
                </Link>
              )}
              <a
                href={`https://www.w3.org/WAI/WCAG22/quickref/?showtechniques=${criterion.id}`}
                className="text-teal-800 underline dark:text-teal-200"
              >
                W3C guidance and techniques for {criterion.id}
              </a>
            </section>
          );
        })}
      </div>
      <p className="text-sm text-gray-700 dark:text-gray-200">
        W3C techniques provide informative implementation guidance.
      </p>
    </main>
  );
}
