'use client';

import { useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import maps from '@/data/criterion-maps.json';
import criteria from '@/data/wcag-criteria.json';
import quickReference from '@/data/wcag-quick-reference.json';
import { CriterionDetails } from './criterion-details';

const principleDescriptions: Readonly<Record<string, string>> = quickReference.principles;
const guidelineDescriptions: Readonly<Record<string, string>> = quickReference.guidelines;

const entryByCriterion = new Map(
  maps.flatMap((map) => map.criteria.map((criterion) => [criterion.id, criterion] as const)),
);

const searchAliases: Readonly<Record<string, string>> = {
  '1.1.1': 'alt text alternative text image photo portrait chart',
  '2.4.7': 'focus ring keyboard indicator',
  '3.3.1': 'form error missing date validation',
  '2.4.4': 'booking button appointment action link',
  '2.5.3': 'booking button appointment action label',
};

const guidelinesByPrinciple = new Map<string, Set<string>>();
for (const { principle, guideline } of criteria) {
  const guidelines = guidelinesByPrinciple.get(principle) ?? new Set<string>();
  guidelines.add(guideline);
  guidelinesByPrinciple.set(principle, guidelines);
}

const fieldStyle =
  'min-w-0 w-full rounded border border-gray-500 bg-white px-2 py-2 text-gray-900 dark:border-gray-400 dark:bg-gray-900 dark:text-gray-100';

export const CriteriaIndex = () => {
  const params = useSearchParams();
  const [query, setQuery] = useState(() => params.get('q') ?? '');
  const linkedCriterion = params.get('criterion');
  const level = params.get('level') ?? '';
  const selectedGuideline = params.get('guideline') ?? '';
  const searchTerms = query.trim().toLowerCase().split(/\s+/);

  useEffect(() => {
    const restoreQuery = () => setQuery(new URLSearchParams(window.location.search).get('q') ?? '');
    window.addEventListener('popstate', restoreQuery);
    return () => window.removeEventListener('popstate', restoreQuery);
  }, []);

  useEffect(() => {
    if (!linkedCriterion) return;
    document.getElementById(`guidance-${linkedCriterion}`)?.setAttribute('open', '');
    const heading = document.getElementById(`sc-${linkedCriterion}`);
    heading?.focus();
    heading?.scrollIntoView?.({ block: 'start' });
  }, [linkedCriterion]);

  const updateFilters = (updates: Record<string, string>) => {
    if (updates.q !== undefined) setQuery(updates.q);
    const url = new URL(window.location.href);
    for (const [key, value] of Object.entries(updates)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    window.history.replaceState(null, '', url);
  };

  const filtered = criteria.filter((criterion) => {
    const examples = entryByCriterion.get(criterion.id)?.examples ?? [];
    const searchable = [
      criterion.id,
      criterion.title,
      criterion.summary,
      criterion.principle,
      criterion.guideline,
      searchAliases[criterion.id],
      ...examples.map(({ label }) => label),
    ]
      .join(' ')
      .toLowerCase();
    return (
      (!level || level === criterion.level) &&
      (!selectedGuideline ||
        selectedGuideline === criterion.guideline ||
        selectedGuideline === criterion.principle) &&
      searchTerms.every((term) => searchable.includes(term))
    );
  });

  return (
    <>
      <div className="grid gap-3 rounded-xl bg-gray-100 p-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,8rem)_minmax(0,1fr)] dark:bg-gray-800 print:hidden">
        <div className="grid min-w-0 gap-1">
          <label htmlFor="criteria-search">Search criteria</label>
          <input
            id="criteria-search"
            type="search"
            value={query}
            onChange={(event) => updateFilters({ q: event.target.value })}
            aria-describedby="criteria-search-examples"
            className={fieldStyle}
          />
          <span id="criteria-search-examples" className="text-sm">
            Try alt text, focus ring, form error, or 1.1.1.
          </span>
        </div>
        <div className="grid min-w-0 gap-1 self-start">
          <label htmlFor="criterion-level">Level</label>
          <select
            id="criterion-level"
            value={level}
            onChange={(event) => updateFilters({ level: event.target.value })}
            className={fieldStyle}
          >
            <option value="">All levels</option>
            <option>A</option>
            <option>AA</option>
            <option>AAA</option>
          </select>
        </div>
        <div className="grid min-w-0 gap-1 self-start sm:col-span-2 lg:col-span-1">
          <label htmlFor="criterion-guideline">Principle or guideline</label>
          <select
            id="criterion-guideline"
            value={selectedGuideline}
            onChange={(event) => updateFilters({ guideline: event.target.value })}
            className={fieldStyle}
          >
            <option value="">All principles and guidelines</option>
            {[...guidelinesByPrinciple].map(([principle, guidelines], index) => (
              <Fragment key={principle}>
                <hr />
                <option value={principle}>
                  {index + 1}. {principle} (all guidelines)
                </option>
                {[...guidelines].map((guideline) => (
                  <option key={guideline} value={guideline}>
                    {guideline}
                  </option>
                ))}
              </Fragment>
            ))}
          </select>
        </div>
        <button
          type="button"
          className="min-h-9 w-fit text-teal-800 underline dark:text-teal-200"
          onClick={() => updateFilters({ q: '', level: '', guideline: '', criterion: '' })}
        >
          Show all criteria
        </button>
      </div>

      <p role="status" className="my-4 text-sm text-gray-700 dark:text-gray-200">
        {filtered.length} of {criteria.length} criteria
        {filtered.length === 0 && '. Try a different term or choose Show all criteria.'}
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
              <p>{principleDescriptions[principle]}</p>
              {[...guidelines].map((guideline) => {
                const guidelineEntries = entries.filter(
                  (criterion) => criterion.guideline === guideline,
                );
                if (!guidelineEntries.length) return null;

                return (
                  <div key={guideline} className="space-y-3">
                    <h3 className="text-lg font-semibold">{guideline}</h3>
                    <p>{guidelineDescriptions[guideline]}</p>
                    <ul className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {guidelineEntries.map((criterion) => {
                        const entry = entryByCriterion.get(criterion.id);
                        return (
                          <li
                            key={criterion.id}
                            className="min-w-0 space-y-2 rounded-xl border border-gray-300 bg-white p-4 dark:border-gray-600 dark:bg-gray-900 print:break-inside-avoid"
                          >
                            <p className="text-sm font-medium">
                              {criterion.id} · Level {criterion.level}
                            </p>
                            <h4
                              id={`sc-${criterion.id}`}
                              tabIndex={-1}
                              className="scroll-mt-24 break-words font-semibold"
                            >
                              {criterion.title}
                            </h4>
                            <p className="text-sm">{criterion.summary}</p>
                            {entry && (
                              <details className="text-sm" id={`guidance-${criterion.id}`}>
                                <summary
                                  aria-label={`Guidance and examples for ${criterion.title}`}
                                  className="min-h-9 cursor-pointer py-2 font-medium text-teal-800 dark:text-teal-200"
                                >
                                  Guidance and examples
                                </summary>
                                <div className="mt-2 border-t border-gray-300 pt-3 dark:border-gray-600">
                                  <CriterionDetails
                                    criterion={criterion}
                                    entry={entry}
                                    ExampleHeading="h5"
                                  />
                                </div>
                              </details>
                            )}
                          </li>
                        );
                      })}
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
