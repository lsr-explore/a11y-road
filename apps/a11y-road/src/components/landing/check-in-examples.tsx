'use client';

import { useA11yMode } from '../providers/a11y-mode-provider';

export const CheckInExamples = () => {
  const { isAccessible } = useA11yMode();

  return (
    <section aria-labelledby="check-in-heading" className="mt-6 space-y-3">
      <h3 id="check-in-heading" className="text-xl font-semibold">
        Checking in for a visit
      </h3>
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
        <h4 id="visit-preparation-heading" className="font-semibold">
          Preparing for your visit
        </h4>
        <p>
          Upon arrival, present photographic identification to reception personnel for verification.
          Please compile a comprehensive inventory of medications you currently administer,
          including nonprescription products and dietary supplements. If an unexpected circumstance
          prevents your attendance, notify the clinic at your earliest convenience so that staff can
          reallocate the appointment.
        </p>
        {isAccessible && (
          <div className="space-y-2">
            <h5 className="font-semibold">Plain-language version</h5>
            <ul className="list-disc space-y-1 pl-5">
              <li>Show your photo ID at the front desk when you arrive.</li>
              <li>Bring a list of all the medicines and supplements you take.</li>
              <li>If you can’t come, call the clinic as soon as you can.</li>
            </ul>
          </div>
        )}
      </section>
      <p
        id="sample-clinic-hours"
        data-a11y-name="Clinic hours text contrast"
        className={`scroll-mt-48 rounded bg-white p-3 text-base ${isAccessible ? 'text-[#333333]' : 'text-[#666666]'}`}
      >
        Sample clinic hours: Monday to Friday, 9 a.m. to 5 p.m.
      </p>
    </section>
  );
};
