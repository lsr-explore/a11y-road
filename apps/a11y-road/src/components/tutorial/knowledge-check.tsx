'use client';

import { useId, useState } from 'react';

interface KnowledgeCheckProps {
  question: string;
  choices: string[];
  correctChoice: number;
  explanation: string;
}

export const KnowledgeCheck = ({
  question,
  choices,
  correctChoice,
  explanation,
}: KnowledgeCheckProps) => {
  const name = useId();
  const [result, setResult] = useState<'correct' | 'incorrect' | null>(null);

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
        className="mt-3 min-h-10 rounded-md bg-indigo-700 px-4 py-2 font-semibold text-white hover:bg-indigo-800"
        type="submit"
      >
        Check answer
      </button>
      <div role="status">
        {result && (
          <p className="mt-3">
            {result === 'correct' ? `Correct. ${explanation}` : 'Try again. Choose another answer.'}
          </p>
        )}
      </div>
    </form>
  );
};
