'use client';

import { useA11yMode } from '@/components/providers/a11y-mode-provider';

export const ArrivalInstructions = () => {
  const { isAccessible } = useA11yMode();

  return (
    <>
      <h3 id="check-in-heading" className="text-xl font-semibold">
        When you arrive
      </h3>
      <p>
        Arrive 15 minutes before your appointment. After you check in, take a seat in the waiting
        area.
      </p>
      <p
        id="check-in-language"
        data-a11y-name="Spanish check-in instruction"
        className="scroll-mt-48"
      >
        Please check in at the front desk.{' '}
        <span lang={isAccessible ? 'es' : undefined}>Por favor, regístrese en la recepción.</span>
      </p>
      <p
        id="primary-care-abbreviation"
        data-a11y-name="Primary care abbreviation"
        className="scroll-mt-48"
      >
        Have the name of your {isAccessible ? 'primary care provider (PCP)' : 'PCP'} ready when you
        check in.
      </p>
      <p
        id="ambulatory-visit"
        data-a11y-name="Ambulatory visit definition"
        className="scroll-mt-48"
      >
        This is an ambulatory visit
        {isAccessible ? ' (a visit where you go home the same day)' : ''}.
      </p>
      <section
        id="visit-preparation"
        data-a11y-name="Visit preparation reading level"
        aria-labelledby="visit-preparation-heading"
        className="scroll-mt-48 space-y-2"
      >
        <h3 id="visit-preparation-heading" className="font-semibold">
          What to bring
        </h3>
        <p>
          Upon arrival, present photographic identification to reception personnel for verification
          and supply your insurance card if available. Please compile a comprehensive inventory of
          medications you currently administer, including nonprescription products and dietary
          supplements, and provide any forms requested by the clinic. If an unexpected circumstance
          prevents your attendance, notify the clinic at your earliest convenience so that staff can
          reallocate the appointment.
        </p>
        {isAccessible && (
          <div className="space-y-2">
            <h4 className="font-semibold">Plain-language version</h4>
            <ul className="list-disc space-y-1 pl-5">
              <li>Bring your photo ID and insurance card, if you have one.</li>
              <li>
                Bring a list of the medicines and supplements you take and any forms the clinic
                requested.
              </li>
              <li>If you can’t come, call the clinic as soon as you can.</li>
            </ul>
          </div>
        )}
      </section>
    </>
  );
};
