'use client';

import { type FormEvent, useEffect, useRef, useState } from 'react';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';

const controlStyle =
  'rounded border border-slate-500 bg-white px-3 py-2 text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700';
const buttonStyle = `${controlStyle} font-semibold`;

const ContactPractice = () => {
  const { isAccessible } = useA11yMode();
  const [stage, setStage] = useState<'contact' | 'confirm' | 'done'>('contact');
  const [email, setEmail] = useState('');
  const [editedConfirmation, setEditedConfirmation] = useState<string>();
  const stageHeading = useRef<HTMLHeadingElement>(null);
  const contactStart = useRef<HTMLInputElement>(null);
  const confirmation = editedConfirmation ?? (isAccessible ? email : '');

  useEffect(() => {
    if (stage !== 'contact') stageHeading.current?.focus();
  }, [stage]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStage(stage === 'contact' ? 'confirm' : 'done');
  };

  return (
    <section
      id="practice-contact-purpose"
      data-a11y-name="Contact input purpose"
      aria-labelledby="practice-contact-heading"
      className="scroll-mt-48 space-y-3"
    >
      <h4 id="practice-contact-heading" className="font-semibold">
        Practice contact details
      </h4>
      <p>Use fictional contact details, such as Jamie Sample and jamie@example.test.</p>
      <form onSubmit={submit} className="space-y-3">
        <section
          aria-labelledby="practice-purpose-heading"
          hidden={stage !== 'contact'}
          className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
        >
          <h5 id="practice-purpose-heading" className="font-semibold">
            Enter contact details
          </h5>
          <label className="block">
            <span className="block">Full name</span>
            <input
              ref={contactStart}
              name="practice-name"
              className={controlStyle}
              autoComplete={isAccessible ? 'name' : undefined}
              required={stage === 'contact'}
            />
          </label>
          <label className="block">
            <span className="block">Email address</span>
            <input
              name="practice-email"
              type="email"
              className={controlStyle}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete={isAccessible ? 'email' : undefined}
              required={stage === 'contact'}
            />
          </label>
          <button type="submit" className={buttonStyle}>
            Review practice email
          </button>
        </section>
        <section
          id="practice-contact-reuse"
          data-a11y-name="Contact email reuse"
          aria-labelledby="practice-reuse-heading"
          className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
        >
          <h5 id="practice-reuse-heading" className="font-semibold">
            Review contact details
          </h5>
          {stage === 'contact' ? (
            <p>Enter contact details and continue to try this step.</p>
          ) : stage === 'confirm' ? (
            <>
              <h5 ref={stageHeading} tabIndex={-1} className="font-semibold">
                Confirm your practice email
              </h5>
              <label className="block">
                <span className="block">Confirmation email address</span>
                <input
                  type="email"
                  className={controlStyle}
                  value={confirmation}
                  onChange={(event) => setEditedConfirmation(event.target.value)}
                  required
                />
              </label>
              <button type="submit" className={buttonStyle}>
                Confirm practice contact
              </button>
            </>
          ) : (
            <>
              <h5 ref={stageHeading} tabIndex={-1} className="font-semibold">
                Practice contact confirmed
              </h5>
              <button
                type="button"
                className={buttonStyle}
                onClick={() => {
                  setEditedConfirmation(undefined);
                  setStage('contact');
                  requestAnimationFrame(() => contactStart.current?.focus());
                }}
              >
                Review practice contact again
              </button>
            </>
          )}
        </section>
      </form>
    </section>
  );
};

const VisitTypePractice = () => {
  const { isAccessible } = useA11yMode();
  const [visitType, setVisitType] = useState('');
  const [review, setReview] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const select = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (review) heading.current?.focus();
  }, [review]);

  return (
    <section
      id="practice-visit-change"
      data-a11y-name="Practice visit context change"
      aria-labelledby="practice-visit-change-heading"
      className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
    >
      <h4 id="practice-visit-change-heading" className="font-semibold">
        Choose a practice visit type
      </h4>
      {review ? (
        <>
          <h5 ref={heading} tabIndex={-1} className="font-semibold">
            Review practice visit
          </h5>
          <p>Visit type: {visitType}</p>
          <button
            type="button"
            className={buttonStyle}
            onClick={() => {
              setReview(false);
              requestAnimationFrame(() => select.current?.focus());
            }}
          >
            Change practice visit type
          </button>
        </>
      ) : (
        <>
          <label className="block">
            <span className="block">Practice visit type</span>
            <select
              ref={select}
              className={controlStyle}
              value={visitType}
              onChange={(event) => {
                const nextVisitType = event.target.value;
                setVisitType(nextVisitType);
                if (!isAccessible && nextVisitType) setReview(true);
              }}
            >
              <option value="">Choose a visit type</option>
              <option>In person</option>
              <option>Video visit</option>
            </select>
          </label>
          <button
            type="button"
            className={`${buttonStyle} disabled:opacity-50`}
            disabled={!visitType}
            onClick={() => setReview(true)}
          >
            Review selected visit type
          </button>
        </>
      )}
    </section>
  );
};

export const VisitNotesPractice = () => {
  const { isAccessible } = useA11yMode();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const open = (hovered || focused) && !dismissed;

  useEffect(() => {
    if (!isAccessible || !open) return;
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (!event.defaultPrevented && event.key === 'Escape') setDismissed(true);
    };
    document.addEventListener('keydown', dismissOnEscape);
    return () => document.removeEventListener('keydown', dismissOnEscape);
  }, [isAccessible, open]);

  return (
    <section
      id="practice-hover-help"
      data-a11y-name="Hover and focus help"
      aria-labelledby="practice-hover-heading"
      className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
    >
      <h4 id="practice-hover-heading" className="font-semibold">
        Read help for practice notes
      </h4>
      <p>Hover over or tab to the notes field. Try moving onto the help or pressing Escape.</p>
      <div
        className="relative w-fit max-w-full"
        onPointerEnter={(event) => {
          if (event.pointerType !== 'touch') {
            setHovered(true);
            setDismissed(false);
          }
        }}
        onPointerLeave={() => setHovered(false)}
      >
        <label className="block">
          <span className="block">Practice notes</span>
          <input
            className={`${controlStyle} max-w-full`}
            aria-describedby="practice-notes-tip"
            onFocus={() => {
              setFocused(true);
              setDismissed(false);
            }}
            onBlur={() => setFocused(false)}
          />
        </label>
        <p
          id="practice-notes-tip"
          role="tooltip"
          hidden={!open}
          className={`absolute inset-x-0 top-full z-10 rounded border border-slate-500 bg-white p-2 text-sm text-slate-900 shadow ${isAccessible ? '' : 'pointer-events-none'}`}
        >
          Use a short fictional note, such as “Please send a reminder.”
        </p>
      </div>
      <p>In a clinic form, notes may be shared with the appointment team.</p>
    </section>
  );
};

export const FormPractice = () => (
  <section aria-labelledby="form-practice-heading" className="space-y-6 border-t pt-6">
    <h3 id="form-practice-heading" className="text-xl font-semibold">
      Practice filling out a booking form
    </h3>
    <ContactPractice />
    <VisitTypePractice />
  </section>
);
