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
    </section>
  );
};
