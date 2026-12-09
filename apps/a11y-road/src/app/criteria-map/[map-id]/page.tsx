import Link from 'next/link';
import { newTabLinkProps } from '@/components/layout/learning-resource-links';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import maps from '@/data/criterion-maps.json';
import criteria from '@/data/wcag-criteria.json';
import { MapResultsLink } from '../map-results-link';

import { CriterionDetails } from '../criterion-details';

export const generateStaticParams = () => maps.map(({ id }) => ({ 'map-id': id }));

export const generateMetadata = async ({ params }: { params: Promise<{ 'map-id': string }> }) => {
  const { 'map-id': mapId } = await params;
  const map = maps.find(({ id }) => id === mapId);
  if (!map) notFound();
  const first = map.criteria.length === 1 && criteria.find(({ id }) => id === map.criteria[0].id);
  return { title: first ? `${first.id} ${first.title}` : map.title };
};

export default async function CriterionGroupPage({
  params,
}: {
  params: Promise<{ 'map-id': string }>;
}) {
  const { 'map-id': mapId } = await params;
  const map = maps.find(({ id }) => id === mapId);
  if (!map) notFound();

  const singleCriterion = map.criteria.length === 1;
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-4xl space-y-6 px-5 py-10 print:text-[12pt]"
    >
      <nav aria-label="Breadcrumb">
        <Suspense
          fallback={
            <Link
              href="/criteria-map"
              {...newTabLinkProps}
              className="text-teal-800 underline dark:text-teal-200"
            >
              WCAG 2.2 Criteria Map
            </Link>
          }
        >
          <MapResultsLink />
        </Suspense>
      </nav>
      {singleCriterion ? (
        <p className="text-gray-700 dark:text-gray-200">{map.title}</p>
      ) : (
        <>
          <h1 className="text-3xl font-bold">{map.title}</h1>
          <nav aria-label="Criteria on this page" className="print:hidden">
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {map.criteria.map(({ id }) => (
                <li key={id}>
                  <a href={`#sc-${id}`} className="text-teal-800 underline dark:text-teal-200">
                    {id} {criteria.find((criterion) => criterion.id === id)?.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
      <div className="space-y-4">
        {map.criteria.map((entry) => {
          const criterion = criteria.find(({ id }) => id === entry.id);
          if (!criterion) return null;
          const Heading = singleCriterion ? 'h1' : 'h2';
          const ExampleHeading = singleCriterion ? 'h2' : 'h3';

          return (
            <section
              key={entry.id}
              id={`sc-${entry.id}`}
              aria-labelledby={`title-${entry.id}`}
              tabIndex={-1}
              className="scroll-mt-6 space-y-3 rounded-xl border border-gray-300 p-5 target:border-teal-800 target:bg-teal-50 dark:border-gray-500 dark:target:bg-teal-950 print:break-inside-avoid"
            >
              <Heading
                id={`title-${entry.id}`}
                className={singleCriterion ? 'text-3xl font-bold' : 'text-2xl font-bold'}
              >
                {criterion.id} {criterion.title}{' '}
                <span className="text-base">· Level {criterion.level}</span>
              </Heading>
              <p>{criterion.summary}</p>
              <CriterionDetails
                criterion={criterion}
                entry={entry}
                ExampleHeading={ExampleHeading}
              />
            </section>
          );
        })}
      </div>
    </main>
  );
}
