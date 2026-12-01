import Link from 'next/link';

const linkStyle = 'font-semibold text-teal-800 dark:text-teal-200 underline';

export const LearnerGuide = () => (
  <section id="guide" aria-labelledby="guide-heading" className="space-y-6">
    <h2 id="guide-heading" className="text-3xl font-bold">
      A11y Road Guide
    </h2>
    <p>Choose a way to explore accessibility on the Maple Valley Health demo site.</p>

    <section className="space-y-3 rounded-xl border border-gray-300 dark:border-gray-500 p-5">
      <h3 className="text-xl font-semibold">Plan from a mockup</h3>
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
      <p>
        What requirements would you give the team for the photo, headings, and appointment link?
      </p>
      <details>
        <summary className="w-fit cursor-pointer font-semibold text-teal-800 dark:text-teal-200">
          Reveal example requirements
        </summary>
        <ul className="ml-5 mt-2 list-disc space-y-1">
          <li>Provide an equivalent text alternative for the meaningful photo (1.1.1).</li>
          <li>Make the visual heading structure available programmatically (1.3.1).</li>
          <li>Check the contrast of the active appointment link against its background (1.4.3).</li>
        </ul>
      </details>
    </section>

    <section className="space-y-3 rounded-xl border border-gray-300 dark:border-gray-500 p-5">
      <h3 className="text-xl font-semibold">Find barriers</h3>
      <p>
        In Broken mode, try to book an appointment using only your keyboard. Check whether you can
        locate the appointment link and what happens when you leave the date blank.
      </p>
      <Link href="/maple-valley-health" className={linkStyle}>
        Open Maple Valley Health Home
      </Link>
    </section>

    <section className="space-y-3 rounded-xl border border-gray-300 dark:border-gray-500 p-5">
      <h3 className="text-xl font-semibold">Experience the accessible version</h3>
      <p>
        Switch to Accessible in the demo banner and repeat the same task. Compare the appointment
        link and how the booking form identifies the missing date.
      </p>
      <Link href="/book" className={linkStyle}>
        Open the sample booking flow
      </Link>
    </section>

    <section className="space-y-3 rounded-xl border border-gray-300 dark:border-gray-500 p-5">
      <h3 className="text-xl font-semibold">Explore the criteria map</h3>
      <p>
        Open Examples on the demo Home page to see outlines and element names. Use Highlight all
        examples to hide or show them together, or choose Highlight on an individual card. Browse
        the full index to find criteria by title, number, level, or guideline.
      </p>
      <Link href="/criteria-map" className={linkStyle}>
        Browse the WCAG 2.2 Criteria Map
      </Link>
    </section>
  </section>
);
