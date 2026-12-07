'use client';

import Link from 'next/link';
import {
  isLearningResourceHref,
  newTabLinkProps,
} from '@/components/layout/learning-resource-links';
import { useCallback, useEffect, useRef, useState } from 'react';

export interface SearchResult {
  id: string;
  url: string;
  title: string;
  excerpt: string;
}

/** Strip `.html` suffix that Pagefind adds from pre-rendered Next.js output. */
const normaliseUrl = (raw: string): string => raw.replace(/\.html$/, '');

type Pagefind = {
  search: (query: string) => Promise<{
    results: Array<{
      id: string;
      data: () => Promise<{ url: string; meta: { title?: string }; excerpt: string }>;
    }>;
  }>;
};

const loadPagefind = async (): Promise<Pagefind> => {
  const path = '/pagefind/pagefind.js';
  const pagefindModule = await import(/* webpackIgnore: true */ path);
  return pagefindModule.default ?? pagefindModule;
};

interface SearchResultsProps {
  query: string;
  loadIndex?: () => Promise<Pagefind>;
}

export const SearchResultsList = ({ query, loadIndex = loadPagefind }: SearchResultsProps) => {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const pagefindRef = useRef<Pagefind | null>(null);

  const search = useCallback(
    async (searchQuery: string) => {
      if (!searchQuery.trim()) {
        setResults([]);
        setStatus('idle');
        return;
      }

      setStatus('loading');

      try {
        if (!pagefindRef.current) {
          pagefindRef.current = await loadIndex();
        }

        const pagefind = pagefindRef.current;
        if (!pagefind) return;

        const response = await pagefind.search(searchQuery);
        const resolved = await Promise.all(
          response.results.map(async (result) => {
            const data = await result.data();
            return {
              id: result.id,
              url: normaliseUrl(data.url),
              title: data.meta.title ?? 'Untitled',
              excerpt: data.excerpt,
            };
          }),
        );

        setResults(resolved);
        setStatus('done');
      } catch {
        setResults([]);
        setStatus('error');
      }
    },
    [loadIndex],
  );

  useEffect(() => {
    search(query);
  }, [query, search]);

  if (status === 'idle') {
    return null;
  }

  if (status === 'loading') {
    return <p>Searching...</p>;
  }

  if (status === 'error') {
    return (
      <p className="text-gray-500 dark:text-gray-400">
        Search is currently unavailable. Try again later.
      </p>
    );
  }

  if (results.length === 0) {
    return (
      <p aria-live="polite">
        No results found for <strong>{query}</strong>.
      </p>
    );
  }

  return (
    <div aria-live="polite">
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        {results.length} result{results.length === 1 ? '' : 's'} for <strong>{query}</strong>
      </p>
      <ul className="space-y-4 list-none pl-0">
        {results.map((result) => (
          <li
            key={result.id}
            className="border-b border-gray-100 dark:border-gray-800 pb-4 last:border-b-0"
          >
            <Link
              href={result.url}
              {...(isLearningResourceHref(result.url) ? newTabLinkProps : undefined)}
              className="text-indigo-700 dark:text-indigo-300 font-medium hover:underline"
            >
              {result.title}
            </Link>
            <p
              className="text-sm text-gray-600 dark:text-gray-300 mt-1"
              dangerouslySetInnerHTML={{ __html: result.excerpt }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
