import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ChallengeAccordion } from './challenge-accordion';

type Screenshot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type ChallengePhase = {
  prompt: ReactNode;
  activity?: ReactNode;
  answerLabel: string;
  answer: ReactNode;
};

type ChallengeTemplateProps = {
  title: string;
  scenario: string;
  screenshots: readonly [Screenshot, ...Screenshot[]];
  phases: Record<'requirements' | 'design' | 'development' | 'testing' | 'summary', ChallengePhase>;
};

const phases = [
  ['requirements', 'Requirements'],
  ['design', 'Color palette'],
  ['development', 'Development analysis'],
  ['testing', 'Testing'],
  ['summary', 'Summary'],
] as const;

export const challengeLink = 'font-semibold text-teal-800 underline dark:text-teal-200';
export const challengeList = 'ml-5 list-disc space-y-2';

export const ChallengeTemplate = ({
  title,
  scenario,
  screenshots,
  phases: content,
}: ChallengeTemplateProps) => {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-4xl flex-1 space-y-6 px-5 py-12"
    >
      <header className="space-y-3">
        <Link href="/challenges" className={challengeLink}>
          All challenges
        </Link>
        <h1 className="text-3xl font-bold">{title}</h1>
        <p>{scenario}</p>
        <p className="border-l-4 border-teal-700 pl-3 dark:border-teal-300">
          This exercise covers a sample of accessibility requirements, barriers, and test methods. A
          full accessibility evaluation requires broader coverage of the experience.
        </p>
        <a href="#requirements" className={`inline-block ${challengeLink}`}>
          Start the exercise
        </a>
      </header>
      {screenshots.map(({ caption, ...image }) => (
        <figure key={image.src} className="max-w-screen-sm space-y-2">
          <Image
            {...image}
            sizes="(max-width: 680px) calc(100vw - 2.5rem), 640px"
            className="h-auto w-full rounded-lg border border-gray-400"
          />
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
      <ChallengeAccordion
        panels={phases.map(([id, title]) => {
          const phase = content[id];
          return {
            id,
            title,
            content: (
              <>
                <p>{phase.prompt}</p>
                {phase.activity}
                <details className="rounded-lg border border-gray-400 p-3">
                  <summary className={`cursor-pointer ${challengeLink}`}>
                    {phase.answerLabel}
                  </summary>
                  <div className="mt-3 space-y-3">{phase.answer}</div>
                </details>
              </>
            ),
          };
        })}
      />
    </main>
  );
};
