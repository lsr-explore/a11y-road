'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';
import { contactExamples, type EditSection, editSections } from '@/data/booking-examples';
import { useBooking } from './booking-state';

const inputStyle =
  'block w-full rounded border border-gray-500 dark:border-gray-400 bg-white dark:bg-gray-900 p-2';
const focusStyle =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 dark:focus-visible:outline-teal-300';

export const BookingForm = ({
  step,
  challenge = false,
}: {
  step: 'visit' | 'contact' | EditSection;
  challenge?: boolean;
}) => {
  const router = useRouter();
  const { isAccessible } = useA11yMode();
  const { booking, setBooking, returnFocusRef } = useBooking();
  const [draft, setDraft] = useState(booking);
  const [feedback, setFeedback] = useState<'missing' | 'valid' | null>(null);
  const error = feedback === 'missing';
  const [previousMode, setPreviousMode] = useState(isAccessible);
  if (challenge && previousMode !== isAccessible) {
    setPreviousMode(isAccessible);
    setFeedback(null);
  }
  const dateInput = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const StepHeading = challenge ? 'h3' : 'h2';
  const editing = step !== 'visit' && step !== 'contact';
  const showDate = step === 'visit' || step === 'date-and-time';
  const dateDescription = error ? 'appointment-date-help date-error' : 'appointment-date-help';
  const showContact = step === 'contact' || step === 'contact-details';

  useEffect(() => {
    if (challenge || step !== 'visit') heading.current?.focus();
  }, [challenge, step]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if ((showDate && !draft.day) || (showContact && !draft.contact)) {
      setFeedback('missing');
      if (showDate && isAccessible) dateInput.current?.focus();
      return;
    }
    if (challenge) {
      setFeedback('valid');
      return;
    }
    setBooking(draft);
    const next =
      step === 'visit'
        ? '/maple-valley-health/book/contact-details'
        : '/maple-valley-health/book/review';
    if (editing) router.replace(next, { scroll: false });
    else router.push(next, { scroll: false });
  };

  return (
    <>
      {!editing && !challenge && <p>Step {step === 'visit' ? 1 : 2} of 3</p>}
      <StepHeading ref={heading} tabIndex={-1} className="scroll-mt-40 text-xl font-semibold">
        {editing
          ? `Edit ${editSections[step].toLowerCase()}`
          : showContact
            ? 'Contact and instructions'
            : 'Choose a visit'}
      </StepHeading>
      {step !== 'visit' && !booking.day ? (
        <Link href="/maple-valley-health/book" className="underline">
          Start a sample booking
        </Link>
      ) : (
        <form noValidate onSubmit={submit} className="space-y-4">
          {(step === 'visit' || step === 'provider') && (
            <label className="block space-y-1">
              <span>Provider</span>
              <select
                className={inputStyle}
                value={draft.provider}
                onChange={(event) => setDraft({ ...draft, provider: event.target.value })}
              >
                <option>Dr. Morgan</option>
                <option>Dr. Rivera</option>
              </select>
            </label>
          )}
          {showDate && (
            <>
              <label
                id="appointment-date-example"
                data-a11y-name="Appointment date instructions"
                className="block scroll-mt-48 space-y-1"
              >
                <span>Appointment date (required)</span>
                <input
                  ref={dateInput}
                  type="date"
                  className={`${inputStyle} lg:scroll-mt-[calc(var(--demo-header-height)+1rem)]`}
                  value={draft.day}
                  required
                  data-a11y-name="Appointment date"
                  aria-invalid={isAccessible && error ? true : undefined}
                  aria-describedby={isAccessible ? dateDescription : undefined}
                  onChange={(event) => {
                    setDraft({ ...draft, day: event.target.value });
                    setFeedback(null);
                  }}
                />
              </label>
              {isAccessible && (
                <p id="appointment-date-help" className="text-sm">
                  Use any calendar date for this practice booking. Type it in the format shown in
                  the field, or choose a date with your browser’s calendar picker if available.
                </p>
              )}
              <p
                id="date-error"
                role={isAccessible ? 'alert' : undefined}
                className="font-semibold text-red-800 empty:!m-0 dark:text-red-300"
              >
                {error ? 'Choose an appointment date before continuing.' : ''}
              </p>
              <p
                id="appointment-time-instructions"
                data-a11y-name="Morning appointment instructions"
                className={`scroll-mt-48 ${challenge && !isAccessible ? 'text-[#888888] dark:text-[#595959]' : ''}`}
              >
                To match the sample booking, choose{' '}
                {isAccessible ? '9:00 a.m. from the Appointment time list' : 'the top option'}.
              </p>
              <label className="block space-y-1">
                <span>Appointment time</span>
                <select
                  className={inputStyle}
                  value={draft.time}
                  onChange={(event) => setDraft({ ...draft, time: event.target.value })}
                >
                  <option>9:00 a.m.</option>
                  <option>2:00 p.m.</option>
                </select>
              </label>
            </>
          )}
          {showContact && (
            <>
              <div className="space-y-1" data-a11y-name={contactExamples.label}>
                {isAccessible && <label htmlFor="sample-contact">Sample contact (required)</label>}
                <select
                  id="sample-contact"
                  required
                  className={`${inputStyle} ${isAccessible ? focusStyle : 'focus:[outline:none]'}`}
                  data-a11y-name={contactExamples.focus}
                  value={draft.contact}
                  aria-invalid={isAccessible && error ? true : undefined}
                  aria-describedby={isAccessible && error ? 'sample-contact-error' : undefined}
                  onChange={(event) => {
                    setDraft({ ...draft, contact: event.target.value });
                    setFeedback(null);
                  }}
                >
                  <option value="">Choose a sample contact</option>
                  <option>Jamie Sample · jamie@example.test</option>
                  <option>Taylor Sample · taylor@example.test</option>
                </select>
              </div>
              <p
                id="sample-contact-error"
                role={isAccessible ? 'alert' : undefined}
                className="font-semibold text-red-800 dark:text-red-300"
                data-a11y-name={error ? contactExamples.error : undefined}
              >
                {error ? 'Choose a sample contact before continuing.' : ''}
              </p>
              {!editing && (
                <p>For this example, plan to arrive 15 minutes before the appointment.</p>
              )}
            </>
          )}
          <div className="flex flex-wrap items-center gap-4">
            {step === 'contact' && (
              <Link href="/maple-valley-health/book" className="underline">
                Back
              </Link>
            )}
            <button
              type="submit"
              className="rounded bg-teal-800 px-4 py-2 font-semibold text-white"
            >
              {editing ? 'Save changes' : 'Continue'}
            </button>
            {editing && (
              <button
                type="button"
                className="underline"
                onClick={() => {
                  returnFocusRef.current = isAccessible ? step : null;
                  router.replace('/maple-valley-health/book/review', { scroll: false });
                }}
              >
                Cancel
              </button>
            )}
          </div>
          {challenge && (
            <p role="status">
              {feedback === 'valid'
                ? 'A date was entered. Clear it and choose Continue to compare the missing-date feedback.'
                : ''}
            </p>
          )}
        </form>
      )}
    </>
  );
};
