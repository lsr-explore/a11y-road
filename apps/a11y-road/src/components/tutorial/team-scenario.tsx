import { MessagesSquare } from 'lucide-react';
import type { ReactNode } from 'react';

export const TeamScenario = ({ children }: { children: ReactNode }) => (
  <section
    aria-labelledby="team-scenario"
    className="my-8 rounded-lg border-s-4 border-teal-700 bg-teal-50 p-4 text-gray-900 sm:p-6 dark:border-teal-400 dark:bg-teal-950 dark:text-gray-100 print:border-black print:bg-transparent print:text-black [&>p]:my-3 [&>p:last-child]:mb-0"
  >
    <h2
      id="team-scenario"
      className="m-0 flex items-center gap-2 text-lg font-bold text-teal-900 dark:text-teal-200 print:text-black"
    >
      <MessagesSquare aria-hidden="true" className="size-5 shrink-0" />
      Team scenario
    </h2>
    {children}
  </section>
);
