import Link from 'next/link';
import { notFound } from 'next/navigation';
import maps from '@/data/criterion-maps.json';
import criteria from '@/data/wcag-criteria.json';

const liveExamples: Record<string, string> = {
  '1.1.1': '/maple-valley-health',
  '1.4.3': '/maple-valley-health',
  '3.1.1': '/maple-valley-health',
  '3.3.1': '/book',
  '3.3.2': '/book',
};

export const generateStaticParams = () => maps.map(({ id }) => ({ 'map-id': id }));

export const generateMetadata = async ({ params }: { params: Promise<{ 'map-id': string }> }) => {
  const { 'map-id': mapId } = await params;
  const map = maps.find(({ id }) => id === mapId);
  if (!map) notFound();
  return { title: map.title };
};

export default async function CriterionGroupPage({
  params,
}: {
  params: Promise<{ 'map-id': string }>;
}) {
  const { 'map-id': mapId } = await params;
  const map = maps.find(({ id }) => id === mapId);
  if (!map) notFound();

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto w-full max-w-4xl space-y-6 px-5 py-10 print:text-[12pt]"
    >
      <nav aria-label="Breadcrumb">
        <Link href="/criteria-map" className="text-teal-800 dark:text-teal-200 underline">
          WCAG 2.2 Criteria Map
        </Link>
      </nav>
      <h1 className="text-3xl font-bold">{map.title}</h1>
      <p className="text-gray-700 dark:text-gray-200">{map.example}</p>
      <nav aria-label="Examples" className="print:hidden">
        <ol className="flex flex-wrap gap-2">
          {map.criteria.map((entry, index) => (
            <li key={entry.id}>
              <a
                href={`#sc-${entry.id}`}
                aria-label={`Example ${index + 1}, criterion ${entry.id}`}
                className="grid size-10 place-items-center rounded-full bg-teal-800 font-bold text-white"
              >
                {index + 1}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <ol className="space-y-4">
        {map.criteria.map((entry, index) => {
          const criterion = criteria.find(({ id }) => id === entry.id);
          if (!criterion) return null;
          return (
            <li
              key={entry.id}
              id={`sc-${entry.id}`}
              className="space-y-3 rounded-xl border border-gray-300 dark:border-gray-500 p-5 target:border-teal-800 target:bg-teal-50 dark:target:bg-teal-950 print:break-inside-avoid"
            >
              <h2 className="text-xl font-semibold">
                <span className="mr-2 text-teal-800 dark:text-teal-200">{index + 1}.</span>
                {criterion.id} {criterion.title}{' '}
                <span className="text-base">· {criterion.level}</span>
              </h2>
              <p>{entry.target}</p>
              {liveExamples[entry.id] && (
                <Link
                  href={liveExamples[entry.id]}
                  className="block text-teal-800 dark:text-teal-200 underline"
                >
                  Open the Maple Valley Health example
                </Link>
              )}
              <a
                href={`https://www.w3.org/WAI/WCAG22/quickref/?showtechniques=${criterion.id}`}
                className="text-teal-800 dark:text-teal-200 underline"
              >
                W3C guidance and techniques for {criterion.id}
              </a>
            </li>
          );
        })}
      </ol>
      <p className="text-sm text-gray-700 dark:text-gray-200">
        W3C techniques provide informative implementation guidance.
      </p>
    </main>
  );
}
