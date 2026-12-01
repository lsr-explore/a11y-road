'use client';

import Link from 'next/link';
import { useState } from 'react';
import maps from '@/data/criterion-maps.json';
import criteria from '@/data/wcag-criteria.json';

const mapByCriterion = new Map(
  maps.flatMap((map) => map.criteria.map((criterion) => [criterion.id, map] as const)),
);

const guidelinesByPrinciple = new Map<string, Set<string>>();
for (const { principle, guideline } of criteria) {
  const guidelines = guidelinesByPrinciple.get(principle) ?? new Set<string>();
  guidelines.add(guideline);
  guidelinesByPrinciple.set(principle, guidelines);
}

const fieldStyle =
  'min-w-0 w-full rounded border border-gray-500 bg-white px-2 py-2 dark:border-gray-400 dark:bg-gray-900';

export const CriteriaIndex = () => {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('');
  const [selectedGuideline, setSelectedGuideline] = useState('');
  const searchTerm = query.trim().toLowerCase();
  const filtered = criteria.filter((criterion) => {
    const map = mapByCriterion.get(criterion.id);
    const searchable = `${criterion.id} ${criterion.title} ${criterion.principle} ${criterion.guideline} ${map?.example ?? ''}`;
    return (
      (!level || level === criterion.level) &&
      (!selectedGuideline || selectedGuideline === criterion.guideline) &&
      searchable.toLowerCase().includes(searchTerm)
    );
  });

  return (
    <>
      <div className="grid gap-3 rounded-xl bg-gray-100 p-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,8rem)_minmax(0,1fr)] dark:bg-gray-800 print:hidden">
        <label className="grid min-w-0 gap-1">
          Search criteria
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className={fieldStyle}
          />
        </label>
        <label className="grid min-w-0 gap-1">
          Level
          <select
            value={level}
            onChange={(event) => setLevel(event.target.value)}
            className={fieldStyle}
          >
            <option value="">All levels</option>
            <option>A</option>
            <option>AA</option>
            <option>AAA</option>
          </select>
        </label>
        <label className="grid min-w-0 gap-1 sm:col-span-2 lg:col-span-1">
          Map group
          <select
            value={selectedGuideline}
            onChange={(event) => setSelectedGuideline(event.target.value)}
            className={fieldStyle}
          >
            <option value="">All guidelines</option>
            {[...guidelinesByPrinciple].map(([principle, guidelines]) => (
              <optgroup key={principle} label={principle}>
                {[...guidelines].map((guideline) => (
                  <option key={guideline} value={guideline}>
                    {guideline}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="min-h-9 w-fit text-teal-800 underline dark:text-teal-200"
          onClick={() => {
            setQuery('');
            setLevel('');
            setSelectedGuideline('');
          }}
        >
          Show all criteria
        </button>
      </div>

      <p role="status" className="my-4 text-sm text-gray-700 dark:text-gray-200">
        {filtered.length} of {criteria.length} criteria
      </p>

      <div className="space-y-10">
        {[...guidelinesByPrinciple].map(([principle, guidelines]) => {
          const entries = filtered.filter((criterion) => criterion.principle === principle);
          if (!entries.length) return null;
          const principleHeading = `principle-${principle.toLowerCase()}`;

          return (
            <section key={principle} aria-labelledby={principleHeading} className="space-y-5">
              <h2
                id={principleHeading}
                className="border-b border-gray-200 pb-2 text-2xl font-bold dark:border-gray-700"
              >
                {principle}
              </h2>
              {[...guidelines].map((guideline) => {
                const guidelineEntries = entries.filter(
                  (criterion) => criterion.guideline === guideline,
                );
                if (!guidelineEntries.length) return null;

                return (
                  <div key={guideline} className="space-y-3">
                    <h3 className="text-lg font-semibold">{guideline}</h3>
                    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {guidelineEntries.map((criterion) => (
                        <li key={criterion.id} className="min-w-0 print:break-inside-avoid">
                          <Link
                            className="flex h-full min-w-0 flex-col gap-2 rounded-xl border border-gray-300 bg-white p-4 hover:border-teal-700 hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:border-gray-600 dark:bg-gray-900 dark:hover:border-teal-300 dark:hover:bg-teal-950 dark:focus-visible:outline-teal-300"
                            href={`/criteria-map/${mapByCriterion.get(criterion.id)?.id}#sc-${criterion.id}`}
                          >
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                              {criterion.id} · Level {criterion.level}
                            </span>
                            <span className="font-semibold text-teal-800 underline dark:text-teal-200">
                              {criterion.title}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </section>
          );
        })}
      </div>
    </>
  );
};
