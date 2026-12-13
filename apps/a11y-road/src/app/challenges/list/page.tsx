import Link from 'next/link';
import { ChallengeTemplate, challengeLink } from '@/components/challenges/challenge-template';
import { ContrastPractice } from '@/components/challenges/contrast-practice';
import { CriterionInfo } from '@/components/challenges/criterion-info';
import type { Palette } from '@/components/challenges/palette-workbench';

export const metadata = {
  title: 'Review an appointment',
  description:
    'Practice organizing the booking review as a description list and making edit links easy to distinguish.',
};

const appointment = [
  { label: 'Provider', value: 'Dr. Morgan' },
  { label: 'Date and time', value: 'December 23, 2026 at 9:00 a.m.' },
  { label: 'Contact details', value: 'Jamie Sample · jamie@example.test' },
];

const palette: Palette = {
  light: {
    text: '#231942',
    background: '#faf5ff',
    actionText: '#8b5cb5',
    actionBackground: '#f3e8ff',
  },
  dark: {
    text: '#f5ecff',
    background: '#251632',
    actionText: '#dac4ff',
    actionBackground: '#4c1d72',
  },
};

export default function ListChallengePage() {
  return (
    <ChallengeTemplate
      title={metadata.title}
      scenario="I’m about to confirm my appointment at Maple Valley Health. I want to double-check the provider, date and time, and contact details. If a detail is wrong, I want to edit it and return to review before confirming."
      mockup={
        <figure aria-labelledby="list-mockup-caption" className="max-w-2xl space-y-2">
          <figcaption id="list-mockup-caption">Screen mockup of the final booking step</figcaption>
          <div className="space-y-4 rounded-lg border border-gray-400 bg-gray-50 p-4 sm:p-6 dark:bg-gray-900">
            <p className="text-xl font-bold">Book an appointment</p>
            <p>Step 3 of 3</p>
            <p className="text-lg font-semibold">Review appointment</p>
            {appointment.map(({ label, value }) => (
              <div key={label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4">
                <p className="font-semibold">{label}</p>
                <span className="text-teal-800 underline dark:text-teal-200">Edit</span>
                <p className="break-words">{value}</p>
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-4">
              <span className="underline">Back</span>
              <span className="rounded-md bg-teal-800 px-3 py-2 font-semibold text-white">
                Confirm sample appointment
              </span>
            </div>
          </div>
        </figure>
      }
      phases={{
        foundation: {
          description: 'Consider how a patient checks each detail before confirming.',
          prompt:
            'If you heard each value and three links named “Edit,” how would you know which link changes your appointment time?',
          answerLabel: 'Reveal an example patient need',
          answer: (
            <p>
              Patients need to hear which label belongs to each value and which detail each Edit
              link changes. They also need a chance to verify a change before confirming.
            </p>
          ),
        },
        ideation: {
          description: 'Write requirements for reviewing and correcting an appointment.',
          prompt:
            'Write a check for a patient who needs to change their contact details without changing the provider or time.',
          answerLabel: 'Reveal the review requirements',
          answer: (
            <div>
              Verify that each label and value are associated, each Edit link names its destination,
              and the revised contact details appear on return. Confirm that provider and time are
              retained (<CriterionInfo id="1.3.1" /> and <CriterionInfo id="2.4.4" />
              ).
            </div>
          ),
        },
        design: {
          description: 'Group each detail with its edit action.',
          prompt:
            'Where would you place the label, value, and Edit link? What should happen when the email wraps?',
          activity: (
            <ContrastPractice palette={palette}>
              Try a color pair for the Edit link on a tinted review panel. Keep the underline and
              adjust the colors until regular text passes in Light and Dark.
            </ContrastPractice>
          ),
          answerLabel: 'Reveal the review design',
          answer: (
            <p>
              Group the label, value, and edit action in each row. Use specific link text such as
              “Edit date and time.” Let long contact details wrap inside the row and check for at
              least 4.5:1 text contrast for the edit links in both themes.
            </p>
          ),
        },
        implementation: {
          description: 'Use a description list to associate each label and value.',
          prompt:
            'Sketch the HTML for the provider and date rows. Where should each Edit link go in the reading order?',
          answerLabel: 'Reveal the description list',
          answer: (
            <>
              <p>
                Use a <code>dl</code> with a <code>dt</code> for each label and a <code>dd</code>{' '}
                for its value and edit action. Put the action after its value so patients can review
                the detail before changing it.
              </p>
              <dl className="space-y-3 rounded-lg border border-gray-400 p-4">
                {appointment.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="font-semibold">{label}</dt>
                    <dd className="break-words">{value}</dd>
                  </div>
                ))}
              </dl>
              <p>
                In the booking flow, use descriptive links to the relevant edit steps. On return,
                place focus at the review heading or the updated detail so the patient can verify
                the change.
              </p>
            </>
          ),
        },
        'automated-testing': {
          description: 'Check the review values and verify that editing returns to review.',
          prompt: 'What would you assert after changing only the contact details?',
          answerLabel: 'Reveal the automated checks',
          answer: (
            <p>
              In Playwright, find the edit link by its accessible name and change the contact
              details with fictional data. Verify that review shows the new contact details and the
              original provider and time. Run axe on the review screen before and after the edit.
            </p>
          ),
        },
        'manual-testing': {
          description: 'Check reading order, keyboard access, and zoom.',
          prompt:
            'In the booking demo, reach Review appointment with fictional details and change the time with the keyboard. Listen to the review with a screen reader. Check text at 200% zoom and reflow at 400% from a 1280 CSS pixel viewport, or at 320 CSS pixels wide.',
          activity: (
            <p>
              <Link className={challengeLink} href="/maple-valley-health/book">
                Open the booking demo
              </Link>
            </p>
          ),
          answerLabel: 'Reveal what to check manually',
          answer: (
            <p>
              Listen for each label and value, and check that each edit action has enough context
              when announced. Verify that focus goes somewhere useful on return, long details wrap,
              and the confirmation action stays reachable without page-level horizontal scrolling.
            </p>
          ),
        },
        feedback: {
          description: 'Investigate reports about incorrect appointment details.',
          prompt:
            'A patient says their old appointment time still appeared after they edited it. What would you check?',
          answerLabel: 'Reveal a follow-up plan',
          answer: (
            <p>
              Reproduce the edit and return to review using fictional data. Check whether the value
              was saved and shown on return. Verify the fix with the same steps and add a regression
              test.
            </p>
          ),
        },
        summary: {
          description: 'Review how structure and link names support confirmation.',
          prompt:
            'Find another review screen. Which details could use label-value pairs, and how would you name their edit links?',
          answerLabel: 'Reveal the key takeaways',
          answer: (
            <p>
              Use a description list for label-value pairs. Give each edit link a specific name,
              preserve unrelated details, and let patients verify changes before confirming.
            </p>
          ),
        },
      }}
    />
  );
}
