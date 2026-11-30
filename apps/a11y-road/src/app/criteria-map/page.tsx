import type { Metadata } from 'next';
import Link from 'next/link';
import criteria from '@/data/wcag-criteria.json';
import { CriteriaIndex } from './criteria-index';

export const metadata: Metadata = { title: 'WCAG 2.2 Criteria Map' };

export default function CriteriaMapPage() {
  return (
    <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-5xl px-5 py-10">
      <Link href="/" className="text-teal-800 dark:text-teal-200 underline">
        A11y Road
      </Link>
      <h1 className="mt-4 text-4xl font-bold">WCAG 2.2 Criteria Map</h1>
      <p className="mb-6 mt-2 text-gray-700 dark:text-gray-200">
        Explore {criteria.length} success criteria through the pages and workflows of Maple Valley
        Health.
      </p>
      <CriteriaIndex />
    </main>
  );
}
