import Link from 'next/link';

const requirements = [
  {
    label: 'Appointment action',
    need: 'Patients using a keyboard must be able to start booking.',
    condition: 'The appointment link receives focus and Enter opens the booking form.',
    verify: 'Tab to Book an Appointment and press Enter.',
    href: '/criteria-map/p2-g21#sc-2.1.1',
  },
  {
    label: 'Visible focus',
    need: 'Sighted keyboard users need to know which control they are operating.',
    condition: 'The sample contact selector has a visible indicator while it has keyboard focus.',
    verify: 'Choose a date, continue, then Tab to the sample contact selector in both modes.',
    href: '/criteria-map/p2-g24-headings#sc-2.4.7',
  },
  {
    label: 'Missing-date feedback',
    need: 'Patients using a screen reader need to find and correct submission errors.',
    condition:
      'Submitting without a date identifies the date field and asks the patient to choose a date. The message is announced and associated with the field.',
    verify:
      'Submit the form with the date blank and inspect the date field’s invalid state and description.',
    href: '/challenges/booking',
  },
  {
    label: 'Clinic photo',
    need: 'Patients who cannot see the hero photo need access to any information the photo adds.',
    condition:
      'A photo that adds information has a concise equivalent. A photo that only decorates the heading has an empty text alternative.',
    verify:
      'Read the hero with a screen reader and check that its purpose is conveyed without repeating nearby text.',
    href: '/criteria-map/p1-g11#sc-1.1.1',
  },
];

export const LearnerGuide = () => (
  <section id="guide" aria-labelledby="requirements" className="space-y-4">
    <h2 id="requirements" className="text-3xl font-bold">
      Draft booking requirements
    </h2>
    <p>
      Use the clinic mockup to plan what patients need from the booking flow. Write a requirement
      and a way to test it before revealing the team’s examples.
    </p>
    <figure className="space-y-2 rounded-lg border border-gray-300 dark:border-gray-500 bg-gray-50 dark:bg-background p-4">
      <figcaption className="font-medium">Home page design outline</figcaption>
      <div className="rounded bg-teal-800 p-4 text-white">
        <p className="font-bold">Your Health, Our Priority</p>
        <p>Hero photo of a clinician talking with a patient</p>
      </div>
      <div className="rounded border border-gray-300 dark:border-gray-500 bg-white dark:bg-gray-900 p-4">
        Services and booking link
      </div>
    </figure>
    <ul className="space-y-4">
      {requirements.map(({ label, need, condition, verify, href }) => (
        <li
          key={label}
          className="space-y-3 rounded-xl border border-gray-300 p-4 dark:border-gray-500"
        >
          <label className="block space-y-2">
            <span className="block font-semibold">{label}</span>
            <textarea
              rows={2}
              className="block w-full rounded border border-gray-500 bg-white p-2 dark:bg-gray-900"
            />
          </label>
          <details>
            <summary className="cursor-pointer font-semibold text-teal-800 underline dark:text-teal-200">
              Reveal the team’s example for {label.toLowerCase()}
            </summary>
            <dl className="mt-3 space-y-2">
              <div>
                <dt className="font-semibold">User need</dt>
                <dd>{need}</dd>
              </div>
              <div>
                <dt className="font-semibold">Acceptance condition</dt>
                <dd>{condition}</dd>
              </div>
              <div>
                <dt className="font-semibold">Verification</dt>
                <dd>{verify}</dd>
              </div>
            </dl>
            <Link href={href} className="mt-2 inline-block underline">
              Explore {label.toLowerCase()}
            </Link>
          </details>
        </li>
      ))}
    </ul>
    <p>
      Your notes stay on this page while it is open. Compare your draft against what a tester could
      observe.
    </p>
  </section>
);
