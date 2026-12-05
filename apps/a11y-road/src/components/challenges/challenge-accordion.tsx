'use client';

import { type ReactNode, useEffect, useState } from 'react';

type Panel = {
  id: string;
  title: string;
  content: ReactNode;
};

export const ChallengeAccordion = ({ panels }: { panels: Panel[] }) => {
  const [openIds, setOpenIds] = useState(() => panels.slice(0, 1).map(({ id }) => id));

  useEffect(() => {
    const openLinkedPhase = () => {
      const id = window.location.hash.slice(1);
      if (panels.some((panel) => panel.id === id)) {
        setOpenIds((current) => (current.includes(id) ? current : [...current, id]));
      }
    };
    openLinkedPhase();
    window.addEventListener('hashchange', openLinkedPhase);
    return () => window.removeEventListener('hashchange', openLinkedPhase);
  }, [panels]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded border border-gray-500 px-3 py-2 font-semibold"
          onClick={() => setOpenIds(panels.map(({ id }) => id))}
        >
          Expand all
        </button>
        <button
          type="button"
          className="rounded border border-gray-500 px-3 py-2 font-semibold"
          onClick={() => setOpenIds([])}
        >
          Collapse all
        </button>
      </div>
      {panels.map(({ id, title, content }) => {
        const open = openIds.includes(id);
        return (
          <section key={id} className="rounded-xl border border-gray-400">
            <h2 id={id} className="text-xl font-semibold">
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left sm:px-6"
                aria-expanded={open}
                aria-controls={`${id}-panel`}
                onClick={() =>
                  setOpenIds((current) =>
                    open ? current.filter((openId) => openId !== id) : [...current, id],
                  )
                }
              >
                {title}
                <span aria-hidden="true">{open ? '−' : '+'}</span>
              </button>
            </h2>
            <div id={`${id}-panel`} hidden={!open} className="space-y-4 px-4 pb-4 sm:px-6 sm:pb-6">
              {content}
            </div>
          </section>
        );
      })}
    </div>
  );
};
