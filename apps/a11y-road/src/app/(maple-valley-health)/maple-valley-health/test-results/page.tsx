import type { Metadata } from 'next';
import { ResultsExamples } from './results-examples';

export const metadata: Metadata = { title: 'Sample Test Results | Maple Valley Health' };

export default function TestResultsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-5 py-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Sample Test Results</h1>
        <p>Fictional lab results for the Maple Valley Health learning demo.</p>
      </header>

      <ResultsExamples />
    </div>
  );
}
