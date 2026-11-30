import { BarChart, DataTable } from '@a11y-road/a11y-ui';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Sample Test Results | Maple Valley Health' };

const results = [
  { date: '2026-08-05', month: 'Aug', label: 'August 5, 2026', value: 12.4 },
  { date: '2026-09-05', month: 'Sep', label: 'September 5, 2026', value: 13.1 },
  { date: '2026-10-05', month: 'Oct', label: 'October 5, 2026', value: 13.8 },
];
const chartData = results.map(({ date, month, value }) => ({ id: date, label: month, value }));
const tableData = results.map(({ date, label, value }) => ({
  id: date,
  label: <time dateTime={date}>{label}</time>,
  value,
}));
const firstResult = results[0];
const latestResult = results[results.length - 1];

export default function TestResultsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-5 py-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Sample Test Results</h1>
        <p>Fictional lab results for the Maple Valley Health learning demo.</p>
      </header>

      <section
        id="hemoglobin"
        aria-labelledby="hemoglobin-heading"
        className="scroll-mt-48 space-y-4"
      >
        <h2 id="hemoglobin-heading" className="text-2xl font-semibold">
          Hemoglobin results
        </h2>
        <p id="hemoglobin-summary">
          Hemoglobin rose from {firstResult.value} to {latestResult.value} g/dL across three tests.
          The table below gives each test date and result.
        </p>

        <BarChart
          data={chartData}
          label="Hemoglobin over time"
          describedBy="hemoglobin-summary"
          unit="g/dL"
          maximum={16}
        />
        <DataTable
          id="hemoglobin-data"
          caption="Hemoglobin results by date"
          labelHeader="Test date"
          valueHeader="Result (g/dL)"
          data={tableData}
          className="scroll-mt-48 text-left text-base"
        />
      </section>
    </div>
  );
}
