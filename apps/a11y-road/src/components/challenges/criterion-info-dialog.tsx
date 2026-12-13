'use client';

import { Info } from 'lucide-react';
import Link from 'next/link';
import { newTabLinkProps } from '@/components/layout/learning-resource-links';
import { useId, useRef } from 'react';

type Criterion = {
  id: string;
  title: string;
  level: string;
  summary: string;
};

export const CriterionInfoDialog = ({ criterion }: { criterion: Criterion }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const { id, title, level, summary } = criterion;

  return (
    <span className="inline-flex items-center gap-0.5 whitespace-nowrap align-middle">
      <span>{id}</span>
      <button
        type="button"
        aria-label={`About WCAG ${id} ${title}`}
        aria-haspopup="dialog"
        className="requires-js inline-flex h-8 w-8 items-center justify-center rounded-full text-teal-800 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-teal-200"
        onClick={() => dialog.current?.showModal()}
      >
        <Info aria-hidden="true" className="h-5 w-5" />
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="m-auto w-[calc(100%-2rem)] max-w-lg space-y-4 whitespace-normal rounded-xl border border-gray-500 bg-background p-5 text-foreground backdrop:bg-black/60"
      >
        <h3 id={titleId} className="text-xl font-semibold">
          {id} {title} (Level {level})
        </h3>
        <p id={descriptionId}>{summary}</p>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/criteria-map?q=${id}`}
            {...newTabLinkProps}
            className="font-semibold text-teal-800 underline dark:text-teal-200"
          >
            Explore {id} in the Criteria Map
          </Link>
          <button
            type="button"
            className="rounded border border-gray-500 px-3 py-2 font-semibold"
            onClick={() => dialog.current?.close()}
          >
            Close
          </button>
        </div>
      </dialog>
    </span>
  );
};
