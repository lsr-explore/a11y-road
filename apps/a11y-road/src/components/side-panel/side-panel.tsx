'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { registry } from '../../data/issues-registry';
import { getPageByRoute } from '../../data/page-metadata';
import { A11yNamesOverlay } from '../a11y-names/a11y-names-overlay';
import { useSidePanel } from '../providers/side-panel-provider';
import { IssueCard, pageLanguageExampleId } from './issue-card';

const OpenExamplesPanel = ({
  pathname,
  close,
  closeButtonRef,
}: {
  pathname: string;
  close: () => void;
  closeButtonRef: React.RefObject<HTMLButtonElement | null>;
}) => {
  const page = getPageByRoute(pathname);
  const resolved = useMemo(() => (page ? registry.getResolvedByPage(page.id) : []), [page]);
  const highlightableIds = resolved
    .filter(({ instance }) => instance.id !== pageLanguageExampleId)
    .map(({ instance }) => instance.id);
  const [highlightedIds, setHighlightedIds] = useState(() => new Set(highlightableIds));
  const highlightAll =
    highlightableIds.length > 0 && highlightedIds.size === highlightableIds.length;
  const exampleNumbers = useMemo(() => {
    const numbers = new Map<string, number>();
    resolved.forEach(({ instance }, index) => {
      if (highlightedIds.has(instance.id)) numbers.set(instance.label, index + 1);
    });
    return numbers;
  }, [highlightedIds, resolved]);

  const setExampleHighlight = (id: string, checked: boolean) => {
    setHighlightedIds((current) => {
      const next = new Set(current);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  return (
    <>
      <A11yNamesOverlay exampleNumbers={exampleNumbers} />
      <aside
        aria-label="WCAG examples"
        className="w-full shrink-0 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 lg:w-96 lg:border-l"
      >
        <div className="flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {page ? `${page.name} WCAG Examples` : 'Accessibility Issues'}
            </h2>
            <button
              ref={closeButtonRef}
              onClick={() => {
                close();
                document.getElementById('examples-toggle')?.focus();
              }}
              type="button"
              className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Close panel"
            >
              <svg
                className="w-5 h-5 text-gray-500 dark:text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <label className="flex min-h-11 items-center gap-2 border-b border-gray-200 dark:border-gray-700 px-4 py-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={highlightAll}
              disabled={highlightableIds.length === 0}
              ref={(input) => {
                if (input) input.indeterminate = !highlightAll && highlightedIds.size > 0;
              }}
              onChange={(event) =>
                setHighlightedIds(new Set(event.target.checked ? highlightableIds : []))
              }
              className="size-4 accent-teal-800"
            />
            Highlight all examples
          </label>

          <div className="overflow-y-auto flex-1 p-4 space-y-3">
            {resolved.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">
                No tracked accessibility issues for this page.
              </p>
            ) : (
              resolved.map((item, index) => (
                <IssueCard
                  key={item.instance.id}
                  resolved={item}
                  number={index + 1}
                  highlighted={highlightedIds.has(item.instance.id)}
                  onHighlightChange={(checked) => setExampleHighlight(item.instance.id, checked)}
                />
              ))
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export const SidePanel = () => {
  const { isOpen, close } = useSidePanel();
  const pathname = usePathname();

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus();
  }, [isOpen]);

  return isOpen ? (
    <OpenExamplesPanel
      key={pathname}
      pathname={pathname}
      close={close}
      closeButtonRef={closeButtonRef}
    />
  ) : (
    <A11yNamesOverlay />
  );
};
