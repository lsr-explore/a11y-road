'use client';

import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

export const PrintReferences = ({ contentId }: { contentId: string }) => {
  const [references, setReferences] = useState<[url: string, label: string][]>([]);

  useEffect(() => {
    const updateReferences = () => {
      const links = document
        .getElementById(contentId)
        ?.querySelectorAll<HTMLAnchorElement>('a[href]');
      const labelsByUrl = new Map<string, string>();

      for (const link of links ?? []) {
        if (/^https?:$/.test(link.protocol) && !labelsByUrl.has(link.href)) {
          labelsByUrl.set(link.href, link.textContent?.trim() || link.href);
        }
      }

      // Commit the references before the browser captures the page for printing.
      flushSync(() => setReferences(Array.from(labelsByUrl)));
    };

    window.addEventListener('beforeprint', updateReferences);
    return () => window.removeEventListener('beforeprint', updateReferences);
  }, [contentId]);

  if (references.length === 0) return null;

  return (
    <section aria-labelledby="print-references-heading" className="mt-8 hidden print:block">
      <h2 id="print-references-heading" className="text-xl font-semibold">
        References
      </h2>
      <ul className="mt-2 list-disc space-y-2 pl-6">
        {references.map(([url, label]) => (
          <li key={url} className="break-inside-avoid">
            {label}
            <div className="[overflow-wrap:anywhere]">{url}</div>
          </li>
        ))}
      </ul>
    </section>
  );
};
