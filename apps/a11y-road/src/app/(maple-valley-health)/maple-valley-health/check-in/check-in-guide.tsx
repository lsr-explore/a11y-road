'use client';

import Image from 'next/image';
import { type CSSProperties, type ReactNode, useState } from 'react';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';

const foregrounds = { Charcoal: '#172033', Navy: '#172554' };
const backgrounds = { White: '#ffffff', Cream: '#fff8e4' };

const VisitInstructions = ({ children }: { children: ReactNode }) => {
  const { isAccessible } = useA11yMode();
  const [foreground, setForeground] = useState<keyof typeof foregrounds>('Charcoal');
  const [background, setBackground] = useState<keyof typeof backgrounds>('White');
  const [larger, setLarger] = useState(false);
  const style: CSSProperties | undefined = isAccessible
    ? {
        color: foregrounds[foreground],
        backgroundColor: backgrounds[background],
        fontSize: larger ? '2em' : undefined,
      }
    : undefined;

  return (
    <section
      id="practice-reading-presentation"
      data-a11y-name="Reading presentation"
      aria-labelledby="practice-reading-heading"
      className="scroll-mt-48 space-y-3 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
    >
      <h2 id="practice-reading-heading" className="text-2xl font-semibold">
        Getting ready for your visit
      </h2>
      {isAccessible && (
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex flex-wrap items-center gap-2">
            Text color
            <select
              className="rounded border border-slate-500 bg-background p-1"
              value={foreground}
              onChange={(event) => setForeground(event.target.value as keyof typeof foregrounds)}
            >
              {Object.keys(foregrounds).map((color) => (
                <option key={color}>{color}</option>
              ))}
            </select>
          </label>
          <label className="inline-flex flex-wrap items-center gap-2">
            Background color
            <select
              className="rounded border border-slate-500 bg-background p-1"
              value={background}
              onChange={(event) => setBackground(event.target.value as keyof typeof backgrounds)}
            >
              {Object.keys(backgrounds).map((color) => (
                <option key={color}>{color}</option>
              ))}
            </select>
          </label>
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={larger}
              onChange={(event) => setLarger(event.target.checked)}
            />
            Double the text size
          </label>
        </div>
      )}
      <div
        id="practice-reading-text"
        style={style}
        className={
          isAccessible
            ? 'max-w-[55ch] space-y-[2.25em] rounded border border-slate-400 p-3 text-left leading-[1.5]'
            : 'space-y-2 rounded border border-slate-400 bg-white p-3 text-justify leading-tight text-slate-900'
        }
      >
        {children}
      </div>
    </section>
  );
};

export const CheckInGuide = ({ children }: { children: ReactNode }) => {
  const { isAccessible } = useA11yMode();

  return (
    <>
      <VisitInstructions>{children}</VisitInstructions>
      <section
        id="practice-hours-text"
        data-a11y-name="Clinic hours image and text"
        aria-labelledby="practice-hours-heading"
        className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
      >
        <h2 id="practice-hours-heading" className="text-xl font-semibold">
          Clinic hours notice
        </h2>
        <p
          id="sample-clinic-hours"
          data-a11y-name="Clinic hours text contrast"
          className={`scroll-mt-48 rounded bg-white p-3 text-base ${isAccessible ? 'text-[#333333]' : 'text-[#666666]'}`}
        >
          Contact the front desk during clinic hours if you need to change your appointment.
        </p>
        {isAccessible ? (
          <div className="w-fit rounded border border-slate-500 bg-white p-3 text-slate-900">
            <p className="font-semibold">Sample clinic hours</p>
            <p>Monday to Friday</p>
            <p>9 a.m. to 5 p.m.</p>
          </div>
        ) : (
          <Image
            src="/clinic-hours-example.png"
            alt="Sample clinic hours. Monday to Friday. 9 a.m. to 5 p.m."
            width={280}
            height={100}
            className="h-auto max-w-full rounded border border-slate-500"
          />
        )}
      </section>
      <section
        id="practice-pronunciation"
        data-a11y-name="Pronunciation of two meanings of lead"
        aria-labelledby="practice-pronunciation-heading"
        className="scroll-mt-48 space-y-2 rounded-xl border border-gray-300 p-4 dark:border-gray-600 sm:p-6"
      >
        <h2 id="practice-pronunciation-heading" className="text-xl font-semibold">
          Questions to ask at check-in
        </h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Can I ask for a lead{isAccessible ? ' (rhymes with red)' : ''} exposure test?</li>
          <li>
            Who should I tell if a lead{isAccessible ? ' (rhymes with seed)' : ''} from my heart
            monitor comes loose?
          </li>
        </ul>
      </section>
    </>
  );
};
