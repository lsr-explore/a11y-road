import Link from 'next/link';
import { newTabLinkProps } from '@/components/layout/learning-resource-links';
import { BookingForm } from '@/app/(maple-valley-health)/maple-valley-health/book/(flow)/booking-form';
import { BookingStateProvider } from '@/app/(maple-valley-health)/maple-valley-health/book/(flow)/booking-state';
import {
  ChallengeTemplate,
  challengeLink,
  challengeList,
} from '@/components/challenges/challenge-template';
import { CriterionInfo } from '@/components/challenges/criterion-info';
import { PaletteWorkbench, type Palette } from '@/components/challenges/palette-workbench';
import { A11yModeProvider } from '@/components/providers/a11y-mode-provider';
import { BookingChallenge } from './booking-challenge';

export const metadata = { title: 'Book an appointment' };

const palette: Palette = {
  light: {
    text: '#111827',
    background: '#ffffff',
    actionText: '#ffffff',
    actionBackground: '#0d9488',
  },
  dark: {
    text: '#f3f4f6',
    background: '#111827',
    actionText: '#ccfbf1',
    actionBackground: '#134e4a',
  },
};

const findings = [
  {
    element: 'Morning appointment instructions',
    method:
      'Run axe in Broken mode with vision emulation off. Inspect the low-contrast instruction in the report. Try reading it with vision emulation and check whether the instruction names the field and option.',
    fix: '“The top option” means 9:00 a.m. in the Appointment time list. Use readable contrast and tell the patient to choose 9:00 a.m. from that list.',
  },
  {
    element: 'Appointment date (required)',
    method:
      'Leave the date blank and activate Continue by keyboard. Track where focus lands. Then return to the date field with Shift+Tab and listen for its invalid state and error description.',
    fix: 'Return focus to the date field, set its invalid state, and associate the visible error with the field.',
  },
  {
    element: 'Appointment date error',
    method:
      'Listen with a screen reader when you submit. The message appears visually in Broken mode without a live announcement. Inspect the accessibility tree to check how it is exposed.',
    fix: 'Expose the message as an alert and keep it visible so patients can reread it.',
  },
];

