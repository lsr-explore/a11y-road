'use client';

import { type ReactNode, useEffect, useState } from 'react';

type Panel = {
  id: string;
  title: string;
  description: string;
  content: ReactNode;
};

type PanelGroup = {
  id: string;
  title?: string;
  panels: Panel[];
};

export const ChallengeAccordion = ({ groups }: { groups: PanelGroup[] }) => {
  const [openIds, setOpenIds] = useState(() =>
    groups
      .flatMap(({ panels }) => panels)
      .slice(0, 1)
      .map(({ id }) => id),
  );

  useEffect(() => {
    const openLinkedPhase = () => {
      const id = window.location.hash.slice(1);
      if (groups.some(({ panels }) => panels.some((panel) => panel.id === id))) {
        setOpenIds((current) => (current.includes(id) ? current : [...current, id]));
      }
    };
    openLinkedPhase();
    window.addEventListener('hashchange', openLinkedPhase);
    return () => window.removeEventListener('hashchange', openLinkedPhase);
  }, [groups]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded border border-gray-500 px-3 py-2 font-semibold"
          onClick={() => setOpenIds(groups.flatMap(({ panels }) => panels.map(({ id }) => id)))}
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
      {groups.map(({ id: groupId, title: groupTitle, panels }) => {
        const Heading = groupTitle ? 'h3' : 'h2';
        return (
          <div key={groupId} className="space-y-5">
            {groupTitle && <h2 className="text-2xl font-semibold">{groupTitle}</h2>}
            {panels.map(({ id, title, description, content }) => {
              const open = openIds.includes(id);
              return (
                <section
                  key={id}
                  className={`rounded-xl border ${
                    open ? 'border-teal-700 dark:border-teal-400' : 'border-gray-400'
                  }`}
                >
                  <div className={open ? 'rounded-t-xl bg-teal-50 dark:bg-teal-950' : ''}>
                    <Heading id={id} className="text-xl font-semibold">
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-3 rounded-t-xl px-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-teal-700 sm:px-6 dark:focus-visible:outline-teal-300"
                        aria-expanded={open}
                        aria-describedby={`${id}-description`}
                        aria-controls={`${id}-panel`}
                        onClick={() =>
                          setOpenIds((current) =>
                            current.includes(id)
                              ? current.filter((openId) => openId !== id)
                              : [...current, id],
                          )
                        }
                      >
                        {title}
                        <span aria-hidden="true">{open ? '−' : '+'}</span>
                      </button>
                    </Heading>
                    <p id={`${id}-description`} className="px-4 pb-4 sm:px-6">
                      {description}
                    </p>
                  </div>
                  <div
                    id={`${id}-panel`}
                    hidden={!open}
                    className="space-y-4 px-4 py-4 sm:px-6 sm:py-6"
                  >
                    {content}
                  </div>
                </section>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
