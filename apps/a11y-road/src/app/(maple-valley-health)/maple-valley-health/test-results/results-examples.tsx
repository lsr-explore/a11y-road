'use client';

import { BarChart, DataTable } from '@a11y-road/a11y-ui';
import { useA11yMode } from '@/components/providers/a11y-mode-provider';

const chartResults = [
  { date: '2026-08-05', month: 'Aug', label: 'August 5, 2026', value: 12.4 },
  { date: '2026-09-05', month: 'Sep', label: 'September 5, 2026', value: 13.1 },
  { date: '2026-10-05', month: 'Oct', label: 'October 5, 2026', value: 13.8 },
];
const potassiumResults = [
  { date: '2026-08-12', label: 'August 12, 2026', value: 3.8 },
  { date: '2026-09-12', label: 'September 12, 2026', value: 4.1 },
  { date: '2026-10-12', label: 'October 12, 2026', value: 4.3 },
];

const chartData = chartResults.map(({ date, month, value }) => ({ id: date, label: month, value }));
const toTableData = (
  records: readonly { date: string; label: string; value: number }[],
) =>
  records.map(({ date, label, value }) => ({
    id: date,
    label: <time dateTime={date}>{label}</time>,
    value,
  }));
const chartTable = toTableData(chartResults);
const potassiumTable = toTableData(potassiumResults);
const firstResult = chartResults[0];
const latestResult = chartResults[chartResults.length - 1];

export const ResultsExamples = () => {
  const { isAccessible } = useA11yMode();

  return (
    <>
      <section id="hemoglobin" aria-labelledby="hemoglobin-heading" className="scroll-mt-48 space-y-4">
        <h2 id="hemoglobin-heading" className="text-2xl font-semibold">Hemoglobin chart</h2>
        {isAccessible && (
          <p id="hemoglobin-summary">
            Hemoglobin rose from {firstResult.value} to {latestResult.value} g/dL across three tests.
          </p>
        )}
        <div data-a11y-name="Hemoglobin chart" aria-hidden={isAccessible ? undefined : true}>
          <BarChart
            data={chartData}
            label="Hemoglobin over time"
            describedBy={isAccessible ? 'hemoglobin-summary' : undefined}
            unit="g/dL"
            maximum={16}
          />
        </div>
        {isAccessible && (
          <DataTable
            id="hemoglobin-data"
            caption="Hemoglobin results by date"
            labelHeader="Test date"
            valueHeader="Result (g/dL)"
            data={chartTable}
            className="scroll-mt-48 text-left text-base"
          />
        )}
      </section>

      <section
        id="potassium-data"
        data-a11y-name="Potassium results table"
        aria-labelledby="potassium-data-heading"
        className="scroll-mt-48 space-y-4"
      >
        <h2 id="potassium-data-heading" className="text-2xl font-semibold">Potassium table</h2>
        <p>Use these sample potassium results to practice table navigation.</p>
        {isAccessible ? (
          <DataTable
            caption="Potassium results by date"
            labelHeader="Test date"
            valueHeader="Result (mmol/L)"
            data={potassiumTable}
            className="text-left text-base"
          />
        ) : (
          <div className="space-y-2">
            <p className="text-lg font-semibold">Potassium results by date</p>
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)] divide-y divide-gray-300 border-b border-gray-300">
              <div className="col-span-2 grid grid-cols-subgrid bg-gray-100 font-semibold dark:bg-gray-800">
                <div className="p-2">Test date</div>
                <div className="p-2">Result (mmol/L)</div>
              </div>
              {potassiumTable.map(({ id, label, value }) => (
                <div key={id} className="col-span-2 grid grid-cols-subgrid">
                  <div className="p-2">{label}</div>
                  <div className="p-2">{value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
};