export default function BookingChallengePage() {
  return (
    <ChallengeTemplate
      title="Book an appointment"
      scenario="I’m a patient booking a morning visit at Maple Valley Health. I want to choose a provider, date, and time, and I need to know how to recover if I leave something out."
      screenshots={[
        {
          src: '/booking-visit-form.jpg',
          width: 710,
          height: 487,
          alt: 'Choose a visit form with a provider selector, required date, appointment time, and Continue button.',
          caption: 'Mockup of Maple Valley Health’s first booking step.',
        },
      ]}
      phases={{
        foundation: {
          description:
            'Consider who needs to book an appointment and how they might fill in the form.',
          prompt:
            'Look at the date field in the mockup. Imagine hearing it read aloud by a screen reader. What would you need to hear to fill it in and recover from an error?',
          answerLabel: 'Reveal an example patient need',
          answer: (
            <p>
              The patient needs to hear each field’s name, which fields are required, and what needs
              to change if a submission fails. The same information should be easy to find visually.
            </p>
          ),
        },
        ideation: {
          description:
            'Turn the patient’s goals into requirements you can verify when the booking form is built.',
          prompt:
            'Pick one task, such as choosing an appointment time with a keyboard. Describe what the patient should be able to do and how you’d check it. Then try the same exercise for a screen reader or a zoomed-in page.',
          answerLabel: 'Reveal the booking requirements',
          answer: (
            <ul className={challengeList}>
              <li>
                <strong>Keyboard access.</strong> Reach and operate every control in order, with
                visible focus (<CriterionInfo id="2.1.1" />, <CriterionInfo id="2.4.7" />
                ). Tab through the form and choose an option without a pointer.
              </li>
              <li>
                <strong>Labels and instructions.</strong> Identify the provider, date, and time
                controls by name. Make the required date and the requested time clear (
                <CriterionInfo id="3.3.2" />
                ). Listen to each field and its instructions with a screen reader.
              </li>
              <li>
                <strong>Error recovery.</strong> Identify the missing date in text, tell the patient
                how to correct it, and make that feedback available at the field (
                <CriterionInfo id="3.3.1" />, <CriterionInfo id="3.3.3" />
                ). Submit with a blank date and listen for the feedback.
              </li>
              <li>
                <strong>Readable layout.</strong> Keep text legible and the form usable at 200% zoom
                and at 320 CSS pixels wide (<CriterionInfo id="1.4.3" />,{' '}
                <CriterionInfo id="1.4.4" />, <CriterionInfo id="1.4.10" />
                ). Check both themes and operate the form at each size.
              </li>
            </ul>
          ),
        },
        design: {
          description:
            'Review the mockup’s color palette. Check whether patients can read instructions and button text in light and dark themes.',
          prompt:
            'Compare the button text and large heading in the Light palette below. Try a darker action background and see whether both sizes pass. Repeat in Dark.',
          activity: <PaletteWorkbench defaults={palette} />,
          answerLabel: 'Reveal the palette explanation',
          answer: (
            <>
              <p>
                The starting Light action pair clears 3:1 for large text while falling below 4.5:1
                for regular button text. Try white text on a darker teal such as #115e59 to make
                both samples pass. Check each pair again in Dark mode.
              </p>
              <p>
                Verify focus indicators and control boundaries separately when they communicate
                where or how to interact.
              </p>
              <a
                className={challengeLink}
                href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"
              >
                WCAG contrast thresholds
              </a>{' '}
              <CriterionInfo id="1.4.3" />
            </>
          ),
        },
        implementation: {
          description:
            'Plan how to build the booking form with clearly labeled controls, reusable components, and feedback patients can act on.',
          prompt:
            'Start with the date field in the mockup. Choose an HTML element for it, then decide how to connect its label, instructions, and error message.',
          answerLabel: 'Reveal the development analysis',
          answer: (
            <ul className={challengeList}>
              <li>
                <strong>Semantics.</strong> Use a heading for the step, a form with labels and
                native selects for provider and time, a date input, and a submit button. Associate
                instructions and errors with the date using <code>aria-describedby</code> and expose
                its invalid state after a failed submission.
              </li>
              <li>
                <strong>Library components.</strong> Reuse labeled form fields, inline feedback, and
                primary buttons. Give them consistent spacing, visible focus, and examples for
                required fields and error states in both themes.
              </li>
            </ul>
          ),
        },
        'automated-testing': {
          description:
            'Use automated checks to find common problems in the source code and rendered booking form.',
          prompt: (
            <>
              Open Manual Testing and start the practice form in Broken mode. Run a full-page scan
              with{' '}
              <a
                className={challengeLink}
                href="https://docs.deque.com/devtools-for-web/4/en/devtools-scanning/"
              >
                axe DevTools
              </a>
              . Focus on findings inside the practice form. Inspect the element reported for low
              contrast, then try the same scan in Accessible mode.
            </>
          ),
          answerLabel: 'Reveal the automated checks',
          answer: (
            <ul className={challengeList}>
              <li>
                <strong>Scan finding.</strong> Axe can flag low contrast on the appointment time
                instructions in Broken mode. Read the instruction yourself to check whether it names
                the field and the option.
              </li>
              <li>
                <strong>Static checks.</strong> Run the JSX accessibility rules in the editor and
                CI. They can flag invalid ARIA attributes and some missing label associations.
              </li>
              <li>
                <strong>Integration tests.</strong> Render the visit form with its validation and
                submit with the date blank. Find the date field by its accessible name and check
                that focus returns to it, it is marked invalid, and its accessible description
                includes the visible error. Enter a date and check that the error and invalid state
                clear.
              </li>
              <li>
                <strong>Functional tests with Playwright.</strong> Use the keyboard to complete the
                booking with sample data. Check that the review shows the chosen provider, date,
                time, and contact, and that confirming shows a success message. In a separate test,
                submit without a date, verify the form stays on the visit step, then correct the
                date and continue.
              </li>
              <li>
                <strong>Playwright and axe.</strong> Run <code>@axe-core/playwright</code> on the
                rendered form in both themes, first on initial load and again after submitting
                without a date. Scan while the error is visible so axe can check the contrast of the
                error text as well as the regular form text. Contrast requires browser-rendered
                styles, which these DOM-based integration tests cannot measure. Verify error and
                confirmation announcements separately with a screen reader.
              </li>
            </ul>
          ),
        },
        'manual-testing': {
          description:
            'Try booking with a keyboard, zoom, and a screen reader. Compare how each version helps patients recover from a missing date.',
          prompt:
            'Start in Broken mode. Leave the date blank, tab to Continue, and press Enter. Notice where focus goes, then switch to Accessible mode and repeat.',
          activity: (
            <>
              <A11yModeProvider storageKey="a11y-road-booking-challenge-mode">
                <BookingStateProvider>
                  <BookingChallenge>
                    <BookingForm step="visit" challenge />
                  </BookingChallenge>
                </BookingStateProvider>
              </A11yModeProvider>
              <h3 className="text-lg font-semibold">Try more checks</h3>
              <p>
                For help setting up the tools, see{' '}
                <Link
                  href="/tutorial/dev-tools/browser-devtools"
                  {...newTabLinkProps}
                  className={challengeLink}
                >
                  Browser DevTools in the Playbook
                </Link>
                .
              </p>
              <ol className="ml-5 list-decimal space-y-2">
                <li>
                  <strong>Zoom.</strong> At 200%, try reading and operating the form. At 320 CSS
                  pixels wide, check whether you need to scroll sideways to reach anything. Restore
                  the default zoom for the remaining checks.
                </li>
                <li>
                  <strong>Vision emulation.</strong> Open Chrome DevTools and choose{' '}
                  <a
                    className={challengeLink}
                    href="https://developer.chrome.com/docs/devtools/rendering/"
                  >
                    Show Rendering
                  </a>{' '}
                  from the Command Menu. Under{' '}
                  <a
                    className={challengeLink}
                    href="https://developer.chrome.com/docs/devtools/rendering/apply-effects#emulate-vision-deficiencies"
                  >
                    Emulate vision deficiencies
                  </a>
                  , select Achromatopsia (no color). Check whether the form is still readable and
                  clear. Try Reduced contrast, then restore No emulation. If your browser has a
                  similar tool, use it there. If emulation is unavailable, continue with the other
                  checks.
                </li>
                <li>
                  <strong>Screen reader.</strong> Submit with the date blank. What feedback is
                  announced, and what do you hear when you return to the date field? Repeat the
                  checks in Accessible mode.
                </li>
              </ol>
            </>
          ),
          answerLabel: 'Reveal the broken elements and how to find them',
          answer: (
            <>
              <ul className={challengeList}>
                {findings.map(({ element, method, fix }) => (
                  <li key={element}>
                    <strong>{element}.</strong> {method} <strong>Accessible version.</strong> {fix}
                  </li>
                ))}
              </ul>
              <p>
                Both modes should allow you to reach the form controls at narrow widths. Zoom is a
                layout check you can repeat whenever the form changes.
              </p>
            </>
          ),
        },
        feedback: {
          description:
            'Plan how to learn about booking barriers after release and verify that fixes work.',
          prompt:
            'Imagine a patient says they can’t get past the visit step. Write down one question you’d ask to find out what blocked them.',
          answerLabel: 'Reveal a follow-up plan',
          answer: (
            <p>
              Give patients an accessible way to report a problem. Record the step, the expected
              outcome, and the observed behavior. Reproduce the barrier, verify the fix using the
              same interaction, and add a regression check.
            </p>
          ),
        },
        summary: {
          description:
            'Review what you learned about building and testing a booking form, then choose what to try next.',
          prompt: 'Pick one thing you’ll do on the next form you build or test.',
          activity: (
            <ul className={challengeList}>
              <li>
                <Link className={challengeLink} href="/tutorial" {...newTabLinkProps}>
                  Learn more in the Accessibility Playbook
                </Link>
                . Follow accessibility decisions from requirements through testing.
              </li>
              <li>
                <Link className={challengeLink} href="/criteria-map" {...newTabLinkProps}>
                  Explore the WCAG success criteria
                </Link>
                . Start with{' '}
                <Link className={challengeLink} href="/criteria-map?q=3.3.1" {...newTabLinkProps}>
                  3.3.1 Error Identification
                </Link>
                .
              </li>
              <li>
                <Link className={challengeLink} href="/maple-valley-health/book">
                  Try the full booking in the demo
                </Link>
                . Reach the review step, edit an appointment detail, and cancel. Compare where focus
                returns in each mode.
              </li>
            </ul>
          ),
          answerLabel: 'Reveal the key takeaways',
          answer: (
            <>
              <ul className={challengeList}>
                <li>
                  <strong>Start with what the patient needs to do.</strong> Write requirements you
                  can verify, such as completing the form by keyboard and recovering from a missing
                  date.
                </li>
                <li>
                  <strong>Check contrast in both themes.</strong> A color pair can pass for a large
                  heading and still fail for regular-sized button text.
                </li>
                <li>
                  <strong>Make instructions and errors specific.</strong> Name the field and option,
                  such as “9:00 a.m. from the Appointment time list.” Use labeled controls and
                  connect errors to the field so patients can find and correct them.
                </li>
                <li>
                  <strong>Combine automated and manual checks.</strong> An axe scan can flag low
                  contrast. Keyboard, zoom, and screen reader tests show whether people can operate
                  the form and recover from an error.
                </li>
              </ul>
            </>
          ),
        },
      }}
    />
  );
}
