'use client';

import Link from 'next/link';
import { newTabLinkProps } from '@/components/layout/learning-resource-links';
import { useSearchParams } from 'next/navigation';

const className = 'text-teal-800 underline dark:text-teal-200';

export const MapResultsLink = () => {
  const currentParams = useSearchParams();
  const params = new URLSearchParams();
  for (const key of ['q', 'level', 'guideline']) {
    const value = currentParams.get(key);
    if (value) params.set(key, value);
  }

  return (
    <Link
      href={params.size ? `/criteria-map?${params}` : '/criteria-map'}
      {...newTabLinkProps}
      className={className}
    >
      WCAG 2.2 Criteria Map
    </Link>
  );
};
