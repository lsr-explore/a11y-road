'use client';

import { Check, X } from 'lucide-react';
import { useId, useState } from 'react';

interface KnowledgeCheckProps {
  question: string;
  choices: string[];
  correctChoice: number;
  explanation: string;
  hint: string;
}

export const KnowledgeCheck = ({
  question,
  choices,
  correctChoice,
  explanation,
  hint,
}: KnowledgeCheckProps) => {
  const name = useId();
  const [result, setResult] = useState<'correct' | 'incorrect' | null>(null);

  const ResultIcon = result === 'correct' ? Check : X;

  return (
    <form
      className="not-prose my-6 rounded-lg border border-gray-300 p-5 dark:border-gray-600"
      onSubmit={(event) => {
        event.preventDefault();
        const answer = new FormData(event.currentTarget).get(name);
        setResult(answer === String(correctChoice) ? 'correct' : 'incorrect');
      }}
    >
      <fieldset onChange={() => setResult(null)}>
        <legend className="font-semibold">{question}</legend>
        <div className="mt-2">
          {choices.map((choice, index) => (
            <label key={choice} className="flex min-h-10 cursor-pointer items-start gap-3 py-2">
              <input
                className="mt-1 size-4 shrink-0"
                type="radio"
                name={name}
                value={index}
                required
              />
              <span>{choice}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <button
        className="requires-js mt-3 min-h-10 rounded-md bg-indigo-700 px-4 py-2 font-semibold text-white hover:bg-indigo-800"
        type="submit"
      >
        Check answer
      </button>
      <noscript>
        <details className="mt-3">
          <summary className="cursor-pointer font-semibold underline">Show the answer</summary>
          <p className="mt-2">{choices[correctChoice]}</p>
          <p className="mt-2">{explanation}</p>
        </details>
      </noscript>
      <div role="status">
        {result && (
          <p className="mt-3 flex items-start gap-2">
            <ResultIcon
              aria-hidden="true"
              strokeWidth={3}
              className={
                result === 'correct'
                  ? 'size-6 shrink-0 text-green-700 dark:text-green-300'
                  : 'size-6 shrink-0 text-red-700 dark:text-red-300'
              }
            />
            <span>
              {result === 'correct' ? `Correct. ${explanation}` : `Try again. Hint: ${hint}`}
            </span>
          </p>
        )}
      </div>
    </form>
  );
};
