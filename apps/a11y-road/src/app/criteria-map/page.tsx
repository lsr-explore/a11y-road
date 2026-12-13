import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import maps from '@/data/criterion-maps.json';
import criteria from '@/data/wcag-criteria.json';
import { CriteriaIndex } from './criteria-index';

const mapByCriterion = new Map(
  maps.flatMap((map) => map.criteria.map(({ id }) => [id, map.id] as const)),
);

export const metadata: Metadata = { title: 'WCAG 2.2 Criteria Map' };

export default function CriteriaMapPage() {
  return (
    <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-6xl px-5 py-10">
      <h1 className="text-4xl font-bold">WCAG 2.2 Criteria Map</h1>
      <p className="mb-6 mt-2 text-gray-700 dark:text-gray-200">
        Explore {criteria.length} success criteria through the pages and workflows of Maple Valley
        Health.
      </p>
      <noscript>
        <p>Use your browser’s Find command to locate a criterion by number or title.</p>
        <ul className="my-4 space-y-3">
          {criteria.map(({ id, title, level }) => (
            <li key={id}>
              <Link
                className="text-teal-800 underline"
                href={`/criteria-map/${mapByCriterion.get(id)}#sc-${id}`}
              >
                {id} {title} · Level {level}
              </Link>
            </li>
          ))}
        </ul>
      </noscript>
      <Suspense fallback={<p className="requires-js">Loading criteria…</p>}>
        <CriteriaIndex />
      </Suspense>
    </main>
  );
}
