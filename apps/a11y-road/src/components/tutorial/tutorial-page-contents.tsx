'use client';

import { useEffect, useState, type RefObject } from 'react';

interface PageHeading {
  id: string;
  label: string;
  isSubheading: boolean;
}

export const TutorialPageContents = ({
  articleRef,
}: {
  articleRef: RefObject<HTMLElement | null>;
}) => {
  const [headings, setHeadings] = useState<PageHeading[]>([]);

  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;

    const updateHeadings = () => {
      const nextHeadings: PageHeading[] = [];

      for (const heading of article.querySelectorAll<HTMLElement>('h2, h3')) {
        const label = heading.textContent.trim();
        if (!label || heading.closest('details, [hidden]')) continue;

        if (!heading.id) {
          const slug = label
            .toLowerCase()
            .replace(/[^\p{L}\p{N}\s-]/gu, '')
            .replace(/\s+/g, '-');

          const baseId = slug || 'section';
          let id = baseId;
          for (let suffix = 2; document.getElementById(id); suffix++) {
            id = `${baseId}-${suffix}`;
          }
          heading.id = id;

          if (window.location.hash === `#${encodeURIComponent(id)}`) {
            heading.scrollIntoView();
          }
        }

        heading.tabIndex = -1;
        nextHeadings.push({ id: heading.id, label, isSubheading: heading.tagName === 'H3' });
      }

      setHeadings(nextHeadings);
    };

    const observer = new MutationObserver(updateHeadings);
    observer.observe(article, { childList: true, subtree: true, characterData: true });
    updateHeadings();

    return () => observer.disconnect();
  }, [articleRef]);

  if (headings.length === 0) return null;

  const links = (
    <ul className="mt-2">
      {headings.map(({ id, label, isSubheading }) => (
        <li key={id} className={isSubheading ? 'ps-4' : undefined}>
          <a
            className="block py-1 underline underline-offset-2 hover:text-indigo-700 dark:hover:text-indigo-300"
            href={`#${encodeURIComponent(id)}`}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="mb-6 text-sm print:hidden xl:sticky xl:top-32 xl:col-start-2 xl:row-start-1 xl:mb-0 xl:max-h-[calc(100dvh-9rem)] xl:w-52 xl:self-start xl:overflow-y-auto xl:border-s xl:border-gray-300 xl:px-4 dark:xl:border-gray-700">
      <nav aria-label="On this page">
        <details className="rounded-md border border-gray-300 p-3 dark:border-gray-700 xl:hidden">
          <summary className="cursor-pointer font-semibold">On this page</summary>
          {links}
        </details>
        <div className="hidden xl:block">
          <p className="font-semibold">On this page</p>
          {links}
        </div>
      </nav>
    </div>
  );
};
