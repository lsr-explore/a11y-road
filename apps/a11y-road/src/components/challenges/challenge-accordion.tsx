'use client';

import { ChevronDown } from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';

type Panel = {
  id: string;
  title: string;
  icon: ReactNode;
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
      <noscript>
        <p>
          All sections are open. Read each prompt and expand the worked answer to compare your
          approach. Interactive activities require JavaScript.
        </p>
      </noscript>
      <div className="requires-js flex flex-wrap gap-2">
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
          <div key={groupId} className="space-y-4">
            {groupTitle && <h2 className="text-2xl font-semibold">{groupTitle}</h2>}
            <div className="space-y-4">
              {panels.map(({ id, title, icon, description, content }) => {
                const open = openIds.includes(id);
                return (
                  <div
                    key={id}
                    className={`rounded-xl border ${
                      open ? 'border-teal-700 dark:border-teal-400' : 'border-gray-400'
                    }`}
                  >
                    <Heading id={id} className="scroll-mt-24">
                      <span className="script-free hidden px-4 py-3 text-xl font-semibold sm:px-5">
                        {title}
                      </span>
                      <button
                        type="button"
                        className="requires-js flex w-full items-start justify-between gap-3 rounded-xl px-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-teal-700 aria-expanded:rounded-b-none aria-expanded:bg-teal-50 sm:px-5 dark:focus-visible:outline-teal-300 dark:aria-expanded:bg-teal-950"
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
                        {icon}
                        <span className="min-w-0 flex-1 text-xl font-semibold">{title}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`mt-1 size-5 shrink-0 ${open ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </Heading>
                    <p id={`${id}-description`} className="px-4 pb-3 sm:px-5">
                      {description}
                    </p>
                    <div
                      id={`${id}-panel`}
                      hidden={!open}
                      className="challenge-panel space-y-4 px-4 pb-4 pt-2 sm:px-5"
                    >
                      {content}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
