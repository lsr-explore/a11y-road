import Link from 'next/link';
import { learningIconClass, phaseIcons } from '@/data/learning-icons';
import type { PlaybookPhase } from '@/data/accessibility-playbook';

interface PlaybookCardProps {
  number: number;
  title: string;
  phase: PlaybookPhase;
}

export const PlaybookCard = ({ number, title, phase }: PlaybookCardProps) => {
  const Icon = phaseIcons[phase.id];
  const headingId = `playbook-${phase.id}`;

  return (
    <article
      aria-labelledby={headingId}
      className="flex flex-col rounded-lg border border-gray-200 bg-gray-50 p-5 text-sm text-gray-700 dark:border-gray-700 dark:bg-background dark:text-gray-300"
    >
      <h3
        id={headingId}
        className="flex items-start gap-2 text-lg font-semibold text-gray-900 dark:text-gray-100"
      >
        <Icon aria-hidden="true" className={learningIconClass} />
        <span>
          {number}. {title}
        </span>
      </h3>
      {phase.tagline && (
        <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300">{phase.tagline}</p>
      )}

      <p className="mt-3">
        <strong className="text-gray-900 dark:text-gray-100">Goal:</strong> {phase.goal}
      </p>

      <p className="mt-3">{phase.workflow[0]}</p>

      <p className="mt-4">
        <Link
          href={phase.exploreHref}
          className="font-semibold text-indigo-700 underline dark:text-indigo-300"
        >
          Explore {title}
          <span aria-hidden="true"> →</span>
        </Link>
      </p>
    </article>
  );
};
