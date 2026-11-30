'use client';

import Link from 'next/link';
import { useState } from 'react';
import maps from '@/data/criterion-maps.json';
import criteria from '@/data/wcag-criteria.json';

const mapByCriterion = new Map(
  maps.flatMap((map) => map.criteria.map((criterion) => [criterion.id, map] as const)),
);
const principles = [...new Set(criteria.map(({ principle }) => principle))];

export const CriteriaIndex = () => {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('');
  const [workflow, setWorkflow] = useState('');
  const filtered = criteria.filter((criterion) => {
    const map = mapByCriterion.get(criterion.id);
    const searchable = `${criterion.id} ${criterion.title} ${criterion.guideline} ${map?.example ?? ''}`;
    return (
      (!level || level === criterion.level) &&
      (!workflow || map?.id === workflow) &&
      searchable.toLowerCase().includes(query.trim().toLowerCase())
    );
  });

  return (
    <>
      <div className="grid gap-3 rounded-xl bg-gray-100 dark:bg-gray-800 p-4 sm:grid-cols-3 print:hidden">
        <label className="grid gap-1">
          Search criteria
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 rounded border border-gray-500 dark:border-gray-400 bg-white dark:bg-gray-900 px-2 py-2"
          />
        </label>
        <label className="grid gap-1">
          Level
          <select
            value={level}
            onChange={(event) => setLevel(event.target.value)}
            className="min-w-0 rounded border border-gray-500 dark:border-gray-400 bg-white dark:bg-gray-900 px-2 py-2"
          >
            <option value="">All levels</option>
            <option>A</option>
            <option>AA</option>
            <option>AAA</option>
          </select>
        </label>
        <label className="grid gap-1">
          Map group
          <select
            value={workflow}
            onChange={(event) => setWorkflow(event.target.value)}
            className="min-w-0 rounded border border-gray-500 dark:border-gray-400 bg-white dark:bg-gray-900 px-2 py-2"
          >
            <option value="">All groups</option>
            {maps.map((map) => (
              <option key={map.id} value={map.id}>
                {map.title} · {map.criteria[0]?.id}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="w-fit text-teal-800 dark:text-teal-200 underline"
          onClick={() => {
            setQuery('');
            setLevel('');
            setWorkflow('');
          }}
        >
          Show all criteria
        </button>
      </div>
      <p role="status" className="my-4 text-sm text-gray-700 dark:text-gray-200">
        {filtered.length} of {criteria.length} criteria
      </p>
      {principles.map((principle) => {
        const entries = filtered.filter((criterion) => criterion.principle === principle);
        if (!entries.length) return null;
        return (
          <section key={principle} className="mb-8">
            <h2 className="text-2xl font-bold">{principle}</h2>
            {[...new Set(entries.map(({ guideline }) => guideline))].map((guideline) => (
              <div key={guideline} className="mt-4">
                <h3 className="font-semibold">{guideline}</h3>
                <ul className="mt-2 space-y-2">
                  {entries
                    .filter((criterion) => criterion.guideline === guideline)
                    .map((criterion) => (
                      <li key={criterion.id}>
                        <Link
                          className="text-teal-800 dark:text-teal-200 underline"
                          href={`/criteria-map/${mapByCriterion.get(criterion.id)?.id}#sc-${criterion.id}`}
                        >
                          {criterion.id} {criterion.title}
                        </Link>
                        {' · '}
                        {criterion.level}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </section>
        );
      })}
    </>
  );
};
