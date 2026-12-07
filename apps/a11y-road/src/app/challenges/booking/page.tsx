import Link from 'next/link';
import { newTabLinkProps } from '@/components/layout/learning-resource-links';
import { BookingForm } from '@/app/(maple-valley-health)/book/(flow)/booking-form';
import { BookingStateProvider } from '@/app/(maple-valley-health)/book/(flow)/booking-state';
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
    element: 'Appointment time instructions',
    method:
      'Run axe in Broken mode with vision emulation off. Inspect the low-contrast instruction in the report. Try reading it with vision emulation and check whether the instruction names the field and option.',
    fix: '“The top option” means 9:00 a.m. in the Appointment time list. Use readable contrast and tell the patient to choose 9:00 a.m. from that list.',
  },
  {
    element: 'Required date field',
    method:
      'Leave the date blank and activate Continue by keyboard. Track where focus lands. Then return to the date field with Shift+Tab and listen for its invalid state and error description.',
    fix: 'Return focus to the date field, set its invalid state, and associate the visible error with the field.',
  },
  {
    element: 'Missing-date message',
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
          caption:
            'Maple Valley Health’s first booking step. The practice form below uses this step.',
        },
      ]}
      phases={{
        requirements: {
          prompt:
            'What should a patient be able to do with a keyboard, with a screen reader, or with the page zoomed in? Think of an observable way to check each requirement.',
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
          prompt:
            'Would the proposed action colors work for both button text and a large heading? Compare Light and Dark, then change the action colors until both sizes meet WCAG AA.',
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
        development: {
          prompt:
            'Which native HTML elements would you use for the booking step? What would you share in a design library? Which problems would you catch with static checks, and what would you verify by testing the rendered form and the full booking flow?',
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
        testing: {
          prompt:
            'Can you recover from a missing date using only the keyboard? Try the same task in both modes before revealing the findings.',
          activity: (
            <>
              <p>
                Start in Broken mode. Leave the date blank, tab to Continue, and press Enter. Notice
                where focus goes. Switch to Accessible mode and repeat.
              </p>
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
                  <strong>Automated scan.</strong> With the form open in Broken mode, run a full
                  page scan with{' '}
                  <a
                    className={challengeLink}
                    href="https://docs.deque.com/devtools-for-web/4/en/devtools-scanning/"
                  >
                    axe DevTools
                  </a>
                  . Look for findings inside the practice form and inspect the flagged element.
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
        summary: {
          prompt: 'What would you carry from this challenge into the next form you build or test?',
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
                <Link className={challengeLink} href="/book">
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
