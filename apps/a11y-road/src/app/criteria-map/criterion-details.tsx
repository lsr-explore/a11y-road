import Link from 'next/link';
import { newTabLinkProps } from '@/components/layout/learning-resource-links';
import type maps from '@/data/criterion-maps.json';
import type criteria from '@/data/wcag-criteria.json';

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
          'In Broken mode, the image has no text alternative. In Accessible mode, the alternative describes a doctor consulting with a patient.',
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
      'When validation finds an error, identify the field and describe the problem in text. The demo also shows how accessible descriptions, invalid states, and live announcements can help a patient recover.',
    examples: {
      'Appointment date error': {
        action:
          'Leave the date blank and activate Continue in each mode. Check the field’s invalid state and accessible description, then listen for any announcement with a screen reader.',
        expected:
          'The written error asks for an appointment date in both modes. In Accessible mode, focus returns to the date field, which is marked invalid. Its description includes the message, and the message is exposed as an alert.',
      },
      'Booking sample contact error': {
        action:
          'Enter a date and choose Continue. On the contact step, select “Choose a sample contact” to clear the preselected contact, then choose Continue again.',
        expected:
          'The error identifies the sample contact and tells the patient to choose one. In Accessible mode, the selector is marked invalid and associated with the announced message.',
      },
    },
  },
};

const { target, rel } = newTabLinkProps;

const linkClass = 'inline-block min-h-6 py-0.5 text-teal-800 underline dark:text-teal-200';

export const CriterionDetails = ({
  criterion,
  entry,
  ExampleHeading: Heading,
}: {
  criterion: (typeof criteria)[number];
  entry: (typeof maps)[number]['criteria'][number];
  ExampleHeading: 'h2' | 'h3' | 'h5';
}) => {
  const walkthrough = pilotWalkthroughs[criterion.id];
  return (
    <div className="space-y-3">
      <p>{walkthrough?.guidance ?? entry.target}</p>
      {entry.examples?.length ? (
        <ul aria-label="Examples" className="space-y-3">
          {entry.examples.map(({ href, label }) => {
            const example = walkthrough?.examples[label];
            return (
              <li key={label} className="space-y-2">
                {example && (
                  <>
                    <Heading className="font-semibold">{label}</Heading>
                    <p>{example.action}</p>
                    <p>
                      <strong>Expected result.</strong> {example.expected}
                    </p>
                  </>
                )}
                <Link prefetch={false} href={href} className={linkClass} target={target} rel={rel}>
                  {example ? `Try ${label.toLowerCase()}` : label} (opens in a new tab)
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <p>No linked example.</p>
      )}
      {criterion.id === '3.3.1' && (
        <p>
          <Link
            prefetch={false}
            href="/challenges/booking"
            className={linkClass}
            target={target}
            rel={rel}
          >
            Try the guided booking challenge (opens in a new tab)
          </Link>
        </p>
      )}
      <div className="space-y-2">
        <Heading className="font-semibold">W3C resources</Heading>
        <p>
          <a
            href={`https://www.w3.org/WAI/WCAG22/Understanding/${criterion.anchor}`}
            className={linkClass}
            target={target}
            rel={rel}
          >
            Understanding {criterion.id} (opens in a new tab)
          </a>
        </p>
        <p>
          <a
            href={`https://www.w3.org/WAI/WCAG22/quickref/#${criterion.anchor}`}
            className={linkClass}
            target={target}
            rel={rel}
          >
            W3C Quick Reference for {criterion.id} (opens in a new tab)
          </a>
        </p>
      </div>
    </div>
  );
};
