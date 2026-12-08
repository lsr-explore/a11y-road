'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { registry } from '../../data/issues-registry';
import { getPageByRoute } from '../../data/page-metadata';
import { A11yNamesOverlay } from '../a11y-names/a11y-names-overlay';
import { useSidePanel } from '../providers/side-panel-provider';
import { IssueCard, pageLanguageExampleId } from './issue-card';

const OpenExamplesPanel = ({
  pathname,
  selectedId,
  close,
  closeButtonRef,
}: {
  pathname: string;
  selectedId: string | undefined;
  close: () => void;
  closeButtonRef: React.RefObject<HTMLButtonElement | null>;
}) => {
  const page = getPageByRoute(pathname);
  const resolved = useMemo(() => (page ? registry.getResolvedByPage(page.id) : []), [page]);
  const [labelsInPageOrder, setLabelsInPageOrder] = useState<string[]>([]);

  useEffect(() => {
    const main = document.getElementById('main-content');
    if (!main) return;

    const exampleLabels = new Set(resolved.map(({ instance }) => instance.label));
    const readPageOrder = () => {
      const labels = new Set<string>();
      for (const element of main.querySelectorAll('[data-a11y-name]')) {
        const label = element.getAttribute('data-a11y-name');
        if (label && exampleLabels.has(label)) labels.add(label);
      }
      const next = [...labels];
      setLabelsInPageOrder((current) =>
        current.length === next.length && current.every((label, index) => label === next[index])
          ? current
          : next,
      );
    };

    readPageOrder();
    const observer = new MutationObserver(readPageOrder);
    observer.observe(main, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-a11y-name'],
    });
    return () => observer.disconnect();
  }, [resolved]);

  const pagePositions = useMemo(
    () => new Map(labelsInPageOrder.map((label, index) => [label, index])),
    [labelsInPageOrder],
  );
  const orderedExamples = useMemo(
    () =>
      [...resolved].sort(
        (first, second) =>
          (pagePositions.get(first.instance.label) ?? labelsInPageOrder.length) -
          (pagePositions.get(second.instance.label) ?? labelsInPageOrder.length),
      ),
    [resolved, pagePositions, labelsInPageOrder.length],
  );
  const highlightableIds = resolved
    .filter(({ instance }) => instance.id !== pageLanguageExampleId)
    .map(({ instance }) => instance.id);
  const [highlightedIds, setHighlightedIds] = useState(
    () => new Set(selectedId && highlightableIds.includes(selectedId) ? [selectedId] : []),
  );
  const highlightAll =
    highlightableIds.length > 0 && highlightedIds.size === highlightableIds.length;
  const exampleNumbers = useMemo(() => {
    const numbers = new Map<string, number>();
    orderedExamples.forEach(({ instance }, index) => {
      if (highlightedIds.has(instance.id)) numbers.set(instance.label, index + 1);
    });
    return numbers;
  }, [highlightedIds, orderedExamples]);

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
        id="wcag-examples"
        aria-label="WCAG examples"
        className="w-full max-h-dvh shrink-0 flex flex-col border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 lg:sticky lg:top-[var(--demo-header-height)] lg:h-[calc(100dvh-var(--demo-header-height))] lg:w-96 lg:self-start lg:border-t-0 lg:border-l"
      >
        <div className="flex shrink-0 items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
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

        <label className="flex min-h-11 shrink-0 items-center gap-2 border-b border-gray-200 dark:border-gray-700 px-4 py-2 text-sm font-medium">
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
        {pagePositions.size > 0 && (
          <p className="shrink-0 border-b border-gray-200 px-4 py-2 text-xs dark:border-gray-700">
            Press Escape while focused on the example to return here.
          </p>
        )}

        <div
          role="region"
          aria-label="Example cards"
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The scroll region needs a keyboard focus stop.
          tabIndex={0}
          className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4"
        >
          {resolved.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">
              No tracked accessibility issues for this page.
            </p>
          ) : (
            orderedExamples.map((item, index) => (
              <IssueCard
                key={item.instance.id}
                resolved={item}
                number={index + 1}
                selected={selectedId === item.instance.id}
                hasPageTarget={pagePositions.has(item.instance.label)}
                highlighted={highlightedIds.has(item.instance.id)}
                onHighlightChange={(checked) => setExampleHighlight(item.instance.id, checked)}
              />
            ))
          )}
        </div>
      </aside>
    </>
  );
};

export const SidePanel = () => {
  const { isOpen, open, close } = useSidePanel();
  const pathname = usePathname();
  const requestedId = useSearchParams().get('example');
  const page = getPageByRoute(pathname);
  const selectedId =
    page &&
    registry.getResolvedByPage(page.id).find(({ instance }) => instance.id === requestedId)
      ?.instance.id;
  const selectionKey = selectedId ? `${pathname}:${selectedId}` : '';
  const previousSelection = useRef('');
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (selectionKey && selectionKey !== previousSelection.current) open();
    previousSelection.current = selectionKey;
  }, [open, selectionKey]);

  useEffect(() => {
    const justOpened = isOpen && !wasOpen.current;
    wasOpen.current = isOpen;
    if (!isOpen) return;

    const selectedCard = selectedId && document.getElementById(selectedId);
    if (selectedCard) selectedCard.focus();
    else if (justOpened) closeButtonRef.current?.focus();
  }, [isOpen, selectedId]);

  return isOpen ? (
    <OpenExamplesPanel
      key={selectionKey || pathname}
      pathname={pathname}
      selectedId={selectedId || undefined}
      close={close}
      closeButtonRef={closeButtonRef}
    />
  ) : (
    <A11yNamesOverlay />
  );
};
