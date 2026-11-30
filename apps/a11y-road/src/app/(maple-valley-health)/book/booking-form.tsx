'use client';

import { useRouter } from 'next/navigation';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';

const steps = ['Choose a visit', 'Contact and instructions', 'Review appointment'];
const inputStyle = 'block w-full rounded border border-gray-500 bg-white p-2';

export const BookingForm = () => {
  const router = useRouter();
  const { isAccessible } = useA11yMode();
  const [step, setStep] = useState(0);
  const [provider, setProvider] = useState('Dr. Morgan');
  const [day, setDay] = useState('');
  const [time, setTime] = useState('9:00 a.m.');
  const [contact, setContact] = useState('Jamie Sample · jamie@example.test');
  const [error, setError] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step) heading.current?.focus();
  }, [step]);

  const advance = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step === 0 && !day) {
      setError(true);
      return;
    }
    if (step === 2) {
      router.push('/book/confirmation');
      return;
    }
    setError(false);
    setStep(step + 1);
  };

  return (
    <form noValidate onSubmit={advance} className="space-y-4">
      <p>
        Step {step + 1} of {steps.length}
      </p>
      <h2 ref={heading} tabIndex={-1} className="text-xl font-semibold">
        {steps[step]}
      </h2>
      {step === 0 && (
        <>
          <label className="block space-y-1">
            <span>Provider</span>
            <select
              className={inputStyle}
              value={provider}
              onChange={(event) => setProvider(event.target.value)}
            >
              <option>Dr. Morgan</option>
              <option>Dr. Rivera</option>
            </select>
          </label>
          <label className="block space-y-1">
            <span>Appointment date (required)</span>
            <input
              type="date"
              className={inputStyle}
              value={day}
              required
              data-a11y-name="Appointment date"
              aria-invalid={isAccessible && error ? true : undefined}
              aria-describedby={isAccessible && error ? 'date-error' : undefined}
              onChange={(event) => {
                setDay(event.target.value);
                setError(false);
              }}
            />
          </label>
          {error && (
            <p
              id="date-error"
              role={isAccessible ? 'alert' : undefined}
              className="font-semibold text-red-800"
            >
              Choose an appointment date before continuing.
            </p>
          )}
          <label className="block space-y-1">
            <span>Appointment time</span>
            <select
              className={inputStyle}
              value={time}
              onChange={(event) => setTime(event.target.value)}
            >
              <option>9:00 a.m.</option>
              <option>2:00 p.m.</option>
            </select>
          </label>
        </>
      )}
      {step === 1 && (
        <>
          <label className="block space-y-1">
            <span>Sample contact</span>
            <select
              className={inputStyle}
              value={contact}
              onChange={(event) => setContact(event.target.value)}
            >
              <option>Jamie Sample · jamie@example.test</option>
              <option>Taylor Sample · taylor@example.test</option>
            </select>
          </label>
          <p>For this example, plan to arrive 15 minutes before the appointment.</p>
        </>
      )}
      {step === 2 && (
        <dl className="space-y-2">
          <div>
            <dt className="font-semibold">Provider</dt>
            <dd>{provider}</dd>
          </div>
          <div>
            <dt className="font-semibold">Date and time</dt>
            <dd>
              {day} at {time}
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Sample contact</dt>
            <dd>{contact}</dd>
          </div>
        </dl>
      )}
      <div className="flex flex-wrap gap-4">
        {step > 0 && (
          <button
            type="button"
            className="underline"
            onClick={() => {
              setStep(step - 1);
              heading.current?.focus();
            }}
          >
            Back
          </button>
        )}
        <button type="submit" className="rounded bg-teal-800 px-4 py-2 font-semibold text-white">
          {step === 2 ? 'Confirm sample appointment' : 'Continue'}
        </button>
      </div>
    </form>
  );
};
