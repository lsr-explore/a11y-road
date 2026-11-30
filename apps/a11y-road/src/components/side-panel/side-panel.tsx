'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { registry } from '../../data/issues-registry';
import { getPageByRoute } from '../../data/page-metadata';
import { useSidePanel } from '../providers/side-panel-provider';
import { useA11yNames } from '../providers/a11y-names-provider';
import { IssueCard } from './issue-card';

export const SidePanel = () => {
  const { isOpen, close } = useSidePanel();
  const pathname = usePathname();
  const { select } = useA11yNames();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const page = getPageByRoute(pathname);
  const resolved = page ? registry.getResolvedByPage(page.id) : [];

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    select(null);
  }, [pathname, isOpen, select]);

  if (!isOpen) return null;

  return (
    <aside
      aria-label="WCAG examples"
      className="w-full shrink-0 border-gray-200 bg-white lg:w-96 lg:border-l"
    >
      <div className="flex flex-col">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            {page ? `${page.name} WCAG Examples` : 'Accessibility Issues'}
          </h2>
          <button
            ref={closeButtonRef}
            onClick={() => {
              close();
              document.getElementById('examples-toggle')?.focus();
            }}
            type="button"
            className="p-1 rounded hover:bg-gray-100 transition-colors"
            aria-label="Close panel"
          >
            <svg
              className="w-5 h-5 text-gray-500"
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

        <div className="overflow-y-auto flex-1 p-4 space-y-3">
          {resolved.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-8">
              No tracked accessibility issues for this page.
            </p>
          ) : (
            resolved.map((item, index) => (
              <IssueCard key={item.instance.id} resolved={item} number={index + 1} />
            ))
          )}
        </div>
      </div>
    </aside>
  );
};
