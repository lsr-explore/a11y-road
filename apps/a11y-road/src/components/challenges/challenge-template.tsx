import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { newTabLinkProps } from '@/components/layout/learning-resource-links';
import { playbookPhaseHrefs } from '@/data/accessibility-playbook';
import { learningIconClass, phaseIcons } from '@/data/learning-icons';
import { type TutorialPhaseId, tutorialPhases } from '@/data/tutorial-navigation';
import { ChallengeAccordion } from './challenge-accordion';

type Screenshot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type ChallengePhase = {
  description: string;
  prompt: ReactNode;
  activity?: ReactNode;
  answerLabel: string;
  answer: ReactNode;
};

type ChallengeTemplateProps = {
  title: string;
  scenario: string;
  phases: Record<TutorialPhaseId | 'summary', ChallengePhase>;
} & (
  | { screenshots: readonly [Screenshot, ...Screenshot[]]; mockup?: never }
  | { mockup: ReactNode; screenshots?: never }
);

const phaseAnchors: Partial<Record<TutorialPhaseId, string>> = {
  ideation: 'requirements',
  implementation: 'development',
  'manual-testing': 'testing',
};

type ChallengePhaseId = TutorialPhaseId | 'summary';

const phases = [
  ...tutorialPhases.map(({ id, title }) => ({
    id,
    title,
    anchor: phaseAnchors[id] ?? id,
    playbookHref: playbookPhaseHrefs[id],
    playbookLabel: `${title} in the Accessibility Playbook`,
  })),
  {
    id: 'summary',
    title: 'Summary',
    anchor: 'summary',
    playbookHref: '/tutorial',
    playbookLabel: 'Accessibility Playbook overview',
  } as const,
];

const phaseGroups: { id: string; title?: string; phases: ChallengePhaseId[] }[] = [
  { id: 'plan', title: 'Plan the experience', phases: ['foundation', 'ideation', 'design'] },
  {
    id: 'build-and-test',
    title: 'Build and test the experience',
    phases: ['implementation', 'automated-testing', 'manual-testing'],
  },
  { id: 'follow-up', phases: ['feedback', 'summary'] },
];

export const challengeLink = 'font-semibold text-teal-800 underline dark:text-teal-200';
export const challengeList = 'ml-5 list-disc space-y-2';

export const ChallengeTemplate = ({
  title,
  scenario,
  screenshots,
  mockup,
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
        <p>
          Use this example to practice bringing accessibility into a feature, from requirements and
          design through implementation and testing. Read the brief, then open each section for
          hints and compare your approach with the worked example.
        </p>
        <p className="border-l-4 border-teal-700 pl-3 dark:border-teal-300">
          This exercise covers a sample of accessibility requirements, barriers, and test methods. A
          full accessibility evaluation requires broader coverage of the experience.
        </p>
      </header>
      <section aria-labelledby="product-brief" className="space-y-4">
        <h2 id="product-brief" className="text-2xl font-semibold">
          Product Brief
        </h2>
        <p>{scenario}</p>
        {mockup}
        {screenshots && <p>Treat the images in this brief as design mockups for the exercise.</p>}
        {screenshots?.map(({ caption, ...image }) => (
          <figure key={image.src} className="max-w-screen-sm space-y-2">
            <Image
              {...image}
              sizes="(max-width: 680px) calc(100vw - 2.5rem), 640px"
              className="h-auto w-full rounded-lg border border-gray-400"
            />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </section>
      <ChallengeAccordion
        groups={phaseGroups.map(({ id: groupId, title: groupTitle, phases: phaseIds }) => ({
          id: groupId,
          title: groupTitle,
          panels: phases
            .filter(({ id }) => phaseIds.includes(id))
            .map(({ id, title, anchor, playbookHref, playbookLabel }) => {
              const phase = content[id];
              const Icon = phaseIcons[id];
              return {
                id: anchor,
                title,
                icon: <Icon aria-hidden="true" className={learningIconClass} />,
                description: phase.description,
                content: (
                  <>
                    <p>{phase.prompt}</p>
                    {phase.activity}
                    <details className="border-t border-gray-400 pt-2">
                      <summary
                        className={`cursor-pointer rounded-sm py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:focus-visible:outline-teal-300 ${challengeLink}`}
                      >
                        {phase.answerLabel}
                      </summary>
                      <div className="mt-3 space-y-3">
                        {phase.answer}
                        {id === 'feedback' && (
                          <p>
                            After a package upgrade, run Playwright tests with axe against the
                            deployed staging or production site. Scanning the pages and states
                            people use can catch accessibility regressions that CI missed.
                          </p>
                        )}
                        <p>
                          <Link href={playbookHref} {...newTabLinkProps} className={challengeLink}>
                            {playbookLabel}
                          </Link>
                        </p>
                      </div>
                    </details>
                  </>
                ),
              };
            }),
        }))}
      />
    </main>
  );
};
