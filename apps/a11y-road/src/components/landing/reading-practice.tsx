'use client';

import Image from 'next/image';
import { type CSSProperties, useState } from 'react';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';

const foregrounds = { Charcoal: '#172033', Navy: '#172554' };
const backgrounds = { White: '#ffffff', Cream: '#fff8e4' };
const article = [
  'Your practice appointment is a chance to see how a clinic visit is planned. Write down the questions you want to ask before you leave home.',
  'Bring a list of the medicines and supplements you take. If getting to the clinic is difficult, call ahead to ask about other visit options.',
  'After the visit, ask what happens next and whom to contact if you have a question. Keep the instructions somewhere you can find them again.',
];

const PresentationPractice = () => {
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
      className="scroll-mt-48 space-y-3"
    >
      <h3 id="practice-reading-heading" className="font-semibold">
        Adjust a reading sample
      </h3>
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
        {article.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
};

export const ReadingPractice = () => {
  const { isAccessible } = useA11yMode();

  return (
    <section
      aria-labelledby="reading-practice-heading"
      className="mx-auto max-w-7xl space-y-7 px-4 py-8"
    >
      <h2 id="reading-practice-heading" className="text-2xl font-bold">
        Reading and presentation practice
      </h2>
      <section
        id="practice-hours-text"
        data-a11y-name="Clinic hours image and text"
        aria-labelledby="practice-hours-heading"
        className="scroll-mt-48 space-y-2"
      >
        <h3 id="practice-hours-heading" className="font-semibold">
          Clinic hours notice
        </h3>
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
      <PresentationPractice />
      <section
        id="practice-pronunciation"
        data-a11y-name="Pronunciation of two meanings of lead"
        aria-labelledby="practice-pronunciation-heading"
        className="scroll-mt-48 space-y-2"
      >
        <h3 id="practice-pronunciation-heading" className="font-semibold">
          Read two practice labels aloud
        </h3>
        <ul className="list-disc space-y-1 pl-5">
          <li>Lead{isAccessible ? ' (rhymes with red): a metal' : ''}</li>
          <li>Lead{isAccessible ? ' (rhymes with seed): a wire that carries a signal' : ''}</li>
        </ul>
      </section>
    </section>
  );
};
