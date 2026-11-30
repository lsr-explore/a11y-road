import Link from 'next/link';
import type { PlaybookPhase } from '@/data/accessibility-playbook';

interface PlaybookCardProps {
  number: number;
  title: string;
  phase: PlaybookPhase;
}

const summaryClassName =
  'cursor-pointer font-semibold text-gray-900 dark:text-gray-100 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:focus-visible:outline-indigo-300';

const listClassName = 'mt-2 list-disc space-y-1 pl-5 [&_ul]:mt-1 [&_ul]:list-[circle] [&_ul]:pl-5';

export const PlaybookCard = ({ number, title, phase }: PlaybookCardProps) => {
  const headingId = `playbook-${phase.id}`;

  return (
    <article
      aria-labelledby={headingId}
      className="flex flex-col rounded-lg border border-gray-200 bg-gray-50 p-5 text-sm text-gray-700 dark:border-gray-700 dark:bg-background dark:text-gray-300"
    >
      <h2 id={headingId} className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        {number}. {title}
      </h2>
      {phase.tagline && (
        <p className="text-sm font-medium text-indigo-700 dark:text-indigo-300">{phase.tagline}</p>
      )}

      <p className="mt-3">
        <strong className="text-gray-900 dark:text-gray-100">Goal:</strong> {phase.goal}
      </p>

      <h3 className="mt-4 font-semibold text-gray-900 dark:text-gray-100">Acceptance criteria</h3>
      <ul className={listClassName}>
        {phase.criteria.map((criterion, index) => (
          <li key={index}>{criterion}</li>
        ))}
      </ul>

      <details className="mt-4">
        <summary className={summaryClassName}>Workflow</summary>
        <ul className={listClassName}>
          {phase.workflow.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ul>
      </details>

      <details className="mt-3">
        <summary className={summaryClassName}>References</summary>
        <ul className={listClassName}>
          {phase.references.map((reference) => (
            <li key={reference.href}>
              <a href={reference.href} className="text-indigo-700 underline dark:text-indigo-300">
                {reference.label}
              </a>
            </li>
          ))}
        </ul>
      </details>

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
